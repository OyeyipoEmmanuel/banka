/** A chat message stored in the local Zustand store. */
export interface ChatMessage {
  id: string;
  username: string;
  text: string;
  timestamp: number;
  isLocal: boolean;
}

/** Wire-format message sent over Hyperswarm connections (ndjson). */
export type P2PWireMessage =
  | { type: 'hello'; username: string; timestamp: number }
  | { type: 'chat'; id: string; username: string; text: string; timestamp: number }
  | { type: 'stroke'; id: string; username: string; stroke: StrokePoint[]; timestamp: number }
  | { type: 'var'; username: string; timestamp: number }
  | { type: 'history-request'; timestamp: number }
  | { type: 'history-response'; messages: ChatMessage[]; timestamp: number };

/** A single point in a whiteboard stroke (used in Milestone 3). */
export interface StrokePoint {
  x: number;
  y: number;
  action: 'start' | 'draw' | 'end';
  color: string;
  width: number;
}

/** Info about a connected peer. */
export interface PeerInfo {
  publicKey: string;
  username: string;
  connectedAt: number;
}
