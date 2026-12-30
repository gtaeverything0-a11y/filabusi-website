import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, SCHOOL_ASSETS, SCHOOL_INFO, SUBJECTS } from '../data/schoolData';
import { useScrollProgress, useScrollReveal } from '../hooks/useScrollReveal';

interface NationAndExperienceProps {
  onOpenPortal: (portal: 'student' | 'parent' | 'teacher' | 'admin') => void;
}

type ExperienceKey =
  | 'academics'
  | 'reading'
  | 'ict'
  | 'sport'
  | 'enterprise'
  | 'community';

const EXPERIENCE_MODES: {
  id: ExperienceKey;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  target: string;
  leftImage: string;
  leftAlt: string;
  leftClass?: string;
  leftCaption: string;
  rightImage: string;
  rightAlt: string;
  rightClass?: string;
  rightCaption: string;
}[] = [
  {
    id: 'academics',
    label: 'Show Academics',
    eyebrow: 'EXPLORE',
    title: 'ACADEMICS',
    description: `${SCHOOL_INFO.curriculum} Supporting learners across Mathematics, English, Ndebele, Science & Technology, Social Science and PE & Arts.`,
    cta: 'OPEN E-LIBRARY',
    target: '#elibrary',
    leftImage: SCHOOL_ASSETS.classroom,
    leftAlt: 'Learners participating in class',
    leftCaption: 'Active Classrooms',
    rightImage: SCHOOL_ASSETS.readingOasis,
    rightAlt: 'The Reading Oasis library room',
    rightCaption: 'The Reading Oasis',
  },
  {
    id: 'reading',
    label: 'Show Reading',
    eyebrow: '01 / FOUNDATIONS',
    title: 'READING OASIS',
    description:
      'A dedicated reading space helping eliminate non-readers and build confident, expressive readers from ECD through Grade 7.',
    cta: 'EXPLORE LEARNING',
    target: '#values',
    leftImage: SCHOOL_ASSETS.readingOasis,
    leftAlt: 'Learners reading on woven mats',
    leftCaption: 'Storytime & Literacy',
    rightImage: SCHOOL_ASSETS.classroom,
    rightAlt: 'Grade 4 learners raising hands',
    rightCaption: 'Confident Readers',
  },
  {
    id: 'ict',
    label: 'Show ICT',
    eyebrow: '02 / DISCOVERY',
    title: 'ICT LAB',
    description:
      'Computer lessons, typing and printing guided by Cliford Mpofu and Mapudzi Fadzayi prepare learners for a digital world.',
    cta: 'MEET OUR TEACHERS',
    target: '#teachers',
    leftImage: SCHOOL_ASSETS.ictLab,
    leftAlt: 'Students typing in the ICT lab',
    leftClass: 'object-[50%_95%] scale-[1.28]',
    leftCaption: 'Computer Lab',
    rightImage: SCHOOL_ASSETS.classroom,
    rightAlt: 'Classroom instruction',
    rightCaption: 'Guided Practice',
  },
  {
    id: 'sport',
    label: 'Show Sport & Culture',
    eyebrow: '03 / EXPRESSION',
    title: 'SPORT & CULTURE',
    description:
      'Football, netball, athletics, traditional dance and choir across 08 active clubs help every learner find their voice.',
    cta: 'VIEW CALENDAR',
    target: '#notices',
    leftImage: SCHOOL_ASSETS.sportsField,
    leftAlt: 'Football and netball match on campus',
    leftCaption: 'Football & Netball',
    rightImage: SCHOOL_ASSETS.schoolChoir,
    rightAlt: 'School choir performing outdoors',
    rightClass: 'object-[62%_65%] scale-[1.1]',
    rightCaption: 'Choir & Dance',
  },
  {
    id: 'enterprise',
    label: 'Show Enterprise',
    eyebrow: 'PRACTICAL SKILLS',
    title: 'BROILER & GARDEN',
    description:
      'Our hands-on broiler project and school garden turn classroom ideas into useful everyday enterprise and agriculture skills.',
    cta: 'VIEW GALLERY',
    target: '#nation',
    leftImage: SCHOOL_ASSETS.enterprise,
    leftAlt: 'School garden and poultry enterprise',
    leftClass: 'object-[85%_78%] scale-[1.35]',
    leftCaption: 'Garden & Broiler Project',
    rightImage: SCHOOL_ASSETS.campusPhoto,
    rightAlt: 'Campus block BE2',
    rightCaption: 'Block BE2 · Campus',
  },
  {
    id: 'community',
    label: 'Show Community',
    eyebrow: 'SINCE 1949',
    title: 'FILABUSI FAMILY',
    description:
      '1,026 learners, 35 teaching staff, parents and partners across Insiza District working together as one caring school team.',
    cta: 'GET IN TOUCH',
    target: '#choose',
    leftImage: SCHOOL_ASSETS.schoolChoir,
    leftAlt: 'Community celebrating at school courtyard',
    leftClass: 'object-[62%_65%] scale-[1.1]',
    leftCaption: 'School Pride',
    rightImage: SCHOOL_ASSETS.flag,
    rightAlt: 'National Flag of Zimbabwe',
    rightCaption: 'Matabeleland South',
  },
];

