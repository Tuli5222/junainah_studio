import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ArchedDoor } from '../components/artwork/ArchedDoor';
import { HeroStillLife } from '../components/artwork/HeroStillLife';
import { BookMockup, MonitorMockup } from '../components/artwork/Mockups';
import { EditorialLink, StatusTag, StudioButton } from '../components/ui/Buttons';
import { FlipTag } from '../components/ui/FlipTag';
import { StoryTimeline } from '../components/sections/StoryTimeline';
import { ClosingCTA } from '../components/sections/ClosingCTA';
import {
  DOORS,
  POEMS,
  PRODUCTS,
  PROJECTS,
  STUDIO_INFO,
  type PageRoute,
} from '../data/studioContent';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const doorsSectionRef = useRef<HTMLElement>(null);
  const doorCardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [enteringDoor, setEnteringDoor] = useState<string | null>(null);

  const flagshipProject = PROJECTS.find((p) => p.slug === 'ai-travel-planner')!;
  const inProgressProject = PROJECTS.find((p) => p.slug === 'finance-manager')!;
  const featuredProduct = PRODUCTS.find((p) => p.id === 'mastering-claude')!;
  const homePoem = POEMS[0]; // The Person You Sing For

  const handleDoorEnter = (e: React.MouseEvent, route: PageRoute, id: string, index: number) => {
    e.preventDefault();
    if (enteringDoor) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 768;
    const cardEl = doorCardRefs.current[index];

    if (prefersReducedMotion || !isDesktop || !cardEl) {
      setEnteringDoor(id);
      window.setTimeout(() => onNavigate(route), prefersReducedMotion ? 0 : 250);
      return;
    }

    setEnteringDoor(id);
    gsap.to(cardEl, {
      scale: 1.35,
      opacity: 0,
      duration: 0.72,
      ease: 'power2.inOut',
      transformOrigin: '78% 58%',
      onComplete: () => {
        onNavigate(route);
      },
    });
  };

  const scrollToDoors = () => {
    doorsSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* SECTION 2: Hero (Warm Ivory) */}
      <section className="bg-[#F6F1E7] pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Artwork on top on phones, on the right on desktop */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <HeroStillLife />
            </div>

            {/* Text left on desktop, below artwork on phones */}
            <div className="order-2 lg:order-1 lg:col-span-6">
              <p className="type-label text-[#4A6652] mb-4">Open for new projects</p>
              <h1 className="type-display text-[#1E2A24]">Hi, I&apos;m Mosrika.</h1>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <span className="font-serif text-[26px] md:text-[32px] leading-[36px] text-[#1E2A24]">
                  I am a
                </span>
                <FlipTag />
              </div>

              <p className="type-body-lg text-[#5A5E57] mt-6 max-w-xl">
                I build websites, design brands, take photographs and write poetry at{' '}
                <span className="text-[#1E2A24] font-medium">Junainah Studio</span>.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <StudioButton onClick={() => onNavigate('/contact')}>
                  Start a project
                </StudioButton>
                <StudioButton variant="secondary" onClick={scrollToDoors}>
                  See my work
                </StudioButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Scroll strip (hidden on phones, pull-cord stays visible on right edge) */}
      <div className="hidden md:block bg-[#F6F1E7] border-t border-b border-[#8B8F87]/20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12 py-4 flex items-center justify-between">
          <span className="type-label text-[#4A6652]">Open for projects</span>
          <button
            type="button"
            onClick={scrollToDoors}
            className="type-label text-[#5A5E57] hover:text-[#1E2A24] transition-colors cursor-pointer"
          >
            Scroll to explore ↓
          </button>
        </div>
      </div>

      {/* SECTION 4: The Four Doors (Deep Forest) */}
      <section
        ref={doorsSectionRef}
        id="doors"
        className="bg-[#131C17] text-[#F6F1E7] py-20 md:py-32 transition-colors duration-300"
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
            <div>
              <p className="type-label text-[#B89B5E] mb-3">Four chapters</p>
              <h2 className="type-h1 text-[#F6F1E7] max-w-2xl">
                Behind every door, a chapter of the studio.
              </h2>
            </div>
            <div className="shrink-0">
              <EditorialLink dark onClick={() => onNavigate('/all-work')}>
                Prefer a list? See all work
              </EditorialLink>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7 lg:gap-8">
            {DOORS.map((door, idx) => (
              <div key={door.id} className="flex flex-col">
                <a
                  ref={(el) => {
                    doorCardRefs.current[idx] = el;
                  }}
                  href={door.route}
                  onClick={(e) => handleDoorEnter(e, door.route, door.id, idx)}
                  aria-label={`Enter ${door.title} chapter: ${door.shortList}`}
                  className="group relative block rounded-[12px] focus-visible:outline-2 focus-visible:outline-[#B89B5E] focus-visible:outline-offset-4"
                >
                  <ArchedDoor
                    plaque={door.plaque}
                    color={door.color}
                    frameColor={door.frameColor}
                    panelColor={door.panelColor}
                  />
                  {/* Hover pill indicator */}
                  <span
                    className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-[#131C17]/95 border border-[#B89B5E] px-3.5 py-1 type-label text-[#B89B5E] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 whitespace-nowrap"
                    aria-hidden="true"
                  >
                    Click to enter
                  </span>
                </a>

                <div className="mt-4 px-1">
                  <h3 className="font-serif font-medium text-[20px] leading-[26px] text-[#F6F1E7]">
                    {door.title}
                  </h3>
                  <p className="type-small text-[#EDE6D8]/75 mt-1">{door.shortList}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Featured work (Warm Ivory) */}
      <section className="bg-[#F6F1E7] py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="type-label text-[#4A6652] mb-2">Selected work</p>
              <h2 className="type-h2 text-[#1E2A24]">Featured across the studio</h2>
            </div>
            <EditorialLink onClick={() => onNavigate('/all-work')}>
              View full studio index
            </EditorialLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Card 1: AI Travel Planner (Live) */}
            <a
              href={`/work/${flagshipProject.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/work/${flagshipProject.slug}`);
              }}
              className="group bg-[#EDE6D8] rounded-[8px] p-5 studio-shadow flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <MonitorMockup
                  variant={flagshipProject.mockupVariant}
                  title={flagshipProject.title}
                />
                <div className="mt-5 flex items-center justify-between gap-2">
                  <StatusTag status={flagshipProject.status} />
                  <span className="type-label text-[#5A5E57]">{flagshipProject.year}</span>
                </div>
                <h3 className="type-h3 text-[#1E2A24] mt-3">{flagshipProject.title}</h3>
                <p className="type-small text-[#5A5E57] mt-2">{flagshipProject.summary}</p>
              </div>
              <p className="type-label text-[#4A6652] mt-5 pt-4 border-t border-[#8B8F87]/25">
                {flagshipProject.tools.slice(0, 3).join(' · ')}
              </p>
            </a>

            {/* Card 2: Personal Finance Dashboard (In progress) */}
            <a
              href={`/work/${inProgressProject.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/work/${inProgressProject.slug}`);
              }}
              className="group bg-[#EDE6D8] rounded-[8px] p-5 studio-shadow flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <MonitorMockup
                  variant={inProgressProject.mockupVariant}
                  title={inProgressProject.title}
                />
                <div className="mt-5 flex items-center justify-between gap-2">
                  <StatusTag status={inProgressProject.status} />
                  <span className="type-label text-[#5A5E57]">{inProgressProject.year}</span>
                </div>
                <h3 className="type-h3 text-[#1E2A24] mt-3">{inProgressProject.title}</h3>
                <p className="type-small text-[#5A5E57] mt-2">{inProgressProject.summary}</p>
              </div>
              <p className="type-label text-[#7D6226] mt-5 pt-4 border-t border-[#8B8F87]/25">
                {inProgressProject.tools.join(' · ')}
              </p>
            </a>

            {/* Card 3: Mastering Claude (Product) */}
            <a
              href="/shop"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/shop');
              }}
              className="group bg-[#EDE6D8] rounded-[8px] p-5 studio-shadow flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <div className={featuredProduct.coverImage ? '' : 'max-w-[200px] mx-auto'}>
                  <BookMockup
                    variant={featuredProduct.coverVariant}
                    title={featuredProduct.title}
                    coverImage={featuredProduct.coverImage}
                    coverAlt={featuredProduct.coverAlt}
                    compact
                  />
                </div>
                <div className="mt-5 flex items-center justify-between gap-2">
                  <StatusTag status="Product" />
                  <span className="type-label text-[#5A5E57]">{featuredProduct.price}</span>
                </div>
                <h3 className="type-h3 text-[#1E2A24] mt-3">{featuredProduct.title}</h3>
                <p className="type-small text-[#5A5E57] mt-2">{featuredProduct.subtitle}</p>
              </div>
              <p className="type-label text-[#4A6652] mt-5 pt-4 border-t border-[#8B8F87]/25">
                Gumroad Digital Edition
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 6: Poem excerpt (Ivory card) */}
      <section className="bg-[#EDE6D8] py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="max-w-[60ch]">
            <p className="type-label text-[#7D6226] mb-4">From the writing desk</p>
            <blockquote className="type-poem text-[#1E2A24] whitespace-pre-line">
              {homePoem.excerptLines.join('\n')}
            </blockquote>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#8B8F87]/30">
              <div>
                <p className="font-serif font-medium text-[20px] text-[#1E2A24]">
                  {homePoem.title}
                </p>
                <p className="type-small text-[#5A5E57]">© {STUDIO_INFO.founder}</p>
              </div>
              <EditorialLink onClick={() => onNavigate('/writing')}>
                Read more poems
              </EditorialLink>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: The story so far (Forest Charcoal with soft gold glow) */}
      <section
        className="bg-[#1E2A24] text-[#F6F1E7] py-20 md:py-32 relative overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 25%, rgba(184, 155, 94, 0.14), transparent 52%)',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <StoryTimeline onNavigate={onNavigate} dark />
        </div>
      </section>

      {/* SECTION 8: Ventures (Forest Charcoal) */}
      <section className="bg-[#1E2A24] text-[#F6F1E7] pb-20 md:pb-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="rounded-[12px] bg-[#131C17] border border-[#B89B5E]/30 px-6 py-6 md:px-8 md:py-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="type-label text-[#B89B5E]">Ventures</span>
              <p className="type-body-lg text-[#F6F1E7] mt-1">
                {STUDIO_INFO.ventures.line}
              </p>
            </div>
            <EditorialLink
              dark
              onClick={() => onNavigate('/my-story')}
              className="shrink-0"
            >
              About the venture
            </EditorialLink>
          </div>
        </div>
      </section>

      {/* SECTION 9: Closing Call to Action (Deep Forest) */}
      <ClosingCTA onNavigate={onNavigate} />
    </div>
  );
}
