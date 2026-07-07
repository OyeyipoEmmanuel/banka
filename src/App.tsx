import { useState } from 'react';
import { useAppStore } from './store/useAppStore';
import { LandingPage } from './components/LandingPage';
import { WelcomeScreen } from './components/WelcomeScreen';
import { RoomScreen } from './components/RoomScreen';
import { Dashboard } from './components/Dashboard';
import LightRays from './components/Backgrounds/LightRays';

type AppView = 'landing' | 'app';

function App() {
  const [view, setView] = useState<AppView>('landing');
  const username = useAppStore(state => state.username);
  const roomCode = useAppStore(state => state.roomCode);

  const renderAppContent = () => {
    if (!username) return <WelcomeScreen />;
    if (!roomCode) return <RoomScreen />;
    return <Dashboard />;
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden font-poppins selection:bg-primary/30 text-text">
      {/* Light Rays Background — always visible */}
      <div className="fixed inset-0 z-0">
        <LightRays
          raysColor="#3b82f6"
          raysSpeed={0.4}
          lightSpread={1.5}
          rayLength={2.5}
          pulsating
          followMouse
          mouseInfluence={0.08}
          noiseAmount={0.02}
          distortion={0.1}
          saturation={1.2}
        />
      </div>

      {view === 'landing' ? (
        <LandingPage onEnter={() => setView('app')} />
      ) : (
        <div className="relative z-10 h-screen w-full">
          {renderAppContent()}
        </div>
      )}
    </div>
  );
}

export default App;
