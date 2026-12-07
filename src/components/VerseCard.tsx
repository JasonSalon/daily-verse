import { useState } from 'react';
import { motion } from 'motion/react';
import BlurText from '@/components/BlurText';
import ShinyText from '@/components/ShinyText';
import { VERSES } from '@/data/verses';
import { getDailyVerseIndex } from '@/lib/dailyVerse';

const VERSE_TEXT = 'font-serif text-2xl leading-snug sm:text-3xl lg:text-4xl';

export default function VerseCard({ today, light }: { today: Date; light: boolean }) {
  const index = getDailyVerseIndex(today);
  const verse = VERSES[index];
  const text = `\u201C${verse.text}\u201D`;
  const [revealed, setRevealed] = useState<number | null>(null);

  return (
    <div className="flex w-full flex-col items-center justify-center px-2 text-center text-white sm:px-6">
      <span className="mb-8 text-xs font-semibold tracking-[0.3em] text-fuchsia-100/70 uppercase sm:text-sm">
        Verse of the day
      </span>
      <blockquote>
        {/* Shine uses background-clip on one text node, so it takes over once the per-word reveal finishes. */}
        {revealed === index ? (
          <ShinyText
            text={text}
            color={light ? '#3a2c26' : '#f3eefc'}
            shineColor={light ? '#c2410c' : '#fff3c4'}
            speed={3}
            delay={3}
            shineWidth={30}
            glow={0.35}
            className={VERSE_TEXT}
          />
        ) : (
          <BlurText
            key={index}
            text={text}
            animateBy="words"
            direction="bottom"
            trigger="load"
            delay={40}
            onAnimationComplete={() => setRevealed(index)}
            className={`justify-center ${VERSE_TEXT}`}
          />
        )}
        <motion.cite
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 block text-sm font-semibold tracking-widest text-fuchsia-100/80 not-italic sm:text-base"
        >
          &mdash; {verse.ref} (KJV)
        </motion.cite>
      </blockquote>
    </div>
  );
}
