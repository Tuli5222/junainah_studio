import { Camera } from 'lucide-react';
import { ClosingCTA } from '../components/sections/ClosingCTA';
import { StoryTimeline } from '../components/sections/StoryTimeline';
import { EditorialLink, HeaderBand } from '../components/ui/Buttons';
import {
  ABOUT_PARAGRAPHS,
  MICROSTOCK_PLATFORMS,
  STUDIO_INFO,
  TOOLS_I_USE,
  type PageRoute,
} from '../data/studioContent';

interface MyStoryPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function MyStoryPage({ onNavigate }: MyStoryPageProps) {
  const studioFrames = [
    'Desk and laptop workspace',
    'Open poem notebook',
    'Sketchbook and pen study',
  ];

  return (
    <div>
      <HeaderBand
        plaque="ABOUT"
        title="My story"
        subtitle="A little technology, a little art, and a lot of curiosity."
        stripeColor="#B89B5E"
      />

      {/* Section 2: About */}
      <section className="bg-[#F6F1E7] py-16 md:py-24 border-b border-[#8B8F87]/20">
        <div className="max-w-[820px] mx-auto px-5 md:px-8">
          <p className="type-label text-[#4A6652] mb-6">About the studio</p>
          <div className="space-y-6 max-w-[68ch]">
            {ABOUT_PARAGRAPHS.map((p, idx) => (
              <p key={idx} className="type-body-lg text-[#1E2A24]">
                {p}
              </p>
            ))}
          </div>
          <p className="font-serif font-medium text-[20px] text-[#1E2A24] mt-8 pt-6 border-t border-[#8B8F87]/30">
            {STUDIO_INFO.founder}, Founder, {STUDIO_INFO.name}
          </p>
        </div>
      </section>

      {/* Section 3: The story so far */}
      <section className="bg-[#1E2A24] text-[#F6F1E7] py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <StoryTimeline showReadStoryLink={false} dark />
        </div>
      </section>

      {/* Section 4: Tools I use */}
      <section className="bg-[#F6F1E7] py-14 md:py-20 border-b border-[#8B8F87]/20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <p className="type-label text-[#4A6652] mb-6">Tools I use</p>
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {TOOLS_I_USE.map((tool) => (
              <span
                key={tool}
                className="font-serif text-[22px] md:text-[26px] text-[#1E2A24]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Behind the studio (3 workspace frames without faces) */}
      <section className="bg-[#EDE6D8] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="type-label text-[#4A6652] mb-2">Behind the studio</p>
              <h2 className="type-h2 text-[#1E2A24]">Workspace notes</h2>
            </div>
            <p className="type-small text-[#5A5E57]">
              Desk, notebooks, and camera studies — faceless by intention.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {studioFrames.map((caption, idx) => (
              <div
                key={caption}
                className="aspect-[4/3] rounded-[8px] border border-dashed border-[#8B8F87] bg-[#F6F1E7]/75 p-6 flex flex-col items-center justify-center text-center"
              >
                <Camera className="w-5 h-5 text-[#5A5E57] mb-2" aria-hidden="true" />
                <span className="type-label text-[#5A5E57]">Frame 0{idx + 1}</span>
                <p className="type-small text-[#5A5E57] mt-1">{caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Ventures & Microstock */}
      <section className="bg-[#F6F1E7] py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="bg-[#EDE6D8] rounded-[12px] p-6 md:p-8 border border-[#8B8F87]/25 flex flex-col justify-between">
            <div>
              <span className="type-label text-[#7D6226]">Ventures</span>
              <h2 className="type-h3 text-[#1E2A24] mt-2">{STUDIO_INFO.ventures.name}</h2>
              <p className="type-small text-[#5A5E57] mt-2">
                {STUDIO_INFO.ventures.description}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#8B8F87]/20">
              <EditorialLink
                href={STUDIO_INFO.ventures.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit {STUDIO_INFO.ventures.name}
              </EditorialLink>
            </div>
          </div>

          <div className="bg-[#EDE6D8] rounded-[12px] p-6 md:p-8 border border-[#8B8F87]/25 flex flex-col justify-between">
            <div>
              <span className="type-label text-[#4A6652]">Stock &amp; licensing</span>
              <h2 className="type-h3 text-[#1E2A24] mt-2">Microstock contributor</h2>
              <p className="type-small text-[#5A5E57] mt-2">
                Royalty-free photographs, vector illustrations, and editorial assets published for
                commercial licensing across four stock agencies.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#8B8F87]/20 flex flex-wrap items-center gap-x-5 gap-y-2">
              {MICROSTOCK_PLATFORMS.map((platform) => (
                <EditorialLink
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px]"
                >
                  {platform.name}
                </EditorialLink>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingCTA onNavigate={onNavigate} showEmail={false} />
    </div>
  );
}
