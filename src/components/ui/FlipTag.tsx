import { useEffect, useState } from 'react';
import { STUDIO_INFO } from '../../data/studioContent';

export function FlipTag() {
  const roles = STUDIO_INFO.flipRoles;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, roles.length]);

  if (reduceMotion) {
    return (
      <div className="inline-block bg-[#EDE6D8] rounded-[8px] px-5 py-3 studio-shadow border border-[#8B8F87]/25">
        <p className="font-serif font-semibold text-[22px] leading-[30px] text-[#1E2A24]">
          {roles.join(' · ')}
        </p>
      </div>
    );
  }

  const formattedIndex = `0${index + 1} / 0${roles.length}`;

  return (
    <div className="inline-block">
      {/* Screen-reader accessible summary of all roles */}
      <span className="sr-only">
        Roles: {roles.join(', ')}.
      </span>

      <div
        tabIndex={0}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onClick={() => setIndex((prev) => (prev + 1) % roles.length)}
        role="button"
        aria-label={`Current role: ${roles[index]}. Click or hover to pause or cycle.`}
        className="relative bg-[#EDE6D8] rounded-[8px] pt-5 pb-4 px-5 md:px-6 studio-shadow border border-[#8B8F87]/25 min-w-[260px] sm:min-w-[300px] cursor-pointer select-none"
      >
        {/* 13 spiral rings along the top */}
        <div
          className="absolute -top-2 inset-x-4 flex items-center justify-between pointer-events-none"
          aria-hidden="true"
        >
          {Array.from({ length: 13 }).map((_, i) => (
            <span key={i} className="flex flex-col items-center">
              <span className="w-1.5 h-3.5 rounded-full border-[1.5px] border-[#5A5E57] bg-[#F6F1E7]" />
            </span>
          ))}
        </div>

        <div className="flex items-end justify-between gap-4 pt-1">
          <span
            key={index}
            className="flip-tag-enter font-serif font-semibold text-[24px] md:text-[28px] leading-[32px] text-[#1E2A24] block"
          >
            {roles[index]}
          </span>
          <span className="type-label text-[#5A5E57] tabular-nums shrink-0">
            {formattedIndex}
          </span>
        </div>
      </div>
    </div>
  );
}
