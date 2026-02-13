import React from 'react';

interface StatisticsScreenProps {
  onNavigate: (screen: 'TIMER' | 'SETTINGS') => void;
}

const StatisticsScreen: React.FC<StatisticsScreenProps> = ({ onNavigate }) => {
  return (
    <div className="w-full max-w-[390px] h-[844px] bg-background-dark rounded-[3.5rem] overflow-hidden border-[8px] border-[#1A1A1E] relative flex flex-col shadow-2xl mx-auto">
      <div className="px-8 pt-12 pb-2 flex justify-between items-center text-[13px] font-medium text-white/90">
        <span>9:41</span>
        <div className="flex gap-1.5 items-center">
          <span className="material-symbols-outlined text-[16px]">signal_cellular_alt</span>
          <span className="material-symbols-outlined text-[16px]">wifi</span>
          <span className="material-symbols-outlined text-[18px]">battery_full</span>
        </div>
      </div>

      <header className="px-8 py-4 flex justify-between items-center">
        <h1 className="font-display font-bold text-2xl tracking-tight text-white">blockit</h1>
        <div className="w-10 h-10 rounded-full bg-card-dark flex items-center justify-center border border-white/5">
          <span className="material-symbols-outlined text-white/70 text-[20px]">person</span>
        </div>
      </header>

      <main className="flex-1 px-6 overflow-y-auto pb-32 scrollbar-hide">
        <div className="bg-segment-base p-1 rounded-2xl flex mb-8 border border-white/5">
          <button className="flex-1 py-2 text-sm font-semibold rounded-xl bg-segment-active text-white shadow-sm transition-all">Giorno</button>
          <button className="flex-1 py-2 text-sm font-medium text-muted-gray hover:text-white transition-colors">Mese</button>
          <button className="flex-1 py-2 text-sm font-medium text-muted-gray hover:text-white transition-colors">Anno</button>
        </div>

        <div className="flex items-center justify-between mb-8 px-2">
          <button className="w-8 h-8 flex items-center justify-center text-muted-gray hover:text-white transition-colors bg-card-dark rounded-full border border-white/5">
            <span className="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
          <h2 className="text-base font-semibold text-white tracking-wide">Mercoledì, 6 Mar</h2>
          <button className="w-8 h-8 flex items-center justify-center text-muted-gray hover:text-white transition-colors bg-card-dark rounded-full border border-white/5">
            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
          </button>
        </div>

        <div className="mb-10 relative">
          <svg className="w-full h-44 overflow-visible" viewBox="0 0 400 200">
            <defs>
              <linearGradient id="chartGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: 'var(--accent-orange)', stopOpacity: 0.25 }}></stop>
                <stop offset="100%" style={{ stopColor: 'var(--accent-orange)', stopOpacity: 0 }}></stop>
              </linearGradient>
            </defs>
            <line stroke="white" strokeOpacity="0.05" strokeWidth="1" x1="0" x2="400" y1="40" y2="40"></line>
            <line stroke="white" strokeOpacity="0.05" strokeWidth="1" x1="0" x2="400" y1="90" y2="90"></line>
            <line stroke="white" strokeOpacity="0.05" strokeWidth="1" x1="0" x2="400" y1="140" y2="140"></line>
            <path d="M0 160 Q40 140 80 150 T160 110 T240 140 T320 60 T400 80 V200 H0 Z" fill="url(#chartGradient)"></path>
            <path className="glow-orange" d="M0 160 Q40 140 80 150 T160 110 T240 140 T320 60 T400 80" fill="none" stroke="#FF6A2B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5"></path>
            <circle className="glow-orange" cx="320" cy="60" fill="#FF6A2B" r="5"></circle>
            <circle cx="320" cy="60" fill="#FF6A2B" opacity="0.15" r="12"></circle>
          </svg>
          <div className="flex justify-between mt-6 px-1 text-[11px] text-muted-gray font-medium tracking-tight">
            <span>08:00</span>
            <span>12:00</span>
            <span>16:00</span>
            <span>20:00</span>
            <span>00:00</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-card-dark p-5 rounded-[2rem] border border-white/5 flex flex-col justify-between h-36">
            <span className="text-[11px] font-bold text-muted-gray uppercase tracking-widest">Focus Time</span>
            <div>
              <div className="text-[32px] font-display font-bold text-white leading-none">04:32</div>
              <div className="flex items-center gap-1 mt-2">
                <span className="material-symbols-outlined text-primary text-[14px]">trending_up</span>
                <span className="text-[11px] text-primary font-semibold">+12% vs ieri</span>
              </div>
            </div>
          </div>
          <div className="bg-card-dark p-5 rounded-[2rem] border border-white/5 flex flex-col justify-between h-36">
            <span className="text-[11px] font-bold text-muted-gray uppercase tracking-widest">Sessions</span>
            <div>
              <div className="text-[32px] font-display font-bold text-peach-white leading-none">8</div>
              <div className="text-[11px] text-muted-gray mt-2 font-medium">Media: 6.2</div>
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-4">
          <div className="flex justify-between items-end px-2 mb-2">
            <h3 className="text-[11px] font-bold text-muted-gray uppercase tracking-widest">Top Categories</h3>
            <button className="text-[11px] font-bold text-primary uppercase tracking-widest">Vedi tutto</button>
          </div>

          <div className="bg-card-dark p-5 rounded-3xl border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <span className="material-symbols-outlined text-primary text-[22px]">code</span>
              </div>
              <div>
                <div className="font-bold text-[15px]">Sviluppo</div>
                <div className="text-[12px] text-muted-gray">3 sessioni oggi</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold text-[15px]">2h 15m</div>
              <div className="text-[11px] text-muted-gray">49% del tempo</div>
            </div>
          </div>

          <div className="bg-card-dark p-5 rounded-3xl border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                <span className="material-symbols-outlined text-blue-400 text-[22px]">edit_note</span>
              </div>
              <div>
                <div className="font-bold text-[15px]">Scrittura</div>
                <div className="text-[12px] text-muted-gray">2 sessioni oggi</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold text-[15px]">1h 05m</div>
              <div className="text-[11px] text-muted-gray">24% del tempo</div>
            </div>
          </div>
        </div>
      </main>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[280px] bg-[#1A1A1F]/90 backdrop-blur-2xl py-2 px-2 rounded-full flex justify-between items-center premium-shadow border border-white/10">
        <button onClick={() => onNavigate('TIMER')} className="w-12 h-12 flex items-center justify-center text-muted-gray hover:text-white transition-colors">
          <span className="material-symbols-outlined text-[24px]">timer</span>
        </button>
        <button className="w-12 h-12 flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-[24px] fill">analytics</span>
        </button>
        <button onClick={() => onNavigate('SETTINGS')} className="w-12 h-12 flex items-center justify-center text-muted-gray hover:text-white transition-colors">
          <span className="material-symbols-outlined text-[24px]">settings</span>
        </button>
        <button onClick={() => onNavigate('TIMER')} className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30 hover:scale-105 active:scale-95 transition-all">
          <span className="material-symbols-outlined text-[24px] fill">play_arrow</span>
        </button>
      </div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-white/20 rounded-full"></div>
    </div>
  );
};

export default StatisticsScreen;
