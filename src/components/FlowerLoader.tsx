import { useState, useEffect } from 'react';
import { FLOWER_FRAMES } from '../data/mock';

export const FlowerLoader = () => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame(f => (f + 1) % FLOWER_FRAMES.length);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return <span className="flower-loader">{FLOWER_FRAMES[frame]}</span>;
};
