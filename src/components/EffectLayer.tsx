import { useEffect, useState, type ReactNode } from 'react';
import { ImageIcon } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import ClickSpark from '@/components/ClickSpark';
import { windUrl } from '@/lib/media';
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
  const reduce = useReducedMotion();
  const poster = `/${scene.name}-${size}.jpg`;
  const video = windUrl(scene.name, size);
  const [playing, setPlaying] = useState<string | null>(null);

  useEffect(() => {
    const onResize = () => setSize(pickSize());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div className={`relative h-dvh overflow-hidden bg-[#efe8dc] ${scene.light ? 'scene-light' : ''}`}>
      <img src={poster} alt="" className="absolute inset-0 size-full object-cover" />
      {!reduce && (
        <video
          key={video}
          src={video}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          onPlaying={() => setPlaying(video)}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${playing === video ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
      <div className="relative z-10 h-full overflow-x-hidden overflow-y-auto">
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
        className="absolute bottom-4 left-4 z-30 grid size-10 place-items-center rounded-full bg-[#f7f1e6]/85 text-[#3a2c26] shadow-md ring-1 ring-[#3a2c26]/25 backdrop-blur-md transition hover:bg-[#f7f1e6] focus-visible:ring-2 focus-visible:ring-[#8a4a5f] focus-visible:outline-none active:scale-90"
      >
        <ImageIcon className="size-4" />
      </button>
    </div>
  );
}
