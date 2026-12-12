import { useEffect, useState } from 'react';

export function PullCord() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const topPercent = 12 + progress * 76;

  return (
    <div
      className="fixed right-3 md:right-5 top-0 bottom-0 z-20 pointer-events-none hidden sm:block"
      aria-hidden="true"
    >
      <div className="relative h-full w-4 flex justify-center">
        {/* 2px muted gold pull-cord line */}
        <div className="w-[2px] h-full bg-[#B89B5E]/35" />
        {/* Moving bead */}
        <div
          className="absolute w-3 h-3 rounded-full bg-[#B89B5E] border-2 border-[#F6F1E7] shadow-sm transition-[top] duration-75 ease-linear"
          style={{ top: `${topPercent}%` }}
        />
      </div>
    </div>
  );
}
