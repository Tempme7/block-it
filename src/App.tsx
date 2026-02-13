import { useState, useEffect } from 'react';
import type { Screen } from './types';
import SplashScreen from './components/SplashScreen';
import OnboardingScreen from './components/OnboardingScreen';
import TimerScreen from './components/TimerScreen';
import ActiveSessionScreen from './components/ActiveSessionScreen';
import StatisticsScreen from './components/StatisticsScreen';
import SettingsScreen from './components/SettingsScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('SPLASH');
  const [duration, setDuration] = useState(25);
  const [permissionsGranted, setPermissionsGranted] = useState(false);

  // Load state from localStorage if needed
  useEffect(() => {
    const granted = localStorage.getItem('permissionsGranted') === 'true';
    setPermissionsGranted(granted);
  }, []);

  const handleSplashFinish = () => {
    if (permissionsGranted) {
      setCurrentScreen('TIMER');
    } else {
      setCurrentScreen('ONBOARDING');
    }
  };

  const handleOnboardingComplete = () => {
    setPermissionsGranted(true);
    localStorage.setItem('permissionsGranted', 'true');
    setCurrentScreen('TIMER');
  };

  const handleStartSession = () => {
    setCurrentScreen('ACTIVE_SESSION');
  };

  const handleStopSession = (completedMinutes: number) => {
    console.log(`Session finished. Completed ${completedMinutes} minutes.`);
    setCurrentScreen('STATISTICS');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'SPLASH':
        return <SplashScreen onFinish={handleSplashFinish} />;
      case 'ONBOARDING':
        return <OnboardingScreen onComplete={handleOnboardingComplete} />;
      case 'TIMER':
        return (
          <TimerScreen
            duration={duration}
            setDuration={setDuration}
            onStart={handleStartSession}
            onNavigate={setCurrentScreen}
          />
        );
      case 'ACTIVE_SESSION':
        return (
          <ActiveSessionScreen
            initialMinutes={duration}
            onStop={handleStopSession}
          />
        );
      case 'STATISTICS':
        return <StatisticsScreen onNavigate={(s) => setCurrentScreen(s === 'TIMER' ? 'TIMER' : 'SETTINGS')} />;
      case 'SETTINGS':
        return <SettingsScreen onBack={() => setCurrentScreen('TIMER')} />;
      default:
        return <TimerScreen duration={duration} setDuration={setDuration} onStart={handleStartSession} onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-[430px] shadow-2xl overflow-hidden rounded-[3rem]">
        {renderScreen()}
      </div>
    </div>
  );
}

export default App;
