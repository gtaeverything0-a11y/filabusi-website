import { SCHOOL_ASSETS, SCHOOL_INFO, SCHOOL_STATS } from '../data/schoolData';
import { useScrollProgress, useScrollReveal } from '../hooks/useScrollReveal';
import { CreatorSticker } from './CreatorSticker';

export function CrestRevealSection() {
  const { ref: crestRef, progress } = useScrollProgress<HTMLDivElement>();
  const { ref: headlineRef, visible: headlineVisible } = useScrollReveal<HTMLHeadingElement>(0.2);
  const { ref: textRef, visible: textVisible } = useScrollReveal<HTMLDivElement>(0.18);
  const { ref: statsRef, visible: statsVisible } = useScrollReveal<HTMLDivElement>(0.15);

  const fillOpacity = 0.08 + progress * 0.92;
  const clipTop = Math.round((1 - progress) * 100);

  return (
    <section
      id="about-narrative"
      aria-labelledby="motto-heading"
      className="bg-white py-24 sm:py-32 overflow-x-clip"
    >
      {/* Part 1: Scroll-linked FS Crest Reveal + Opposing Side-Sliding Headlines */}
      <div
        ref={crestRef}
        className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col items-center text-center"
      >
        <div className="relative w-32 h-32 sm:w-40 sm:h-40 mb-8">
          <img
            src={SCHOOL_ASSETS.logo}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-contain scale-[1.06] opacity-10 grayscale"
          />
          <img
            src={SCHOOL_ASSETS.logo}
            alt="Filabusi Government Primary School official crest"
            referrerPolicy="no-referrer"
            style={{
              clipPath: `inset(${clipTop}% 0 0 0)`,
              opacity: fillOpacity,
              transition: 'opacity 120ms linear',
            }}
            className="absolute inset-0 w-full h-full object-contain scale-[1.06]"
          />
        </div>

        <h2
          id="motto-heading"
          ref={headlineRef}
          className="uppercase leading-[0.95] font-display w-full"
        >
          <span
            className={`block text-[clamp(3rem,6.5vw,5rem)] font-extrabold text-[#0B5A30] tracking-[-0.01em] reveal-left ${
              headlineVisible ? 'is-visible' : ''
            }`}
          >
            EDUCATION IS POWER
          </span>
          <span
            style={{ transitionDelay: '130ms' }}
            className={`block text-[clamp(1.25rem,2.6vw,2rem)] font-bold text-[#2D3330] tracking-[0.06em] my-2 reveal-pop ${
              headlineVisible ? 'is-visible' : ''
            }`}
          >
            {SCHOOL_INFO.name.toUpperCase()} · SINCE {SCHOOL_INFO.founded}
          </span>
          <span
            style={{ transitionDelay: '240ms' }}
            className={`block text-[clamp(2.5rem,5.5vw,4.35rem)] font-extrabold text-[#0B5A30] tracking-[-0.01em] reveal-right ${
              headlineVisible ? 'is-visible' : ''
            }`}
          >
            MORE THAN A CLASSROOM
          </span>
        </h2>
      </div>

      {/* Part 2: Editorial narrative gliding in */}
      <div
        ref={textRef}
        className="max-w-[740px] mx-auto px-5 sm:px-8 mt-16 sm:mt-20 text-center"
      >
        <p
          className={`text-[16px] sm:text-[18px] leading-[1.85] text-[#2C3330] reveal-right ${
            textVisible ? 'is-visible' : ''
          }`}
        >
          <strong className="font-semibold text-[#111914]">{SCHOOL_INFO.name}</strong> serves
          families in Filabusi, Insiza District, Matabeleland South Province. Our approach combines{' '}
          <strong className="font-semibold text-[#0B5A30]">literacy and numeracy</strong> with{' '}
          <strong className="font-semibold text-[#0B5A30]">
            creativity, practical projects, sport and character
          </strong>
          . Teachers, learners, parents and community partners work as one school team, creating the
          confidence young people need to ask questions, take responsibility and{' '}
          <strong className="font-semibold text-[#0B5A30]">lead with care</strong>.
        </p>

        {/* Stats flying in one by one from alternating sides */}
        <div
          ref={statsRef}
          className="mt-14 pt-10 border-t border-[#E2E7E4] grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {SCHOOL_STATS.map((stat, idx) => {
            const animClass =
              idx === 0
                ? 'reveal-left'
                : idx === 1
                  ? 'reveal-up'
                  : idx === 2
                    ? 'reveal-down'
                    : 'reveal-right';
            return (
              <div
                key={stat.id}
                style={{ transitionDelay: `${idx * 110}ms` }}
                className={`text-center ${animClass} ${statsVisible ? 'is-visible' : ''}`}
              >
                <p className="font-display text-[44px] sm:text-[52px] font-extrabold leading-none text-[#0B5A30] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-2 font-display text-[17px] font-bold uppercase tracking-wide text-[#1D2420]">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-[12px] text-[#66706B]">{stat.note}</p>
              </div>
            );
          })}
        </div>

        {/* 3 Core Commitments gliding in sequentially from left/bottom/right */}
        <div className="mt-10 pt-8 border-t border-[#E2E7E4] grid grid-cols-1 sm:grid-cols-3 gap-4 text-[13px] font-medium text-[#2F3733]">
          <p
            style={{ transitionDelay: '180ms' }}
            className={`reveal-left ${statsVisible ? 'is-visible' : ''}`}
          >
            <span className="font-bold text-[#0B5A30] mr-1.5 tabular-nums">01</span>
            Inclusive, caring learning environment
          </p>
          <p
            style={{ transitionDelay: '300ms' }}
            className={`reveal-up ${statsVisible ? 'is-visible' : ''}`}
          >
            <span className="font-bold text-[#0B5A30] mr-1.5 tabular-nums">02</span>
            Practical ICT, reading &amp; enterprise
          </p>
          <p
            style={{ transitionDelay: '420ms' }}
            className={`reveal-right ${statsVisible ? 'is-visible' : ''}`}
          >
            <span className="font-bold text-[#0B5A30] mr-1.5 tabular-nums">03</span>
            Strong parent &amp; community partnership
          </p>
        </div>

        {/* Peeled alumnus creator sticker */}
        <div className="mt-12">
          <CreatorSticker variant="light" align="center" tilt="left" />
        </div>
      </div>
    </section>
  );
}
