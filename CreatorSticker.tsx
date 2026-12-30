import { type CSSProperties, useState } from 'react';
import { Code2, GraduationCap } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface CreatorStickerProps {
  variant?: 'intro' | 'light' | 'dark';
  align?: 'left' | 'center' | 'right';
  tilt?: 'left' | 'right';
  className?: string;
}

export function CreatorSticker({
  variant = 'light',
  align = 'center',
  tilt = 'left',
  className = '',
}: CreatorStickerProps) {
  const [peeled, setPeeled] = useState(false);
  const { ref, visible } = useScrollReveal<HTMLDivElement>(0.1);

  const isIntro = variant === 'intro';
  const isDark = variant === 'dark';

  const alignClass =
    align === 'left'
      ? 'justify-start'
      : align === 'right'
        ? 'justify-end'
        : 'justify-center';

  // Color tokens per surface
  const faceBg = isDark
    ? 'bg-[#F8F5EA] text-[#17211B] border-[#D4A62A]/70'
    : isIntro
      ? 'bg-[#FCF9EE] text-[#10291B] border-[#EAC454]'
      : 'bg-[#0B5A30] text-white border-[#D4A62A]';

  const labelColor = isDark
    ? 'text-[#0B5A30]'
    : isIntro
      ? 'text-[#0B5A30]'
      : 'text-[#EAC454]';

  const bodyColor = isDark
    ? 'text-[#2F3B34]'
    : isIntro
      ? 'text-[#26382E]'
      : 'text-[#DCE9E1]';

  const peelUnderside = isDark
    ? 'linear-gradient(135deg, #D9D2B8 0%, #FFFFFF 52%, #C9BF9D 100%)'
    : isIntro
      ? 'linear-gradient(135deg, #E6D8AD 0%, #FFFFFF 50%, #D9CA99 100%)'
      : 'linear-gradient(135deg, #D4A62A 0%, #F5DC8B 50%, #B88B18 100%)';

  const isVisible = isIntro ? true : visible;

  return (
    <div ref={ref} className={`flex ${alignClass} ${className}`}>
      <button
        type="button"
        onClick={() => setPeeled((prev) => !prev)}
        onMouseEnter={() => setPeeled(true)}
        onMouseLeave={() => setPeeled(false)}
        aria-label="Website created by Hillary Mpofu, former student of Filabusi Government Primary School and Software Engineer"
        aria-pressed={peeled}
        style={{ '--sticker-rot': tilt === 'left' ? '-1.8deg' : '1.8deg' } as CSSProperties}
        className={`sticker-wrap group relative text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EAC454] focus-visible:outline-offset-4 ${
          isIntro ? 'sticker-intro-enter' : `sticker-scroll-enter ${isVisible ? 'is-visible' : ''}`
        }`}
      >
        {/* Recessed surface shadow showing peeled space beneath the sticker */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 rounded-[4px] bg-black/30 transition-transform duration-500 ease-out ${
            peeled ? 'translate-x-1.5 translate-y-2.5 blur-[6px]' : 'translate-x-1 translate-y-1.5 blur-[3px]'
          }`}
        />

        {/* Hidden backing sheet peeking out when peeled */}
        <div
          aria-hidden="true"
          className={`absolute top-0 right-0 rounded-tr-[4px] transition-all duration-500 ease-out pointer-events-none flex items-start justify-end p-2 ${
            isDark || isIntro ? 'bg-[#0B5A30]' : 'bg-[#1D2420]'
          } ${peeled ? 'w-16 h-16 opacity-100' : 'w-9 h-9 opacity-90'}`}
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
          }}
        >
          <span className="font-display text-[9px] font-extrabold tracking-[0.12em] uppercase text-[#EAC454] rotate-45 translate-x-1 -translate-y-0.5 select-none">
            ALUM
          </span>
        </div>

        {/* Main sticker face with animated clipped top-right dog-ear */}
        <div
          className={`sticker-face relative overflow-hidden rounded-[3px] border-2 px-5 py-3.5 sm:px-6 sm:py-4 transition-all duration-500 ease-out ${faceBg} ${
            peeled ? 'sticker-face-peeled' : ''
          }`}
        >
          {/* Subtle paper grain sheen */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-[0.07]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 15% 20%, currentColor 0.6px, transparent 0.7px), radial-gradient(circle at 80% 70%, currentColor 0.6px, transparent 0.7px)',
              backgroundSize: '18px 18px',
            }}
          />

          <div className="relative z-10 pr-7">
            <div className={`flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] ${labelColor}`}>
              <Code2 className="w-3.5 h-3.5 shrink-0" />
              <span>Website Created By</span>
            </div>

            <p className="mt-0.5 font-display text-[22px] sm:text-[26px] font-extrabold uppercase leading-[1.02] tracking-[0.02em]">
              Hillary Mpofu
            </p>

            <p className={`mt-1 text-[11px] sm:text-[12px] leading-[1.4] max-w-[300px] ${bodyColor}`}>
              <span className="font-semibold">Software Engineer</span> · Former student of{' '}
              <span className="font-semibold">Filabusi Government Primary School</span>
            </p>

            <div className={`mt-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${labelColor}`}>
              <GraduationCap className="w-3.5 h-3.5 shrink-0" />
              <span>Proud Filabusi Alumnus</span>
            </div>
          </div>

          {/* Folded curled corner flap (the physical peeled sticker illusion) */}
          <span
            aria-hidden="true"
            className={`sticker-curl absolute top-0 right-0 pointer-events-none transition-all duration-500 ease-out ${
              peeled ? 'w-14 h-14' : 'w-8 h-8'
            }`}
            style={{
              background: peelUnderside,
              boxShadow: peeled
                ? '-6px 7px 14px rgba(0, 0, 0, 0.36)'
                : '-3px 4px 8px rgba(0, 0, 0, 0.28)',
              clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
            }}
          />
        </div>
      </button>
    </div>
  );
}
