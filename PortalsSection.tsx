import { ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export type PortalKey = 'student' | 'parent' | 'teacher' | 'admin';

interface PortalsSectionProps {
  onOpenPortal: (portal: PortalKey) => void;
}

export function PortalsSection({ onOpenPortal }: PortalsSectionProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.12);

  return (
    <section
      id="portals"
      ref={ref}
      aria-labelledby="portals-heading"
      className="bg-[#303432] text-white py-20 sm:py-24 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        <div className={`max-w-2xl mb-12 reveal-left ${visible ? 'is-visible' : ''}`}>
          <p className="font-display text-[15px] font-bold uppercase tracking-[0.16em] text-[#EAC454]">
            SECURE SPACES
          </p>
          <h2
            id="portals-heading"
            className="font-display text-[clamp(2.8rem,5.2vw,4.4rem)] font-extrabold uppercase leading-[0.9] mt-1"
          >
            ONE SCHOOL. CONNECTED COMMUNITY.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#D2DCD6]">
            Public stories stay public. Personal records belong behind role-based access for
            learners, parents, teachers and school leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            style={{ transitionDelay: '60ms' }}
            className={`bg-[#232725] border border-white/12 p-7 flex flex-col justify-between hover:border-[#EAC454] transition-colors reveal-left ${
              visible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAC454]">
                Learners
              </p>
              <h3 className="mt-2 font-display text-[28px] font-extrabold uppercase leading-none">
                Student Portal
              </h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#CBD6D0]">
                View your student record, results, attendance, notices and register individually or
                via class CSV upload.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenPortal('student')}
              className="mt-7 inline-flex items-center justify-between w-full px-4 py-3 bg-[#0B5A30] hover:bg-[#137843] text-white font-display text-[16px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Student Sign In
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div
            style={{ transitionDelay: '160ms' }}
            className={`bg-[#232725] border border-white/12 p-7 flex flex-col justify-between hover:border-[#EAC454] transition-colors reveal-down ${
              visible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAC454]">
                Parents &amp; Guardians
              </p>
              <h3 className="mt-2 font-display text-[28px] font-extrabold uppercase leading-none">
                Parent Portal
              </h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#CBD6D0]">
                View linked children&apos;s records, grades, enrollment status and updates from one
                parent account.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenPortal('parent')}
              className="mt-7 inline-flex items-center justify-between w-full px-4 py-3 bg-[#0B5A30] hover:bg-[#137843] text-white font-display text-[16px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Parent Sign In
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div
            style={{ transitionDelay: '260ms' }}
            className={`bg-[#232725] border border-white/12 p-7 flex flex-col justify-between hover:border-[#EAC454] transition-colors reveal-up ${
              visible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAC454]">
                Educators
              </p>
              <h3 className="mt-2 font-display text-[28px] font-extrabold uppercase leading-none">
                Teacher Profile
              </h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#CBD6D0]">
                Save your teaching grade, open the correct class list and keep your teacher access
                accurate.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenPortal('teacher')}
              className="mt-7 inline-flex items-center justify-between w-full px-4 py-3 bg-[#0B5A30] hover:bg-[#137843] text-white font-display text-[16px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Teacher Access
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div
            style={{ transitionDelay: '360ms' }}
            className={`bg-[#0B5A30] border border-[#147944] p-7 flex flex-col justify-between hover:border-[#EAC454] transition-colors reveal-right ${
              visible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAC454]">
                School Leadership
              </p>
              <h3 className="mt-2 font-display text-[28px] font-extrabold uppercase leading-none">
                Admin CMS
              </h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-white/90">
                Approve pending student registrations, manage records, edit results and publish
                school news.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenPortal('admin')}
              className="mt-7 inline-flex items-center justify-between w-full px-4 py-3 bg-[#D4A62A] hover:bg-[#E2B538] text-[#111E16] font-display text-[16px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Open Admin Dashboard
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
