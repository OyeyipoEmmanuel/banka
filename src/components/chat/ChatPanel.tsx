import React, { useState, useRef, useEffect } from 'react';
import { useChatStore } from '../../store/useChatStore';
import { useRoomStore } from '../../store/useRoomStore';

interface ChatPanelProps {
  onSendMessage: (text: string) => void;
  username: string;
}

export const ChatPanel: React.FC<ChatPanelProps> = ({ onSendMessage, username }) => {
  const [input, setInput] = useState('');
  const messages = useChatStore((s) => s.messages);
  const peers = useRoomStore((s) => s.peers);
  const status = useRoomStore((s) => s.status);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setInput('');
  };

  const formatTime = (ts: number): string => {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Peer count bar */}
      <div className="px-4 py-2 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              status === 'connected' ? 'bg-green-400' : status === 'connecting' ? 'bg-yellow-400 animate-pulse' : 'bg-red-400'
            }`}
          />
          <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">
            {status === 'connected' ? 'Live' : status === 'connecting' ? 'Connecting…' : 'Offline'}
          </span>
        </div>
        <span className="text-[10px] text-white/30 font-poppins">
          {peers.length} peer{peers.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3 scrollbar-thin">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full gap-2 opacity-40">
            <span className="text-3xl">⚽</span>
            <p className="text-xs text-white/40 font-poppins text-center">
              No messages yet.
              <br />
              Be the first to say something!
            </p>
          </div>
        )}

        {messages.map((msg) => {
          const isMine = msg.isLocal || msg.username === username;
          return (
            <div key={msg.id} className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
              {!isMine && (
                <span className="text-[10px] text-primary/70 font-semibold mb-0.5 px-1">{msg.username}</span>
              )}
              <div
                className={`max-w-[85%] px-3 py-2 rounded-xl text-sm font-poppins leading-relaxed ${
                  isMine
                    ? 'bg-primary/20 text-white border border-primary/20 rounded-br-sm'
                    : 'bg-white/5 text-white/90 border border-white/5 rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[9px] text-white/20 mt-0.5 px-1">{formatTime(msg.timestamp)}</span>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-3 border-t border-white/5">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message…"
            className="flex-1 bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm font-poppins text-white placeholder-white/20 focus:outline-none focus:border-primary/40 transition-colors"
            maxLength={500}
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="bg-primary/20 hover:bg-primary/30 text-primary border border-primary/20 px-4 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed text-sm font-semibold"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
};
