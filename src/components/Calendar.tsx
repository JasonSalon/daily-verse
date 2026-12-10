import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { getDailyVerse } from '@/lib/dailyVerse';
import { holidayMap, holidaysOn } from '@/lib/holidays';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

function buildMonth(year: number, month: number) {
  const first = new Date(year, month, 1);
  const start = new Date(year, month, 1 - first.getDay());
  return Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
}

/** Browse months and tap days for holiday + verse details. App “today” never changes. */
export default function Calendar({ today }: { today: Date }) {
  const reduce = useReducedMotion();
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [direction, setDirection] = useState(0);
  const [selected, setSelected] = useState(today);

  const year = view.getFullYear();
  const days = buildMonth(year, view.getMonth());
  const monthKey = `${year}-${view.getMonth()}`;
  const title = view.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const holidays = holidayMap(year - 1, year, year + 1);
  const seen = new Set<string>();
  const monthHolidays = days
    .filter(d => d.getMonth() === view.getMonth())
    .flatMap(d => holidaysOn(holidays, d))
    .filter(h => {
      const key = `${h.name}-${h.date.getDate()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

  const selectedHolidays = holidaysOn(holidays, selected);
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const selectedStart = new Date(selected.getFullYear(), selected.getMonth(), selected.getDate());
  const canShowVerse = selectedStart.getTime() <= todayStart.getTime();
  const selectedVerse = canShowVerse ? getDailyVerse(selected) : null;
  const selectedLabel = selected.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const shift = (delta: number) => {
    setDirection(delta);
    setView(v => new Date(v.getFullYear(), v.getMonth() + delta, 1));
  };

  const goToday = () => {
    setDirection(0);
    setView(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelected(today);
  };

  const offset = reduce ? 0 : 60;

  return (
    <div className="text-white">
      <div className="mb-4 flex items-center justify-between">
        <motion.button
          type="button"
          aria-label="Previous month"
          onClick={() => shift(-1)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.85, rotate: -10 }}
          className="grid size-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"
        >
          &#8249;
        </motion.button>
        <motion.button
          type="button"
          onClick={goToday}
          whileTap={{ scale: 0.95 }}
          className="text-lg font-semibold tracking-wide"
          title="Back to today"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="block"
            >
              {title}
            </motion.span>
          </AnimatePresence>
        </motion.button>
        <motion.button
          type="button"
          aria-label="Next month"
          onClick={() => shift(1)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.85, rotate: 10 }}
          className="grid size-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"
        >
          &#8250;
        </motion.button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium tracking-wider text-white/50 uppercase">
        {WEEKDAYS.map(d => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="relative overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={monthKey}
            custom={direction}
            variants={{
              enter: (d: number) => ({ x: d * offset, opacity: 0, filter: 'blur(4px)' }),
              center: { x: 0, opacity: 1, filter: 'blur(0px)' },
              exit: (d: number) => ({ x: -d * offset, opacity: 0, filter: 'blur(4px)' })
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="grid grid-cols-7 gap-1"
          >
            {days.map(day => {
              const inMonth = day.getMonth() === view.getMonth();
              const isToday = sameDay(day, today);
              const isSelected = sameDay(day, selected);
              const dayHolidays = holidaysOn(holidays, day);
              const holidayLabel = dayHolidays.map(h => h.name).join(', ');
              return (
                <motion.button
                  key={day.toISOString()}
                  type="button"
                  onClick={() => setSelected(day)}
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.85 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                  aria-pressed={isSelected}
                  aria-current={isToday ? 'date' : undefined}
                  aria-label={[
                    day.toLocaleDateString(undefined, { dateStyle: 'full' }),
                    holidayLabel
                  ]
                    .filter(Boolean)
                    .join('. ')}
                  title={holidayLabel || undefined}
                  className={`relative grid aspect-square place-items-center rounded-full text-sm tabular-nums ${
                    inMonth ? 'text-white' : 'text-white/25'
                  } ${isToday ? 'font-bold' : ''} ${dayHolidays.length && inMonth ? 'font-semibold' : ''}`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="calendar-selected"
                      className="absolute inset-0 rounded-full bg-white/20 shadow-[0_0_20px_rgba(243,232,255,0.55)] ring-1 ring-white/60"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    />
                  )}
                  <span className="relative">{day.getDate()}</span>
                  {isToday && (
                    <motion.span
                      className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-fuchsia-200"
                      animate={reduce ? undefined : { scale: [1, 1.8, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                  {!isToday && dayHolidays.length > 0 && (
                    <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-amber-200/90" />
                  )}
                  {isToday && dayHolidays.length > 0 && (
                    <span className="absolute bottom-1 left-[calc(50%+5px)] size-1 -translate-x-1/2 rounded-full bg-amber-200/90" />
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
        <p className="text-xs tracking-wider text-white/50 uppercase">{selectedLabel}</p>
        {selectedHolidays.length > 0 ? (
          <p className="text-sm font-semibold text-amber-100/95">
            {selectedHolidays.map(h => h.name).join(' · ')}
          </p>
        ) : (
          <p className="text-sm text-white/45">No religious holiday</p>
        )}
        {selectedVerse && (
          <blockquote className="rounded-2xl bg-white/10 px-3 py-2.5 ring-1 ring-white/10">
            <cite className="not-italic text-xs font-bold text-fuchsia-100">{selectedVerse.ref} KJV</cite>
            <p className="mt-1 font-serif text-sm leading-snug text-white/85">{selectedVerse.text}</p>
          </blockquote>
        )}
      </div>

      {monthHolidays.length > 0 && (
        <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3">
          {monthHolidays.map(h => (
            <li key={`${h.name}-${h.date.toISOString()}`}>
              <button
                type="button"
                onClick={() => {
                  setSelected(h.date);
                  setView(new Date(h.date.getFullYear(), h.date.getMonth(), 1));
                  setDirection(0);
                }}
                className="flex w-full items-baseline gap-2 text-left text-xs hover:text-white"
              >
                <span className="w-8 shrink-0 tabular-nums text-amber-100/90">{h.date.getDate()}</span>
                <span className="text-white/75">{h.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
