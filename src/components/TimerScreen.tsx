import React from 'react';

interface TimerScreenProps {
  duration: number;
  setDuration: (duration: number) => void;
  onStart: () => void;
  onNavigate: (screen: 'STATISTICS' | 'SETTINGS') => void;
}

const TimerScreen: React.FC<TimerScreenProps> = ({ duration, setDuration, onStart, onNavigate }) => {
  const presets = [15, 30, 45, 60, 120, 180];

  const formatUnit = (mins: number) => {
    return mins >= 60 ? 'H' : 'M';
  };

  const displayTime = () => {
    const h = Math.floor(duration / 60);
    const m = duration % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative w-full max-w-[430px] min-h-screen flex flex-col px-8 pt-14 pb-12 overflow-hidden bg-background-dark mx-auto">
      <div className="flex justify-between items-center mb-10 px-2">
        <span className="text-sm font-semibold tracking-tight">9:41</span>
        <div className="flex items-center space-x-1.5">
          <span className="material-symbols-outlined !text-[18px]">signal_cellular_alt</span>
          <span className="material-symbols-outlined !text-[18px]">wifi</span>
          <span className="material-symbols-outlined !text-[18px]">battery_full</span>
        </div>
      </div>

      <header className="flex justify-between items-center mb-10">
        <div className="flex flex-col">
          <h1 className="text-xl font-extrabold tracking-tighter lowercase flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
            blockit
          </h1>
        </div>
        <button className="w-11 h-11 rounded-full bg-charcoal border border-white/5 flex items-center justify-center">
          <span className="material-symbols-outlined !text-[22px] opacity-70">person</span>
        </button>
      </header>

      <section className="timer-card-premium aspect-square rounded-[40px] mb-10 flex flex-col items-center justify-center relative">
        <div className="absolute top-8 right-8">
          <div className="bg-black/40 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full flex items-center space-x-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">Advanced</span>
            <span className="material-symbols-outlined !text-[14px] text-primary fill">bolt</span>
          </div>
        </div>
        <div className="text-center w-full">
          <div className="font-timer text-[110px] leading-none font-bold tracking-tight text-white flex items-center justify-center">
            {displayTime().split(':')[0]}<span className="opacity-80 mx-[-4px]">:</span>{displayTime().split(':')[1]}
          </div>
          <div className="mt-8 text-[11px] uppercase tracking-[0.4em] text-white/20 font-bold">Focus Session</div>
        </div>
      </section>

      <div className="flex flex-1 gap-6 mb-10">
        <div className="grid grid-cols-2 gap-4 flex-[3]">
          {presets.map((p) => (
            <button
              key={p}
              onClick={() => setDuration(p)}
              className={`${
                duration === p ? 'bg-primary active-selection-glow' : 'bg-transparent border border-white/10'
              } rounded-ios flex flex-col items-center justify-center p-5 transition active:scale-95 group`}
            >
              <span className={`text-2xl font-bold mb-1 ${duration === p ? 'text-white' : ''}`}>
                {p >= 60 ? p / 60 : p}
              </span>
              <span className={`text-[10px] uppercase tracking-[0.2em] font-bold ${duration === p ? 'text-white' : 'text-white/30 group-hover:text-white/50'}`}>
                {formatUnit(p)}
              </span>
            </button>
          ))}
        </div>

        <div className="w-16 bg-charcoal/30 rounded-ios flex flex-col items-center py-6 relative border border-white/[0.03]">
          <div className="flex flex-col items-center h-full justify-between w-full">
            <div className="flex flex-col items-center gap-1.5 opacity-10">
              <div className="h-[1.5px] w-5 bg-white rounded-full"></div>
              <div className="h-[1.5px] w-3 bg-white rounded-full"></div>
              <div className="h-[1.5px] w-5 bg-white rounded-full"></div>
            </div>
            <div className="w-12 h-14 bg-primary rounded-2xl flex items-center justify-center slider-thumb-shadow">
              <div className="w-1 h-5 bg-white/30 rounded-full"></div>
            </div>
            <div className="flex flex-col items-center gap-1.5 opacity-10">
              <div className="h-[1.5px] w-5 bg-white rounded-full"></div>
              <div className="h-[1.5px] w-3 bg-white rounded-full"></div>
              <div className="h-[1.5px] w-5 bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-auto flex justify-between items-center bg-charcoal/60 backdrop-blur-2xl border border-white/[0.05] p-2.5 rounded-full">
        <div className="flex items-center pl-6 gap-8">
          <button className="text-primary flex items-center justify-center">
            <span className="material-symbols-outlined !text-[28px] fill">timer</span>
          </button>
          <button onClick={() => onNavigate('STATISTICS')} className="text-white/30 flex items-center justify-center hover:text-white/50 transition">
            <span className="material-symbols-outlined !text-[28px]">bar_chart</span>
          </button>
          <button onClick={() => onNavigate('SETTINGS')} className="text-white/30 flex items-center justify-center hover:text-white/50 transition">
            <span className="material-symbols-outlined !text-[28px]">settings_input_component</span>
          </button>
        </div>
        <button
          onClick={onStart}
          className="bg-white play-button-glow text-background-dark w-16 h-16 rounded-full flex items-center justify-center transition active:scale-90 hover:bg-white/95 group relative"
        >
          <div className="absolute inset-0 rounded-full bg-primary/10 blur-md group-hover:opacity-100 opacity-0 transition"></div>
          <span className="material-symbols-outlined !text-[36px] fill relative z-10">play_arrow</span>
        </button>
      </footer>

      <div className="mt-8 flex justify-center">
        <div className="w-32 h-1.5 bg-white/10 rounded-full"></div>
      </div>
    </div>
  );
};

export default TimerScreen;
