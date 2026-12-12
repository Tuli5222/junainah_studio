import { ArrowLeft } from 'lucide-react';
import { NOTES, STUDIO_INFO, type PageRoute } from '../data/studioContent';

interface NotePageProps {
  slug: string;
  onNavigate: (route: PageRoute) => void;
}

export function NotePage({ slug, onNavigate }: NotePageProps) {
  const note = NOTES.find((n) => n.slug === slug);

  if (!note) {
    return (
      <section className="bg-[#F6F1E7] py-24">
        <div className="max-w-[700px] mx-auto px-5">
          <h1 className="type-h2 text-[#1E2A24]">Note not found</h1>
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

  return (
    <article className="bg-[#F6F1E7] py-16 md:py-28">
      <div className="max-w-[720px] mx-auto px-5 md:px-8">
        <header className="pb-8 border-b border-[#8B8F87]/30">
          <span className="type-label text-[#7D6226] tabular-nums">{note.date}</span>
          <h1 className="type-h2 text-[#1E2A24] mt-3">{note.title}</h1>
          {note.subtitle && (
            <p className="type-body-lg text-[#5A5E57] mt-4">{note.subtitle}</p>
          )}
        </header>

        <div className="py-10 space-y-5 max-w-[66ch]">
          {note.blocks ? (
            note.blocks.map((block, idx) => {
              if (block.type === 'h2') {
                return (
                  <h2
                    key={idx}
                    className="type-h2 text-[#1E2A24] pt-6 border-t border-[#8B8F87]/25"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.type === 'h3') {
                return (
                  <h3 key={idx} className="type-h3 text-[#1E2A24] pt-3">
                    {block.text}
                  </h3>
                );
              }
              if (block.type === 'ul') {
                return (
                  <ul key={idx} className="space-y-2.5 pl-5 list-disc text-[#1E2A24]">
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="type-body text-[#1E2A24]">
                        {item.label ? (
                          <>
                            <span className="font-semibold text-[#1E2A24]">
                              {/[.:!?]$/.test(item.label) ? `${item.label} ` : `${item.label}: `}
                            </span>
                            <span>{item.text}</span>
                          </>
                        ) : (
                          item.text
                        )}
                      </li>
                    ))}
                  </ul>
                );
              }
              if (block.type === 'links') {
                return (
                  <div key={idx} className="flex flex-wrap items-center gap-4 py-2">
                    {block.items.map((item, linkIdx) => (
                      <a
                        key={item.url}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          linkIdx === 0
                            ? 'inline-flex items-center justify-center rounded-full h-11 px-5 bg-[#1E2A24] text-[#F6F1E7] text-[15px] font-semibold hover:bg-[#4A6652] transition-colors'
                            : 'inline-flex items-center justify-center rounded-full h-11 px-5 border border-[#8B8F87] text-[#1E2A24] text-[15px] font-medium hover:bg-[#EDE6D8] transition-colors'
                        }
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                );
              }
              return (
                <p
                  key={idx}
                  className={
                    block.emphasis
                      ? 'type-body font-semibold text-[#1E2A24]'
                      : 'type-body text-[#1E2A24]'
                  }
                >
                  {block.text}
                </p>
              );
            })
          ) : (
            note.body.map((paragraph, idx) => (
              <p key={idx} className="type-body text-[#1E2A24]">
                {paragraph}
              </p>
            ))
          )}
          <p className="type-small text-[#5A5E57] pt-6 border-t border-[#8B8F87]/25">
            Written by {STUDIO_INFO.founder}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/writing')}
          className="inline-flex items-center gap-2 text-[#4A6652] hover:text-[#1E2A24] underline underline-offset-4 decoration-[#B89B5E] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Writing</span>
        </button>
      </div>
    </article>
  );
}
