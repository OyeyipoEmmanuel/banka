import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { useRoomStore } from '../store/useRoomStore';
import { useP2PNetwork } from '../hooks/useP2PNetwork';
import { ChatPanel } from './chat/ChatPanel';

export const Dashboard: React.FC = () => {
  const roomCode = useAppStore((s) => s.roomCode);
  const username = useAppStore((s) => s.username);
  const setRoomCode = useAppStore((s) => s.setRoomCode);
  const peers = useRoomStore((s) => s.peers);
  const status = useRoomStore((s) => s.status);
  const [copied, setCopied] = useState(false);

  const { sendChat, sendVar, isP2P } = useP2PNetwork(roomCode, username);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(roomCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard not available
    }
  };

  const handleLeave = () => {
    setRoomCode('');
  };

  return (
    <div className="flex h-screen w-full bg-background/40 backdrop-blur-sm z-10 relative text-text font-poppins">
      {/* ── Sidebar: Chat ────────────────────────────────────────── */}
      <div className="w-96 border-r border-white/10 bg-surface/80 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bungee text-2xl text-primary drop-shadow-[0_0_10px_rgba(59,130,246,0.3)]">
              BANKA
            </h2>
            {!isP2P && (
              <span className="text-[9px] bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">
                Local Mode
              </span>
            )}
          </div>

          {/* Room code card */}
          <div className="bg-black/40 rounded-lg p-3 border border-white/5">
            <div className="flex items-center justify-between">
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold mb-1">
                  Room Code
                </span>
                <button
                  onClick={handleCopyCode}
                  className="text-white font-mono text-sm text-left hover:text-primary transition-colors truncate"
                  title="Click to copy"
                >
                  {copied ? '✓ Copied!' : roomCode}
                </button>
              </div>
              <button
                onClick={handleLeave}
                className="text-xs text-red-400 hover:text-red-300 font-semibold px-2 py-1 rounded bg-red-400/10 hover:bg-red-400/20 transition-colors shrink-0 ml-3"
              >
                Leave
              </button>
            </div>
          </div>

          {/* Peer list */}
          {peers.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {peers.map((p) => (
                <span
                  key={p.publicKey}
                  className="text-[10px] bg-primary/10 text-primary/80 border border-primary/10 px-2 py-0.5 rounded-full font-medium"
                >
                  {p.username}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Chat panel */}
        <div className="flex-1 min-h-0">
          <ChatPanel onSendMessage={sendChat} username={username} />
        </div>

        {/* User info footer */}
        <div className="p-4 border-t border-white/10 bg-black/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center font-bungee text-lg text-primary">
              {username.charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold">{username}</span>
              <span
                className={`text-[10px] uppercase tracking-wider ${
                  status === 'connected'
                    ? 'text-green-400/60'
                    : status === 'connecting'
                      ? 'text-yellow-400/60'
                      : 'text-white/40'
                }`}
              >
                {status === 'connected'
                  ? isP2P
                    ? 'Connected to swarm'
                    : 'Local mode'
                  : status === 'connecting'
                    ? 'Connecting…'
                    : 'Disconnected'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Area: Whiteboard + VAR ──────────────────────────── */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        <div className="absolute top-6 right-6 z-20">
          <button
            onClick={() => sendVar()}
            className="bg-red-500/10 text-red-500 border border-red-500/30 hover:bg-red-500 hover:text-white hover:shadow-[0_0_30px_rgba(239,68,68,0.6)] transition-all font-bungee px-6 py-3 rounded-lg text-2xl animate-pulse"
          >
            VAR
          </button>
        </div>
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-5xl aspect-video border-2 border-dashed border-white/10 rounded-2xl flex items-center justify-center bg-black/40 backdrop-blur-md shadow-2xl relative">
            <span className="text-white/30 text-xl font-bungee tracking-widest opacity-50">
              [ Tactical Whiteboard — Milestone 3 ]
            </span>

            {/* Field markings */}
            <div className="absolute inset-8 border border-white/5 rounded-lg pointer-events-none" />
            <div className="absolute inset-y-0 left-1/2 w-px bg-white/5 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-white/5 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
};
