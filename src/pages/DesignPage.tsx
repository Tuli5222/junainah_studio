import { ArrowUpRight, Camera } from 'lucide-react';
import { ClosingCTA } from '../components/sections/ClosingCTA';
import { BackToDoorsButton, EditorialLink, HeaderBand } from '../components/ui/Buttons';
import { DESIGN_COVERS, MICROSTOCK_PLATFORMS, type PageRoute } from '../data/studioContent';

interface DesignPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function DesignPage({ onNavigate }: DesignPageProps) {
  const photoSlots = [
    'Morning window light',
    'Dhaka afternoon walk',
    'Studio desk detail',
    'Rain on terracotta',
    'Quiet street corner',
    'Notebook & lens',
  ];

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
              { title: 'Ebook covers', desc: 'Clean typographic covers built for digital shops and print.' },
              { title: 'Brand identity', desc: 'Quiet color systems, monograms, and editorial web direction.' },
              { title: 'Templates', desc: 'Structured planners and Notion/PDF toolkits ready for everyday use.' },
              { title: 'Photographs', desc: 'Natural light studies, quiet scenes, and licensed stock imagery.' },
            ].map((item) => (
              <div key={item.title} className="bg-[#EDE6D8] rounded-[8px] p-6">
                <h2 className="type-h3 text-[#1E2A24]">{item.title}</h2>
                <p className="type-small text-[#5A5E57] mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Design work */}
      <section className="bg-[#F6F1E7] py-16 md:py-24">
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
                    <EditorialLink
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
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

      {/* Section 5: Photography placeholder gallery */}
      <section className="bg-[#EDE6D8] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="type-label text-[#4A6652] mb-2">Photography</p>
              <h2 className="type-h2 text-[#1E2A24]">Photographs coming soon</h2>
            </div>
            <p className="type-small text-[#5A5E57] max-w-md">
              A dedicated Photography door opens once the first 8 to 12 finished plates are curated.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {photoSlots.map((label, idx) => (
              <div
                key={label}
                className="aspect-[4/3] rounded-[8px] border border-dashed border-[#8B8F87] bg-[#F6F1E7]/70 p-4 flex flex-col items-center justify-center text-center"
              >
                <Camera className="w-5 h-5 text-[#5A5E57] mb-2" aria-hidden="true" />
                <span className="type-label text-[#5A5E57]">Plate 0{idx + 1}</span>
                <span className="type-small text-[#5A5E57] mt-1">Photographs coming soon</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA onNavigate={onNavigate} showEmail={false} />
      <BackToDoorsButton onNavigate={onNavigate} />
    </div>
  );
}
