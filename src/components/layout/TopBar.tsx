import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Monogram } from '../artwork/Monogram';
import { StudioButton } from '../ui/Buttons';
import type { PageRoute } from '../../data/studioContent';

interface TopBarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Development', route: '/development' },
  { label: 'Design', route: '/design' },
  { label: 'Writing', route: '/writing' },
  { label: 'Shop', route: '/shop' },
  { label: 'All work', route: '/all-work' },
  { label: 'My story', route: '/my-story' },
  { label: 'Contact', route: '/contact' },
];

function useDhakaClock() {
  const [label, setLabel] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date();
        const time = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Dhaka',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        const date = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Dhaka',
          day: 'numeric',
          month: 'short',
        }).format(now);
        setLabel(`Dhaka · ${time} · ${date}`);
      } catch {
        setLabel('Dhaka · Studio');
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  return label;
}

export function TopBar({ currentRoute, onNavigate }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const dhakaTime = useDhakaClock();

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const isRouteActive = (route: PageRoute) => {
    if (route === '/writing' && (currentRoute.startsWith('/writing') || currentRoute.startsWith('/notes'))) {
      return true;
    }
    if (route === '/development' && currentRoute.startsWith('/work')) {
      return true;
    }
    return currentRoute === route;
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 lg:h-[72px] bg-[#F6F1E7]/95 backdrop-blur-sm border-b border-[#8B8F87]/25">
        <div className="max-w-[1200px] mx-auto h-full px-5 md:px-8 lg:px-12 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand mark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="whitespace-nowrap shrink-0 rounded-md"
            aria-label="Junainah Studio home"
          >
            <Monogram />
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-[15px] font-medium text-[#1E2A24]"
          >
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.route);
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.route);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#4A6652] ${
                    active ? 'underline underline-offset-8 decoration-2 decoration-[#B89B5E]' : ''
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Dhaka time (wide screens) + Start a project CTA + Mobile Menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            {dhakaTime && (
              <span className="hidden xl:inline-block type-label text-[#5A5E57] tabular-nums mr-1 whitespace-nowrap">
                {dhakaTime}
              </span>
            )}
            <StudioButton
              onClick={() => onNavigate('/contact')}
              className="!h-10 lg:!h-11 !px-4 lg:!px-5 !text-[14px] lg:!text-[15px]"
            >
              Start a project
            </StudioButton>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#8B8F87]/50 text-[#1E2A24] hover:bg-[#EDE6D8] transition-colors cursor-pointer"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#131C17] text-[#F6F1E7] flex flex-col justify-between p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onNavigate('/');
              }}
            >
              <Monogram dark />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#8AA08B]/40 text-[#F6F1E7] hover:bg-[#1E2A24] cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="my-10 flex flex-col gap-5" aria-label="Mobile primary">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onNavigate('/');
              }}
              className="font-serif text-[28px] leading-[34px] text-[#F6F1E7] hover:text-[#B89B5E]"
            >
              Home
            </a>
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.route);
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    onNavigate(item.route);
                  }}
                  className={`font-serif text-[28px] leading-[34px] transition-colors ${
                    active ? 'text-[#B89B5E] underline underline-offset-8' : 'text-[#F6F1E7] hover:text-[#8AA08B]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-[#8AA08B]/25 flex flex-col gap-4">
            {dhakaTime && <p className="type-label text-[#8AA08B]">{dhakaTime}</p>}
            <StudioButton
              dark
              onClick={() => {
                setMobileOpen(false);
                onNavigate('/contact');
              }}
              className="w-full"
            >
              Start a project
            </StudioButton>
          </div>
        </div>
      )}
    </>
  );
}
