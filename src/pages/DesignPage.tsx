import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { ClosingCTA } from '../components/sections/ClosingCTA';
import { BackToDoorsButton, EditorialLink, HeaderBand } from '../components/ui/Buttons';
import {
  DESIGN_COVERS,
  MICROSTOCK_PLATFORMS,
  PHOTOGRAPHY_PLATES,
  type PageRoute,
  type PhotoPlate,
} from '../data/studioContent';

interface DesignPageProps {
  onNavigate: (route: PageRoute) => void;
}

const PHOTO_CATEGORIES: Array<'All' | PhotoPlate['category']> = [
  'All',
  'Landscape',
  'Water & Flow',
  'Twilight & Light',
  'Botanicals',
  'Still Life',
  'Field Life',
];

export function DesignPage({ onNavigate }: DesignPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PhotoPlate['category']>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePlates = useMemo(() => {
    if (selectedCategory === 'All') return PHOTOGRAPHY_PLATES;
    return PHOTOGRAPHY_PLATES.filter((plate) => plate.category === selectedCategory);
  }, [selectedCategory]);

  const activePlate = activeIndex !== null ? visiblePlates[activeIndex] ?? null : null;

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visiblePlates.length === 0) return null;
      return (prev - 1 + visiblePlates.length) % visiblePlates.length;
    });
  }, [visiblePlates.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visiblePlates.length === 0) return null;
      return (prev + 1) % visiblePlates.length;
    });
  }, [visiblePlates.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  const handleCategoryChange = (category: 'All' | PhotoPlate['category']) => {
    setSelectedCategory(category);
    setActiveIndex(null);
  };

  return (
    <div>
      <HeaderBand
        plaque="DESIGN + PHOTO"
        title="Design and Photography"
        subtitle="Covers, brands and photographs with a calm, editorial eye."
        stripeColor="#8AA08B"
      />

      {/* Section 2: What I make */}
      <section className="bg-[#F6F1E7] py-14 md:py-20 border-b border-[#8B8F87]/20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <p className="type-label text-[#4A6652] mb-6">What I make</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Ebook covers',
                desc: 'Clean typographic covers built for digital shops and print.',
                href: '#covers',
              },
              {
                title: 'Brand identity',
                desc: 'Quiet color systems, monograms, and editorial web direction.',
                href: '#covers',
              },
              {
                title: 'Templates',
                desc: 'Structured planners and Notion/PDF toolkits ready for everyday use.',
                href: '#covers',
              },
              {
                title: 'Photographs',
                desc: 'Natural light studies, quiet scenes, and licensed stock imagery.',
                href: '#photography',
              },
            ].map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="group bg-[#EDE6D8] rounded-[8px] p-6 block transition-colors hover:bg-[#E6DEC9]"
              >
                <h2 className="type-h3 text-[#1E2A24] group-hover:text-[#4A6652] transition-colors">
                  {item.title}
                </h2>
                <p className="type-small text-[#5A5E57] mt-2">{item.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Design work */}
      <section id="covers" className="bg-[#F6F1E7] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <p className="type-label text-[#4A6652] mb-2">Published editions</p>
          <h2 className="type-h2 text-[#1E2A24] mb-10">Ebook covers and template design</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DESIGN_COVERS.map((item) => (
              <div
                key={item.id}
                className="group bg-[#EDE6D8] rounded-[12px] p-6 md:p-7 studio-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-video w-full rounded-[8px] overflow-hidden bg-[#F6F1E7] border border-[#8B8F87]/20 mb-5">
                    <img
                      src={item.imageSrc}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain block transition-transform duration-200 group-hover:scale-[1.01]"
                    />
                  </div>
                  <span className="type-label text-[#4A6652]">{item.category}</span>
                  <h3 className="type-h3 text-[#1E2A24] mt-2">{item.title}</h3>
                  <p className="type-small text-[#5A5E57] mt-2">{item.description}</p>
                </div>

                {item.link && (
                  <div className="mt-5 pt-4 border-t border-[#8B8F87]/25">
                    <EditorialLink href={item.link} target="_blank" rel="noopener noreferrer">
                      View on Gumroad
                    </EditorialLink>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Microstock Contributor Portfolios (Deep Forest Charcoal) */}
      <section
        id="microstock"
        className="bg-[#1E2A24] text-[#F6F1E7] py-16 md:py-24 border-t border-[#8AA08B]/15"
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
            <div>
              <p className="type-label text-[#B89B5E] mb-2">Stock &amp; licensing</p>
              <h2 className="type-h2 text-[#F6F1E7] text-balance">Microstock contributor</h2>
              <p className="type-body text-[#EDE6D8]/80 mt-3 max-w-xl">
                I also contribute royalty-free photography, vector graphics, and editorial assets
                across four international stock marketplaces.
              </p>
            </div>
            <p className="type-label text-[#8AA08B] shrink-0">
              4 Agencies · Commercial Licensing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MICROSTOCK_PLATFORMS.map((platform) => (
              <a
                key={platform.id}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#131C17] rounded-[12px] border border-[#8AA08B]/20 hover:border-[#B89B5E]/60 p-6 md:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#B89B5E] focus-visible:outline-offset-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="type-label text-[#B89B5E] tabular-nums">
                      {platform.index} · {platform.focus}
                    </span>
                    <ArrowUpRight
                      className="w-5 h-5 text-[#8AA08B] group-hover:text-[#B89B5E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-serif font-medium text-[26px] leading-[32px] text-[#F6F1E7] mt-5">
                    {platform.name}
                  </h3>
                  <p className="type-small text-[#EDE6D8]/80 mt-2.5 max-w-[46ch]">
                    {platform.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#8AA08B]/15 flex items-center justify-between gap-4">
                  <span className="font-mono text-[12px] tracking-[0.04em] text-[#8AA08B] truncate">
                    {platform.handle}
                  </span>
                  <span className="text-[14px] font-medium text-[#F6F1E7] underline underline-offset-4 decoration-[#B89B5E]/70 group-hover:text-[#B89B5E] transition-colors whitespace-nowrap shrink-0">
                    View portfolio
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Curated 17-Plate Photography Gallery */}
      <section id="photography" className="bg-[#EDE6D8] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="type-label text-[#4A6652] mb-2">Photography</p>
              <h2 className="type-h2 text-[#1E2A24] text-balance">Selected photographs</h2>
              <p className="type-body text-[#5A5E57] mt-3 max-w-xl">
                Seventeen unhurried field studies in natural light — morning mist, river tides,
                botanical details, and quiet dusk horizons.
              </p>
            </div>
            <p className="type-label text-[#4A6652] tabular-nums shrink-0">
              {PHOTOGRAPHY_PLATES.length} Plates · Natural Light Studies
            </p>
          </div>

          {/* Editorial Underline Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter photograph series"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-4 mb-10 border-b border-[#8B8F87]/30"
          >
            {PHOTO_CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? PHOTOGRAPHY_PLATES.length
                  : PHOTOGRAPHY_PLATES.filter((p) => p.category === category).length;
              const isSelected = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`pb-2 -mb-[17px] border-b-2 text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'border-[#1E2A24] text-[#1E2A24]'
                      : 'border-transparent text-[#5A5E57] hover:text-[#1E2A24]'
                  }`}
                >
                  <span>{category}</span>
                  <span className="font-mono text-[11px] text-[#5A5E57] ml-1.5 tabular-nums">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Balanced CSS Masonry Grid preserving true portrait & landscape aspect ratios */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-7 space-y-7">
            {visiblePlates.map((plate, index) => (
              <figure
                key={plate.id}
                className="break-inside-avoid bg-[#F6F1E7] rounded-[12px] p-4 studio-shadow border border-[#8B8F87]/15"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group relative block w-full overflow-hidden rounded-[8px] bg-[#131C17] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#4A6652] focus-visible:outline-offset-2"
                  aria-label={`Open full view of Plate ${plate.plateNumber}: ${plate.title}`}
                >
                  <img
                    src={plate.imageSrc}
                    alt={plate.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  <span
                    className="absolute right-3 bottom-3 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#131C17]/75 text-[#F6F1E7] opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </button>

                <figcaption className="pt-4 px-1 pb-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#4A6652] tabular-nums">
                      Plate {plate.plateNumber}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A5E57]">
                      {plate.category}
                    </span>
                  </div>
                  <h3 className="font-serif font-medium text-[20px] leading-[26px] text-[#1E2A24] mt-1.5">
                    {plate.title}
                  </h3>
                  <p className="type-small text-[#5A5E57] mt-1.5 leading-relaxed">
                    {plate.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Viewer */}
      {activePlate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Plate ${activePlate.plateNumber}: ${activePlate.title}`}
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-[#131C17]/95 p-4 md:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-[#F6F1E7] rounded-[12px] overflow-hidden studio-shadow grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)] max-h-[90vh]"
          >
            {/* Uncropped full photo viewer */}
            <div className="bg-[#131C17] flex items-center justify-center p-4 md:p-6 min-h-[280px] max-h-[60vh] lg:max-h-[90vh]">
              <img
                src={activePlate.imageSrc}
                alt={activePlate.alt}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[54vh] lg:max-h-[82vh] w-auto h-auto object-contain block"
              />
            </div>

            {/* Editorial Caption & Controls Column */}
            <div className="p-6 md:p-8 flex flex-col justify-between bg-[#F6F1E7] overflow-y-auto">
              <div>
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#8B8F87]/25">
                  <div>
                    <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#4A6652] tabular-nums">
                      Plate {activePlate.plateNumber} · {activePlate.category}
                    </p>
                    <h3 className="font-serif font-medium text-[26px] leading-[32px] text-[#1E2A24] mt-2">
                      {activePlate.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#8B8F87]/50 text-[#1E2A24] hover:bg-[#EDE6D8] transition-colors cursor-pointer shrink-0"
                    aria-label="Close photograph viewer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="type-body text-[#5A5E57] mt-5">{activePlate.caption}</p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#8B8F87]/25 flex items-center justify-between gap-3">
                <span className="font-mono text-[12px] text-[#5A5E57] tabular-nums">
                  {activeIndex !== null ? activeIndex + 1 : 1} of {visiblePlates.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full border border-[#8B8F87]/50 text-[#1E2A24] text-[13px] font-medium hover:bg-[#EDE6D8] transition-colors cursor-pointer"
                    aria-label="Previous photograph"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full bg-[#1E2A24] text-[#F6F1E7] text-[13px] font-medium hover:bg-[#4A6652] transition-colors cursor-pointer"
                    aria-label="Next photograph"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <ClosingCTA onNavigate={onNavigate} showEmail={false} />
      <BackToDoorsButton onNavigate={onNavigate} />
    </div>
  );
}
