import React, { useState, useEffect } from 'react';

interface ActiveSessionScreenProps {
  initialMinutes: number;
  onStop: (completedMinutes: number) => void;
}

const ActiveSessionScreen: React.FC<ActiveSessionScreenProps> = ({ initialMinutes, onStop }) => {
  const [secondsRemaining, setSecondsRemaining] = useState(initialMinutes * 60);
  const totalSeconds = initialMinutes * 60;

  useEffect(() => {
    if (secondsRemaining <= 0) {
      onStop(initialMinutes);
      return;
    }

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsRemaining, initialMinutes, onStop]);

  const mins = Math.floor(secondsRemaining / 60);
  const secs = secondsRemaining % 60;

  const progress = (secondsRemaining / totalSeconds) * 100;

  const endTime = new Date(Date.now() + secondsRemaining * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

  return (
    <div className="relative w-full max-w-[375px] h-[812px] bg-background-light dark:bg-background-dark border-[8px] border-slate-800 dark:border-zinc-900 rounded-[60px] shadow-2xl overflow-hidden flex flex-col mx-auto">
      <div className="px-8 pt-10 pb-2 flex justify-between items-center w-full z-10">
        <span className="text-xs font-semibold">9:41</span>
        <div className="flex items-center space-x-1.5">
          <span className="material-symbols-rounded text-sm">signal_cellular_4_bar</span>
          <span className="material-symbols-rounded text-sm">wifi</span>
          <span className="material-symbols-rounded text-sm">battery_full</span>
        </div>
      </div>

      <div className="absolute right-4 top-1/4 bottom-1/4 w-1 flex flex-col items-center">
        <div className="h-full w-1 bg-white/10 rounded-full relative overflow-hidden">
          <div
            className="absolute bottom-0 w-full bg-primary transition-all duration-1000"
            style={{ height: `${progress}%` }}
          ></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,#000_50%)] bg-[length:100%_8px]"></div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="mb-12 opacity-40">
          <h1 className="font-pixel text-lg tracking-tighter">blockit</h1>
        </div>

        <div className="flex flex-col items-center animate-pulse">
          <div className="font-pixel text-[120px] leading-none tracking-tight text-white dark:text-zinc-200">
            {mins.toString().padStart(2, '0')}
          </div>
          <div className="font-pixel text-[120px] leading-none tracking-tight text-white dark:text-zinc-400 opacity-80">
            {secs.toString().padStart(2, '0')}
          </div>
        </div>

        <div className="mt-8 bg-white dark:bg-zinc-100 rounded-xl px-4 py-2 flex items-center space-x-3 shadow-lg">
          <span className="material-symbols-rounded text-black text-xl">paragliding</span>
          <span className="text-black font-mono font-bold text-lg">1</span>
        </div>
      </div>

      <div className="p-8 pb-12 flex flex-col items-center space-y-6">
        <div className="text-zinc-500 text-[10px] uppercase tracking-widest font-medium">
          Ends at {endTime}
        </div>
        <button
          onClick={() => onStop(initialMinutes - Math.ceil(secondsRemaining / 60))}
          className="w-full h-20 bg-primary text-white rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
        >
          <span className="material-symbols-rounded text-3xl fill-current">stop</span>
        </button>
        <div className="w-32 h-1.5 bg-zinc-800 rounded-full mt-4"></div>
      </div>
    </div>
  );
};

export default ActiveSessionScreen;
