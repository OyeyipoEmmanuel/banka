import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  username: string;
  roomCode: string;
  setUsername: (name: string) => void;
  setRoomCode: (code: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      username: '',
      roomCode: '',
      setUsername: (name) => set({ username: name }),
      setRoomCode: (code) => set({ roomCode: code }),
    }),
    {
      name: 'banka-app-storage',
    }
  )
);
