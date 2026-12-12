import { useEffect, useMemo, useRef, useState } from 'react';
import { STUDIO_INFO } from '../../data/studioContent';

const HERO_IMAGE_SRC = '/src/assets/images/hero_studio_desk_clean_1796855101816.jpg';
const STAGE_W = 1200;
const STAGE_H = 896;

type Point = [number, number];

/**
 * Computes a CSS matrix3d string that maps the rectangle (0,0)-(w,h)
 * onto the 4-corner quadrilateral [TL, TR, BR, BL] in stage coordinates.
 */
function computeHomographyMatrix3d(
  w: number,
  h: number,
  corners: [Point, Point, Point, Point]
): string {
  const src: Point[] = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ];

  // Solve 8x8 linear system A * x = b for projective transform coefficients
  const A: number[][] = [];
  const b: number[] = [];

  for (let i = 0; i < 4; i++) {
    const [sx, sy] = src[i];
    const [dx, dy] = corners[i];
    A.push([sx, sy, 1, 0, 0, 0, -dx * sx, -dx * sy]);
    b.push(dx);
    A.push([0, 0, 0, sx, sy, 1, -dy * sx, -dy * sy]);
    b.push(dy);
  }

  const n = 8;
  const M = A.map((row, idx) => [...row, b[idx]]);

  for (let col = 0; col < n; col++) {
    let maxRow = col;
    for (let row = col + 1; row < n; row++) {
      if (Math.abs(M[row][col]) > Math.abs(M[maxRow][col])) {
        maxRow = row;
      }
    }
    [M[col], M[maxRow]] = [M[maxRow], M[col]];

    const pivot = M[col][col] || 1e-12;
    for (let j = col; j <= n; j++) M[col][j] /= pivot;

    for (let row = 0; row < n; row++) {
      if (row === col) continue;
      const factor = M[row][col];
      for (let j = col; j <= n; j++) {
        M[row][j] -= factor * M[col][j];
      }
    }
  }

  const [h00, h01, h02, h10, h11, h12, h20, h21] = M.map((r) => r[n]);

  // Column-major 4x4 CSS matrix3d
  const vals = [
    h00, h10, 0, h20,
    h01, h11, 0, h21,
    0,   0,   1, 0,
    h02, h12, 0, 1,
  ];
  return `matrix3d(${vals.map((v) => v.toFixed(6)).join(',')})`;
}

