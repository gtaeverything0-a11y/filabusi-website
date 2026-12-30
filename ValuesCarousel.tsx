import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SCHOOL_ASSETS, VALUES_SLIDES } from '../data/schoolData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ValuesCarouselProps {
  onNavigate: (href: string) => void;
}

export function ValuesCarousel({ onNavigate }: ValuesCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const { ref, visible } = useScrollReveal<HTMLElement>(0.16);

  const slide = VALUES_SLIDES[index];
  const slideAnim = direction === 'next' ? 'anim-slide-right' : 'anim-slide-left';

  const handleNext = () => {
    setDirection('next');
    setIndex((prev) => (prev + 1) % VALUES_SLIDES.length);
  };

  const handlePrev = () => {
    setDirection('prev');
    setIndex((prev) => (prev - 1 + VALUES_SLIDES.length) % VALUES_SLIDES.length);
  };

  return (
    <section
      id="values"
      ref={ref}
      aria-label="How we learn and what Filabusi stands for"
      className="bg-white py-16 sm:py-24 border-t border-[#ECEFEC] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left column glides in from the FAR LEFT */}
        <div
          style={{ transitionDelay: '80ms' }}
          className={`lg:col-span-4 flex flex-col items-start lg:pr-6 order-2 lg:order-1 reveal-left ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="w-full max-w-[260px] aspect-[4/3] bg-[#F2F4F2] overflow-hidden mb-7 hidden sm:block">
            <img
              src={SCHOOL_ASSETS.campusPhoto}
              alt="Filabusi Government Primary School brick classroom block BE2"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-left"
            />
          </div>

          <div key={`val-copy-${slide.id}`} className={slideAnim}>
            <p className="font-display text-[14px] font-bold tracking-[0.16em] uppercase text-[#997310] mb-2">
              {slide.eyebrow}
            </p>
            <p className="text-[15px] sm:text-[16px] leading-[1.75] text-[#2F3733] max-w-sm">
              {slide.description}
            </p>
            <button
              type="button"
              onClick={() => onNavigate(slide.ctaHref)}
              className="mt-7 px-7 py-3.5 bg-[#0B5A30] hover:bg-[#084424] text-white font-display text-[17px] font-bold tracking-[0.07em] uppercase transition-colors cursor-pointer"
            >
              {slide.ctaLabel}
            </button>
          </div>
        </div>

        {/* Center column pops up from below */}
        <div
          style={{ transitionDelay: '180ms' }}
          className={`lg:col-span-4 flex flex-col items-center order-1 lg:order-2 reveal-pop ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div
            key={`val-panel-${slide.id}`}
            style={{ backgroundColor: slide.bgTone }}
            className={`${slideAnim} w-full max-w-[390px] aspect-[4/5] p-6 flex flex-col justify-between items-center relative overflow-hidden transition-colors duration-500 shadow-lg`}
          >
            <span className="self-start font-display text-[14px] tracking-[0.18em] uppercase text-white/80 tabular-nums">
              0{index + 1} / 0{VALUES_SLIDES.length}
            </span>

            <div className="w-full aspect-[4/3] overflow-hidden shadow-xl border-2 border-white/25 bg-[#1B211E]">
              <img
                src={slide.image}
                alt={slide.imageAlt}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${slide.imgClass}`}
              />
            </div>

            <span className="font-display text-[22px] tracking-[0.16em] uppercase text-white/95 font-bold">
              {slide.accentWord}
            </span>
          </div>

          <p
            key={`val-title-${slide.id}`}
            className={`${slideAnim} mt-4 font-display text-[clamp(2.35rem,4.2vw,3.5rem)] font-extrabold leading-none uppercase text-[#0B5A30] tracking-[-0.01em] text-center`}
          >
            {slide.title}
          </p>
        </div>

        {/* Right column glides in from the FAR RIGHT */}
        <div
          style={{ transitionDelay: '140ms' }}
          className={`lg:col-span-4 flex flex-col items-start lg:items-center text-left lg:text-center order-3 reveal-right ${
            visible ? 'is-visible' : ''
          }`}
        >
          <p className="font-display text-[24px] sm:text-[30px] font-bold uppercase text-[#2B302D] leading-none">
            SPACES FOR
          </p>
          <h2 className="font-display text-[clamp(3.2rem,5.5vw,4.75rem)] font-extrabold uppercase text-[#0B5A30] leading-[0.9] mt-1">
            CURIOSITY
          </h2>

          <p className="mt-4 text-[14px] text-[#56605A] max-w-xs leading-[1.6]">
            Kindness, discipline, academic excellence, positive conduct and community spirit.
          </p>

          <div className="mt-7 flex items-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous learning space"
              className="w-14 h-14 rounded-full border-2 border-[#0B5A30] text-[#0B5A30] hover:bg-[#0B5A30] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next learning space"
              className="w-14 h-14 rounded-full border-2 border-[#0B5A30] text-[#0B5A30] hover:bg-[#0B5A30] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
