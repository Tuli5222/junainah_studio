import { StudioButton } from '../ui/Buttons';
import { STUDIO_INFO, type PageRoute } from '../../data/studioContent';

interface ClosingCTAProps {
  onNavigate: (route: PageRoute) => void;
  showEmail?: boolean;
}

export function ClosingCTA({ onNavigate, showEmail = true }: ClosingCTAProps) {
  return (
    <section className="bg-[#131C17] text-[#F6F1E7] py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
        <p className="type-label text-[#B89B5E] mb-4">Start a conversation</p>
        <h2 className="type-h1 text-[#F6F1E7] max-w-2xl">
          Got a project? Let&apos;s build it together.
        </h2>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <StudioButton dark onClick={() => onNavigate('/contact')}>
            Start a project
          </StudioButton>
          {showEmail && (
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="text-[18px] text-[#EDE6D8] underline underline-offset-4 decoration-[#B89B5E] hover:text-[#B89B5E] transition-colors"
            >
              {STUDIO_INFO.email}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
