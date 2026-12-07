import { useState } from 'react';
import { motion } from 'motion/react';

const pad = (n: number) => String(n).padStart(2, '0');

const HALF =
  'absolute inset-x-0 overflow-hidden bg-white/[0.06] ring-1 ring-inset ring-white/15 backdrop-blur-md backface-hidden';

interface HalfProps {
  value: string;
  side: 'top' | 'bottom';
  fade?: 'in' | 'out';
}

// Glass halves let the hidden digit show through, so the static digit fades in or out while a flap covers it.
function Half({ value, side, fade }: HalfProps) {
  return (
    <span className={`${HALF} ${side === 'top' ? 'top-0 h-1/2 rounded-t-lg' : 'bottom-0 h-1/2 rounded-b-lg'}`}>
      <motion.span
        initial={fade === 'in' ? { opacity: 0 } : false}
        animate={{ opacity: fade === 'out' ? 0 : 1 }}
        transition={fade === 'in' ? { duration: 0.28, ease: 'easeIn' } : { duration: 0.2, delay: 0.28 }}
        className={`absolute inset-x-0 flex h-[200%] items-center justify-center ${side === 'top' ? 'top-0' : 'bottom-0'}`}
      >
        {value}
      </motion.span>
    </span>
  );
}

function FlipTile({ value }: { value: string }) {
  const [shown, setShown] = useState(value);
  const flipping = shown !== value;

  return (
    <span className="relative block h-36 w-30 font-light text-8xl text-white tabular-nums [perspective:400px] sm:h-28 sm:w-24 sm:text-7xl">
      <Half key={`t-${value}`} value={value} side="top" fade={flipping ? 'in' : undefined} />
      <Half key={`b-${shown}`} value={shown} side="bottom" fade={flipping ? 'out' : undefined} />
      {flipping && (
        <>
          <motion.span
            key={`top-${value}`}
            className="absolute inset-0 z-10"
            initial={{ rotateX: 0 }}
            animate={{ rotateX: -90 }}
            transition={{ duration: 0.28, ease: 'easeIn' }}
          >
            <Half value={shown} side="top" />
          </motion.span>
          <motion.span
            key={`bottom-${value}`}
            className="absolute inset-0 z-10"
            initial={{ rotateX: 90 }}
            animate={{ rotateX: 0 }}
            transition={{ duration: 0.32, delay: 0.28, ease: 'easeOut' }}
            onAnimationComplete={() => setShown(value)}
          >
            <Half value={value} side="bottom" />
          </motion.span>
        </>
      )}
      <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-black/40" />
      <span className="pointer-events-none absolute top-1/2 -left-0.5 h-2.5 w-1 -translate-y-1/2 rounded-sm bg-white/30" />
      <span className="pointer-events-none absolute top-1/2 -right-0.5 h-2.5 w-1 -translate-y-1/2 rounded-sm bg-white/30" />
    </span>
  );
}

export default function Clock({ now }: { now: Date }) {
  const dateLabel = now.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="flex flex-col-reverse items-center sm:flex-col">
      <time dateTime={now.toISOString()} className="flex gap-3 drop-shadow-[0_10px_25px_rgba(0,0,0,0.5)] sm:gap-4">
        <FlipTile value={pad(now.getHours())} />
        <FlipTile value={pad(now.getMinutes())} />
      </time>
      <p className="mb-4 text-center text-xs font-semibold tracking-[0.35em] text-white/70 uppercase sm:mt-3 sm:mb-0">
        {dateLabel}
      </p>
    </div>
  );
}
