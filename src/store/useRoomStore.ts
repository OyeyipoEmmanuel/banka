import { create } from 'zustand';
import type { PeerInfo } from '../lib/p2p/types';

type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'error';

interface RoomState {
  status: ConnectionStatus;
  peers: PeerInfo[];
  errorMessage: string;
  setStatus: (status: ConnectionStatus) => void;
  setError: (msg: string) => void;
  addPeer: (peer: PeerInfo) => void;
  removePeer: (publicKey: string) => void;
  clearPeers: () => void;
}

export const useRoomStore = create<RoomState>()((set, get) => ({
  status: 'disconnected',
  peers: [],
  errorMessage: '',

  setStatus: (status) => set({ status }),
  setError: (msg) => set({ errorMessage: msg, status: 'error' }),

  addPeer: (peer) => {
    const existing = get().peers;
    if (existing.some((p) => p.publicKey === peer.publicKey)) return;
    set({ peers: [...existing, peer] });
  },

  removePeer: (publicKey) => {
    set({ peers: get().peers.filter((p) => p.publicKey !== publicKey) });
  },

  clearPeers: () => set({ peers: [] }),
}));
