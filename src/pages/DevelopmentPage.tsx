import { MonitorMockup } from '../components/artwork/Mockups';
import { ClosingCTA } from '../components/sections/ClosingCTA';
import {
  BackToDoorsButton,
  EditorialLink,
  HeaderBand,
  StatusTag,
  StudioButton,
} from '../components/ui/Buttons';
import { PROJECTS, type PageRoute } from '../data/studioContent';

interface DevelopmentPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function DevelopmentPage({ onNavigate }: DevelopmentPageProps) {
  const flagship = PROJECTS.find((p) => p.tier === 'flagship')!;
  const inProgress = PROJECTS.find((p) => p.tier === 'in-progress')!;
  const earlier = PROJECTS.filter((p) => p.tier === 'earlier');

  return (
    <div>
      <HeaderBand
        plaque="DEVELOPMENT"
        title="Development"
        subtitle="Websites and apps that are fast, clear and easy to use."
        stripeColor="#EDE6D8"
      />

      {/* Section 2: What I build */}
      <section className="bg-[#F6F1E7] py-14 md:py-20 border-b border-[#8B8F87]/20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <p className="type-label text-[#4A6652] mb-6">What I build</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#EDE6D8] rounded-[8px] p-6">
              <h2 className="type-h3 text-[#1E2A24]">Web apps</h2>
              <p className="type-small text-[#5A5E57] mt-2">
                Full React, TypeScript, and Express interfaces built for real everyday workflows and calm navigation.
              </p>
            </div>
            <div className="bg-[#EDE6D8] rounded-[8px] p-6">
              <h2 className="type-h3 text-[#1E2A24]">AI-powered tools</h2>
              <p className="type-small text-[#5A5E57] mt-2">
                Structured Gemini-backed planners and assistants with practical outputs instead of noisy chat boxes.
              </p>
            </div>
            <div className="bg-[#EDE6D8] rounded-[8px] p-6">
              <h2 className="type-h3 text-[#1E2A24]">Front-end websites</h2>
              <p className="type-small text-[#5A5E57] mt-2">
                Responsive, accessible sites with careful typography, clean code, and fast mobile loads.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Flagship project */}
      <section className="bg-[#F6F1E7] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <p className="type-label text-[#4A6652] mb-6">Flagship project</p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 group">
              <MonitorMockup variant={flagship.mockupVariant} title={flagship.title} />
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <StatusTag status={flagship.status} />
                <span className="type-label text-[#5A5E57]">{flagship.year}</span>
              </div>
              <h2 className="type-h2 text-[#1E2A24] mt-4">{flagship.title}</h2>
              <p className="type-body text-[#5A5E57] mt-4">
                Enter a destination, your budget tier, and the number of days you have, and receive a
                paced day-by-day itinerary. Trips can be saved directly on your device and explored on
                an interactive OpenStreetMap view. Designed and built end-to-end so travel planning
                stays quiet and focused.
              </p>
              <p className="type-label text-[#4A6652] mt-5">
                {flagship.tools.join(' · ')}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {flagship.liveUrl && (
                  <a
                    href={flagship.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full h-12 px-6 bg-[#1E2A24] text-[#F6F1E7] text-[16px] font-semibold hover:bg-[#4A6652] transition-colors whitespace-nowrap"
                  >
                    Visit live site
                  </a>
                )}
                <StudioButton
                  variant="secondary"
                  onClick={() => onNavigate(`/work/${flagship.slug}`)}
                >
                  Read the case study
                </StudioButton>
                {flagship.githubUrl && (
                  <EditorialLink
                    href={flagship.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub repo
                  </EditorialLink>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: In progress */}
      <section className="bg-[#EDE6D8] py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <p className="type-label text-[#7D6226] mb-6">In progress</p>
          <div className="bg-[#F6F1E7] rounded-[12px] p-6 md:p-8 studio-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 group">
              <MonitorMockup variant={inProgress.mockupVariant} title={inProgress.title} />
            </div>
            <div className="lg:col-span-7">
              <StatusTag status={inProgress.status} />
              <h2 className="type-h2 text-[#1E2A24] mt-3">{inProgress.title}</h2>
              <p className="type-body text-[#5A5E57] mt-3">
                {inProgress.summary} Core charts, BDT/USD live FX conversion, and CSV/Plaid sandbox
                imports are built; preparing final polish before opening a public preview.
              </p>
              <p className="type-label text-[#5A5E57] mt-4">
                {inProgress.tools.join(' · ')}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <EditorialLink onClick={() => onNavigate(`/work/${inProgress.slug}`)}>
                  View progress notes
                </EditorialLink>
                {inProgress.githubUrl && (
                  <EditorialLink
                    href={inProgress.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub repo
                  </EditorialLink>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Earlier front-end work */}
      <section className="bg-[#F6F1E7] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <p className="type-label text-[#5A5E57] mb-2">Archive</p>
          <h2 className="type-h2 text-[#1E2A24] mb-10">Earlier front-end work</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {earlier.map((project) => (
              <div
                key={project.slug}
                className="group bg-[#EDE6D8] rounded-[8px] p-5 studio-shadow flex flex-col justify-between"
              >
                <div>
                  <MonitorMockup variant={project.mockupVariant} title={project.title} />
                  <div className="mt-5 flex items-center justify-between gap-2">
                    <StatusTag status={project.status} />
                    <span className="type-label text-[#5A5E57]">{project.year}</span>
                  </div>
                  <h3 className="type-h3 text-[#1E2A24] mt-3">{project.title}</h3>
                  <p className="type-small text-[#5A5E57] mt-2">{project.summary}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#8B8F87]/25 flex items-center justify-between gap-3">
                  <span className="type-label text-[#5A5E57] truncate">
                    {project.tools.join(' · ')}
                  </span>
                  {project.liveUrl && (
                    <EditorialLink
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px]"
                    >
                      Repo
                    </EditorialLink>
                  )}
                </div>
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
