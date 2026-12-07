import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

function buildMonth(year: number, month: number) {
  const first = new Date(year, month, 1);
  const start = new Date(year, month, 1 - first.getDay());
  return Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
}

export default function Calendar({ today }: { today: Date }) {
  const reduce = useReducedMotion();
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState(today);
  const [direction, setDirection] = useState(0);

  const days = buildMonth(view.getFullYear(), view.getMonth());
  const monthKey = `${view.getFullYear()}-${view.getMonth()}`;
  const title = view.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });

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
              return (
                <motion.button
                  key={day.toISOString()}
                  type="button"
                  onClick={() => setSelected(day)}
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.8 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                  aria-pressed={isSelected}
                  aria-current={isToday ? 'date' : undefined}
                  className={`relative aspect-square rounded-full text-sm tabular-nums ${
                    inMonth ? 'text-white' : 'text-white/25'
                  } ${isToday ? 'font-bold' : ''}`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="calendar-selected"
                      className="absolute inset-0 rounded-full bg-white/20 shadow-[0_0_20px_rgba(243,232,255,0.55)] ring-1 ring-white/60"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    />
                  )}
                  {isToday && (
                    <motion.span
                      className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-fuchsia-200"
                      animate={reduce ? undefined : { scale: [1, 1.8, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                  <span className="relative">{day.getDate()}</span>
                </motion.button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
