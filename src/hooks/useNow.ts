import { useEffect, useState } from 'react';

export function useNow() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timer: number;
    const tick = () => {
      const current = new Date();
      setNow(current);
      timer = window.setTimeout(tick, 1000 - current.getMilliseconds());
    };
    tick();
    return () => window.clearTimeout(timer);
  }, []);

  return now;
}
