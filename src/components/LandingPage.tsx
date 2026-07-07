import React, { useState } from 'react';

const FEATURES = [
  {
    icon: '⚽',
    title: 'Watch Together',
    description: 'Join a private room with your crew. No servers, no sign-ups. Just football.'
  },
  {
    icon: '🖊️',
    title: 'Tactical Whiteboard',
    description: 'Draw formations, plan plays, and argue tactics on a synced canvas in real-time.'
  },
  {
    icon: '💬',
    title: 'Live Chat',
    description: 'React to every goal, foul, and dive with your mates in an instant P2P chat.'
  },
  {
    icon: '📺',
    title: 'VAR Review',
    description: 'Smash the VAR button and trigger a stadium-wide alert across all connected peers.'
  }
];

interface LandingPageProps {
  onEnter: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <span className="font-bungee text-2xl text-primary drop-shadow-[0_0_12px_rgba(59,130,246,0.4)]">BANKA</span>
          <span className="text-[10px] font-poppins uppercase tracking-[0.3em] text-white/30 mt-1 border border-white/10 px-2 py-0.5 rounded-full">Beta</span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-poppins text-sm text-white/50">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#how" className="hover:text-white transition-colors">How it Works</a>
          <button
            onClick={onEnter}
            className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 px-5 py-2 rounded-lg transition-all hover:shadow-[0_0_15px_rgba(59,130,246,0.2)]"
          >
            Launch App
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 text-center max-w-4xl mx-auto py-20">
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <span className="font-poppins text-xs text-white/60">Built for the Tether Developers Cup</span>
        </div>

        <h1 className="font-bungee text-5xl sm:text-7xl md:text-8xl leading-tight mb-6">
          <span className="text-white">YOUR</span>
          <br />
          <span className="text-primary drop-shadow-[0_0_30px_rgba(59,130,246,0.5)]">MATCHDAY</span>
          <br />
          <span className="text-white">HQ</span>
        </h1>

        <p className="font-poppins text-white/50 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
          A decentralized, peer-to-peer football watch-party app.
          <span className="text-white/70"> No servers. No accounts. Just you, your mates, and the beautiful game.</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <button
            onClick={onEnter}
            className="group relative bg-primary hover:bg-blue-500 text-white font-poppins font-semibold py-4 px-10 rounded-xl text-lg transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="relative z-10">Enter the Stadium</span>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          <span className="text-white/30 font-poppins text-sm">Free &middot; No sign-up &middot; Decentralized</span>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-20 max-w-6xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="font-bungee text-3xl sm:text-4xl text-white mb-3">Features</h2>
          <p className="font-poppins text-white/40 text-sm max-w-md mx-auto">Everything you need for the ultimate matchday experience, powered by peer-to-peer technology.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((feature, i) => (
            <div
              key={i}
              className={`group relative bg-surface/60 backdrop-blur-md border rounded-2xl p-7 transition-all duration-300 cursor-default ${
                hoveredFeature === i
                  ? 'border-primary/40 shadow-[0_0_30px_rgba(59,130,246,0.1)] scale-[1.02]'
                  : 'border-white/5 hover:border-white/15'
              }`}
              onMouseEnter={() => setHoveredFeature(i)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <span className="text-4xl mb-5 block">{feature.icon}</span>
              <h3 className="font-bungee text-lg text-white mb-2">{feature.title}</h3>
              <p className="font-poppins text-sm text-white/40 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="px-6 py-20 max-w-4xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="font-bungee text-3xl sm:text-4xl text-white mb-3">How it Works</h2>
          <p className="font-poppins text-white/40 text-sm max-w-md mx-auto">Three steps. Zero friction. Pure football.</p>
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          {[
            { step: '01', title: 'Pick a Name', desc: 'Choose a username. No email, no password. Just a name.' },
            { step: '02', title: 'Create or Join', desc: 'Generate a 3-word room code or paste one from a friend.' },
            { step: '03', title: 'Go Live', desc: 'Chat, draw tactics, and smash the VAR button together.' }
          ].map((item, i) => (
            <div key={i} className="flex-1 bg-surface/40 backdrop-blur-md border border-white/5 rounded-2xl p-7 hover:border-white/15 transition-colors">
              <span className="font-bungee text-5xl text-primary/20 block mb-3">{item.step}</span>
              <h3 className="font-bungee text-lg text-white mb-2">{item.title}</h3>
              <p className="font-poppins text-sm text-white/40 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 max-w-4xl mx-auto w-full text-center">
        <div className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-3xl p-12 md:p-16">
          <h2 className="font-bungee text-3xl sm:text-5xl text-white mb-4">Ready for Kickoff?</h2>
          <p className="font-poppins text-white/40 mb-8 max-w-lg mx-auto">
            Join the decentralized matchday revolution. No middlemen. Just pure peer-to-peer football vibes.
          </p>
          <button
            onClick={onEnter}
            className="bg-primary hover:bg-blue-500 text-white font-poppins font-semibold py-4 px-12 rounded-xl text-lg transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] hover:scale-[1.02] active:scale-[0.98]"
          >
            Launch Banka
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-white/5 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-bungee text-lg text-white/20">BANKA</span>
          <p className="font-poppins text-xs text-white/20">Built with Pear Runtime &middot; Hyperswarm &middot; Autobase &middot; React</p>
        </div>
      </footer>
    </div>
  );
};
