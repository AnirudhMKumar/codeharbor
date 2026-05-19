import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export const Rain = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chars = "01ABCDEF";
    const columns = Math.floor(window.innerWidth / 20);

    const cols: HTMLDivElement[] = [];
    for (let i = 0; i < columns; i++) {
      const col = document.createElement('div');
      col.className = 'rain-column';
      col.style.left = (i * 20) + 'px';
      col.style.opacity = String(Math.random() * 0.5);

      let content = "";
      for (let j = 0; j < 20; j++) {
        content += chars[Math.floor(Math.random() * chars.length)] + "\n";
      }
      col.innerText = content;
      containerRef.current?.appendChild(col);
      cols.push(col);

      gsap.to(col, {
        y: window.innerHeight + 200,
        duration: 5 + Math.random() * 10,
        repeat: -1,
        ease: "none",
        delay: Math.random() * 10
      });
    }

    return () => {
      cols.forEach(col => col.remove());
    };
  }, []);

  return <div ref={containerRef} className="background-rain" />;
};
