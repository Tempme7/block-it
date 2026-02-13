import React, { useEffect } from 'react';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="relative w-full max-w-[430px] h-screen flex flex-col items-center justify-center px-8 overflow-hidden bg-deep-charcoal mx-auto">
      <div className="flex flex-col items-center gap-8 animate-pulse-slow">
        <h1 className="text-[44px] font-extrabold tracking-tighter lowercase flex items-center gap-3 logo-glow text-white">
          <span className="w-4 h-4 rounded-full bg-primary mt-1"></span>
          blockit
        </h1>
        <div className="mt-4 flex flex-col items-center gap-4">
          <div className="w-[48px] h-[2px] bg-white/5 rounded-full overflow-hidden relative">
            <div className="absolute left-0 top-0 h-full w-1/3 bg-primary rounded-full shadow-[0_0_10px_rgba(255,106,43,0.3)] animate-[loading_2s_ease-in-out_infinite]"></div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-24 text-[10px] uppercase tracking-[0.4em] text-white/10 font-bold">
        Focus Reimagined
      </div>
      <div className="absolute bottom-3 flex justify-center w-full">
        <div className="w-32 h-1.5 bg-white/10 rounded-full"></div>
      </div>
      <style>{`
        @keyframes loading {
          0% { left: -30%; }
          100% { left: 100%; }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
