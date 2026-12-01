import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';

interface InternationalPresenceSectionProps {
  compact?: boolean;
  className?: string;
}

export function InternationalPresenceSection({
  compact = false,
  className = '',
}: InternationalPresenceSectionProps) {
  const { international } = churchConfig;

  return (
    <section
      id="international"
      aria-labelledby="international-presence-heading"
      className={`py-16 sm:py-20 border-b border-[#E4DFD5] ${className}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E4DFD5] mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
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
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162C4E] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>View international record</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {international.locations.map((loc, index) => (
            <article
              key={loc.id}
              className="rounded-lg border border-[#E4DFD5] bg-white p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#846338] tabular-nums">
                  0{index + 1}. {loc.regionLabel} &middot; {loc.statusLabel}
                </p>
                <h3 className="font-serif text-3xl font-semibold text-[#171614] mt-2">
                  {loc.country}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
                  {loc.summary}
                </p>

                <dl className="mt-6 divide-y divide-[#E4DFD5] border-y border-[#E4DFD5] text-sm">
                  <div className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#78716C] shrink-0">
                      Registered Ministry
                    </dt>
                    <dd className="text-[#171614] font-medium sm:text-right">{loc.legalName}</dd>
                  </div>

                  {loc.registryJurisdiction && (
                    <div className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#78716C] shrink-0">
                        Approval Status
                      </dt>
                      <dd className="text-[#14532D] font-medium sm:text-right">
                        {loc.registryJurisdiction}
                      </dd>
                    </div>
                  )}

                  {loc.registrationNumber && (
                    <div className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#78716C] shrink-0">
                        Registration No.
                      </dt>
                      <dd className="font-mono text-[#171614] tabular-nums sm:text-right">
                        {loc.registrationNumber}
                      </dd>
                    </div>
                  )}

                  {loc.registeredDate && (
                    <div className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#78716C] shrink-0">
                        Approval Date
                      </dt>
                      <dd className="text-[#171614] tabular-nums sm:text-right">
                        {loc.registeredDate}
                      </dd>
                    </div>
                  )}

                  {loc.address && (
                    <div className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#78716C] shrink-0">
                        Headquarters
                      </dt>
                      <dd className="text-[#44403C] sm:text-right">{loc.address}</dd>
                    </div>
                  )}

                  {loc.phone && (
                    <div className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#78716C] shrink-0">
                        Telephone
                      </dt>
                      <dd className="tabular-nums sm:text-right">
                        <a
                          href={`tel:${loc.phone.replace(/[^\d+]/g, '')}`}
                          className="text-[#162C4E] hover:underline"
                        >
                          {loc.phone}
                        </a>
                      </dd>
                    </div>
                  )}

                  <div className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#78716C] shrink-0">
                      Official Email
                    </dt>
                    <dd className="sm:text-right">
                      <a
                        href={`mailto:${loc.email}`}
                        className="text-[#162C4E] hover:underline break-all"
                      >
                        {loc.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-1 flex flex-wrap items-center gap-5">
                {loc.id === 'nigeria-hq' ? (
                  <>
                    <Link
                      to="/visit"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162C4E] hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      <span>Plan Your Visit</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/contact#church-map"
                      className="text-sm font-medium text-[#57534E] hover:text-[#162C4E] whitespace-nowrap"
                    >
                      Live Directions Map
                    </Link>
                  </>
                ) : (
                  <Link
                    to="/contact?subject=Canada%20Ministry%20%26%20International%20Enquiry"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162C4E] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    <span>Canada Ministry Enquiries</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
