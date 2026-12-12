import { ArchedDoor } from '../components/artwork/ArchedDoor';
import { StudioButton } from '../components/ui/Buttons';
import { DOORS, type PageRoute } from '../data/studioContent';

interface NotFoundPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const writingDoor = DOORS.find((d) => d.id === 'writing')!;

  return (
    <section className="bg-[#131C17] text-[#F6F1E7] py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-4 max-w-[260px] mx-auto w-full">
          <ArchedDoor
            plaque={writingDoor.plaque}
            color={writingDoor.color}
            frameColor={writingDoor.frameColor}
            panelColor={writingDoor.panelColor}
            ajar
          />
        </div>
        <div className="md:col-span-8">
          <p className="type-label text-[#B89B5E] mb-3">404</p>
          <h1 className="type-h1 text-[#F6F1E7] max-w-xl">
            This door leads nowhere. Let&apos;s take you home.
          </h1>
          <div className="mt-8">
            <StudioButton dark onClick={() => onNavigate('/')}>
              Back to home
            </StudioButton>
          </div>
        </div>
      </div>
    </section>
  );
}
