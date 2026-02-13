import React from 'react';

interface SettingsScreenProps {
  onBack: () => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ onBack }) => {
  return (
    <div className="relative w-full max-w-[430px] min-h-screen bg-background-dark overflow-hidden flex flex-col px-6 pt-12 pb-10 mx-auto">
      <div className="flex justify-between items-center mb-8 px-2">
        <span className="text-sm font-semibold">9:15</span>
        <div className="flex items-center space-x-2">
          <span className="material-symbols-outlined text-lg">signal_cellular_alt</span>
          <span className="material-symbols-outlined text-lg">wifi</span>
          <span className="material-symbols-outlined text-lg">battery_full</span>
        </div>
      </div>

      <header className="flex justify-between items-center mb-8 px-2">
        <h1 className="text-2xl font-black tracking-tighter lowercase text-primary">blockit</h1>
        <button onClick={onBack} className="w-10 h-10 rounded-full flex items-center justify-center">
          <span className="material-symbols-outlined text-primary">close</span>
        </button>
      </header>

      <section className="glass-card p-8 rounded-xl mb-6 relative overflow-hidden text-center">
        <div className="flex justify-center mb-4">
          <span className="material-symbols-outlined text-6xl text-primary fill">dark_mode</span>
        </div>
        <h2 className="text-2xl font-bold mb-1 text-white">Night Shield</h2>
        <div className="flex items-center justify-center space-x-2 text-primary/80 mb-2">
          <span className="material-symbols-outlined text-sm">lock</span>
          <span className="text-sm font-medium">Active</span>
        </div>
        <p className="text-xs text-gray-500">Blocking from 9:00 PM → 6:00 AM</p>
      </section>

      <div className="space-y-4 mb-8">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2 mb-2 block">Start Time</span>
          <div className="bg-card-dark p-4 rounded-xl flex items-center justify-between">
            <span className="text-lg font-semibold text-white">9:00 <span className="text-sm text-gray-500 uppercase">pm</span></span>
            <div className="w-12 h-6 bg-primary rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
            </div>
          </div>
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-2 mb-2 block">End Time</span>
          <div className="bg-card-dark p-4 rounded-xl flex items-center justify-between">
            <span className="text-lg font-semibold text-white">6:00 <span className="text-sm text-gray-500 uppercase">am</span></span>
            <span className="material-symbols-outlined text-gray-500">chevron_right</span>
          </div>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex items-center space-x-3 px-2">
          <div className="w-5 h-5 rounded bg-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-xs text-black font-bold">check</span>
          </div>
          <span className="text-sm font-medium text-white">Repeat Daily</span>
        </div>
        <div className="flex items-center space-x-3 px-2">
          <div className="w-5 h-5 rounded border border-gray-700"></div>
          <span className="text-sm font-medium text-gray-400">Weekdays Only</span>
        </div>
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center space-x-3">
            <div className="w-5 h-5 rounded border border-gray-700"></div>
            <span className="text-sm font-medium text-gray-400">Custom Days</span>
          </div>
          <span className="material-symbols-outlined text-gray-600 text-sm">chevron_right</span>
        </div>
      </div>

      <div className="px-2 mb-10">
        <div className="flex justify-between text-[10px] text-gray-500 font-bold uppercase mb-4 tracking-tighter">
          <span>6am</span>
          <span>12pm</span>
          <span>6am</span>
        </div>
        <div className="relative h-12 flex items-center">
          <div className="absolute w-full h-[2px] bg-gray-800"></div>
          <div className="absolute w-1/3 h-[2px] bg-primary"></div>
          <div className="w-full flex justify-between items-center">
            <div className="flex space-x-2">
              {[...Array(20)].map((_, i) => (
                <div key={i} className={`w-[1px] ${i % 4 === 0 ? 'h-4 bg-gray-700' : 'h-2 bg-gray-800'}`}></div>
              ))}
            </div>
          </div>
          <div className="absolute right-0 w-3 h-3 bg-white rounded-full border-2 border-primary shadow-[0_0_10px_rgba(255,106,43,0.5)]"></div>
        </div>
      </div>

      <button className="w-full bg-card-dark border border-white/5 py-5 rounded-full flex items-center justify-center space-x-3 transition active:scale-[0.98]">
        <span className="material-symbols-outlined text-lg text-primary">lock_open</span>
        <span className="text-sm font-bold tracking-tight text-white">Emergency Unlock (5 mins)</span>
      </button>

      <div className="mt-auto pt-8 flex justify-center">
        <div className="w-32 h-1.5 bg-white/10 rounded-full"></div>
      </div>
    </div>
  );
};

export default SettingsScreen;
