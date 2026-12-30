import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  NOTICE_SLIDES,
  SCHOOL_ASSETS,
  SCHOOL_INFO,
  SCHOOL_STATS,
} from '../data/schoolData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CreatorSticker } from './CreatorSticker';

interface NoticesAndChooseProps {
  onOpenInquiry: (topic?: string) => void;
  onNavigate: (href: string) => void;
}

export function NoticesAndChoose({ onOpenInquiry, onNavigate }: NoticesAndChooseProps) {
  const [noticeIdx, setNoticeIdx] = useState(0);
  const [dir, setDir] = useState<'next' | 'prev'>('next');
  const [expanded, setExpanded] = useState(false);

  const { ref: noticeRef, visible: noticeVisible } = useScrollReveal<HTMLElement>(0.15);
  const { ref: chooseRef, visible: chooseVisible } = useScrollReveal<HTMLElement>(0.15);

  const notice = NOTICE_SLIDES[noticeIdx];
  const slideAnim = dir === 'next' ? 'anim-slide-right' : 'anim-slide-left';

  const handleNext = () => {
    setDir('next');
    setExpanded(false);
    setNoticeIdx((prev) => (prev + 1) % NOTICE_SLIDES.length);
  };

  const handlePrev = () => {
    setDir('prev');
    setExpanded(false);
    setNoticeIdx((prev) => (prev - 1 + NOTICE_SLIDES.length) % NOTICE_SLIDES.length);
  };

  return (
    <>
      {/* School Calendar / Events Slider with 3-way side entrances */}
      <section
        id="notices"
        ref={noticeRef}
        aria-label="School calendar and events"
        className="bg-white py-20 sm:py-28 border-t border-[#ECEFEC] overflow-x-clip"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Arrows glide from LEFT */}
          <div
            style={{ transitionDelay: '60ms' }}
            className={`lg:col-span-3 flex items-center lg:justify-center gap-4 order-3 lg:order-1 reveal-left ${
              noticeVisible ? 'is-visible' : ''
            }`}
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous calendar item"
              className="w-14 h-14 rounded-full border-2 border-[#0B5A30] text-[#0B5A30] hover:bg-[#0B5A30] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next calendar item"
              className="w-14 h-14 rounded-full border-2 border-[#0B5A30] text-[#0B5A30] hover:bg-[#0B5A30] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Center: Photo pops up */}
          <div
            style={{ transitionDelay: '180ms' }}
            className={`lg:col-span-4 flex justify-center order-1 lg:order-2 reveal-pop ${
              noticeVisible ? 'is-visible' : ''
            }`}
          >
            <div
              key={`n-img-${notice.id}`}
              className={`${slideAnim} w-full max-w-[380px] aspect-[4/3] bg-[#242826] overflow-hidden shadow-lg border-b-4 border-[#0B5A30]`}
            >
              <img
                src={notice.image}
                alt={notice.imageAlt}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${notice.imgClass}`}
              />
            </div>
          </div>

          {/* Right: Calendar text glides from RIGHT */}
          <div
            style={{ transitionDelay: '140ms' }}
            className={`lg:col-span-5 lg:pl-6 max-w-lg order-2 lg:order-3 reveal-right ${
              noticeVisible ? 'is-visible' : ''
            }`}
          >
            <div key={`n-copy-${notice.id}`} className={slideAnim}>
              <p className="font-display text-[17px] font-bold tracking-[0.14em] uppercase text-[#0B5A30] tabular-nums">
                {notice.dateLabel} · {notice.category}
              </p>
              <h2 className="mt-1 font-display text-[38px] sm:text-[44px] font-extrabold uppercase leading-[0.98] text-[#1D2220]">
                {notice.title}
              </h2>
              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.8] text-[#353E39]">
                {notice.quote}
              </p>
              {expanded && (
                <p className="mt-3 text-[14px] leading-[1.7] text-[#55605A] border-t border-[#E4EAE6] pt-3">
                  {notice.detail}
                </p>
              )}
              <p className="mt-4 text-[13px] italic text-[#66706B]">— {notice.attribution}</p>

              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-7 px-7 py-3.5 bg-[#0B5A30] hover:bg-[#084424] text-white font-display text-[17px] font-bold tracking-[0.07em] uppercase transition-colors cursor-pointer"
              >
                {expanded ? 'SHOW LESS' : 'DISCOVER MORE'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CHOOSE FILABUSI Split Action Band with dramatic left/pop/right sweep */}
      <section
        id="choose"
        ref={chooseRef}
        aria-label="Contact Filabusi Government Primary School"
        className="bg-white pt-16 sm:pt-24 pb-24 border-t border-[#ECEFEC] overflow-x-clip"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left: Giant CHOOSE FILABUSI + buttons sweep in from LEFT */}
          <div className={`lg:col-span-4 reveal-left ${chooseVisible ? 'is-visible' : ''}`}>
            <h2 className="font-display text-[clamp(3.2rem,5.5vw,4.9rem)] font-extrabold uppercase leading-[0.88] text-[#0B5A30]">
              <span className="text-[#2D3330] font-bold text-[0.65em] block mb-1">CHOOSE</span>
              FILABUSI
            </h2>

            <div className="mt-8 flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={() => onOpenInquiry('Admissions & Enrolment')}
                style={{ transitionDelay: '120ms' }}
                className={`w-full max-w-[260px] px-7 py-3.5 bg-[#0B5A30] hover:bg-[#084424] text-white font-display text-[17px] font-bold tracking-[0.08em] uppercase text-center transition-colors cursor-pointer reveal-left ${
                  chooseVisible ? 'is-visible' : ''
                }`}
              >
                PLAN A VISIT
              </button>
              <button
                type="button"
                onClick={() => onOpenInquiry('General Inquiry')}
                style={{ transitionDelay: '220ms' }}
                className={`w-full max-w-[260px] px-7 py-3.5 bg-[#0B5A30] hover:bg-[#084424] text-white font-display text-[17px] font-bold tracking-[0.08em] uppercase text-center transition-colors cursor-pointer reveal-left ${
                  chooseVisible ? 'is-visible' : ''
                }`}
              >
                SEND AN ENQUIRY
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#nation')}
                style={{ transitionDelay: '320ms' }}
                className={`w-full max-w-[260px] px-7 py-3.5 bg-[#0B5A30] hover:bg-[#084424] text-white font-display text-[17px] font-bold tracking-[0.08em] uppercase text-center transition-colors cursor-pointer reveal-left ${
                  chooseVisible ? 'is-visible' : ''
                }`}
              >
                VIEW SCHOOL GALLERY
              </button>
            </div>
          </div>

          {/* Center: Framed Crest + Live Real Stats pop in */}
          <div
            style={{ transitionDelay: '180ms' }}
            className={`lg:col-span-4 flex flex-col items-center reveal-pop ${
              chooseVisible ? 'is-visible' : ''
            }`}
          >
            <div className="w-full max-w-[360px] bg-[#F5F7F5] border border-[#DFE5E1] p-8 flex flex-col items-center text-center">
              <div className="w-32 h-32 bg-white p-3.5 border border-[#D4DCD7] shadow-sm overflow-hidden">
                <img
                  src={SCHOOL_ASSETS.logo}
                  alt="Filabusi Government Primary School emblem"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain scale-[1.06]"
                />
              </div>

              <div className="mt-6 w-full grid grid-cols-2 gap-4 pt-6 border-t border-[#D9E0DC]">
                {SCHOOL_STATS.map((stat) => (
                  <div key={stat.id} className="text-center">
                    <p className="font-display text-[30px] font-extrabold text-[#0B5A30] leading-none tabular-nums">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[12px] font-semibold text-[#2B322E]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <CreatorSticker variant="light" align="center" tilt="right" />
            </div>
          </div>

          {/* Right: Real Contact Info sweeps in from RIGHT */}
          <div
            style={{ transitionDelay: '160ms' }}
            className={`lg:col-span-4 lg:pl-6 reveal-right ${
              chooseVisible ? 'is-visible' : ''
            }`}
          >
            <p className="font-display text-[28px] font-extrabold uppercase leading-[1.05] text-[#1D2420]">
              Let&apos;s make a learner&apos;s next chapter count.
            </p>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#454F4A]">
              For admissions, dates and general enquiries, contact the school office directly.
            </p>
            <div className="mt-6 pt-5 border-t border-[#E4EAE6] space-y-2 text-[14px] text-[#28312C]">
              <p>
                <span className="font-semibold text-[#0B5A30]">Location:</span>{' '}
                {SCHOOL_INFO.district}, Matabeleland South
              </p>
              <p>
                <span className="font-semibold text-[#0B5A30]">Postal:</span>{' '}
                {SCHOOL_INFO.boxAddress}
              </p>
              <p>
                <span className="font-semibold text-[#0B5A30]">Phone:</span>{' '}
                <a href={`tel:${SCHOOL_INFO.phone}`} className="hover:underline tabular-nums">
                  {SCHOOL_INFO.phone}
                </a>
              </p>
              <p>
                <span className="font-semibold text-[#0B5A30]">Email:</span>{' '}
                <a href={`mailto:${SCHOOL_INFO.email}`} className="hover:underline break-all">
                  {SCHOOL_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
