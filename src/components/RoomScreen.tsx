import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';

const WORDS = ["goal", "match", "kick", "pass", "cheer", "tackle", "pitch", "save", "var", "foul", "cup", "derby", "striker", "keeper", "flag"];
const generateCode = () => {
  const pick = () => WORDS[Math.floor(Math.random() * WORDS.length)];
  return `${pick()}-${pick()}-${pick()}`;
};

export const RoomScreen: React.FC = () => {
  const [joinCode, setJoinCode] = useState('');
  const setRoomCode = useAppStore(state => state.setRoomCode);
  const username = useAppStore(state => state.username);

  const handleCreate = () => {
    setRoomCode(generateCode());
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (joinCode.trim()) {
      setRoomCode(joinCode.trim().toLowerCase());
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen z-10 relative px-4">
      <div className="bg-surface/80 p-10 rounded-2xl border border-white/10 backdrop-blur-md shadow-2xl w-full max-w-md">
        <h2 className="font-bungee text-4xl mb-1 text-center text-white">Join Room</h2>
        <p className="font-poppins text-text/70 mb-8 text-center text-sm">Playing as <span className="font-bold text-primary">{username}</span></p>
        
        <div className="flex flex-col gap-4">
          <button 
            onClick={handleCreate}
            className="w-full bg-primary hover:bg-primary/90 text-white font-poppins font-semibold py-3 px-4 rounded-lg transition-all shadow-[0_0_10px_rgba(59,130,246,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
          >
            Create New Room
          </button>
          
          <div className="flex items-center gap-2 my-2">
            <div className="h-[1px] bg-white/10 flex-1"></div>
            <span className="font-poppins text-xs text-white/40 uppercase tracking-widest font-semibold">or join</span>
            <div className="h-[1px] bg-white/10 flex-1"></div>
          </div>

          <form onSubmit={handleJoin} className="flex flex-col gap-3">
            <input 
              type="text" 
              placeholder="e.g. goal-match-cheer" 
              className="bg-black/50 border border-white/20 rounded-lg px-4 py-3 font-poppins text-text focus:outline-none focus:border-white/50 transition-colors text-center"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
            />
            <button 
              type="submit" 
              disabled={!joinCode.trim()}
              className="bg-white/10 hover:bg-white/20 text-white font-poppins font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Join Room
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