export function NationAndExperience({ onOpenPortal }: NationAndExperienceProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [expKey, setExpKey] = useState<ExperienceKey>('academics');

  const { ref: nationRef, visible: nationVisible } = useScrollReveal<HTMLElement>(0.1);
  const { ref: crestMidRef, progress: crestMidProgress } = useScrollProgress<HTMLDivElement>();
  const { ref: expRef, visible: expVisible } = useScrollReveal<HTMLElement>(0.12);
  const { ref: libRef, visible: libVisible } = useScrollReveal<HTMLElement>(0.12);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((p) => (p === null ? null : (p + 1) % GALLERY_ITEMS.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((p) =>
          p === null ? null : (p - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;
  const activeMode = EXPERIENCE_MODES.find((m) => m.id === expKey) ?? EXPERIENCE_MODES[0];

  return (
    <>
      {/* WELCOME TO FILABUSI — Staggered Multi-Direction Photo Collage */}
      <section
        id="nation"
        ref={nationRef}
        aria-label="Around campus gallery"
        className="bg-white pt-16 sm:pt-24 pb-16 overflow-x-clip"
      >
        <div className="text-center px-5 mb-10 sm:mb-12">
          <p
            className={`font-display text-[22px] sm:text-[26px] font-bold uppercase text-[#2D3330] tracking-[0.06em] reveal-left ${
              nationVisible ? 'is-visible' : ''
            }`}
          >
            AROUND CAMPUS · SMALL MOMENTS, BIG MEMORIES
          </p>
          <h2
            style={{ transitionDelay: '110ms' }}
            className={`font-display text-[clamp(3rem,6.5vw,5.25rem)] font-extrabold uppercase text-[#0B5A30] leading-[0.88] mt-1 reveal-right ${
              nationVisible ? 'is-visible' : ''
            }`}
          >
            WELCOME TO FILABUSI
          </h2>
        </div>

        {/* Each tile enters sequentially from a different side */}
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 grid grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4">
          {GALLERY_ITEMS.slice(0, 6).map((item, idx) => {
            const spanClass =
              idx <= 1
                ? 'col-span-2 lg:col-span-4 aspect-[4/3]'
                : 'col-span-1 lg:col-span-4 aspect-[4/3]';
            const enterClass =
              idx === 0
                ? 'reveal-left'
                : idx === 1
                  ? 'reveal-down'
                  : idx === 2
                    ? 'reveal-right'
                    : idx === 3
                      ? 'reveal-left'
                      : idx === 4
                        ? 'reveal-up'
                        : 'reveal-right';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                style={{ transitionDelay: `${idx * 95}ms` }}
                className={`${spanClass} ${enterClass} ${
                  nationVisible ? 'is-visible' : ''
                } group relative overflow-hidden bg-[#2E3230] cursor-pointer text-left`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    item.imgClass ?? ''
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-transparent flex flex-col justify-end p-4 sm:p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#EAC454]">
                    {item.category}
                  </span>
                  <span className="font-display text-[20px] sm:text-[23px] font-bold uppercase tracking-wide text-white leading-none mt-0.5">
                    {item.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mid-page crest narrative drifting from right */}
        <div
          ref={crestMidRef}
          className="relative max-w-[700px] mx-auto px-5 sm:px-8 mt-24 mb-10 text-center"
        >
          <div className="flex justify-center mb-4">
            <img
              src={SCHOOL_ASSETS.logo}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              style={{ opacity: 0.1 + crestMidProgress * 0.25 }}
              className="w-24 h-24 object-contain scale-[1.06] grayscale transition-opacity duration-200"
            />
          </div>
          <p className="text-[16px] sm:text-[18px] leading-[1.85] text-[#2C3330]">
            From first reading steps in{' '}
            <strong className="font-semibold text-[#0B5A30]">The Reading Oasis</strong> to
            confident <strong className="font-semibold text-[#111914]">Grade 7 preparation</strong>,
            learners build skills through meaningful experiences—computer lessons, typing, printing,
            our broiler project, sport and traditional dance.
          </p>
        </div>
      </section>

      {/* EXPERIENCE FILABUSI — Matching Dunham video's filter button strip (frame 0:24) */}
      <section
        id="experience"
        ref={expRef}
        aria-label="Experience Filabusi"
        className="bg-white pt-10 pb-20 sm:pb-24 overflow-x-clip"
      >
        <div className="text-center px-5 mb-7">
          <p
            className={`font-display text-[22px] sm:text-[26px] font-bold uppercase text-[#2D3330] tracking-[0.06em] reveal-right ${
              expVisible ? 'is-visible' : ''
            }`}
          >
            EXPERIENCE
          </p>
          <h2
            style={{ transitionDelay: '90ms' }}
            className={`font-display text-[clamp(3rem,6.5vw,5.25rem)] font-extrabold uppercase text-[#0B5A30] leading-[0.88] mt-1 reveal-left ${
              expVisible ? 'is-visible' : ''
            }`}
          >
            FILABUSI
          </h2>
        </div>

        {/* Exact horizontal SHOW [AREA] button strip from video 0:24 */}
        <div
          style={{ transitionDelay: '160ms' }}
          className={`max-w-[1440px] mx-auto px-3 sm:px-6 mb-7 flex flex-wrap justify-center gap-2 reveal-up ${
            expVisible ? 'is-visible' : ''
          }`}
        >
          {EXPERIENCE_MODES.map((m) => {
            const isSelected = m.id === expKey;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setExpKey(m.id)}
                className={`px-4 py-2 font-display text-[14px] sm:text-[15px] font-bold uppercase tracking-[0.06em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#2B302D] text-white border-[#2B302D]'
                    : 'bg-white text-[#2B302D] border-[#C9D2CD] hover:border-[#0B5A30] hover:text-[#0B5A30]'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        {/* 3-Part Bento Grid sweeping in from LEFT, POP, and RIGHT */}
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4">
          <div
            style={{ transitionDelay: '120ms' }}
            className={`md:col-span-3 group relative min-h-[260px] md:min-h-[340px] overflow-hidden bg-[#2E3230] reveal-left ${
              expVisible ? 'is-visible' : ''
            }`}
          >
            <img
              key={`exp-l-${activeMode.id}`}
              src={activeMode.leftImage}
              alt={activeMode.leftAlt}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover anim-slide-left ${activeMode.leftClass ?? ''}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-transparent p-5 flex items-end">
              <span className="font-display text-[22px] font-bold uppercase text-white leading-none">
                {activeMode.leftCaption}
              </span>
            </div>
          </div>

          <div
            style={{ transitionDelay: '220ms' }}
            className={`md:col-span-6 bg-[#0B5A30] text-white p-8 sm:p-12 flex flex-col items-center justify-center text-center min-h-[290px] sm:min-h-[340px] reveal-pop ${
              expVisible ? 'is-visible' : ''
            }`}
          >
            <div key={`exp-c-${activeMode.id}`} className="anim-hero-fade flex flex-col items-center">
              <p className="font-display text-[22px] sm:text-[26px] font-bold uppercase tracking-[0.08em] text-[#EAC454]">
                {activeMode.eyebrow}
              </p>
              <h3 className="font-display text-[clamp(3rem,5.5vw,4.5rem)] font-extrabold uppercase leading-[0.9] mt-1">
                {activeMode.title}
              </h3>
              <p className="mt-4 text-[14px] sm:text-[15px] text-white/90 max-w-md leading-[1.6]">
                {activeMode.description}
              </p>
              <a
                href={activeMode.target}
                className="mt-7 px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-[#0B5A30] font-display text-[17px] font-bold tracking-[0.08em] uppercase transition-colors"
              >
                {activeMode.cta}
              </a>
            </div>
          </div>

          <div
            style={{ transitionDelay: '160ms' }}
            className={`md:col-span-3 group relative min-h-[260px] md:min-h-[340px] overflow-hidden bg-[#2E3230] reveal-right ${
              expVisible ? 'is-visible' : ''
            }`}
          >
            <img
              key={`exp-r-${activeMode.id}`}
              src={activeMode.rightImage}
              alt={activeMode.rightAlt}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover anim-slide-right ${activeMode.rightClass ?? ''}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-transparent p-5 flex items-end">
              <span className="font-display text-[22px] font-bold uppercase text-white leading-none">
                {activeMode.rightCaption}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* DIGITAL LEARNING / SUBJECT E-LIBRARY */}
      <section
        id="elibrary"
        ref={libRef}
        aria-labelledby="elibrary-heading"
        className="bg-[#F5F6F4] border-t border-[#E4EAE6] py-20 sm:py-24 overflow-x-clip"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className={`reveal-left ${libVisible ? 'is-visible' : ''}`}>
              <p className="font-display text-[16px] font-bold uppercase tracking-[0.14em] text-[#997310]">
                DIGITAL LEARNING
              </p>
              <h2
                id="elibrary-heading"
                className="font-display text-[clamp(2.8rem,5.2vw,4.25rem)] font-extrabold uppercase text-[#0B5A30] leading-[0.9] mt-1"
              >
                SUBJECT LIBRARY
              </h2>
              <p className="mt-3 text-[15px] text-[#434E48]">
                Learning materials organized by subject across the Heritage Based Curriculum.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenPortal('student')}
              style={{ transitionDelay: '120ms' }}
              className={`px-6 py-3 bg-[#0B5A30] hover:bg-[#084424] text-white font-display text-[16px] font-bold uppercase tracking-[0.07em] self-start md:self-auto transition-colors cursor-pointer reveal-right ${
                libVisible ? 'is-visible' : ''
              }`}
            >
              OPEN LEARNER PORTAL ↗
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SUBJECTS.map((subj, idx) => {
              const sideClass =
                idx % 3 === 0 ? 'reveal-left' : idx % 3 === 1 ? 'reveal-pop' : 'reveal-right';
              return (
                <div
                  key={subj.id}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  className={`bg-white border border-[#DCE3DE] p-7 flex flex-col justify-between hover:border-[#0B5A30] transition-colors ${sideClass} ${
                    libVisible ? 'is-visible' : ''
                  }`}
                >
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B5A30]">
                      SUBJECT · {subj.gradeRange}
                    </p>
                    <h3 className="mt-2 font-display text-[28px] font-extrabold uppercase text-[#1D2420] leading-none">
                      {subj.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.65] text-[#4A554F]">
                      {subj.description}
                    </p>
                  </div>
                  <p className="mt-6 pt-4 border-t border-[#ECEFEC] text-[12px] text-[#66706B]">
                    {subj.status}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-[95] bg-[#181C1A]/95 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="max-w-4xl w-full bg-white shadow-2xl overflow-hidden anim-hero-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E3E7E4]">
              <div>
                <p className="text-[12px] uppercase tracking-[0.14em] text-[#0B5A30] font-semibold">
                  {activePhoto.category} · {lightboxIndex + 1} / {GALLERY_ITEMS.length}
                </p>
                <h3 className="font-display text-[26px] font-bold uppercase text-[#1D2220] leading-none mt-0.5">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo preview"
                className="w-10 h-10 flex items-center justify-center text-[#1D2220] hover:bg-[#F2F4F2] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#1E2320] flex items-center justify-center p-2 sm:p-4 max-h-[65vh] overflow-hidden">
              <div className="max-h-[58vh] w-full overflow-hidden flex items-center justify-center">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  className={`max-h-[58vh] w-auto object-contain ${
                    activePhoto.imgClass ? activePhoto.imgClass : ''
                  }`}
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 text-[#0B5A30] border border-[#0B5A30] hover:bg-[#0B5A30] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 text-[#0B5A30] border border-[#0B5A30] hover:bg-[#0B5A30] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <p className="px-5 py-4 text-[14px] text-[#3F4843] border-t border-[#E3E7E4]">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
