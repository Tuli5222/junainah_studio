import { useState } from 'react';
import {
  BackToDoorsButton,
  EditorialLink,
  HeaderBand,
} from '../components/ui/Buttons';
import { NOTES, POEMS, STUDIO_INFO, type PageRoute } from '../data/studioContent';

interface WritingPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function WritingPage({ onNavigate }: WritingPageProps) {
  const [activeTab, setActiveTab] = useState<'poems' | 'notes'>('poems');

  return (
    <div>
      <HeaderBand
        plaque="WRITING"
        title="Writing"
        subtitle="Poems and notes, written slowly."
        stripeColor="#B89B5E"
      />

      {/* Tabs + Lists */}
      <section className="bg-[#F6F1E7] py-14 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          {/* Tabs: Poems opens first */}
          <div
            role="tablist"
            aria-label="Writing categories"
            className="inline-flex items-center gap-2 p-1.5 rounded-full bg-[#EDE6D8] border border-[#8B8F87]/25 mb-12"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'poems'}
              onClick={() => setActiveTab('poems')}
              className={`rounded-full px-6 h-10 text-[15px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'poems'
                  ? 'bg-[#1E2A24] text-[#F6F1E7]'
                  : 'text-[#5A5E57] hover:text-[#1E2A24]'
              }`}
            >
              Poems
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'notes'}
              onClick={() => setActiveTab('notes')}
              className={`rounded-full px-6 h-10 text-[15px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'notes'
                  ? 'bg-[#1E2A24] text-[#F6F1E7]'
                  : 'text-[#5A5E57] hover:text-[#1E2A24]'
              }`}
            >
              Notes
            </button>
          </div>

          {activeTab === 'poems' ? (
            <div role="tabpanel" aria-label="Poems list" className="divide-y divide-[#8B8F87]/30">
              {POEMS.map((poem) => (
                <a
                  key={poem.slug}
                  href={`/writing/${poem.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/writing/${poem.slug}`);
                  }}
                  className="group block py-7 md:py-8 transition-colors hover:bg-[#EDE6D8]/50 px-3 -mx-3 rounded-[8px]"
                >
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 md:gap-8">
                    <h2 className="type-h3 text-[#1E2A24] group-hover:text-[#4A6652] transition-colors">
                      {poem.title}
                    </h2>
                    <span className="type-label text-[#5A5E57] tabular-nums shrink-0">
                      {poem.date}
                    </span>
                  </div>
                  <p className="type-poem text-[#5A5E57] mt-2 max-w-[60ch]">
                    {poem.openingLine}
                  </p>
                </a>
              ))}
            </div>
          ) : (
            <div role="tabpanel" aria-label="Notes list" className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {NOTES.map((note) => (
                <a
                  key={note.slug}
                  href={`/notes/${note.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/notes/${note.slug}`);
                  }}
                  className="group bg-[#EDE6D8] rounded-[8px] p-6 studio-shadow flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
                >
                  <div>
                    <span className="type-label text-[#7D6226] tabular-nums">{note.date}</span>
                    <h2 className="type-h3 text-[#1E2A24] mt-3 group-hover:text-[#4A6652] transition-colors">
                      {note.title}
                    </h2>
                    <p className="type-small text-[#5A5E57] mt-3">{note.summary}</p>
                  </div>
                  <p className="type-small text-[#4A6652] underline underline-offset-4 decoration-[#B89B5E] mt-6">
                    Read note →
                  </p>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Follow strip */}
      <section className="bg-[#EDE6D8] py-12 border-t border-[#8B8F87]/25">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="type-body text-[#1E2A24]">
            Shorter fragments and works in progress live on Threads.
          </p>
          <EditorialLink
            href={STUDIO_INFO.threadsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow my writing on Threads ({STUDIO_INFO.threadsHandle})
          </EditorialLink>
        </div>
      </section>

      <BackToDoorsButton onNavigate={onNavigate} />
    </div>
  );
}
