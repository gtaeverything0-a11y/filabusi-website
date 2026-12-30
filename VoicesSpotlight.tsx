import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { SPOTLIGHT_ITEMS } from '../data/schoolData';

interface VoicesSpotlightProps {
  onNavigate: (href: string) => void;
}

const SLIDE_COUNT = SPOTLIGHT_ITEMS.length;

export function VoicesSpotlight({ onNavigate }: VoicesSpotlightProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const [index, setIndex] = useState(0);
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
        setIndex(0);
        return;
      }

      const scrolled = Math.min(totalScrollable, Math.max(0, -rect.top));
      const ratio = scrolled / totalScrollable;
      setProgress(ratio);

      const nextIndex = Math.min(SLIDE_COUNT - 1, Math.floor(ratio * SLIDE_COUNT * 0.9999));
      setIndex((prev) => (prev === nextIndex ? prev : nextIndex));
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

  const jumpToSlide = (targetIdx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(SLIDE_COUNT - 1, targetIdx));
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const totalScrollable = track.offsetHeight - window.innerHeight;
    const segmentSize = totalScrollable / SLIDE_COUNT;
    const targetY =
      trackTop +
      Math.min(
        totalScrollable,
        clamped * segmentSize + (clamped === 0 ? 0 : segmentSize * 0.25),
      );
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleNext = () => {
    if (index < SLIDE_COUNT - 1) {
      jumpToSlide(index + 1);
    } else {
      jumpToSlide(0);
    }
  };

  const handlePrev = () => {
    if (index > 0) {
      jumpToSlide(index - 1);
    } else {
      jumpToSlide(SLIDE_COUNT - 1);
    }
  };

  return (
    <section
      id="voices"
      ref={trackRef}
      aria-label="Meet Filabusi Leadership and Teachers"
      style={{ height: `${SLIDE_COUNT * 95}vh` }}
      className="relative w-full bg-white border-t border-[#ECEFEC]"
    >
      {/* Sticky full-viewport stage: steps through all spotlighted teachers as you scroll */}
      <div className="sticky top-0 min-h-[100svh] h-[100svh] w-full bg-white overflow-hidden flex flex-col justify-between">
        <div className="flex-1 max-w-[1440px] w-full mx-auto px-5 sm:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left: MEET [NAME] + circular arrow buttons (kept intact & synced with scroll!) */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-center text-left lg:text-center">
            <div className="relative w-full min-h-[115px] sm:min-h-[145px] flex items-center lg:justify-center">
              {SPOTLIGHT_ITEMS.map((item, idx) => {
                const isActive = idx === index;
                const isPast = idx < index;
                const transform = isActive
                  ? 'translate3d(0, 0, 0)'
                  : isPast
                    ? 'translate3d(-70px, 0, 0)'
                    : 'translate3d(70px, 0, 0)';
                return (
                  <div
                    key={`head-${item.id}`}
                    aria-hidden={!isActive}
                    style={{
                      transform,
                      transition:
                        'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease-out',
                    }}
                    className={`absolute inset-x-0 ${
                      isActive ? 'opacity-100 z-20' : 'opacity-0 z-10 pointer-events-none'
                    }`}
                  >
                    <p className="font-display text-[24px] sm:text-[30px] font-bold uppercase text-[#2B302D] leading-none">
                      {item.eyebrow}
                    </p>
                    <h2 className="font-display text-[clamp(2.8rem,5vw,4.4rem)] font-extrabold uppercase text-[#0B5A30] leading-[0.88] mt-1">
                      {item.name}
                    </h2>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous teacher spotlight"
                className="w-14 h-14 rounded-full border-2 border-[#0B5A30] text-[#0B5A30] hover:bg-[#0B5A30] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next teacher spotlight"
                className="w-14 h-14 rounded-full border-2 border-[#0B5A30] text-[#0B5A30] hover:bg-[#0B5A30] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Compact slide selector dots/numbers showing progress through all spotlights */}
            <div className="mt-5 flex items-center gap-2.5">
              {SPOTLIGHT_ITEMS.map((item, idx) => (
                <button
                  key={`dot-${item.id}`}
                  type="button"
                  onClick={() => jumpToSlide(idx)}
                  aria-label={`Jump to ${item.name}`}
                  className={`font-display text-[14px] font-bold w-8 h-8 border transition-colors cursor-pointer tabular-nums ${
                    idx === index
                      ? 'bg-[#0B5A30] border-[#0B5A30] text-white'
                      : 'border-[#CFD8D2] text-[#4E5B54] hover:border-[#0B5A30] hover:text-[#0B5A30]'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Center: Dark charcoal spotlight frame cross-fading smoothly */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-full max-w-[360px] sm:max-w-[390px] aspect-[4/4.6] bg-[#303432] overflow-hidden shadow-xl flex flex-col items-center justify-center p-6">
              <div className="relative w-full flex-1 flex items-center justify-center">
                {SPOTLIGHT_ITEMS.map((item, idx) => {
                  const isActive = idx === index;
                  const isPast = idx < index;
                  const transform = isActive
                    ? 'translate3d(0, 0, 0) scale(1)'
                    : isPast
                      ? 'translate3d(-60px, 0, 0) scale(0.94)'
                      : 'translate3d(60px, 0, 0) scale(1.04)';

                  return (
                    <div
                      key={`media-${item.id}`}
                      aria-hidden={!isActive}
                      style={{
                        transform,
                        transition:
                          'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease-out',
                      }}
                      className={`absolute inset-0 flex items-center justify-center ${
                        isActive ? 'opacity-100 z-20' : 'opacity-0 z-10 pointer-events-none'
                      }`}
                    >
                      {item.isCrest ? (
                        <div className="w-48 h-48 sm:w-56 sm:h-56 bg-white p-5 shadow-2xl border-4 border-[#0B5A30] flex items-center justify-center overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full ${item.imgClass}`}
                          />
                        </div>
                      ) : (
                        <div className="w-full aspect-[4/3] overflow-hidden shadow-2xl border-b-4 border-[#D4A62A] bg-[#1C211E]">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover ${item.imgClass}`}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 w-full text-center border-t border-white/15 relative z-30">
                <p className="font-display text-[19px] sm:text-[22px] tracking-[0.06em] uppercase font-bold text-white leading-none">
                  <span className="text-[#C7D2CC] font-semibold mr-2">THE PEOPLE OF</span>
                  <span className="text-[28px] sm:text-[32px] font-extrabold">FILABUSI</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right: Role, bio & CTA cross-fading smoothly from the right */}
          <div className="lg:col-span-4 lg:pl-6 max-w-md w-full">
            <div className="relative min-h-[210px] sm:min-h-[230px]">
              {SPOTLIGHT_ITEMS.map((item, idx) => {
                const isActive = idx === index;
                const isPast = idx < index;
                const transform = isActive
                  ? 'translate3d(0, 0, 0)'
                  : isPast
                    ? 'translate3d(-60px, 0, 0)'
                    : 'translate3d(80px, 0, 0)';

                return (
                  <div
                    key={`copy-${item.id}`}
                    aria-hidden={!isActive}
                    style={{
                      transform,
                      transition:
                        'transform 0.78s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease-out',
                    }}
                    className={`absolute inset-0 flex flex-col justify-center ${
                      isActive
                        ? 'opacity-100 z-20 pointer-events-auto'
                        : 'opacity-0 z-10 pointer-events-none'
                    }`}
                  >
                    <p className="text-[14px] font-semibold text-[#111914] leading-[1.5]">
                      {item.role}
                    </p>
                    <p className="mt-4 text-[15px] leading-[1.75] text-[#434D48]">{item.bio}</p>

                    <button
                      type="button"
                      onClick={() => onNavigate(item.ctaHref)}
                      className="mt-7 self-start px-7 py-3.5 bg-[#0B5A30] hover:bg-[#084424] text-white font-display text-[17px] font-bold tracking-[0.07em] uppercase transition-colors cursor-pointer"
                    >
                      {item.ctaLabel}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom scroll progress cue */}
        <div className="w-full">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#5B6760]">
            <span className="tabular-nums">
              0{index + 1} / 0{SLIDE_COUNT} · {SPOTLIGHT_ITEMS[index].name}
            </span>
            <button
              type="button"
              onClick={() =>
                index < SLIDE_COUNT - 1 ? jumpToSlide(index + 1) : onNavigate('#teachers')
              }
              className="inline-flex items-center gap-1.5 text-[#0B5A30] font-semibold hover:text-[#073E21] transition-colors cursor-pointer"
            >
              <span>{index < SLIDE_COUNT - 1 ? 'Scroll for next' : 'View all 27 teachers'}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="w-full h-[3px] bg-[#E3E8E5]">
            <div
              className="h-full bg-[#0B5A30] transition-transform duration-100 ease-out origin-left"
              style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
