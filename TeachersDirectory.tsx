import { useState } from 'react';
import { TEACHERS, type TeacherProfile } from '../data/schoolData';
import { useScrollReveal } from '../hooks/useScrollReveal';

type GroupFilter = 'All' | TeacherProfile['group'];

const GROUPS: GroupFilter[] = [
  'All',
  'Leadership',
  'ECD',
  'Infants (1–3)',
  'Juniors (4–7)',
  'Specialist & Admin',
];

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

export function TeachersDirectory() {
  const [group, setGroup] = useState<GroupFilter>('All');
  const { ref, visible } = useScrollReveal<HTMLElement>(0.1);

  const visibleTeachers = group === 'All' ? TEACHERS : TEACHERS.filter((t) => t.group === group);

  return (
    <section
      id="teachers"
      ref={ref}
      aria-labelledby="teachers-heading"
      className="bg-[#F5F6F4] border-t border-[#E4EAE6] py-20 sm:py-24 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className={`reveal-left ${visible ? 'is-visible' : ''}`}>
            <p className="font-display text-[16px] font-bold uppercase tracking-[0.14em] text-[#997310]">
              OUR PEOPLE · {TEACHERS.length} FEATURED STAFF
            </p>
            <h2
              id="teachers-heading"
              className="font-display text-[clamp(2.8rem,5.5vw,4.5rem)] font-extrabold uppercase text-[#0B5A30] leading-[0.9] mt-1"
            >
              MEET OUR TEACHERS
            </h2>
            <p className="mt-3 text-[15px] text-[#434E48] max-w-xl">
              Dedicated teachers and school leadership help every learner grow from ECD through
              Grade 7.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter staff directory"
            style={{ transitionDelay: '140ms' }}
            className={`flex flex-wrap gap-1.5 reveal-right ${visible ? 'is-visible' : ''}`}
          >
            {GROUPS.map((g) => {
              const active = g === group;
              return (
                <button
                  key={g}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setGroup(g)}
                  className={`px-3.5 py-2 text-[12px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0B5A30] text-white'
                      : 'bg-white border border-[#D7DFDA] text-[#35413B] hover:border-[#0B5A30] hover:text-[#0B5A30]'
                  }`}
                >
                  {g === 'All' ? `All (${TEACHERS.length})` : g}
                </button>
              );
            })}
          </div>
        </div>

        {/* Teacher cards fly in one by one from alternating left, bottom, right */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {visibleTeachers.map((teacher, idx) => {
            const isLeader = teacher.group === 'Leadership';
            const sideClass =
              idx % 4 === 0
                ? 'reveal-left'
                : idx % 4 === 3
                  ? 'reveal-right'
                  : idx % 2 === 0
                    ? 'reveal-up'
                    : 'reveal-pop';
            const delay = Math.min(idx * 45, 720);

            return (
              <div
                key={`${group}-${teacher.name}-${teacher.role}`}
                style={{ transitionDelay: `${delay}ms` }}
                className={`p-4 flex items-center gap-4 border ${sideClass} ${
                  visible ? 'is-visible' : ''
                } ${
                  isLeader
                    ? 'bg-[#0B5A30] text-white border-[#0B5A30]'
                    : 'bg-white text-[#1D2420] border-[#E0E6E2] hover:border-[#0B5A30]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-11 h-11 flex items-center justify-center font-display text-[19px] font-extrabold shrink-0 ${
                    isLeader
                      ? 'bg-[#D4A62A] text-[#111E16]'
                      : 'bg-[#F0F4F1] text-[#0B5A30] border border-[#D8E1DB]'
                  }`}
                >
                  {getInitials(teacher.name)}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[20px] font-bold uppercase leading-tight truncate">
                    {teacher.name}
                  </p>
                  <p
                    className={`text-[12px] mt-0.5 truncate ${
                      isLeader ? 'text-[#EAC454]' : 'text-[#5A665F]'
                    }`}
                  >
                    {teacher.role}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
