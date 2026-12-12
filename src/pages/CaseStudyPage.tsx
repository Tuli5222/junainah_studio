import { useEffect, useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { MonitorMockup } from '../components/artwork/Mockups';
import { ClosingCTA } from '../components/sections/ClosingCTA';
import { HeaderBand, StatusTag } from '../components/ui/Buttons';
import { PROJECTS, type PageRoute } from '../data/studioContent';

interface CaseStudyPageProps {
  slug: string;
  onNavigate: (route: PageRoute) => void;
}

export function CaseStudyPage({ slug, onNavigate }: CaseStudyPageProps) {
  const project = PROJECTS.find((p) => p.slug === slug);
  const [activeImage, setActiveImage] = useState<{ src: string; caption: string; alt: string } | null>(
    null
  );

  useEffect(() => {
    if (!activeImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveImage(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeImage]);

  if (!project || !project.caseStudy) {
    return (
      <section className="bg-[#F6F1E7] py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <h1 className="type-h1 text-[#1E2A24]">Case study not found</h1>
          <p className="type-body text-[#5A5E57] mt-4">
            That project record is not available yet.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/development')}
            className="mt-6 inline-flex items-center gap-2 text-[#4A6652] underline underline-offset-4 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Development</span>
          </button>
        </div>
      </section>
    );
  }

  const cs = project.caseStudy;

  return (
    <div>
      <HeaderBand
        plaque="CASE STUDY"
        title={project.title}
        subtitle={project.summary}
        stripeColor="#EDE6D8"
      />

      <section className="bg-[#F6F1E7] py-12 md:py-20">
        <div className="max-w-[900px] mx-auto px-5 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#8B8F87]/25">
            <div className="flex items-center gap-3">
              <StatusTag status={project.status} />
              <span className="type-label text-[#5A5E57]">{project.year}</span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full h-11 px-5 bg-[#1E2A24] text-[#F6F1E7] text-[15px] font-semibold hover:bg-[#4A6652] transition-colors"
                >
                  Visit live site
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full h-11 px-5 border border-[#8B8F87] text-[#1E2A24] text-[15px] font-medium hover:bg-[#EDE6D8] transition-colors"
                >
                  View on GitHub
                </a>
              )}
            </div>
          </div>

          <div className="my-10 group">
            <MonitorMockup variant={project.mockupVariant} title={project.title} />
          </div>

          {/* Exact headings order from PDF Page 25: Overview, Goal, My role, Tools, Process, Result, Links */}
          <div className="space-y-10 max-w-[68ch]">
            <div>
              <h2 className="type-h3 text-[#1E2A24]">Overview</h2>
              <p className="type-body text-[#5A5E57] mt-3">{cs.overview}</p>
            </div>

            <div>
              <h2 className="type-h3 text-[#1E2A24]">Goal</h2>
              <p className="type-body text-[#5A5E57] mt-3">{cs.goal}</p>
            </div>

            <div>
              <h2 className="type-h3 text-[#1E2A24]">My role</h2>
              <p className="type-body text-[#5A5E57] mt-3">{cs.myRole}</p>
            </div>

            <div>
              <h2 className="type-h3 text-[#1E2A24]">Tools</h2>
              <p className="type-body text-[#5A5E57] mt-3">{cs.toolsDetail}</p>
              <p className="type-label text-[#4A6652] mt-3">{project.tools.join(' · ')}</p>
            </div>

            <div>
              <h2 className="type-h3 text-[#1E2A24]">Process</h2>
              <p className="type-body text-[#5A5E57] mt-3">{cs.process}</p>
            </div>

            <div>
              <h2 className="type-h3 text-[#1E2A24]">Result</h2>
              <p className="type-body text-[#5A5E57] mt-3">{cs.result}</p>
            </div>
          </div>

          {/* Real screenshots or placeholder frames for Result */}
          <div
            className={`grid grid-cols-1 ${
              cs.screenshots.length === 1 ? 'md:grid-cols-1 max-w-lg' : 'md:grid-cols-2'
            } gap-6 mt-10`}
          >
            {cs.screenshots.map((shot) => (
              <div key={shot.caption} className="bg-[#EDE6D8] rounded-[8px] p-4 studio-shadow">
                {shot.imageSrc ? (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage({
                        src: shot.imageSrc!,
                        caption: shot.caption,
                        alt: shot.alt ?? shot.caption,
                      })
                    }
                    className="block w-full aspect-[16/10] rounded-[6px] overflow-hidden bg-[#F6F1E7] border border-[#8B8F87]/30 cursor-zoom-in"
                    aria-label={`Inspect ${shot.caption}`}
                  >
                    <img
                      src={shot.imageSrc}
                      alt={shot.alt ?? shot.caption}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top block transition-transform duration-200 hover:scale-[1.02]"
                    />
                  </button>
                ) : (
                  <div className="aspect-[16/10] rounded-[6px] bg-[#F6F1E7] border border-[#8B8F87]/30 flex flex-col justify-between p-4">
                    <span className="type-label text-[#4A6652]">{shot.variant}</span>
                    <div className="space-y-2">
                      <div className="h-2.5 w-3/4 rounded bg-[#1E2A24]/15" />
                      <div className="h-2.5 w-1/2 rounded bg-[#B89B5E]/35" />
                    </div>
                  </div>
                )}
                <p className="type-small text-[#5A5E57] mt-3">{shot.caption}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#8B8F87]/25">
            <h2 className="type-h3 text-[#1E2A24]">Links</h2>
            <div className="mt-4 flex flex-wrap items-center gap-5">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full h-12 px-6 bg-[#1E2A24] text-[#F6F1E7] text-[16px] font-semibold hover:bg-[#4A6652] transition-colors"
                >
                  Visit live site
                </a>
              ) : (
                <span className="type-small text-[#7D6226]">
                  Live URL will be added when the active build ships.
                </span>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full h-12 px-6 border border-[#8B8F87] text-[#1E2A24] text-[16px] font-medium hover:bg-[#EDE6D8] transition-colors"
                >
                  View on GitHub
                </a>
              )}
              <button
                type="button"
                onClick={() => onNavigate('/development')}
                className="inline-flex items-center gap-2 text-[#4A6652] hover:text-[#1E2A24] underline underline-offset-4 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Development</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.caption}
          onClick={() => setActiveImage(null)}
          className="fixed inset-0 z-50 bg-[#131C17]/90 p-4 md:p-8 flex flex-col items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#F6F1E7] rounded-[12px] p-4 md:p-6 studio-shadow"
          >
            <div className="flex items-center justify-between gap-4 pb-3 mb-3 border-b border-[#8B8F87]/25">
              <p className="type-small font-medium text-[#1E2A24]">{activeImage.caption}</p>
              <button
                type="button"
                onClick={() => setActiveImage(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#8B8F87]/50 text-[#1E2A24] hover:bg-[#EDE6D8] cursor-pointer"
                aria-label="Close screenshot preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-auto rounded-[6px]">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                referrerPolicy="no-referrer"
                className="w-full h-auto block mx-auto"
              />
            </div>
          </div>
        </div>
      )}

      <ClosingCTA onNavigate={onNavigate} />
    </div>
  );
}
