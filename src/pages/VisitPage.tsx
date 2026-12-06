import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';
import { buildGoogleMapsUrl } from '../utils/churchLogic';
import { PageHeader } from '../components/PageHeader';
import { SubmissionForm } from '../components/SubmissionForm';
import { ChurchDirectionsMap } from '../components/ChurchDirectionsMap';

export function VisitPage() {
  const mapsUrl = buildGoogleMapsUrl(churchConfig.contact.fullAddress);

  return (
    <div>
      <PageHeader
        eyebrow="Plan Your Visit"
        breadcrumb="Plan Your Visit"
        title={churchConfig.visitGuide.welcomeHeading}
        description={churchConfig.visitGuide.welcomeBody}
      />

      <section className="py-16 sm:py-20 bg-[#FAF7F0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: What to Expect & Location Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
                First-Time Guide
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#171614] mt-1">
                What to Expect
              </h2>
              <div className="mt-5 divide-y divide-[#E2DACB] border-y border-[#E2DACB]">
                {churchConfig.visitGuide.whatToExpect.map((item, idx) => (
                  <div key={item.title} className="py-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6520] tabular-nums">
                      0{idx + 1}.
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#171614] mt-1">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#57534E] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="sanctuary-card border-t-2 border-t-[#162A4C] rounded-lg p-7 space-y-4">
              <h3 className="font-serif text-2xl font-semibold text-[#171614]">
                Worship Times &amp; Addresses
              </h3>
              <div className="space-y-3.5 text-sm text-[#57534E]">
                <div className="flex items-start gap-2.5 tabular-nums">
                  <Clock
                    className="w-4 h-4 text-[#162A4C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    {churchConfig.services.map((service) => (
                      <p key={service.id}>
                        <strong className="font-medium text-[#171614]">
                          {service.day}:
                        </strong>{' '}
                        {service.name} &middot; {service.time}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="pt-2 border-t border-[#E2DACB] space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A6520]">
                    Nigeria Headquarters
                  </p>
                  <p className="flex items-start gap-2.5">
                    <MapPin
                      className="w-4 h-4 text-[#162A4C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{churchConfig.contact.fullAddress}</span>
                  </p>
                  <p className="flex items-center gap-2.5 tabular-nums">
                    <Phone className="w-4 h-4 text-[#162A4C] shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:${churchConfig.contact.phone.replace(/[^\d+]/g, '')}`}
                      className="hover:text-[#162A4C]"
                    >
                      {churchConfig.contact.phone} (Call &amp; WhatsApp)
                    </a>
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E2DACB] space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A6520]">
                    Canada Church Office
                  </p>
                  <p className="flex items-start gap-2.5">
                    <MapPin
                      className="w-4 h-4 text-[#162A4C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{churchConfig.contact.canadaAddress}</span>
                  </p>
                  <p className="flex items-center gap-2.5 tabular-nums">
                    <Phone className="w-4 h-4 text-[#162A4C] shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:${churchConfig.contact.canadaPhone.replace(/[^\d+]/g, '')}`}
                      className="hover:text-[#162A4C]"
                    >
                      {churchConfig.contact.canadaPhone}
                    </a>
                  </p>
                </div>
              </div>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162A4C] hover:underline underline-offset-4"
              >
                <span>Open Directions in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: First-Time Visitor Form */}
          <div className="lg:col-span-7">
            <div className="mb-5">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
                Connect With Us
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#171614] mt-1">
                Let Us Know You&rsquo;re Coming
              </h2>
              <p className="mt-2 text-sm text-[#57534E]">
                Share a few details so our hospitality team can prepare a warm welcome.
              </p>
            </div>
            <SubmissionForm mode="visitor" />
          </div>
        </div>
      </section>

      {/* Interactive Directions Map */}
      <section id="church-map" className="py-16 sm:py-20 bg-white border-t border-[#E2DACB]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
                Live Directions
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#171614] mt-1">
                Click the Map to Get Directions From Where You Are
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#57534E] max-w-2xl">
                Tap the map or select &ldquo;Pick My Location &amp; Get Directions&rdquo; to share
                your current position and view step-by-step directions to the sanctuary.
              </p>
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162A4C] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <ChurchDirectionsMap />
        </div>
      </section>
    </div>
  );
}
