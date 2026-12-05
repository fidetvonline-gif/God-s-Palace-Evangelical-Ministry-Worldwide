import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Clock,
  ExternalLink,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';
import { buildGoogleMapsUrl, buildWhatsAppUrl } from '../utils/churchLogic';
import { PageHeader } from '../components/PageHeader';
import { SubmissionForm } from '../components/SubmissionForm';
import { ChurchDirectionsMap } from '../components/ChurchDirectionsMap';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get('subject') || '';
  const initialCampus = initialSubject.toLowerCase().includes('canada') ? 'canada' : 'nigeria';
  const [mapBranch, setMapBranch] = useState<'nigeria' | 'canada'>(initialCampus);

  const nigeriaMapsUrl = buildGoogleMapsUrl(churchConfig.contact.fullAddress);
  const canadaMapsUrl = buildGoogleMapsUrl(churchConfig.contact.canadaAddress);
  const activeMapsUrl = mapBranch === 'canada' ? canadaMapsUrl : nigeriaMapsUrl;
  const activeAddress =
    mapBranch === 'canada'
      ? churchConfig.contact.canadaAddress
      : churchConfig.contact.fullAddress;

  const whatsAppUrl = buildWhatsAppUrl(
    churchConfig.contact.whatsappNumber,
    churchConfig.contact.whatsappPrefill,
  );

  return (
    <div>
      <PageHeader
        eyebrow="Global Offices & Contact"
        breadcrumb="Contact & Directions"
        title="Contact Our Nigeria & Canada Offices"
        description="Reach our Global Headquarters in Ikot Anwa, Nigeria or our Canada Church Office at 15370 Danby Rd, Georgetown ON L7G 0N2. All enquiries route directly to gpemww@gmail.com and official WhatsApp."
      />

      <section className="py-16 sm:py-20 border-b border-[#E4DFD5] bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Dual-Campus Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            {/* Nigeria Headquarters Card */}
            <div className="bg-white border border-[#E4DFD5] border-t-2 border-t-[#162C4E] rounded-lg p-7 space-y-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#846338]">
                  01 &middot; Global Headquarters
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171614] mt-1">
                  Nigeria Sanctuary &amp; Office
                </h2>
              </div>

              <div className="space-y-3.5 text-sm text-[#57534E]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#162C4E] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#171614]">{churchConfig.contact.addressLine1}</p>
                    <p>{churchConfig.contact.cityStateZip}</p>
                    <a
                      href={nigeriaMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#162C4E] hover:underline"
                    >
                      <span>View on Google Maps</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 tabular-nums">
                  <Phone className="w-4 h-4 text-[#162C4E] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                      Nigeria Phone &amp; Official WhatsApp
                    </p>
                    <a
                      href={`tel:${churchConfig.contact.phone.replace(/[^\d+]/g, '')}`}
                      className="font-medium text-[#171614] hover:text-[#162C4E]"
                    >
                      {churchConfig.contact.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E4DFD5] flex flex-wrap gap-3">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Canada Church Office Card */}
            <div className="bg-white border border-[#E4DFD5] border-t-2 border-t-[#846338] rounded-lg p-7 space-y-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#846338] flex items-center gap-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                  <span>02 &middot; North America Ministry</span>
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171614] mt-1">
                  Canada Church Office
                </h2>
              </div>

              <div className="space-y-3.5 text-sm text-[#57534E]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#162C4E] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#171614]">
                      {churchConfig.contact.canadaAddressLine1}
                    </p>
                    <p>{churchConfig.contact.canadaCityStateZip}</p>
                    <a
                      href={canadaMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#162C4E] hover:underline"
                    >
                      <span>View Georgetown Map</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 tabular-nums">
                  <Phone className="w-4 h-4 text-[#162C4E] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                      Canada Telephone
                    </p>
                    <a
                      href={`tel:${churchConfig.contact.canadaPhone.replace(/[^\d+]/g, '')}`}
                      className="font-medium text-[#171614] hover:text-[#162C4E]"
                    >
                      {churchConfig.contact.canadaPhone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Central Email & Socials Card */}
            <div className="bg-[#EFECE5]/75 border border-[#E4DFD5] rounded-lg p-6 space-y-3 text-sm text-[#57534E]">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#162C4E] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#171614]">Central Official Email</p>
                  <a
                    href={`mailto:${churchConfig.contact.email}`}
                    className="text-[#162C4E] font-medium hover:underline"
                  >
                    {churchConfig.contact.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#162C4E] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#171614]">Service Coordination</p>
                  <p>{churchConfig.contact.officeHours}</p>
                </div>
              </div>
              <div className="pt-2 border-t border-[#DFD9CE] flex flex-wrap items-center gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#846338]">
                  Follow:
                </span>
                {churchConfig.contact.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#57534E] hover:text-[#162C4E] underline decoration-[#D6CFC3] underline-offset-4"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="mb-5">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
                Send an Enquiry
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
                Write to Us
              </h2>
              <p className="mt-2 text-sm text-[#57534E]">
                Choose your campus below. Submissions route directly to{' '}
                <strong className="font-medium text-[#171614]">{churchConfig.contact.email}</strong>{' '}
                with instant WhatsApp delivery available.
              </p>
            </div>
            <SubmissionForm
              mode="contact"
              initialSubject={initialSubject}
              defaultBranch={initialCampus}
            />
          </div>
        </div>
      </section>

      {/* Interactive Google Map & Live Directions Section */}
      <section id="church-map" className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
                Interactive Location &amp; Route Finder
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
                Find Us &amp; Get Live Directions
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#57534E] max-w-2xl">
                {activeAddress}
              </p>
            </div>

            <a
              href={activeMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162C4E] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Branch Map Switcher */}
          <div
            role="tablist"
            aria-label="Select church campus map"
            className="mb-6 inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFECE5] border border-[#E4DFD5] rounded-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mapBranch === 'nigeria'}
              onClick={() => setMapBranch('nigeria')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap ${
                mapBranch === 'nigeria'
                  ? 'bg-white text-[#162C4E] shadow-xs'
                  : 'text-[#57534E] hover:text-[#171614]'
              }`}
            >
              Nigeria HQ &middot; Ikot Anwa, Ukana
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mapBranch === 'canada'}
              onClick={() => setMapBranch('canada')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap ${
                mapBranch === 'canada'
                  ? 'bg-white text-[#162C4E] shadow-xs'
                  : 'text-[#57534E] hover:text-[#171614]'
              }`}
            >
              Canada Office &middot; 15370 Danby Rd, Georgetown ON
            </button>
          </div>

          <ChurchDirectionsMap branch={mapBranch} />
        </div>
      </section>
    </div>
  );
}
