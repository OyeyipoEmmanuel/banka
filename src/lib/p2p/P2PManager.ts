import { roomCodeToTopic } from '../roomCode';
import type { P2PWireMessage, ChatMessage, PeerInfo } from './types';

type EventHandler = (...args: any[]) => void;

/**
 * Manages Hyperswarm connections and message routing.
 *
 * Uses `globalThis.require` so Vite never bundles Node-only modules.
 * In the browser dev-server the require call is undefined → the manager
 * stays in "local-only" mode where messages work locally but don't sync.
 */
export class P2PManager {
  private swarm: any = null;
  private connections: Map<string, any> = new Map();
  private buffers: Map<string, string> = new Map();
  private discovery: any = null;
  private username = '';
  private listeners: Map<string, EventHandler[]> = new Map();
  private _isP2PAvailable = false;

  get isP2PAvailable(): boolean {
    return this._isP2PAvailable;
  }

  get peerCount(): number {
    return this.connections.size;
  }

  // ── Event Emitter ───────────────────────────────────────────────

  on(event: string, handler: EventHandler): void {
    const list = this.listeners.get(event) ?? [];
    list.push(handler);
    this.listeners.set(event, list);
  }

  off(event: string, handler: EventHandler): void {
    const list = this.listeners.get(event);
    if (!list) return;
    this.listeners.set(event, list.filter((h) => h !== handler));
  }

  private emit(event: string, ...args: any[]): void {
    const list = this.listeners.get(event);
    if (!list) return;
    for (const handler of list) {
      try {
        handler(...args);
      } catch (e) {
        console.error(`[P2P] Error in ${event} handler:`, e);
      }
    }
  }

  // ── Lifecycle ───────────────────────────────────────────────────

  async connect(roomCode: string, username: string): Promise<void> {
    this.username = username;
    this.emit('status', 'connecting');

    // Try to load Hyperswarm from Pear / Node runtime
    const nodeRequire = (globalThis as any).require as
      | ((id: string) => any)
      | undefined;

    if (!nodeRequire) {
      console.info('[P2P] require() unavailable — running in local-only mode (browser).');
      this._isP2PAvailable = false;
      this.emit('status', 'connected'); // "connected" locally
      return;
    }

    try {
      const Hyperswarm = nodeRequire('hyperswarm');
      this.swarm = new Hyperswarm();
      this._isP2PAvailable = true;

      // Derive topic from room code
      const topic = await roomCodeToTopic(roomCode);

      // Join the topic as both server and client
      this.discovery = this.swarm.join(Buffer.from(topic), {
        server: true,
        client: true,
      });
      await this.discovery.flushed();

      // Handle incoming connections
      this.swarm.on('connection', (conn: any, info: any) => {
        this.handleConnection(conn, info);
      });

      this.emit('status', 'connected');
      console.info('[P2P] Joined swarm for room:', roomCode);
    } catch (e: any) {
      console.error('[P2P] Failed to connect:', e);
      this._isP2PAvailable = false;
      this.emit('status', 'error');
      this.emit('error', e.message ?? 'Failed to initialise P2P');
    }
  }

  async disconnect(): Promise<void> {
    if (this.discovery) {
      await this.discovery.destroy();
      this.discovery = null;
    }

    for (const conn of this.connections.values()) {
      conn.end();
    }
    this.connections.clear();
    this.buffers.clear();

    if (this.swarm) {
      await this.swarm.destroy();
      this.swarm = null;
    }

    this._isP2PAvailable = false;
    this.emit('status', 'disconnected');
    this.emit('peers-cleared');
  }

  // ── Connection Handler ──────────────────────────────────────────

  private handleConnection(conn: any, _info: any): void {
    const remoteKey: string = conn.remotePublicKey?.toString('hex') ?? `unknown-${Date.now()}`;

    console.info('[P2P] Peer connected:', remoteKey.slice(0, 8));
    this.connections.set(remoteKey, conn);
    this.buffers.set(remoteKey, '');

    // Send our hello
    this.sendTo(conn, {
      type: 'hello',
      username: this.username,
      timestamp: Date.now(),
    });

    // Listen for data (ndjson framing)
    conn.on('data', (chunk: Buffer | Uint8Array) => {
      let buf = (this.buffers.get(remoteKey) ?? '') + chunk.toString();
      const lines = buf.split('\n');
      buf = lines.pop() ?? ''; // keep incomplete tail
      this.buffers.set(remoteKey, buf);

      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const msg: P2PWireMessage = JSON.parse(line);
          this.handleMessage(msg, remoteKey);
        } catch {
          console.warn('[P2P] Malformed message from', remoteKey.slice(0, 8));
        }
      }
    });

    conn.on('error', (err: Error) => {
      console.warn('[P2P] Connection error:', err.message);
    });

    conn.on('close', () => {
      console.info('[P2P] Peer disconnected:', remoteKey.slice(0, 8));
      this.connections.delete(remoteKey);
      this.buffers.delete(remoteKey);
      this.emit('peer-leave', remoteKey);
    });
  }

  // ── Message Router ──────────────────────────────────────────────

  private handleMessage(msg: P2PWireMessage, remoteKey: string): void {
    switch (msg.type) {
      case 'hello': {
        const peer: PeerInfo = {
          publicKey: remoteKey,
          username: msg.username,
          connectedAt: msg.timestamp,
        };
        this.emit('peer-join', peer);

        // Send recent history to the newcomer
        this.emit('history-request', remoteKey);
        break;
      }

      case 'chat': {
        const chatMsg: ChatMessage = {
          id: msg.id,
          username: msg.username,
          text: msg.text,
          timestamp: msg.timestamp,
          isLocal: false,
        };
        this.emit('chat', chatMsg);
        break;
      }

      case 'stroke': {
        this.emit('stroke', { id: msg.id, username: msg.username, stroke: msg.stroke, timestamp: msg.timestamp });
        break;
      }

      case 'var': {
        this.emit('var', msg.username);
        break;
      }

      case 'history-response': {
        this.emit('history', msg.messages);
        break;
      }

      default:
        break;
    }
  }

  // ── Send Helpers ────────────────────────────────────────────────

  private sendTo(conn: any, msg: P2PWireMessage): void {
    try {
      conn.write(JSON.stringify(msg) + '\n');
    } catch {
      // Connection may have closed
    }
  }

  /** Broadcast a wire message to all connected peers. */
  broadcast(msg: P2PWireMessage): void {
    for (const conn of this.connections.values()) {
      this.sendTo(conn, msg);
    }
  }

  /** Send a wire message to a specific peer. */
  sendToPeer(publicKey: string, msg: P2PWireMessage): void {
    const conn = this.connections.get(publicKey);
    if (conn) this.sendTo(conn, msg);
  }

  /** High-level: send a chat message to all peers. */
  sendChat(id: string, text: string): void {
    this.broadcast({
      type: 'chat',
      id,
      username: this.username,
      text,
      timestamp: Date.now(),
    });
  }

  /** High-level: send a VAR event to all peers. */
  sendVar(): void {
    this.broadcast({ type: 'var', username: this.username, timestamp: Date.now() });
  }

  /** High-level: send chat history to a specific peer. */
  sendHistory(publicKey: string, messages: ChatMessage[]): void {
    this.sendToPeer(publicKey, {
      type: 'history-response',
      messages,
      timestamp: Date.now(),
    });
  }
}

/** Singleton so the same manager is shared across hooks & components. */
let instance: P2PManager | null = null;
export function getP2PManager(): P2PManager {
  if (!instance) instance = new P2PManager();
  return instance;
}
