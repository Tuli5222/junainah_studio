import { ArrowLeft, ArrowRight } from 'lucide-react';
import { POEMS, STUDIO_INFO, type PageRoute } from '../data/studioContent';

interface PoemPageProps {
  slug: string;
  onNavigate: (route: PageRoute) => void;
}

export function PoemPage({ slug, onNavigate }: PoemPageProps) {
  const index = POEMS.findIndex((p) => p.slug === slug);
  const poem = index >= 0 ? POEMS[index] : null;

  if (!poem) {
    return (
      <section className="bg-[#F6F1E7] py-24">
        <div className="max-w-[680px] mx-auto px-5">
          <h1 className="type-h2 text-[#1E2A24]">Poem not found</h1>
          <button
            type="button"
            onClick={() => onNavigate('/writing')}
            className="mt-6 inline-flex items-center gap-2 text-[#4A6652] underline underline-offset-4 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Writing</span>
          </button>
        </div>
      </section>
    );
  }

  const prevPoem = index > 0 ? POEMS[index - 1] : null;
  const nextPoem = index < POEMS.length - 1 ? POEMS[index + 1] : null;

  return (
    <article className="bg-[#F6F1E7] py-16 md:py-28">
      <div className="max-w-[680px] mx-auto px-5 md:px-8">
        <header className="pb-8 border-b border-[#8B8F87]/30">
          <span className="type-label text-[#7D6226] tabular-nums">{poem.date}</span>
          <h1 className="type-h2 text-[#1E2A24] mt-3">{poem.title}</h1>
        </header>

        <div className="py-10 md:py-12">
          <div className="type-poem text-[#1E2A24] whitespace-pre-line max-w-[58ch]">
            {poem.body}
          </div>
          <p className="type-small text-[#5A5E57] mt-10 pt-6 border-t border-[#8B8F87]/25">
            © {STUDIO_INFO.founder}
          </p>
        </div>

        <nav
          aria-label="Poem navigation"
          className="pt-8 border-t border-[#8B8F87]/30 flex flex-wrap items-center justify-between gap-4"
        >
          <button
            type="button"
            onClick={() => onNavigate('/writing')}
            className="inline-flex items-center gap-2 text-[#4A6652] hover:text-[#1E2A24] underline underline-offset-4 decoration-[#B89B5E] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Writing</span>
          </button>

          <div className="flex items-center gap-6">
            {prevPoem && (
              <button
                type="button"
                onClick={() => onNavigate(`/writing/${prevPoem.slug}`)}
                className="inline-flex items-center gap-1.5 text-[#4A6652] hover:text-[#1E2A24] underline underline-offset-4 decoration-[#B89B5E] cursor-pointer type-small"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous poem</span>
              </button>
            )}
            {nextPoem && (
              <button
                type="button"
                onClick={() => onNavigate(`/writing/${nextPoem.slug}`)}
                className="inline-flex items-center gap-1.5 text-[#4A6652] hover:text-[#1E2A24] underline underline-offset-4 decoration-[#B89B5E] cursor-pointer type-small"
              >
                <span>Next poem</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </nav>
      </div>
    </article>
  );
}
