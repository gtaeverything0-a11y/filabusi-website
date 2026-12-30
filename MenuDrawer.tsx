import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Menu, Search, X } from 'lucide-react';
import { SCHOOL_ASSETS, SCHOOL_INFO, SEARCH_INDEX, TEACHERS } from '../data/schoolData';

interface MenuDrawerProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onNavigate: (href: string) => void;
  onOpenPortal: (portal: 'student' | 'parent' | 'teacher' | 'admin') => void;
  onOpenInquiry: (topic?: string) => void;
}

const NAV_LINKS = [
  { label: 'SCHOOL', href: '#about-narrative' },
  { label: 'LEARNING', href: '#values' },
  { label: 'E-LIBRARY', href: '#elibrary' },
  { label: 'PEOPLE', href: '#teachers' },
  { label: 'CAMPUS', href: '#nation' },
  { label: 'CALENDAR', href: '#notices' },
  { label: 'PORTALS & ADMIN', href: '#portals' },
  { label: 'CONTACT', href: '#choose' },
];

export function MenuDrawer({
  open,
  onToggle,
  onClose,
  onNavigate,
  onOpenPortal,
  onOpenInquiry,
}: MenuDrawerProps) {
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 90);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const sections = SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q),
    );
    const matchingTeachers = TEACHERS.filter(
      (t) => t.name.toLowerCase().includes(q) || t.role.toLowerCase().includes(q),
    ).map((t) => ({
      id: `t-${t.name}`,
      title: t.name,
      section: t.role,
      description: t.group,
      href: '#teachers',
    }));
    return [...sections, ...matchingTeachers].slice(0, 8);
  }, [query]);

  return (
    <>
      {/* Pinned square brand menu button matching the Dunham video */}
      <button
        type="button"
        onClick={onToggle}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        className={`fixed z-[70] w-14 h-14 sm:w-[60px] sm:h-[60px] bg-[#0B5A30] hover:bg-[#084424] text-white flex items-center justify-center shadow-lg transition-all duration-300 cursor-pointer ${
          scrolled ? 'top-6 sm:top-10 left-0' : 'top-5 sm:top-8 left-5 sm:left-10'
        }`}
      >
        {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Full-screen Dunham-style navigation overlay */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[65] bg-[#1F2321]/97 backdrop-blur-md text-white overflow-y-auto anim-menu-in"
        >
          <div className="min-h-screen max-w-[1320px] mx-auto px-6 sm:px-12 pt-28 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left column: Giant condensed links */}
            <nav aria-label="Full navigation" className="lg:col-span-7 flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate(link.href);
                  }}
                  style={{ animationDelay: `${idx * 40}ms` }}
                  className="group anim-hero-word text-left font-display text-[clamp(2.2rem,4.8vw,3.75rem)] leading-[1.06] font-bold tracking-tight uppercase text-white hover:text-[#EAC454] transition-colors flex items-center gap-4 py-1 cursor-pointer"
                >
                  <span className="text-[14px] font-sans font-medium text-[#D4A62A] tabular-nums w-6">
                    0{idx + 1}
                  </span>
                  <span>{link.label}</span>
                  <ArrowRight className="w-6 h-6 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#EAC454]" />
                </button>
              ))}
            </nav>

            {/* Right column: Crest, Live Search, Portals & Contact */}
            <div className="lg:col-span-5 space-y-7 lg:pt-2">
              <div className="flex items-center gap-4 pb-6 border-b border-white/15">
                <span className="w-16 h-16 bg-white p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src={SCHOOL_ASSETS.logo}
                    alt="Filabusi Government Primary School crest"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain scale-[1.06]"
                  />
                </span>
                <div>
                  <p className="font-display text-[25px] font-bold uppercase leading-none tracking-wide">
                    {SCHOOL_INFO.name}
                  </p>
                  <p className="mt-1.5 text-[12px] tracking-[0.16em] uppercase text-[#EAC454]">
                    {SCHOOL_INFO.tagline}
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="drawer-search"
                  className="block font-display text-[15px] tracking-[0.12em] uppercase text-[#BFC9C3] mb-2"
                >
                  Search Teachers, Subjects &amp; Pages
                </label>
                <div className="flex items-center gap-3 border-b border-white/35 focus-within:border-[#EAC454] pb-2.5">
                  <Search className="w-4 h-4 text-[#EAC454] shrink-0" aria-hidden="true" />
                  <input
                    id="drawer-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Try Moyo Odreck, ICT, Grade 5, Reading..."
                    className="w-full bg-transparent text-white placeholder:text-white/45 text-[15px] focus:outline-none"
                  />
                </div>
                {searchResults.length > 0 && (
                  <ul className="mt-3 space-y-1 max-h-48 overflow-y-auto">
                    {searchResults.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onNavigate(item.href);
                          }}
                          className="w-full text-left py-2 px-2 hover:bg-white/10 transition-colors flex items-center justify-between text-[14px] cursor-pointer"
                        >
                          <span className="font-medium text-white truncate pr-3">{item.title}</span>
                          <span className="text-[12px] text-[#EAC454] shrink-0">{item.section}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenPortal('student');
                  }}
                  className="py-2.5 px-3 border border-white/30 hover:border-[#EAC454] hover:text-[#EAC454] text-[12px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Student Portal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenPortal('parent');
                  }}
                  className="py-2.5 px-3 border border-white/30 hover:border-[#EAC454] hover:text-[#EAC454] text-[12px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Parent Portal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenPortal('teacher');
                  }}
                  className="py-2.5 px-3 border border-white/30 hover:border-[#EAC454] hover:text-[#EAC454] text-[12px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Teacher Profile
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenPortal('admin');
                  }}
                  className="py-2.5 px-3 border border-white/30 hover:border-[#EAC454] hover:text-[#EAC454] text-[12px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Admin CMS
                </button>
              </div>

              <div className="space-y-1 text-[13px] text-[#C8D3CD]">
                <p className="font-semibold text-white">
                  {SCHOOL_INFO.district} · {SCHOOL_INFO.boxAddress}
                </p>
                <p>
                  {SCHOOL_INFO.phone} · {SCHOOL_INFO.email}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenInquiry('Admissions & General Enquiry');
                }}
                className="px-7 py-3.5 bg-[#0B5A30] hover:bg-[#137843] text-white font-display text-[17px] font-bold tracking-[0.08em] uppercase transition-colors cursor-pointer"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
