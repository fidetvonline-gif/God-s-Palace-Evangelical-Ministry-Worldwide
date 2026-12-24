import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, HeartHandshake, MessageCircle, Phone, X } from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { buildWhatsAppUrl } from '../utils/churchLogic';
import { CharityFacebookUpdates } from '../components/CharityFacebookUpdates';

const CHARITY_VIDEO_ID = 'FQecp4P3raY';

export function CharityPage() {
  const { charity } = churchConfig;
  const [lightbox, setLightbox] = useState<(typeof charity.photos)[number] | null>(null);

  const touchStartX = useRef<number | null>(null);
  const lightboxIndex = lightbox ? charity.photos.findIndex((photo) => photo.id === lightbox.id) : -1;
  const stepLightbox = (step: number) => {
    if (lightboxIndex < 0 || charity.photos.length < 2) return;
    const next = (lightboxIndex + step + charity.photos.length) % charity.photos.length;
    setLightbox(charity.photos[next]);
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightbox]);

  return (
    <div>
      <PageHeader
        eyebrow={charity.eyebrow}
        breadcrumb="Charity"
        title={charity.headline}
        description={charity.intro}
      />

      {/* Mission pillars */}
      <section aria-labelledby="charity-pillars-heading" className="py-14 sm:py-20 bg-[#FAF7F0] border-b border-[#E2DACB]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <h2 id="charity-pillars-heading" className="sr-only">
            Our charity mandate
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E2DACB] border border-[#E2DACB] rounded-lg bg-white overflow-hidden">
            {charity.pillars.map((pillar) => (
              <div key={pillar.code} className="p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6520] tabular-nums">
                  {pillar.code} / Mission Mandate
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#171614] mt-1.5">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#57534E] leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Charity video + gallery */}
      <section aria-labelledby="charity-video-heading" className="py-14 sm:py-20 bg-white border-b border-[#E2DACB]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
              Watch
            </p>
            <h2
              id="charity-video-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1"
            >
              Charity Outreach Video
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed max-w-md">
              See our Welfare &amp; Benevolence Outreach in action — standing beside widows,
              widowers, orphans, and vulnerable households with practical love.
            </p>

            <div className="mt-7 w-full max-w-[340px] mx-auto lg:mx-0">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg border border-[#252B3B] bg-[#10141D] shadow-lg">
                <iframe
                  src={`https://www.youtube.com/embed/${CHARITY_VIDEO_ID}`}
                  title="God's Palace Evangelical Ministry Worldwide charity outreach video"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
              <p className="mt-3 text-center lg:text-left text-xs text-[#57534E]">
                <a
                  href={`https://youtube.com/shorts/${CHARITY_VIDEO_ID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#162A4C] hover:underline underline-offset-4"
                >
                  Watch on YouTube
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
              In Pictures
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
              Welfare &amp; Benevolence Outreach
            </h2>

            {/* Gallery: photos come from churchConfig.charity.photos — add new
                entries there (file copied into src/assets/images/) and they
                appear here automatically. */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {charity.photos.map((photo) => (
                <figure key={photo.id} className="sanctuary-card rounded-lg overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setLightbox(photo)}
                    aria-label={`Enlarge photo: ${photo.title}`}
                    className="block w-full aspect-[4/3] overflow-hidden border-b border-[#E2DACB] bg-[#F2EDE2] cursor-zoom-in"
                  >
                    <ResilientImage
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                      containerClassName="w-full h-full"
                      fallbackTitle={photo.title}
                    />
                  </button>
                  <figcaption className="p-5">
                    <h3 className="font-serif text-lg font-semibold text-[#171614]">
                      {photo.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#57534E] leading-relaxed">
                      {photo.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          className="fixed inset-0 z-[80] bg-black/85 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightbox(null)}
          onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) >= 40) stepLightbox(delta < 0 ? 1 : -1);
          }}
        >
          <figure className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <ResilientImage
                src={lightbox.src}
                alt={lightbox.alt}
                className="w-full max-h-[78vh] object-contain rounded-lg bg-black"
                containerClassName="w-full"
                fallbackTitle={lightbox.title}
              />
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close enlarged photo"
                className="absolute top-3 right-3 w-11 h-11 rounded-full bg-white/95 text-[#10141D] flex items-center justify-center shadow hover:bg-white"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
              {charity.photos.length > 1 && (
                <>
                  <button type="button" onClick={() => stepLightbox(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 text-[#10141D] flex items-center justify-center shadow hover:bg-white">
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => stepLightbox(1)} aria-label="Next photo" className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 text-[#10141D] flex items-center justify-center shadow hover:bg-white">
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
            <figcaption className="mt-4 text-center">
              <span className="font-serif text-xl font-semibold text-white">{lightbox.title}</span>
              <span className="block mt-1 text-sm text-[#D6D3CD]">{lightbox.caption}</span>
            </figcaption>
          </figure>
        </div>
      )}

      {/* Auto-pulled charity posts from Facebook (hidden when none) */}
      <CharityFacebookUpdates />

      {/* Support / refer CTA */}
      <section className="py-14 sm:py-20 bg-[#FAF7F0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="sanctuary-card border-t-2 border-t-[#8A6520] rounded-lg p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-md bg-[#F2EDE2] text-[#162A4C] flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-3xl font-semibold text-[#171614]">
                  Partner With This Outreach
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                To contribute toward widow food baskets, orphan school sponsorships, or emergency
                family assistance, support online or reach our Welfare &amp; Care desk
                confidentially.
              </p>
              <p className="mt-3 flex items-center gap-2 text-sm font-medium text-[#162A4C] tabular-nums">
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Tel / WhatsApp: {churchConfig.contact.phone}</span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link to="/give" className="btn-sanctuary px-5 py-3 text-sm whitespace-nowrap">
                <span>Support Charity &amp; Welfare</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  churchConfig.contact.whatsappNumber,
                  'Hello God\'s Palace Evangelical Ministry Worldwide, I would like to support the Charity & Welfare outreach.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#14532D] border border-[#BBF7D0] bg-[#F0FDF4] rounded-md hover:bg-[#DCFCE7] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp the Welfare Desk</span>
              </a>
              <Link
                to="/contact?subject=Charity%20%26%20Welfare%20Support"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#162A4C] border border-[#D6CFC3] bg-[#FAF7F0] rounded-md hover:bg-[#F2EDE2] transition-colors whitespace-nowrap"
              >
                <span>Refer Someone in Need</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
