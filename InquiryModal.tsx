import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface InquiryModalProps {
  open: boolean;
  initialTopic: string;
  onClose: () => void;
}

const TOPICS = [
  'General Inquiry',
  'Admissions & Enrolment',
  'Academics & Programmes',
  'Student Life & Activities',
  'Staff & Administration',
  'Events & Announcements',
];

export function InquiryModal({ open, initialTopic, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [reach, setReach] = useState('');
  const [topic, setTopic] = useState(initialTopic || 'General Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setTopic(initialTopic || 'General Inquiry');
    setError('');
    setSubmitted(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, initialTopic, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    const r = reach.trim();
    const m = message.trim();

    if (!n || !r || !m) {
      setError('Please complete your name, email or phone number, and message.');
      return;
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r);
    const isPhone = /^[+\d\s()-]{7,}$/.test(r);
    if (!isEmail && !isPhone) {
      setError('Please enter a valid email address or phone number.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Send an inquiry"
      className="fixed inset-0 z-[95] bg-[#1C211E]/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white border-t-4 border-[#0B5A30] shadow-2xl p-7 sm:p-9 max-h-[90vh] overflow-y-auto anim-hero-fade"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E6EBE8]">
          <div>
            <p className="font-display text-[14px] font-bold uppercase tracking-[0.14em] text-[#0B5A30]">
              {SCHOOL_INFO.shortName}
            </p>
            <h3 className="font-display text-[32px] font-extrabold uppercase leading-none text-[#1D2220] mt-1">
              Get In Touch
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry form"
            className="w-9 h-9 flex items-center justify-center text-[#3B423E] hover:bg-[#F2F4F2] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="w-12 h-12 text-[#0B5A30] mx-auto" aria-hidden="true" />
            <h4 className="mt-4 font-display text-[28px] font-extrabold uppercase text-[#1D2220]">
              Inquiry Recorded
            </h4>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#3F4843]">
              Thank you, <strong>{name}</strong>. Your inquiry regarding{' '}
              <strong>{topic}</strong> has been saved locally in this preview. Direct delivery will
              be active once the official school email address is added.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 px-7 py-3 bg-[#0B5A30] hover:bg-[#084424] text-white font-display text-[16px] font-bold uppercase tracking-[0.08em] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {error && (
              <div
                role="alert"
                className="px-4 py-3 bg-[#FDF3F2] border border-[#E8C5C1] text-[#8A241A] text-[13px]"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inq-name"
                  className="block text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A322E] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="inq-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 text-[14px] border border-[#CFD8D2] focus:border-[#0B5A30] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-reach"
                  className="block text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A322E] mb-1.5"
                >
                  Email or Phone
                </label>
                <input
                  id="inq-reach"
                  type="text"
                  value={reach}
                  onChange={(e) => setReach(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 text-[14px] border border-[#CFD8D2] focus:border-[#0B5A30] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="inq-topic"
                className="block text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A322E] mb-1.5"
              >
                Topic
              </label>
              <select
                id="inq-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 text-[14px] border border-[#CFD8D2] bg-white focus:border-[#0B5A30] focus:outline-none"
              >
                {TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="inq-msg"
                className="block text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A322E] mb-1.5"
              >
                Message
              </label>
              <textarea
                id="inq-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message for Filabusi Government Primary School..."
                className="w-full px-3.5 py-2.5 text-[14px] border border-[#CFD8D2] focus:border-[#0B5A30] focus:outline-none resize-y"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[12px] text-[#66706B]">
                {SCHOOL_INFO.phone} · {SCHOOL_INFO.email}
              </p>
              <button
                type="submit"
                className="px-7 py-3 bg-[#0B5A30] hover:bg-[#084424] text-white font-display text-[17px] font-bold uppercase tracking-[0.08em] cursor-pointer"
              >
                Submit Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
