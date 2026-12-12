import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MILESTONES, type PageRoute } from '../../data/studioContent';
import { EditorialLink } from '../ui/Buttons';

gsap.registerPlugin(ScrollTrigger);

interface StoryTimelineProps {
  onNavigate?: (route: PageRoute) => void;
  showReadStoryLink?: boolean;
  dark?: boolean;
}

export function StoryTimeline({
  onNavigate,
  showReadStoryLink = true,
  dark = true,
}: StoryTimelineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const triggers: ScrollTrigger[] = [];
    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 62%',
        end: 'bottom 42%',
        onEnter: () => setActiveIndex(idx),
        onEnterBack: () => setActiveIndex(idx),
      });
      triggers.push(st);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  const activeYear = MILESTONES[activeIndex]?.year ?? MILESTONES[0].year;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Left column: Sticky large year display */}
      <div className="lg:col-span-5 lg:sticky lg:top-28">
        <p className={`type-label mb-3 ${dark ? 'text-[#8AA08B]' : 'text-[#4A6652]'}`}>
          The story so far
        </p>
        <div
          className={`type-display tabular-nums transition-opacity duration-200 ${
            dark ? 'text-[#F6F1E7]' : 'text-[#1E2A24]'
          }`}
          aria-live="polite"
        >
          {activeYear}
        </div>
        <p className={`type-small mt-4 max-w-xs ${dark ? 'text-[#EDE6D8]/80' : 'text-[#5A5E57]'}`}>
          Newest milestones first — from Computer Science and Engineering to Junainah Studio.
        </p>
        {showReadStoryLink && onNavigate && (
          <div className="mt-6">
            <EditorialLink dark={dark} onClick={() => onNavigate('/my-story')}>
              Read my story
            </EditorialLink>
          </div>
        )}
      </div>

      {/* Right column: Thin gold vertical line with milestone dots */}
      <div className="lg:col-span-7 relative pl-8 md:pl-10">
        <div
          className="absolute left-2.5 top-2 bottom-2 w-[1.5px] bg-[#B89B5E]/45"
          aria-hidden="true"
        />

        <ol className="space-y-12 md:space-y-14">
          {MILESTONES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li
                key={`${item.year}-${item.title}`}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className="relative"
              >
                <span
                  className={`absolute -left-[30px] md:-left-[38px] top-1.5 w-3.5 h-3.5 rounded-full border-2 transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#B89B5E] border-[#F6F1E7]'
                      : dark
                        ? 'bg-[#1E2A24] border-[#B89B5E]'
                        : 'bg-[#F6F1E7] border-[#B89B5E]'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`type-label tabular-nums block ${
                    dark ? 'text-[#B89B5E]' : 'text-[#7D6226]'
                  }`}
                >
                  {item.year}
                </span>
                <h3
                  className={`type-h3 mt-1.5 ${
                    dark ? 'text-[#F6F1E7]' : 'text-[#1E2A24]'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`type-body mt-2 max-w-xl ${
                    dark ? 'text-[#EDE6D8]/85' : 'text-[#5A5E57]'
                  }`}
                >
                  {item.detail}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
