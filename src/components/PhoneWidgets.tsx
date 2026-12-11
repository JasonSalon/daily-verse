import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import Calendar from '@/components/Calendar';
import {
  dayOfYear,
  daysInYear,
  daysUntilNewYear,
  getDailyInterpretation,
  getDailyVerse
} from '@/lib/dailyVerse';

const ROUND =
  'relative flex size-16 shrink-0 flex-col items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 backdrop-blur-md';

type Panel = 'calendar' | 'year' | null;

function Sheet({
  title,
  onClose,
  children
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    const roots = [document.documentElement, document.body];
    const prev = roots.map(el => el.style.overflow);
    roots.forEach(el => (el.style.overflow = 'hidden'));
    return () => roots.forEach((el, i) => (el.style.overflow = prev[i]));
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal
      aria-label={title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        onClick={e => e.stopPropagation()}
        className="max-h-[85dvh] w-full max-w-sm glass-scroll overflow-y-auto overscroll-contain rounded-3xl bg-[#3a2c26]/55 p-5 text-white shadow-xl ring-1 ring-white/20 backdrop-blur-xl"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold tracking-[0.2em] text-white/70 uppercase">{title}</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"
          >
            <X className="size-4" />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function PhoneWidgets({ now }: { now: Date }) {
  const [verseOpen, setVerseOpen] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const verse = getDailyVerse(now);
  const interpretation = getDailyInterpretation(now);
  const totalDays = daysInYear(now);
  const day = dayOfYear(now);
  const left = daysUntilNewYear(now);
  const C = 2 * Math.PI * 28;

  return (
    <>
      <div className="flex w-full max-w-sm items-start gap-3 sm:hidden">
        <motion.button
          layout
          type="button"
          aria-expanded={verseOpen}
          onClick={() => setVerseOpen(o => !o)}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className={`min-w-0 flex-1 rounded-2xl px-3 py-2 text-left text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] ${verseOpen ? 'bg-white/10 ring-1 ring-white/15 backdrop-blur-md' : ''}`}
        >
          <motion.span layout="position" className="block text-xs font-bold text-fuchsia-100">
            {verse.ref} KJV
          </motion.span>
          <motion.span
            layout="position"
            className={`mt-0.5 font-serif text-base leading-snug text-white/85 ${verseOpen ? 'block' : 'line-clamp-2'}`}
          >
            {verse.text}
          </motion.span>
        </motion.button>

        <button
          type="button"
          className={ROUND}
          aria-label={`Day ${day} of ${totalDays}. ${left} days until New Year.`}
          onClick={() => setPanel('year')}
        >
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 64 64" aria-hidden>
            <circle cx="32" cy="32" r="28" fill="none" stroke="var(--color-white)" strokeOpacity={0.15} strokeWidth="3" />
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="#f0abfc"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - day / totalDays)}
            />
          </svg>
          <span className="text-lg leading-none font-semibold tabular-nums">{day}</span>
          <span className="text-[9px] tracking-wider text-white/60 uppercase">day</span>
        </button>

        <button
          type="button"
          className={ROUND}
          aria-label={`Open calendar, ${now.toLocaleDateString(undefined, { dateStyle: 'full' })}`}
          onClick={() => setPanel('calendar')}
        >
          <span className="text-[9px] font-semibold tracking-wider text-fuchsia-200 uppercase">
            {now.toLocaleDateString(undefined, { month: 'short' })}
          </span>
          <span className="text-xl leading-none font-semibold tabular-nums">{now.getDate()}</span>
        </button>
      </div>

      {createPortal(
        <AnimatePresence>
          {panel === 'calendar' && (
            <Sheet key="calendar" title="Calendar" onClose={() => setPanel(null)}>
              <Calendar key={now.toDateString()} today={now} />
              <p className="mt-4 text-center text-xs text-white/50">Tap a day for holidays and past verses.</p>
            </Sheet>
          )}
          {panel === 'year' && (
            <Sheet key="year" title="Year" onClose={() => setPanel(null)}>
              <div className="mb-5 text-center">
                <p className="text-4xl font-semibold tabular-nums tracking-tight">{left}</p>
                <p className="mt-1 text-sm text-white/65">
                  {left === 1 ? 'day until New Year' : 'days until New Year'}
                </p>
                <p className="mt-2 text-xs tracking-wider text-white/45 uppercase">
                  Day {day} of {totalDays}
                </p>
              </div>
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-[0.2em] text-fuchsia-100/80 uppercase">
                  Today’s verse
                </p>
                <blockquote className="rounded-2xl bg-white/10 px-3 py-2.5 ring-1 ring-white/10">
                  <cite className="not-italic text-xs font-bold text-fuchsia-100">{verse.ref} KJV</cite>
                  <p className="mt-1 font-serif text-sm leading-snug text-white/85">{verse.text}</p>
                </blockquote>
                <p className="text-xs font-semibold tracking-[0.2em] text-fuchsia-100/80 uppercase">
                  Interpretation
                </p>
                <p className="rounded-2xl bg-white/10 px-3 py-2.5 font-serif text-sm leading-relaxed text-white/85 ring-1 ring-white/10">
                  {interpretation}
                </p>
              </div>
            </Sheet>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