export function HeroStillLife() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const [showStudioCard, setShowStudioCard] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [stageScale, setStageScale] = useState(0.5);

  // Measure container width so the 1200x896 overlay scales 1:1 with the photo
  useEffect(() => {
    const el = imageWrapRef.current;
    if (!el || showStudioCard) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) setStageScale(width / STAGE_W);
    };
    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [showStudioCard]);

  // Subtle mouse depth tilt on desktop (disabled on touch or reduced motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !isFinePointer || showStudioCard) return;

    const el = containerRef.current;
    const target = imageWrapRef.current;
    if (!el || !target) return;

    let rafId = 0;
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        target.style.transform = `perspective(1200px) rotateY(${nx * 2}deg) rotateX(${-ny * 2}deg) translate3d(${nx * 3}px, ${ny * 3}px, 0)`;
      });
    };

    const handleLeave = () => {
      cancelAnimationFrame(rafId);
      target.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg) translate3d(0, 0, 0)';
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [showStudioCard]);

  const laptopMatrix = useMemo(
    () =>
      computeHomographyMatrix3d(560, 375, [
        [538, 129],
        [907, 199],
        [862, 457],
        [500, 373],
      ]),
    []
  );

  const notebookMatrix = useMemo(
    () =>
      computeHomographyMatrix3d(220, 230, [
        [192, 548],
        [384, 594],
        [258, 788],
        [68, 730],
      ]),
    []
  );

  const diaryMatrix = useMemo(
    () =>
      computeHomographyMatrix3d(220, 260, [
        [524, 627],
        [725, 679],
        [590, 863],
        [371, 798],
      ]),
    []
  );

  return (
    <div ref={containerRef} className="relative w-full">
      {!showStudioCard ? (
        <div
          ref={imageWrapRef}
          style={{ transition: 'transform 300ms ease-out' }}
          className="relative aspect-[1200/896] w-full rounded-[12px] overflow-hidden bg-[#EDE6D8] border border-[#8B8F87]/25 studio-shadow"
        >
          {!imgFailed ? (
            <>
              <img
                src={HERO_IMAGE_SRC}
                alt="A sunlit studio desk with a laptop showing the AI Travel Planner, an open poem notebook with Fraunces typography, a sage diary stamped with the Junainah Studio J monogram, a mirrorless camera, and a ceramic coffee mug."
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover block select-none"
              />

              {/* Crisp, perspective-locked typographic & monogram overlay layer */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 pointer-events-none select-none"
                style={{
                  width: `${STAGE_W}px`,
                  height: `${STAGE_H}px`,
                  transform: `scale(${stageScale})`,
                  transformOrigin: '0 0',
                }}
              >
                {/* 1. Laptop Screen: Crisp AI Travel Planner Interface */}
                <div
                  style={{
                    width: '560px',
                    height: '375px',
                    transform: laptopMatrix,
                    transformOrigin: '0 0',
                  }}
                  className="absolute top-0 left-0 bg-[#F6F1E7] text-[#1E2A24] flex flex-col overflow-hidden rounded-[4px]"
                >
                  {/* App header */}
                  <div className="h-9 bg-[#131C17] text-[#F6F1E7] px-4 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#B89B5E]" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#EDE6D8]">
                        AI Travel Planner
                      </span>
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#8AA08B]">
                      Saved Trips · Map
                    </span>
                  </div>

                  {/* App body */}
                  <div className="flex-1 p-4 grid grid-cols-12 gap-3.5 bg-[#F6F1E7]">
                    {/* Left column: Itinerary */}
                    <div className="col-span-7 flex flex-col justify-between">
                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#4A6652]">
                          4-Day Itinerary · Calm Pace
                        </p>
                        <h4 className="font-serif font-semibold text-[22px] leading-[26px] text-[#1E2A24] mt-0.5">
                          Kyoto, Japan
                        </h4>
                      </div>

                      <div className="space-y-2 mt-2">
                        <div className="bg-[#EDE6D8] rounded-[6px] p-2.5">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#7D6226]">
                              Day 01 · Higashiyama
                            </span>
                            <span className="font-mono text-[9px] text-[#5A5E57]">$110</span>
                          </div>
                          <p className="font-sans text-[11px] font-medium text-[#1E2A24] mt-1">
                            Philosopher&apos;s Path morning walk &amp; tea house
                          </p>
                        </div>

                        <div className="bg-[#EDE6D8] rounded-[6px] p-2.5">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#7D6226]">
                              Day 02 · Arashiyama
                            </span>
                            <span className="font-mono text-[9px] text-[#5A5E57]">$95</span>
                          </div>
                          <p className="font-sans text-[11px] font-medium text-[#1E2A24] mt-1">
                            Bamboo grove at sunrise &amp; riverside garden
                          </p>
                        </div>

                        <div className="bg-[#EDE6D8] rounded-[6px] p-2.5">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#7D6226]">
                              Day 03 · Uji Tea District
                            </span>
                            <span className="font-mono text-[9px] text-[#5A5E57]">$85</span>
                          </div>
                          <p className="font-sans text-[11px] font-medium text-[#1E2A24] mt-1">
                            Byodo-in temple grounds &amp; ceramic market
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right column: Clean OpenStreetMap-style route card */}
                    <div className="col-span-5 rounded-[8px] bg-[#8AA08B]/28 border border-[#4A6652]/25 p-3 flex flex-col justify-between relative overflow-hidden">
                      <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#1E2A24] bg-[#F6F1E7]/90 px-2 py-0.5 rounded self-start relative z-10">
                        Route Map
                      </span>

                      <svg viewBox="0 0 180 220" className="w-full h-full my-1">
                        <path
                          d="M12 42 L168 78 M32 14 L88 205 M14 146 L166 118"
                          stroke="#F6F1E7"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                        <path
                          d="M46 66 Q94 98 76 138 T122 184"
                          stroke="#4A6652"
                          strokeWidth="3"
                          strokeDasharray="6 5"
                          fill="none"
                        />
                        <circle cx="46" cy="66" r="8" fill="#1E2A24" />
                        <circle cx="46" cy="66" r="3" fill="#B89B5E" />
                        <circle cx="76" cy="138" r="8" fill="#1E2A24" />
                        <circle cx="76" cy="138" r="3" fill="#B89B5E" />
                        <circle cx="122" cy="184" r="8" fill="#1E2A24" />
                        <circle cx="122" cy="184" r="3" fill="#B89B5E" />
                      </svg>

                      <div className="flex items-center justify-between font-mono text-[9px] text-[#1E2A24] bg-[#F6F1E7]/90 px-2 py-1 rounded">
                        <span>3 stops pinned</span>
                        <span className="text-[#4A6652]">Live</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Open Notebook Right Page: Crisp Fraunces Poem */}
                <div
                  style={{
                    width: '220px',
                    height: '230px',
                    transform: notebookMatrix,
                    transformOrigin: '0 0',
                  }}
                  className="absolute top-0 left-0 p-5 text-[#1E2A24]/90"
                >
                  <p className="font-mono text-[8px] uppercase tracking-[0.08em] text-[#7D6226]">
                    Draft · Poem 01
                  </p>
                  <p className="font-serif font-semibold text-[13px] leading-[16px] text-[#1E2A24] mt-1">
                    The Person You Sing For
                  </p>
                  <div className="font-serif text-[10.5px] leading-[15px] text-[#1E2A24]/85 mt-2.5 space-y-1">
                    <p>There is a name you carry</p>
                    <p>softly underneath your breath,</p>
                    <p>a quiet note you hum</p>
                    <p>before the evening settles in.</p>
                  </div>
                </div>

                {/* 3. Sage Diary Cover: Crisp Brand J Monogram */}
                <div
                  style={{
                    width: '220px',
                    height: '260px',
                    transform: diaryMatrix,
                    transformOrigin: '0 0',
                  }}
                  className="absolute top-0 left-0 flex flex-col items-center justify-center text-center"
                >
                  <svg
                    width="58"
                    height="58"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="opacity-90"
                  >
                    <rect
                      x="1"
                      y="1"
                      width="30"
                      height="30"
                      rx="6"
                      fill="#1E2A24"
                      fillOpacity="0.92"
                      stroke="#B89B5E"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M18.5 8.5V19.5C18.5 22.1 16.7 23.8 14.1 23.8C12.3 23.8 11.1 23 10.5 21.9"
                      stroke="#F6F1E7"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="18.5" cy="6.5" r="1.4" fill="#B89B5E" />
                  </svg>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#1E2A24]/85 mt-3">
                    Junainah Studio
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="w-full h-full flex flex-col justify-between p-8 bg-[#EDE6D8] text-[#1E2A24]">
              <span className="type-label text-[#4A6652]">Junainah Studio · Desk</span>
              <div>
                <p className="type-h3 text-[#1E2A24]">Code, design, photography &amp; poetry</p>
                <p className="type-small text-[#5A5E57] mt-2">
                  Quiet editorial workspace in warm ivory, sage, and charcoal.
                </p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div
          className="aspect-[1200/896] w-full bg-[#EDE6D8] rounded-[12px] p-6 sm:p-8 md:p-10 studio-shadow border border-[#8B8F87]/30 flex flex-col justify-between overflow-y-auto"
          role="region"
          aria-label="Studio capability card"
        >
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-[#8B8F87]/30 pb-4">
              <span className="type-label text-[#4A6652]">Studio Card · No Portrait</span>
              <span className="type-label text-[#5A5E57]">Dhaka · Est. 2025</span>
            </div>
            <h3 className="type-h3 text-[#1E2A24] mt-5">Mosrika Momin Tuli</h3>
            <p className="type-small text-[#5A5E57] mt-1">
              Founder, {STUDIO_INFO.name} · B.Sc. Computer Science &amp; Engineering
            </p>
            <div className="grid grid-cols-2 gap-4 mt-5">
              <div>
                <p className="type-label text-[#7D6226]">Engineering</p>
                <p className="type-small text-[#1E2A24] mt-1">
                  React, TypeScript, Express, AI tools
                </p>
              </div>
              <div>
                <p className="type-label text-[#7D6226]">Design</p>
                <p className="type-small text-[#1E2A24] mt-1">
                  Ebook covers, brand identity, templates
                </p>
              </div>
              <div>
                <p className="type-label text-[#7D6226]">Writing</p>
                <p className="type-small text-[#1E2A24] mt-1">
                  English poetry, studio notes, guides
                </p>
              </div>
              <div>
                <p className="type-label text-[#7D6226]">Ventures</p>
                <p className="type-small text-[#1E2A24] mt-1">
                  Gumroad Digital Shop, TrendyDealsBD
                </p>
              </div>
            </div>
          </div>
          <p className="type-small text-[#5A5E57] mt-4 pt-4 border-t border-[#8B8F87]/30">
            Faceless by intention — the work speaks first.
          </p>
        </div>
      )}

      <div className="mt-3 flex items-center justify-between gap-4">
        <span className="type-label text-[#5A5E57]">
          {showStudioCard ? 'Capabilities overview' : 'Studio desk · AI Travel Planner on screen'}
        </span>
        <button
          type="button"
          onClick={() => setShowStudioCard((prev) => !prev)}
          className="type-label text-[#4A6652] hover:text-[#1E2A24] underline underline-offset-4 decoration-[#B89B5E] transition-colors cursor-pointer py-2 px-1 whitespace-nowrap"
        >
          {showStudioCard ? 'View studio desk' : 'Flip to Studio Card'}
        </button>
      </div>
    </div>
  );
}
