import { Monogram } from '../artwork/Monogram';
import { StudioButton } from '../ui/Buttons';
import { STUDIO_INFO, type PageRoute } from '../../data/studioContent';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  showLargeCTA?: boolean;
}

export function Footer({ onNavigate, showLargeCTA = false }: FooterProps) {
  return (
    <footer className="bg-[#131C17] text-[#F6F1E7] border-t border-[#8AA08B]/15">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12 py-16 md:py-24">
        {showLargeCTA && (
          <div className="pb-14 mb-14 border-b border-[#8AA08B]/20">
            <p className="type-label text-[#B89B5E] mb-4">Next step</p>
            <h2 className="type-h1 text-[#F6F1E7] max-w-2xl">
              Got a project? Let&apos;s build it together.
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <StudioButton dark onClick={() => onNavigate('/contact')}>
                Start a project
              </StudioButton>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="text-[18px] text-[#EDE6D8] underline underline-offset-4 decoration-[#B89B5E] hover:text-[#B89B5E] transition-colors"
              >
                {STUDIO_INFO.email}
              </a>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block"
            >
              <Monogram dark />
            </a>
            <p className="type-small text-[#EDE6D8]/85 mt-4 max-w-sm">
              Digital journals &amp; planners, thoughtful websites, brand design, photography, and
              poetry — built for believers, students, travelers &amp; creators.
            </p>
            <p className="type-small text-[#8AA08B] mt-4">
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="hover:text-[#F6F1E7] underline underline-offset-4 decoration-[#B89B5E]/60"
              >
                {STUDIO_INFO.email}
              </a>
            </p>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-6">
            <div>
              <p className="type-label text-[#B89B5E] mb-4">Studio</p>
              <ul className="space-y-2.5 type-small text-[#EDE6D8]">
                <li>
                  <a
                    href="/all-work"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/all-work');
                    }}
                    className="hover:text-[#B89B5E] transition-colors"
                  >
                    All work
                  </a>
                </li>
                <li>
                  <a
                    href="/development"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/development');
                    }}
                    className="hover:text-[#B89B5E] transition-colors"
                  >
                    Development
                  </a>
                </li>
                <li>
                  <a
                    href="/design"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/design');
                    }}
                    className="hover:text-[#B89B5E] transition-colors"
                  >
                    Design &amp; Photo
                  </a>
                </li>
                <li>
                  <a
                    href="/writing"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/writing');
                    }}
                    className="hover:text-[#B89B5E] transition-colors"
                  >
                    Writing
                  </a>
                </li>
                <li>
                  <a
                    href="/shop"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/shop');
                    }}
                    className="hover:text-[#B89B5E] transition-colors"
                  >
                    Shop
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="type-label text-[#B89B5E] mb-4">About</p>
              <ul className="space-y-2.5 type-small text-[#EDE6D8]">
                <li>
                  <a
                    href="/my-story"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/my-story');
                    }}
                    className="hover:text-[#B89B5E] transition-colors"
                  >
                    My story
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/contact');
                    }}
                    className="hover:text-[#B89B5E] transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="type-label text-[#B89B5E] mb-4">Elsewhere</p>
            <ul className="space-y-2.5 type-small text-[#EDE6D8]">
              <li>
                <a
                  href={STUDIO_INFO.threadsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B89B5E] transition-colors"
                >
                  Threads ({STUDIO_INFO.threadsHandle})
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.gumroadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B89B5E] transition-colors"
                >
                  Gumroad Store
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B89B5E] transition-colors"
                >
                  GitHub
                </a>
              </li>
            </ul>
            <div className="mt-6 pt-4 border-t border-[#8AA08B]/20">
              <p className="type-small text-[#8AA08B]">
                Also from Mosrika:{' '}
                <a
                  href="/my-story"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/my-story');
                  }}
                  className="text-[#F6F1E7] underline underline-offset-4 decoration-[#B89B5E]/60 hover:text-[#B89B5E]"
                >
                  {STUDIO_INFO.ventures.name}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#8AA08B]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 type-small text-[#EDE6D8]/75">
          <p>© 2026 Junainah Studio. Founded by Mosrika Momin Tuli.</p>
          <p>{STUDIO_INFO.domain}</p>
        </div>
      </div>
    </footer>
  );
}
