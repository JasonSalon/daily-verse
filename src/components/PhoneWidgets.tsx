import { useState } from 'react';
import { motion } from 'motion/react';
import { VERSES } from '@/data/verses';
import { getDailyVerseIndex } from '@/lib/dailyVerse';

const ROUND =
  'relative flex size-16 shrink-0 flex-col items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 backdrop-blur-md';

function dayOfYear(date: Date) {
  const start = new Date(date.getFullYear(), 0, 1);
  return Math.round((new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime() - start.getTime()) / 864e5) + 1;
}

export default function PhoneWidgets({ now }: { now: Date }) {
  const [open, setOpen] = useState(false);
  const verse = VERSES[getDailyVerseIndex(now)];
  const year = now.getFullYear();
  const daysInYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 366 : 365;
  const day = dayOfYear(now);
  const C = 2 * Math.PI * 28;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="flex w-full max-w-sm items-start gap-3 sm:hidden"
    >
      <motion.button
        layout
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`min-w-0 flex-1 rounded-2xl px-3 py-2 text-left text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] ${open ? 'bg-white/10 ring-1 ring-white/15 backdrop-blur-md' : ''}`}
      >
        <motion.span layout="position" className="block text-xs font-bold text-fuchsia-100">
          {verse.ref} KJV
        </motion.span>
        <motion.span
          layout="position"
          className={`mt-0.5 font-serif text-base leading-snug text-white/85 ${open ? 'block' : 'line-clamp-2'}`}
        >
          {verse.text}
        </motion.span>
      </motion.button>

      <div className={ROUND} aria-label={`Day ${day} of ${daysInYear}`}>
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
            strokeDashoffset={C * (1 - day / daysInYear)}
          />
        </svg>
        <span className="text-lg leading-none font-semibold tabular-nums">{day}</span>
        <span className="text-[9px] tracking-wider text-white/60 uppercase">day</span>
      </div>

      <div className={ROUND} aria-label={now.toLocaleDateString(undefined, { dateStyle: 'full' })}>
        <span className="text-[9px] font-semibold tracking-wider text-fuchsia-200 uppercase">
          {now.toLocaleDateString(undefined, { month: 'short' })}
        </span>
        <span className="text-xl leading-none font-semibold tabular-nums">{now.getDate()}</span>
      </div>
    </motion.div>
  );
}
