import { useEffect, useState, type ReactNode } from 'react';
import { ImageIcon } from 'lucide-react';
import { Ripple } from 'honestui/shaders';
import ClickSpark from '@/components/ClickSpark';
import type { Scene } from '@/lib/scenes';

const SIZES = [
  { ratio: 9 / 16, size: '9x16' },
  { ratio: 3 / 4, size: '3x4' },
  { ratio: 4 / 3, size: '4x3' },
  { ratio: 16 / 9, size: '16x9' }
];

const pickSize = () => {
  const ratio = window.innerWidth / window.innerHeight;
  const distance = (r: number) => Math.abs(Math.log(r / ratio));
  return SIZES.reduce((best, s) => (distance(s.ratio) < distance(best.ratio) ? s : best)).size;
};

interface EffectLayerProps {
  scene: Scene;
  onNextScene: () => void;
  children: ReactNode;
}

export default function EffectLayer({ scene, onNextScene, children }: EffectLayerProps) {
  const [size, setSize] = useState(pickSize);

  useEffect(() => {
    const onResize = () => setSize(pickSize());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <Ripple
      src={`/${scene.name}-${size}.jpg`}
      alt=""
      className={`h-dvh bg-[#efe8dc] ${scene.light ? 'scene-light' : ''}`}
      trigger="click"
      strength={30}
      wavelength={34}
      rippleSpeed={260}
    >
      {/* Content scrolls inside the fixed-height ripple so the background stays put and clicks still reach it. */}
      <div className="h-full overflow-x-hidden overflow-y-auto">
        <ClickSpark
          sparkColor={['#ffffff', '#f5d0fe', '#c4b5fd']}
          sparkCount={10}
          sparkRadius={26}
          shape="star"
          glow={0.6}
          className="min-h-full"
        >
          {children}
        </ClickSpark>
      </div>
      <button
        type="button"
        aria-label="Change wallpaper"
        title="Change wallpaper"
        onClick={onNextScene}
        className="absolute right-4 bottom-4 z-20 grid size-9 place-items-center rounded-full bg-white/10 text-white/60 ring-1 ring-white/15 backdrop-blur-md transition hover:bg-white/20 hover:text-white focus-visible:ring-2 focus-visible:ring-fuchsia-200 focus-visible:outline-none active:scale-90"
      >
        <ImageIcon className="size-4" />
      </button>
    </Ripple>
  );
}
