import React from 'react';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  return (
    <div className="relative w-full max-w-[430px] min-h-screen flex flex-col px-8 pt-14 pb-12 overflow-hidden bg-background-dark mx-auto">
      <div className="flex justify-between items-center mb-12 px-2">
        <span className="text-sm font-semibold tracking-tight">9:41</span>
        <div className="flex items-center space-x-1.5">
          <span className="material-symbols-outlined !text-[18px]">signal_cellular_alt</span>
          <span className="material-symbols-outlined !text-[18px]">wifi</span>
          <span className="material-symbols-outlined !text-[18px]">battery_full</span>
        </div>
      </div>

      <div className="mb-14">
        <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mb-8">
          <span className="material-symbols-outlined !text-[32px] text-white fill">bolt</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">Setup Your<br/>Focus Space</h1>
        <p className="text-white/50 text-lg leading-relaxed max-w-[280px]">We need a few permissions to help you stay productive.</p>
      </div>

      <div className="space-y-4 flex-1">
        <div className="bg-charcoal border border-white/5 p-5 flex items-center justify-between rounded-ios">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary !text-[22px]">notifications</span>
            </div>
            <div>
              <h3 className="font-semibold text-white">Notifications</h3>
              <p className="text-[11px] text-white/30 uppercase tracking-widest font-bold">Alerts & Sounds</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
            <span className="material-symbols-outlined text-primary !text-[18px] fill">check_circle</span>
            <span className="text-[13px] font-bold text-primary">Activated</span>
          </div>
        </div>

        <div className="bg-charcoal border border-white/5 p-5 flex items-center justify-between rounded-ios">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
              <span className="material-symbols-outlined text-white/60 !text-[22px]">do_not_disturb_on</span>
            </div>
            <div>
              <h3 className="font-semibold text-white">Focus Mode</h3>
              <p className="text-[11px] text-white/30 uppercase tracking-widest font-bold">Block Distractions</p>
            </div>
          </div>
          <button className="bg-white text-black px-4 py-2 rounded-full text-[13px] font-bold hover:bg-white/90 active:scale-95 transition-all">
            Grant Access
          </button>
        </div>

        <div className="bg-charcoal border border-white/5 p-5 flex items-center justify-between rounded-ios">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
              <span className="material-symbols-outlined text-white/60 !text-[22px]">vibration</span>
            </div>
            <div>
              <h3 className="font-semibold text-white">Haptics</h3>
              <p className="text-[11px] text-white/30 uppercase tracking-widest font-bold">Tactile Feedback</p>
            </div>
          </div>
          <button className="bg-white text-black px-4 py-2 rounded-full text-[13px] font-bold hover:bg-white/90 active:scale-95 transition-all">
            Grant Access
          </button>
        </div>
      </div>

      <div className="mt-auto">
        <button
          onClick={onComplete}
          className="w-full bg-primary h-[72px] rounded-[36px] flex items-center justify-center text-white font-bold text-lg premium-shadow active:scale-[0.98] transition-all"
        >
          Continue
        </button>
        <div className="mt-10 flex justify-center">
          <div className="w-32 h-1.5 bg-white/10 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingScreen;
