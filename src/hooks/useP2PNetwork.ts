import { useEffect, useRef, useCallback } from 'react';
import { getP2PManager } from '../lib/p2p/P2PManager';
import { useChatStore } from '../store/useChatStore';
import { useRoomStore } from '../store/useRoomStore';
import type { ChatMessage, PeerInfo } from '../lib/p2p/types';

/**
 * React hook that connects the P2PManager singleton to the Zustand stores.
 *
 * Call this once in the Dashboard component. It will:
 * 1. Connect to the swarm when the room code is available.
 * 2. Push incoming chat messages into useChatStore.
 * 3. Track peers in useRoomStore.
 * 4. Send history to latecomers.
 * 5. Clean up on unmount.
 */
export function useP2PNetwork(roomCode: string, username: string): {
  sendChat: (text: string) => void;
  sendVar: () => void;
  isP2P: boolean;
} {
  const manager = useRef(getP2PManager());
  const addMessage = useChatStore((s) => s.addMessage);
  const addMessages = useChatStore((s) => s.addMessages);
  const getMessages = useCallback(() => useChatStore.getState().messages, []);
  const { setStatus, addPeer, removePeer, clearPeers } = useRoomStore();

  useEffect(() => {
    const p2p = manager.current;

    // ── Event handlers ──────────────────────────────────────────

    const onStatus = (status: string) => {
      setStatus(status as any);
    };

    const onChat = (msg: ChatMessage) => {
      addMessage(msg);
    };

    const onPeerJoin = (peer: PeerInfo) => {
      addPeer(peer);
    };

    const onPeerLeave = (publicKey: string) => {
      removePeer(publicKey);
    };

    const onPeersCleared = () => {
      clearPeers();
    };

    const onHistoryRequest = (remoteKey: string) => {
      // Send our current messages to the newcomer
      const msgs = getMessages();
      p2p.sendHistory(remoteKey, msgs);
    };

    const onHistory = (msgs: ChatMessage[]) => {
      // Mark all as non-local
      const remapped = msgs.map((m) => ({ ...m, isLocal: false }));
      addMessages(remapped);
    };

    // ── Register handlers ───────────────────────────────────────

    p2p.on('status', onStatus);
    p2p.on('chat', onChat);
    p2p.on('peer-join', onPeerJoin);
    p2p.on('peer-leave', onPeerLeave);
    p2p.on('peers-cleared', onPeersCleared);
    p2p.on('history-request', onHistoryRequest);
    p2p.on('history', onHistory);

    // ── Connect ─────────────────────────────────────────────────

    p2p.connect(roomCode, username);

    // ── Cleanup ─────────────────────────────────────────────────

    return () => {
      p2p.off('status', onStatus);
      p2p.off('chat', onChat);
      p2p.off('peer-join', onPeerJoin);
      p2p.off('peer-leave', onPeerLeave);
      p2p.off('peers-cleared', onPeersCleared);
      p2p.off('history-request', onHistoryRequest);
      p2p.off('history', onHistory);
      p2p.disconnect();
    };
  }, [roomCode, username, addMessage, addMessages, getMessages, setStatus, addPeer, removePeer, clearPeers]);

  // ── Exposed send helpers ──────────────────────────────────────

  const sendChat = useCallback(
    (text: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
      const msg: ChatMessage = {
        id,
        username,
        text,
        timestamp: Date.now(),
        isLocal: true,
      };

      // Add locally first (optimistic)
      addMessage(msg);

      // Broadcast to peers
      manager.current.sendChat(id, text);
    },
    [username, addMessage],
  );

  const sendVar = useCallback(() => {
    manager.current.sendVar();
  }, []);

  return {
    sendChat,
    sendVar,
    isP2P: manager.current.isP2PAvailable,
  };
}
