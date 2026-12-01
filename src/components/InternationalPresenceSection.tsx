import { Link } from 'react-router-dom';
import { ArrowRight, Globe2 } from 'lucide-react';
import { churchConfig } from '../data/churchConfig';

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
      className={`py-14 sm:py-16 border-b border-[#E5E0D8] ${className}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8B6F47] inline-flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{international.eyebrow}</span>
            </p>
            <h2
              id="international-presence-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#18181B] mt-1"
            >
              {international.headline}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#52525B] leading-relaxed">
              {international.description}
            </p>
          </div>

          {compact && (
            <Link
              to="/about#international"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B365D] hover:underline whitespace-nowrap shrink-0"
            >
              <span>International record</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {international.locations.map((loc) => (
            <article
              key={loc.id}
              className="rounded-xl border border-[#E5E0D8] bg-white p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium tracking-wider uppercase text-[#8B6F47]">
                  {loc.regionLabel} &middot; {loc.statusLabel}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#18181B] mt-1.5">
                  {loc.country}
                </h3>
                <p className="mt-2.5 text-sm text-[#52525B] leading-relaxed">
                  {loc.summary}
                </p>

                <dl className="mt-5 divide-y divide-[#E5E0D8] border-y border-[#E5E0D8] text-sm">
                  <div className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#71717A] shrink-0">
                      Ministry Name
                    </dt>
                    <dd className="text-[#18181B] font-medium sm:text-right">{loc.legalName}</dd>
                  </div>

                  {loc.registryJurisdiction && (
                    <div className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-xs font-medium uppercase tracking-wider text-[#71717A] shrink-0">
                        Registration Status
                      </dt>
                      <dd className="text-[#14532D] font-medium sm:text-right">
                        {loc.registryJurisdiction}
                      </dd>
                    </div>
                  )}

                  {loc.registrationNumber && (
                    <div className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-xs font-medium uppercase tracking-wider text-[#71717A] shrink-0">
                        Registration No.
                      </dt>
                      <dd className="font-mono text-[#18181B] tabular-nums sm:text-right">
                        {loc.registrationNumber}
                      </dd>
                    </div>
                  )}

                  {loc.registeredDate && (
                    <div className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-xs font-medium uppercase tracking-wider text-[#71717A] shrink-0">
                        Approval Date
                      </dt>
                      <dd className="text-[#18181B] tabular-nums sm:text-right">
                        {loc.registeredDate}
                      </dd>
                    </div>
                  )}

                  {loc.address && (
                    <div className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-xs font-medium uppercase tracking-wider text-[#71717A] shrink-0">
                        Address
                      </dt>
                      <dd className="text-[#3F3F46] sm:text-right">{loc.address}</dd>
                    </div>
                  )}

                  {loc.phone && (
                    <div className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-xs font-medium uppercase tracking-wider text-[#71717A] shrink-0">
                        Telephone
                      </dt>
                      <dd className="tabular-nums sm:text-right">
                        <a
                          href={`tel:${loc.phone.replace(/[^\d+]/g, '')}`}
                          className="text-[#1B365D] hover:underline"
                        >
                          {loc.phone}
                        </a>
                      </dd>
                    </div>
                  )}

                  <div className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#71717A] shrink-0">
                      Official Email
                    </dt>
                    <dd className="sm:text-right">
                      <a
                        href={`mailto:${loc.email}`}
                        className="text-[#1B365D] hover:underline break-all"
                      >
                        {loc.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 pt-1 flex flex-wrap items-center gap-4">
                {loc.id === 'nigeria-hq' ? (
                  <>
                    <Link
                      to="/visit"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B365D] hover:underline whitespace-nowrap"
                    >
                      <span>Plan Your Visit</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/contact#church-map"
                      className="text-sm font-medium text-[#52525B] hover:text-[#1B365D] whitespace-nowrap"
                    >
                      Directions Map
                    </Link>
                  </>
                ) : (
                  <Link
                    to="/contact?subject=Canada%20Ministry%20%26%20International%20Enquiry"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B365D] hover:underline whitespace-nowrap"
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
