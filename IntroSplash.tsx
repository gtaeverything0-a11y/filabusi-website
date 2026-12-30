import { useEffect, useState } from 'react';
import { SCHOOL_ASSETS, SCHOOL_INFO } from '../data/schoolData';
import { CreatorSticker } from './CreatorSticker';

interface IntroSplashProps {
  onComplete: () => void;
}

const TOTAL_INTRO_MS = 6400;

export function IntroSplash({ onComplete }: IntroSplashProps) {
  const [phase, setPhase] = useState<'playing' | 'exiting'>('playing');

  useEffect(() => {
    // Respect prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, TOTAL_INTRO_MS - 750);

    const doneTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      onComplete();
    }, TOTAL_INTRO_MS);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (phase === 'exiting') return;
    setPhase('exiting');
    window.setTimeout(() => {
      document.body.style.overflow = '';
      onComplete();
    }, 550);
  };

  return (
    <div
      role="region"
      aria-label="Filabusi Government Primary School intro"
      className={`fixed inset-0 z-[120] bg-[#08361E] text-white overflow-hidden transition-all duration-700 ease-out ${
        phase === 'exiting' ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Top quiet institutional header mirroring Sevenoaks intro bar */}
      <div className="intro-fade-in absolute top-0 left-0 right-0 h-[12%] min-h-[68px] px-6 sm:px-10 flex items-center justify-between">
        <span className="text-[11px] sm:text-[12px] font-medium tracking-[0.2em] uppercase text-[#C8D8CE] hidden sm:inline">
          {SCHOOL_INFO.district} · Since {SCHOOL_INFO.founded}
        </span>

        <div className="mx-auto sm:mx-0 flex items-center gap-3">
          <span className="w-8 h-8 bg-white p-0.5 flex items-center justify-center overflow-hidden">
            <img
              src={SCHOOL_ASSETS.logo}
              alt="Filabusi Government Primary School crest"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain scale-[1.06]"
            />
          </span>
          <span className="font-display text-[20px] sm:text-[23px] font-bold tracking-[0.14em] uppercase text-white whitespace-nowrap">
            FILABUSI GOVERNMENT
          </span>
        </div>

        <span className="text-[11px] sm:text-[12px] font-medium tracking-[0.2em] uppercase text-[#EAC454] hidden sm:inline">
          {SCHOOL_INFO.motto}
        </span>
      </div>

      {/* Top horizontal hairline drawing across from left -> right */}
      <div className="intro-line-draw absolute top-[12%] min-h-[1px] left-0 right-0 h-[1px] bg-white/40 origin-left" />

      {/* Center preview photo frame expanding gently behind the sweeping headline */}
      <div className="absolute inset-0 flex items-center justify-center px-6 sm:px-12 pointer-events-none">
        <div
          className={`intro-card-in relative w-full max-w-[780px] aspect-[16/9] overflow-hidden shadow-2xl border border-white/15 transition-transform duration-700 ${
            phase === 'exiting' ? 'scale-110' : 'scale-100'
          }`}
        >
          <img
            src={SCHOOL_ASSETS.sportsField}
            alt="Filabusi Government Primary School learners on the campus field"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#062916]/62" />
          <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end">
            <p className="font-display text-[clamp(1.2rem,2.4vw,1.9rem)] font-semibold uppercase tracking-[0.06em] text-white/85 leading-[1.15] max-w-md">
              &ldquo;Building strong foundations through quality education, discipline and
              teamwork.&rdquo;
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[#EAC454]">
              Matabeleland South · Zimbabwe
            </p>
          </div>
        </div>
      </div>

      {/* Iconic Sevenoaks-style single-line giant text sweeping horizontally right -> left */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 overflow-hidden py-4 pointer-events-none select-none"
      >
        <div className="intro-text-sweep inline-flex w-max items-baseline whitespace-nowrap will-change-transform">
          <span className="font-display text-[clamp(4.4rem,13vw,11.5rem)] leading-none uppercase tracking-[0.015em] text-white font-medium mr-4 sm:mr-6">
            EXPLORE
          </span>
          <span className="font-display text-[clamp(4.4rem,13vw,11.5rem)] leading-none uppercase tracking-[0.015em] text-white font-extrabold mr-4 sm:mr-6">
            FILABUSI GOVERNMENT
          </span>
          <span className="font-display text-[clamp(4.4rem,13vw,11.5rem)] leading-none uppercase tracking-[0.015em] text-white font-medium mr-4 sm:mr-6">
            WITH THE PEOPLE
          </span>
          <span className="font-display text-[clamp(4.4rem,13vw,11.5rem)] leading-none uppercase tracking-[0.015em] text-[#EAC454] font-extrabold">
            WHO KNOW IT BEST
          </span>
        </div>
      </div>

      {/* Peeled sticker accrediting website creator during the opening animation */}
      <div className="absolute bottom-[14.5%] left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-10 z-30 w-[calc(100%-2.5rem)] max-w-[360px]">
        <CreatorSticker variant="intro" align="center" tilt="right" className="sm:justify-end" />
      </div>

      {/* Bottom horizontal hairline + gold synced progress bar */}
      <div className="absolute bottom-[12%] left-0 right-0 h-[1px] bg-white/35 overflow-hidden">
        <div className="intro-progress-bar h-full w-full bg-[#EAC454] origin-left" />
      </div>

      {/* Bottom skip button */}
      <div className="intro-fade-in absolute bottom-0 left-0 right-0 h-[12%] min-h-[60px] px-6 sm:px-10 flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-[0.18em] text-[#B8CEC1]">
          {SCHOOL_INFO.curriculum}
        </span>

        <button
          type="button"
          onClick={handleSkip}
          className="px-4 py-2 border border-white/40 hover:border-[#EAC454] hover:text-[#EAC454] text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors cursor-pointer"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
