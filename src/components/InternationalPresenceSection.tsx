import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, MessageCircle } from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';
import { buildGoogleMapsUrl, buildWhatsAppUrl } from '../utils/churchLogic';

interface InternationalPresenceSectionProps {
  compact?: boolean;
  className?: string;
}

export function InternationalPresenceSection({
  compact = false,
  className = '',
}: InternationalPresenceSectionProps) {
  const { international, contact } = churchConfig;
  const whatsAppUrl = buildWhatsAppUrl(contact.whatsappNumber, contact.whatsappPrefill);

  return (
    <section
      id="international"
      aria-labelledby="international-presence-heading"
      className={`py-16 sm:py-24 border-b border-[#E2DACB] ${className}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E2DACB] mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
              {international.eyebrow}
            </p>
            <h2
              id="international-presence-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1.5 leading-tight"
            >
              {international.headline}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
              {international.description}
            </p>
          </div>

          {compact && (
            <Link
              to="/about#international"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162A4C] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>View global ministry record</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {international.locations.map((loc, index) => {
            const isNigeria = loc.id === 'nigeria-hq';
            const mapsHref = loc.address ? buildGoogleMapsUrl(loc.address) : undefined;

            return (
              <article
                key={loc.id}
                className={`sanctuary-card rounded-lg border-t-2 ${
                  isNigeria ? 'border-t-[#162A4C]' : 'border-t-[#8A6520]'
                } p-7 sm:p-9 flex flex-col justify-between`}
              >
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6520] tabular-nums">
                    0{index + 1}. {loc.regionLabel} &middot; {loc.statusLabel}
                  </p>
                  <h3 className="font-serif text-3xl font-semibold text-[#171614] mt-2">
                    {loc.country}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
                    {loc.summary}
                  </p>

                  <dl className="mt-6 divide-y divide-[#E2DACB] border-y border-[#E2DACB] text-sm">
                    <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#78716C] shrink-0">
                        Registered Ministry
                      </dt>
                      <dd className="text-[#171614] font-medium sm:text-right">{loc.legalName}</dd>
                    </div>

                    {loc.registryJurisdiction && (
                      <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#78716C] shrink-0">
                          Approval Status
                        </dt>
                        <dd className="text-[#14532D] font-medium sm:text-right">
                          {loc.registryJurisdiction}
                        </dd>
                      </div>
                    )}

                    {loc.address && (
                      <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#78716C] shrink-0">
                          {isNigeria ? 'Headquarters Address' : 'Canada Office Address'}
                        </dt>
                        <dd className="text-[#44403C] sm:text-right">
                          {mapsHref ? (
                            <a
                              href={mapsHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-[#162A4C] underline decoration-[#D6CFC3] underline-offset-4"
                            >
                              {loc.address}
                            </a>
                          ) : (
                            loc.address
                          )}
                        </dd>
                      </div>
                    )}

                    {loc.phone && (
                      <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#78716C] shrink-0">
                          {isNigeria ? 'Nigeria Phone / WhatsApp' : 'Canada Telephone'}
                        </dt>
                        <dd className="tabular-nums sm:text-right">
                          <a
                            href={loc.phoneHref ?? `tel:${loc.phone.replace(/[^\d+]/g, '')}`}
                            className="font-medium text-[#162A4C] hover:underline"
                          >
                            {loc.phone}
                          </a>
                        </dd>
                      </div>
                    )}

                    <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#78716C] shrink-0">
                        Official Email
                      </dt>
                      <dd className="sm:text-right">
                        <a
                          href={`mailto:${loc.email}`}
                          className="font-medium text-[#162A4C] hover:underline break-all"
                        >
                          {loc.email}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 pt-1 flex flex-wrap items-center gap-5">
                  {isNigeria ? (
                    <>
                      <Link
                        to="/visit"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162A4C] hover:underline underline-offset-4 whitespace-nowrap"
                      >
                        <span>Plan Your Visit</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span className="tabular-nums">WhatsApp ({contact.whatsappDisplay})</span>
                      </a>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/contact?subject=Canada%20Church%20Office%20Enquiry"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162A4C] hover:underline underline-offset-4 whitespace-nowrap"
                      >
                        <span>Contact Canada Office</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      {mapsHref && (
                        <a
                          href={mapsHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#57534E] hover:text-[#162A4C] whitespace-nowrap"
                        >
                          <span>Georgetown Directions</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
