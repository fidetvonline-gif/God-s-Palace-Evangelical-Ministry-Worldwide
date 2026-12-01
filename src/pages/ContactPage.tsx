import { Link, useSearchParams } from 'react-router-dom';
import { ExternalLink, Globe2, Mail, MapPin, MessageCircle, Phone, Clock } from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';
import {
  buildGoogleMapsUrl,
  buildWhatsAppUrl,
} from '../utils/churchLogic';
import { PageHeader } from '../components/PageHeader';
import { SubmissionForm } from '../components/SubmissionForm';
import { ChurchDirectionsMap } from '../components/ChurchDirectionsMap';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get('subject') || '';

  const mapsUrl = buildGoogleMapsUrl(churchConfig.contact.fullAddress);
  const whatsAppUrl = buildWhatsAppUrl(
    churchConfig.contact.whatsappNumber,
    churchConfig.contact.whatsappPrefill,
  );

  return (
    <div>
      <PageHeader
        eyebrow="Get In Touch"
        breadcrumb="Contact & Directions"
        title="Contact Our Church Office"
        description="Have a question about Sunday services, ministries, weddings, or community programmes? Reach out by form, phone, email, or WhatsApp."
      />

      <section className="py-16 sm:py-20 border-b border-[#E4DFD5] bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E4DFD5] rounded-lg p-7 space-y-5">
              <h2 className="font-serif text-3xl font-semibold text-[#171614]">
                Church Details
              </h2>

              <div className="space-y-4 text-sm text-[#57534E]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#162C4E] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#171614]">Address</p>
                    <p>{churchConfig.contact.addressLine1}</p>
                    <p>{churchConfig.contact.cityStateZip}</p>
                    <a
                      href={mapsUrl}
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
                  <Phone
                    className="w-4 h-4 text-[#162C4E] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#171614]">Phone</p>
                    <a
                      href={`tel:${churchConfig.contact.phone.replace(/[^\d+]/g, '')}`}
                      className="hover:text-[#162C4E]"
                    >
                      {churchConfig.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="w-4 h-4 text-[#162C4E] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#171614]">Email</p>
                    <a
                      href={`mailto:${churchConfig.contact.email}`}
                      className="hover:text-[#162C4E]"
                    >
                      {churchConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 tabular-nums">
                  <Clock
                    className="w-4 h-4 text-[#162C4E] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#171614]">Office Hours</p>
                    <p>{churchConfig.contact.officeHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-[#E4DFD5]">
                  <Globe2
                    className="w-4 h-4 text-[#14532D] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#171614]">
                      International Registration &middot; Canada
                    </p>
                    <p className="mt-0.5 text-[#57534E]">
                      Officially approved and registered in Canada. Reach our international office
                      at{' '}
                      <a
                        href={`mailto:${churchConfig.contact.email}`}
                        className="text-[#162C4E] hover:underline"
                      >
                        {churchConfig.contact.email}
                      </a>
                      .
                    </p>
                    <Link
                      to="/about#international"
                      className="mt-1 inline-block text-xs font-medium text-[#162C4E] hover:underline"
                    >
                      View international record
                    </Link>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E4DFD5] flex flex-wrap gap-3">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#14532D] rounded-md hover:bg-[#114224] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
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
            </div>
            <SubmissionForm mode="contact" initialSubject={initialSubject} />
          </div>
        </div>
      </section>

      {/* Interactive Google Map & Live Directions Section */}
      <section id="church-map" className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
                Interactive Location &amp; Route Finder
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
                Find Us &amp; Get Live Directions
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#57534E] max-w-2xl">
                Click the map or tap &ldquo;Pick My Location &amp; Get Directions&rdquo; to detect
                where you are and see the route straight to {churchConfig.identity.name}.
              </p>
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162C4E] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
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
