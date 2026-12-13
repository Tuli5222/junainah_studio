import { useState } from 'react';
import { EditorialLink, HeaderBand, StatusTag } from '../components/ui/Buttons';
import {
  MICROSTOCK_PLATFORMS,
  NOTES,
  POEMS,
  PRODUCTS,
  PROJECTS,
  type PageRoute,
} from '../data/studioContent';

interface AllWorkPageProps {
  onNavigate: (route: PageRoute) => void;
}

type CategoryFilter = 'all' | 'development' | 'design-shop' | 'writing';

export function AllWorkPage({ onNavigate }: AllWorkPageProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  return (
    <div>
      <HeaderBand
        plaque="INDEX"
        title="All work"
        subtitle="A plain list of every project, digital edition, poem, and studio note — no doors required."
        stripeColor="#8AA08B"
      />

      <section className="bg-[#F6F1E7] py-14 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter studio index"
            className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-[#EDE6D8] border border-[#8B8F87]/25 mb-12"
          >
            {(
              [
                { id: 'all', label: 'Everything' },
                { id: 'development', label: 'Development' },
                { id: 'design-shop', label: 'Design & Shop' },
                { id: 'writing', label: 'Writing' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-5 h-10 text-[15px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-[#1E2A24] text-[#F6F1E7]'
                    : 'text-[#5A5E57] hover:text-[#1E2A24]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-16">
            {/* Development Projects */}
            {(filter === 'all' || filter === 'development') && (
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#8B8F87]/35">
                  <h2 className="type-h2 text-[#1E2A24]">Development</h2>
                  <EditorialLink onClick={() => onNavigate('/development')}>
                    Open Development door
                  </EditorialLink>
                </div>

                <div className="divide-y divide-[#8B8F87]/25">
                  {PROJECTS.map((project) => (
                    <div
                      key={project.slug}
                      className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="max-w-2xl">
                        <div className="flex items-center gap-3">
                          <StatusTag status={project.status} />
                          <span className="type-label text-[#5A5E57]">{project.year}</span>
                        </div>
                        <h3 className="type-h3 text-[#1E2A24] mt-2">{project.title}</h3>
                        <p className="type-small text-[#5A5E57] mt-1">{project.summary}</p>
                        <p className="type-label text-[#4A6652] mt-2">
                          {project.tools.join(' · ')}
                        </p>
                      </div>
                      <div className="flex items-center gap-5 shrink-0">
                        {project.caseStudy && (
                          <EditorialLink onClick={() => onNavigate(`/work/${project.slug}`)}>
                            Case study
                          </EditorialLink>
                        )}
                        {project.liveUrl && (
                          <EditorialLink
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {project.tier === 'earlier' ? 'Repo' : 'Live site'}
                          </EditorialLink>
                        )}
                        {project.githubUrl && (
                          <EditorialLink
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            GitHub
                          </EditorialLink>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Design & Shop */}
            {(filter === 'all' || filter === 'design-shop') && (
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#8B8F87]/35">
                  <h2 className="type-h2 text-[#1E2A24]">Design &amp; Shop</h2>
                  <EditorialLink onClick={() => onNavigate('/shop')}>
                    Open Shop door
                  </EditorialLink>
                </div>

                <div className="divide-y divide-[#8B8F87]/25">
                  {PRODUCTS.map((product) => (
                    <div
                      key={product.id}
                      className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="max-w-2xl">
                        <div className="flex items-center gap-3">
                          <StatusTag
                            status={product.status === 'available' ? 'Available' : 'Coming soon'}
                          />
                          <span className="type-label text-[#5A5E57]">{product.price}</span>
                        </div>
                        <h3 className="type-h3 text-[#1E2A24] mt-2">{product.title}</h3>
                        <p className="type-small text-[#5A5E57] mt-1">{product.subtitle}</p>
                      </div>
                      <div className="shrink-0">
                        {product.link ? (
                          <EditorialLink
                            href={product.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {product.buttonLabel}
                          </EditorialLink>
                        ) : (
                          <span className="type-label text-[#5A5E57]">Coming soon</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-[#8B8F87]/35">
                  <p className="type-label text-[#4A6652] mb-2">Photography &amp; licensing</p>
                  <div className="divide-y divide-[#8B8F87]/25">
                    <div className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="max-w-2xl">
                        <div className="flex items-center gap-2 text-[13px] text-[#5A5E57]">
                          <span className="font-mono tabular-nums text-[#7D6226]">17 Plates</span>
                          <span aria-hidden="true">·</span>
                          <span>Natural Light &amp; Field Studies</span>
                        </div>
                        <h3 className="type-h3 text-[#1E2A24] mt-1">Selected Photographs</h3>
                        <p className="type-small text-[#5A5E57] mt-1">
                          Curated field studies spanning misty hill ridges, waterfalls, river
                          boatmen, botanical blooms, and dusk skylines.
                        </p>
                      </div>
                      <div className="shrink-0">
                        <EditorialLink onClick={() => onNavigate('/design')}>
                          Open Photography gallery
                        </EditorialLink>
                      </div>
                    </div>
                    {MICROSTOCK_PLATFORMS.map((platform) => (
                      <div
                        key={platform.id}
                        className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="max-w-2xl">
                          <div className="flex items-center gap-2 text-[13px] text-[#5A5E57]">
                            <span className="font-mono tabular-nums text-[#7D6226]">
                              {platform.index}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{platform.focus}</span>
                            <span aria-hidden="true">·</span>
                            <span>{platform.handle}</span>
                          </div>
                          <h3 className="type-h3 text-[#1E2A24] mt-1">{platform.name}</h3>
                          <p className="type-small text-[#5A5E57] mt-1">{platform.description}</p>
                        </div>
                        <div className="shrink-0">
                          <EditorialLink
                            href={platform.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View portfolio
                          </EditorialLink>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Writing */}
            {(filter === 'all' || filter === 'writing') && (
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#8B8F87]/35">
                  <h2 className="type-h2 text-[#1E2A24]">Writing</h2>
                  <EditorialLink onClick={() => onNavigate('/writing')}>
                    Open Writing door
                  </EditorialLink>
                </div>

                <div className="divide-y divide-[#8B8F87]/25">
                  {POEMS.map((poem) => (
                    <div
                      key={poem.slug}
                      className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <span className="type-label text-[#7D6226]">Poem · {poem.date}</span>
                        <h3 className="type-h3 text-[#1E2A24] mt-1">{poem.title}</h3>
                      </div>
                      <EditorialLink onClick={() => onNavigate(`/writing/${poem.slug}`)}>
                        Read poem
                      </EditorialLink>
                    </div>
                  ))}
                  {NOTES.map((note) => (
                    <div
                      key={note.slug}
                      className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <span className="type-label text-[#4A6652]">Note · {note.date}</span>
                        <h3 className="type-h3 text-[#1E2A24] mt-1">{note.title}</h3>
                      </div>
                      <EditorialLink onClick={() => onNavigate(`/notes/${note.slug}`)}>
                        Read note
                      </EditorialLink>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
