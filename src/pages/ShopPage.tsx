import { BookMockup } from '../components/artwork/Mockups';
import {
  BackToDoorsButton,
  EditorialLink,
  HeaderBand,
} from '../components/ui/Buttons';
import { PRODUCTS, STUDIO_INFO, type PageRoute } from '../data/studioContent';

interface ShopPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ShopPage({ onNavigate }: ShopPageProps) {
  return (
    <div>
      <HeaderBand
        plaque="SHOP"
        title="Shop"
        subtitle="Digital journals and planners for deeper reflection, smarter planning and meaningful progress. Built for believers, students, travelers and creators."
        stripeColor="#8B8F87"
      />

      {/* Product Grid */}
      <section className="bg-[#F6F1E7] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="group bg-[#EDE6D8] rounded-[12px] p-6 md:p-8 studio-shadow flex flex-col justify-between"
              >
                <div>
                  <div className={product.coverImage ? 'mb-6' : 'mb-6 max-w-[200px] mx-auto'}>
                    <BookMockup
                      variant={product.coverVariant}
                      title={product.title}
                      coverImage={product.coverImage}
                      coverAlt={product.coverAlt}
                      compact
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="type-label text-[#4A6652]">{product.price}</span>
                    {product.status === 'coming-soon' && (
                      <span className="type-label text-[#5A5E57]">Coming soon</span>
                    )}
                  </div>
                  <h2 className="type-h3 text-[#1E2A24] mt-2">{product.title}</h2>
                  <p className="type-small text-[#5A5E57] mt-3">{product.subtitle}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#8B8F87]/25 flex flex-wrap items-center gap-3">
                  {product.status === 'available' && product.link ? (
                    <>
                      <a
                        href={product.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-full h-11 px-5 bg-[#1E2A24] text-[#F6F1E7] text-[15px] font-semibold hover:bg-[#4A6652] transition-colors whitespace-nowrap"
                      >
                        {product.buttonLabel}
                      </a>
                      {product.previewLink && product.previewButtonLabel && (
                        <a
                          href={product.previewLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-full h-11 px-5 border border-[#8B8F87] text-[#1E2A24] text-[15px] font-medium hover:bg-[#F6F1E7] transition-colors whitespace-nowrap"
                        >
                          {product.previewButtonLabel}
                        </a>
                      )}
                    </>
                  ) : (
                    <span className="inline-flex items-center justify-center rounded-full h-11 px-5 bg-[#8B8F87]/25 text-[#5A5E57] text-[15px] font-medium whitespace-nowrap">
                      Coming soon
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Follow strip */}
      <section className="bg-[#EDE6D8] py-12 border-t border-[#8B8F87]/25">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="type-body text-[#1E2A24]">
            New digital planners and print releases are announced on Threads.
          </p>
          <EditorialLink
            href={STUDIO_INFO.threadsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow on Threads ({STUDIO_INFO.threadsHandle})
          </EditorialLink>
        </div>
      </section>

      <BackToDoorsButton onNavigate={onNavigate} />
    </div>
  );
}
