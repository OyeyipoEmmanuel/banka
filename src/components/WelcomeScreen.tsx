import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';

export const WelcomeScreen: React.FC = () => {
  const [name, setName] = useState('');
  const setUsername = useAppStore(state => state.setUsername);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setUsername(name.trim());
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen z-10 relative px-4">
      <div className="bg-surface/80 p-10 rounded-2xl border border-white/10 backdrop-blur-md shadow-2xl w-full max-w-md text-center">
        <h1 className="font-bungee text-6xl mb-2 text-primary drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">BANKA</h1>
        <p className="font-poppins text-text/70 mb-8 tracking-wide uppercase text-sm">P2P Football Watch-Party</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input 
            type="text" 
            placeholder="Enter your username..." 
            className="bg-black/50 border border-white/20 rounded-lg px-4 py-3 font-poppins text-text focus:outline-none focus:border-primary transition-colors text-center"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={20}
          />
          <button 
            type="submit" 
            disabled={!name.trim()}
            className="bg-primary hover:bg-primary/90 text-white font-poppins font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_10px_rgba(59,130,246,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
          >
            Enter the Stadium
          </button>
        </form>
      </div>
    </div>
  );
};
