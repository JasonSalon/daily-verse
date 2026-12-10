import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Calendar from '@/components/Calendar';
import Clock from '@/components/Clock';
import EffectLayer from '@/components/EffectLayer';
import PhoneWidgets from '@/components/PhoneWidgets';
import TiltCard from '@/components/TiltCard';
import VerseCard from '@/components/VerseCard';
import { useNow } from '@/hooks/useNow';
import { dateKey, getDailyVerse } from '@/lib/dailyVerse';
import { sceneFor } from '@/lib/scenes';

export default function App() {
  const now = useNow();
  const [skip, setSkip] = useState(0);
  const verse = getDailyVerse(now);
  const scene = sceneFor(verse, skip);

  return (
    <MotionConfig reducedMotion="user">
      <EffectLayer scene={scene} onNextScene={() => setSkip(s => s + 1)}>
        <main className="mx-auto flex min-h-dvh max-w-6xl flex-col items-center gap-8 px-4 py-10">
            <Clock now={now} />
            <PhoneWidgets now={now} />
            <div className="hidden w-full items-start sm:grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <TiltCard delay={0.1} className="flex min-h-[22rem] lg:min-h-[24rem]">
              <VerseCard today={now} light={scene.light} />
            </TiltCard>
            <TiltCard delay={0.25} className="mx-auto w-full max-w-sm lg:max-w-none">
              <Calendar key={dateKey(now)} today={now} />
            </TiltCard>
          </div>
        </main>
      </EffectLayer>
    </MotionConfig>
  );
}
