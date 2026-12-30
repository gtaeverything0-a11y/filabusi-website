import { useEffect, useState } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';

// Target school opening date: 12 January 2027 at 00:00 local time
const OPENING_TARGET_MS = new Date(2027, 0, 12, 0, 0, 0).getTime();

interface TimeLeft {
  isOpen: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const diff = OPENING_TARGET_MS - Date.now();
  if (diff <= 0) {
    return { isOpen: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { isOpen: false, days, hours, minutes, seconds };
}

function pad(n: number) {
  return String(n).padStart(2, '0');
}

export function OpeningCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      aria-label="School opening countdown"
      className="bg-[#0B5A30] text-white border-y border-[#147944] py-10 sm:py-12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        {timeLeft.isOpen ? (
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div>
              <p className="font-display text-[14px] font-bold uppercase tracking-[0.2em] text-[#EAC454]">
                12 JANUARY 2027 · {SCHOOL_INFO.district.toUpperCase()}
              </p>
              <h2 className="mt-1 font-display text-[clamp(2.5rem,5vw,4rem)] font-extrabold uppercase leading-none text-white">
                SCHOOLS ARE OPEN
              </h2>
            </div>
            <p className="text-[15px] text-white/90 max-w-md leading-[1.6]">
              Welcome back to {SCHOOL_INFO.name}. Wishing every learner, teacher, and family a
              successful term ahead.
            </p>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <p className="font-display text-[14px] font-bold uppercase tracking-[0.2em] text-[#EAC454]">
                COUNTDOWN TO REOPENING · 12 JANUARY 2027
              </p>
              <h2 className="mt-1 font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold uppercase leading-none text-white">
                SCHOOLS OPEN IN
              </h2>
            </div>

            <div
              className="grid grid-cols-4 gap-3 sm:gap-5 w-full max-w-lg lg:w-auto"
              role="timer"
              aria-live="off"
            >
              {[
                { label: 'Days', value: pad(timeLeft.days) },
                { label: 'Hours', value: pad(timeLeft.hours) },
                { label: 'Minutes', value: pad(timeLeft.minutes) },
                { label: 'Seconds', value: pad(timeLeft.seconds) },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="bg-[#073E21] border border-white/15 px-3 sm:px-6 py-4 text-center min-w-[72px] sm:min-w-[96px]"
                >
                  <p className="font-display text-[36px] sm:text-[50px] font-extrabold leading-none text-[#EAC454] tabular-nums">
                    {unit.value}
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">
                    {unit.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
