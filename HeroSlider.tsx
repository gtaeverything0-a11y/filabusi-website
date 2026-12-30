import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { HERO_SLIDES, SCHOOL_ASSETS, SCHOOL_INFO } from '../data/schoolData';

interface HeroSliderProps {
  onNavigate: (href: string) => void;
  onOpenPortal: (portal: 'student' | 'parent' | 'teacher' | 'admin') => void;
}

const SLIDE_COUNT = HERO_SLIDES.length;

export function HeroSlider({ onNavigate, onOpenPortal }: HeroSliderProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const totalScrollable = track.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) {
        setProgress(0);
        setActive(0);
        return;
      }

      const scrolled = Math.min(totalScrollable, Math.max(0, -rect.top));
      const ratio = scrolled / totalScrollable;
      setProgress(ratio);

      const nextIndex = Math.min(SLIDE_COUNT - 1, Math.floor(ratio * SLIDE_COUNT * 0.9999));
      setActive((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const jumpToSlide = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const totalScrollable = track.offsetHeight - window.innerHeight;
    const segmentSize = totalScrollable / SLIDE_COUNT;
    const targetY =
      trackTop +
      Math.min(totalScrollable, idx * segmentSize + (idx === 0 ? 0 : segmentSize * 0.25));
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={trackRef}
      aria-label="Featured highlights"
      style={{ height: `${SLIDE_COUNT * 100}vh` }}
      className="relative w-full bg-[#313533]"
    >
      {/* Sticky full-viewport stage: layered slides cross-fade & glide horizontally like dunhamschool.org */}
      <div className="sticky top-0 h-[100svh] w-full bg-[#313533] text-white overflow-hidden flex flex-col justify-between">
        {/* Ambient backdrop */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <img
            src={SCHOOL_ASSETS.campusPhoto}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-[0.14] grayscale contrast-125 anim-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#2A2E2C]/94 via-[#333735]/86 to-[#14271D]/92" />
        </div>

        {/* Top Brand Wordmark right next to the pinned green square menu button */}
        <div className="relative z-30 w-full px-5 sm:px-10 pt-5 sm:pt-8">
          <div className="pl-[72px] sm:pl-[82px] h-14 sm:h-[60px] flex items-center justify-between gap-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                jumpToSlide(0);
              }}
              className="font-display text-[30px] sm:text-[42px] font-extrabold tracking-[0.02em] leading-none uppercase text-white hover:text-[#EAC454] transition-colors whitespace-nowrap shrink-0"
            >
              {SCHOOL_INFO.shortName}
            </a>

            <div className="hidden md:flex items-center gap-6">
              <span className="text-[12px] tracking-[0.18em] uppercase text-[#C9D2CD] font-medium whitespace-nowrap">
                {SCHOOL_INFO.district} · Since {SCHOOL_INFO.founded}
              </span>
              <button
                type="button"
                onClick={() => onOpenPortal('student')}
                className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#EAC454] border-b border-[#EAC454]/60 hover:border-[#EAC454] pb-0.5 whitespace-nowrap cursor-pointer"
              >
                Portal ↗
              </button>
            </div>
          </div>
        </div>

        {/* Main 3-Zone Hero Composition with layered side-sliding transitions */}
        <div className="relative z-20 flex-1 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pt-6 pb-8 lg:pb-0 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end lg:min-h-[75vh]">
            {/* Left vertical pagination rail (1, 2, 3, 4 driven by scroll) */}
            <div className="lg:col-span-1 flex lg:flex-col items-center lg:items-start justify-center gap-4 lg:gap-5 order-3 lg:order-1 lg:self-center pb-2 lg:pb-12 z-30">
              {HERO_SLIDES.map((s, idx) => {
                const isCurrent = idx === active;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => jumpToSlide(idx)}
                    aria-label={`Jump to slide ${s.id}: ${s.leadWord}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`font-display text-[20px] sm:text-[22px] font-bold w-11 h-11 flex items-center justify-center transition-all duration-300 cursor-pointer tabular-nums ${
                      isCurrent
                        ? 'border-2 border-white text-white bg-white/10 scale-105'
                        : 'border-2 border-transparent text-[#D4A62A] hover:text-white'
                    }`}
                  >
                    {s.id}
                  </button>
                );
              })}
            </div>

            {/* Layered Center Media + Bottom-Left Giant Word (true cross-fade + horizontal glide) */}
            <div className="lg:col-span-6 relative order-1 lg:order-2 min-h-[300px] sm:min-h-[410px] lg:min-h-[72vh]">
              {HERO_SLIDES.map((s, idx) => {
                const isActive = idx === active;
                const isPast = idx < active;
                const mediaTransform = isActive
                  ? 'translate3d(0, 0, 0) scale(1)'
                  : isPast
                    ? 'translate3d(-70px, 0, 0) scale(0.95)'
                    : 'translate3d(70px, 0, 0) scale(1.04)';
                const wordTransform = isActive
                  ? 'translate3d(0, 0, 0)'
                  : isPast
                    ? 'translate3d(-110px, 0, 0)'
                    : 'translate3d(110px, 0, 0)';

                return (
                  <div
                    key={s.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 flex flex-col justify-end items-center transition-opacity duration-700 ease-out ${
                      isActive ? 'opacity-100 z-20 pointer-events-auto' : 'opacity-0 z-10 pointer-events-none'
                    }`}
                  >
                    <div
                      style={{
                        transform: mediaTransform,
                        transition: 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                      className="w-full max-w-[540px] mb-5 lg:mb-12"
                    >
                      <div className="mx-auto w-full aspect-[4/3] bg-[#1C211E] overflow-hidden shadow-2xl border-b-4 border-[#0B5A30]">
                        <img
                          src={s.image}
                          alt={s.imageAlt}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${s.imgClass}`}
                        />
                      </div>
                      <p className="mt-2.5 text-center lg:text-right text-[11px] uppercase tracking-[0.18em] text-[#C8D3CD]">
                        {s.caption}
                      </p>
                    </div>

                    <div
                      style={{
                        transform: wordTransform,
                        transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                      className="lg:absolute lg:bottom-8 lg:-left-10 z-30 flex flex-wrap items-end justify-center lg:justify-start gap-x-3 sm:gap-x-4 pointer-events-none select-none"
                    >
                      <span className="font-display text-[20px] sm:text-[26px] lg:text-[30px] font-bold leading-[0.95] uppercase text-white text-right max-w-[140px] sm:max-w-[165px] pb-1 drop-shadow-[0_4px_12px_rgba(0,0,0,0.75)]">
                        {s.leadSmall}
                      </span>
                      <span className="font-display text-[clamp(3.6rem,9vw,6.9rem)] font-extrabold leading-[0.82] uppercase tracking-[-0.02em] text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
                        {s.leadWord}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Layered Right Editorial Copy sweeping from the right side */}
            <div className="lg:col-span-5 relative order-2 lg:order-3 lg:self-center min-h-[230px] sm:min-h-[260px] lg:min-h-[320px] max-w-lg mx-auto lg:mx-0 lg:pl-6 w-full">
              {HERO_SLIDES.map((s, idx) => {
                const isActive = idx === active;
                const isPast = idx < active;
                const copyTransform = isActive
                  ? 'translate3d(0, 0, 0)'
                  : isPast
                    ? 'translate3d(-60px, -18px, 0)'
                    : 'translate3d(90px, 0, 0)';

                return (
                  <div
                    key={`copy-${s.id}`}
                    aria-hidden={!isActive}
                    style={{
                      transform: copyTransform,
                      transition:
                        'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s ease-out',
                    }}
                    className={`absolute inset-0 flex flex-col justify-center text-left ${
                      isActive
                        ? 'opacity-100 z-20 pointer-events-auto'
                        : 'opacity-0 z-10 pointer-events-none'
                    }`}
                  >
                    <h2 className="font-display text-[24px] sm:text-[30px] lg:text-[35px] leading-[1.06] font-bold uppercase text-white tracking-[0.01em]">
                      {s.headline}
                    </h2>

                    <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.7] text-[#E2E8E4]">
                      {s.body}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigate(s.ctaHref)}
                        className="px-7 py-3.5 bg-[#0B5A30] hover:bg-[#137843] text-white font-display text-[17px] font-bold tracking-[0.07em] uppercase transition-colors cursor-pointer"
                      >
                        {s.ctaLabel}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenPortal('student')}
                        className="py-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/90 hover:text-[#EAC454] border-b border-white/40 hover:border-[#EAC454] transition-colors cursor-pointer"
                      >
                        Open Learner Portal ↗
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom scroll progress indicator driven strictly by user scroll position */}
        <div className="relative z-30 w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#C8D3CD]">
            <span className="tabular-nums">
              0{active + 1} / 0{SLIDE_COUNT}
            </span>
            <button
              type="button"
              onClick={() =>
                active < SLIDE_COUNT - 1
                  ? jumpToSlide(active + 1)
                  : onNavigate('#about-narrative')
              }
              className="inline-flex items-center gap-1.5 text-[#EAC454] hover:text-white transition-colors cursor-pointer"
            >
              <span>{active < SLIDE_COUNT - 1 ? 'Scroll for next' : 'Scroll to continue'}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="w-full h-[3px] bg-white/10">
            <div
              className="h-full bg-[#D4A62A] transition-transform duration-100 ease-out origin-left"
              style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
