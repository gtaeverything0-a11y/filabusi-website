import { Mail, Play, Share2 } from 'lucide-react';
import { SCHOOL_ASSETS, SCHOOL_INFO } from '../data/schoolData';
import { CreatorSticker } from './CreatorSticker';

interface DarkFooterProps {
  onNavigate: (href: string) => void;
  onOpenInquiry: (topic?: string) => void;
}

export function DarkFooter({ onNavigate, onOpenInquiry }: DarkFooterProps) {
  return (
    <footer className="bg-[#343836] text-white border-t-4 border-[#0B5A30] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          {/* Left focal crest & circular white social buttons (0:27-0:30 in video) */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <div className="w-32 h-32 bg-white p-3.5 shadow-2xl border-b-4 border-[#D4A62A] overflow-hidden">
              <img
                src={SCHOOL_ASSETS.logo}
                alt="Filabusi Government Primary School crest"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain scale-[1.06]"
              />
            </div>

            <p className="mt-5 font-display text-[28px] font-extrabold uppercase leading-none tracking-wide text-white">
              {SCHOOL_INFO.shortName}
            </p>
            <p className="mt-1 text-[12px] tracking-[0.16em] uppercase text-[#EAC454]">
              &ldquo;{SCHOOL_INFO.motto}&rdquo;
            </p>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenInquiry('General Inquiry')}
                aria-label="Facebook link"
                className="w-9 h-9 rounded-full border border-white/60 text-white hover:bg-white hover:text-[#212423] flex items-center justify-center text-[13px] font-bold transition-colors cursor-pointer"
              >
                f
              </button>
              <button
                type="button"
                onClick={() => onOpenInquiry('General Inquiry')}
                aria-label="Instagram link"
                className="w-9 h-9 rounded-full border border-white/60 text-white hover:bg-white hover:text-[#212423] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenInquiry('General Inquiry')}
                aria-label="YouTube link"
                className="w-9 h-9 rounded-full border border-white/60 text-white hover:bg-white hover:text-[#212423] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenInquiry('General Inquiry')}
                aria-label="Email school"
                className="w-9 h-9 rounded-full border border-white/60 text-white hover:bg-white hover:text-[#212423] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Middle multi-column directory mirroring Dunham footer */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-display text-[17px] font-bold uppercase tracking-[0.08em] text-[#EAC454] mb-4">
                EXPLORE
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#DCE2DF]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#home')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#about-narrative')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    About Our School
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#values')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    School Values
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#voices')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Our Staff
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-[17px] font-bold uppercase tracking-[0.08em] text-[#EAC454] mb-4">
                SCHOOL LIFE
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#DCE2DF]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#experience')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Academics
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#elibrary')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    E-Library
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#teachers')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Our Teachers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#portals')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Portals &amp; Admin
                  </button>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-[17px] font-bold uppercase tracking-[0.08em] text-[#EAC454] mb-4">
                CONTACT
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#DCE2DF]">
                <li>{SCHOOL_INFO.district}</li>
                <li>{SCHOOL_INFO.boxAddress}</li>
                <li>
                  <a href={`tel:${SCHOOL_INFO.phone}`} className="hover:text-white tabular-nums">
                    {SCHOOL_INFO.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SCHOOL_INFO.email}`} className="hover:text-white break-all">
                    {SCHOOL_INFO.email}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('General Inquiry')}
                    className="text-[#EAC454] hover:underline font-medium cursor-pointer"
                  >
                    Send an Enquiry
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Heritage / Zimbabwe Flag Accreditation block (mirrors SAIS logo in video!) */}
          <div className="lg:col-span-3 flex flex-col lg:items-end text-left lg:text-right">
            <p className="font-display text-[14px] font-bold uppercase tracking-[0.14em] text-[#C8D3CD] mb-3">
              PROUDLY SERVING
            </p>
            <div className="w-40 aspect-[16/10] overflow-hidden border border-white/25 shadow-lg">
              <img
                src={SCHOOL_ASSETS.flag}
                alt="National Flag of Zimbabwe"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-[12px] text-[#C8D3CD] leading-[1.5]">
              Insiza District
              <br />
              Matabeleland South, Zimbabwe
            </p>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-6 text-[12px] text-[#B8C2BD]">
          <div className="space-y-1">
            <p>
              &copy; {new Date().getFullYear()} {SCHOOL_INFO.name}. All rights reserved.
            </p>
            <p>{SCHOOL_INFO.tagline}</p>
          </div>

          <CreatorSticker variant="dark" align="right" tilt="left" />
        </div>
      </div>
    </footer>
  );
}
