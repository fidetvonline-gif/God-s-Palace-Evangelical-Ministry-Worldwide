import { ExternalLink, Globe2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';
import { buildGoogleMapsUrl, buildWhatsAppUrl } from '../utils/churchLogic';
import { ChurchLogo } from '../components/ChurchLogo';
import { ResilientImage } from '../components/ResilientImage';
import heroCrossImg from '../assets/images/hero_white_cross_1796559511428.jpg';

export function ComingSoonPage() {
  const whatsAppHref = buildWhatsAppUrl(
    churchConfig.contact.whatsappNumber,
    churchConfig.contact.whatsappPrefill,
  );
  const nigeriaMapsHref = buildGoogleMapsUrl(churchConfig.contact.fullAddress);
  const canadaMapsHref = buildGoogleMapsUrl(churchConfig.contact.canadaAddress);

  return (
    <div className="min-h-screen flex flex-col bg-[#10141D] text-[#FAF7F0] relative overflow-hidden">
      {/* Seamless Luminous Cross Atmosphere */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[#10141D] z-10 opacity-25" />
        <ResilientImage
          src={heroCrossImg}
          alt="Shining white cross radiating warm cathedral light"
          loading="eager"
          className="w-full h-full object-cover object-center opacity-75 scale-105 filter brightness-110 contrast-115"
          containerClassName="absolute inset-0 w-full h-full bg-[#10141D]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10141D] via-[#10141D]/80 to-[#10141D]/45 z-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10141D] via-[#10141D]/55 to-[#10141D]/80 z-20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_38%,rgba(223,194,132,0.28),transparent_70%)] z-20" />
      </div>

      {/* Clean Single-Row Sanctuary Header */}
      <header className="relative z-30 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3.5 min-w-0">
            <ChurchLogo framed className="w-10 h-10 sm:w-11 sm:h-11" />
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#FAF7F0] truncate">
              {churchConfig.identity.name}
            </span>
          </div>

          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF7F0] border border-white/20 rounded-md hover:border-[#DFC284] hover:text-[#DFC284] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <MessageCircle className="w-4 h-4 text-[#DFC284]" aria-hidden="true" />
            <span>WhatsApp {churchConfig.contact.whatsappDisplay}</span>
          </a>
        </div>
      </header>

      {/* Main Coming Soon Focal Content */}
      <main className="relative z-30 flex-1 flex items-center py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full space-y-14">
          <div className="max-w-2xl">
            <div className="w-12 h-[1.5px] bg-[#DFC284] mb-5" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#DFC284]">
              {churchConfig.identity.shortName} &middot; {churchConfig.about.akaName} &middot; Coming
              Soon
            </p>
            <h1 className="font-serif text-[2.5rem] sm:text-[3.5rem] lg:text-[4.25rem] font-semibold leading-[1.06] tracking-[-0.015em] text-[#FAF7F0] mt-3.5">
              Our New Website Is Coming Soon.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#DED8CC] leading-relaxed max-w-xl">
              God&rsquo;s Palace Evangelical Ministry Worldwide, led by Rev. Dr. Anthony Agbonmwanre
              Omorogieva, is preparing our new online sanctuary home. Worship services continue
              weekly at our Nigeria Headquarters and through our Canada Church Office.
            </p>

            {/* Primary & Direct Contact Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ivory px-6 py-3.5 text-sm whitespace-nowrap shrink-0 tabular-nums"
              >
                <MessageCircle className="w-4 h-4 text-[#14532D]" aria-hidden="true" />
                <span>Message on WhatsApp ({churchConfig.contact.whatsappDisplay})</span>
              </a>

              <a
                href={`mailto:${churchConfig.contact.email}`}
                className="inline-flex items-center gap-2 py-2.5 text-sm font-medium text-[#FAF7F0] hover:text-[#DFC284] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 text-[#DFC284]" aria-hidden="true" />
                <span>{churchConfig.contact.email}</span>
              </a>

              <a
                href={churchConfig.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-2.5 text-sm font-medium text-[#DED8CC] hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                <span>Facebook Page</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Weekly Sanctuary Rhythm Strip */}
          <section
            aria-label="Weekly worship schedule"
            className="pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 max-w-4xl"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#DFC284]">
                Sunday Amazing Grace
              </p>
              <p className="font-serif text-lg font-medium text-[#FAF7F0] mt-1 tabular-nums">
                7:00 AM &ndash; 11:30 AM
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#DFC284]">
                Mon Bible Study
              </p>
              <p className="font-serif text-lg font-medium text-[#FAF7F0] mt-1 tabular-nums">
                4:00 &ndash; 6:00 PM
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#DFC284]">
                Wed Upper Room
              </p>
              <p className="font-serif text-lg font-medium text-[#FAF7F0] mt-1 tabular-nums">
                5:00 &ndash; 6:30 PM
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#DFC284]">
                Thu Prophetic
              </p>
              <p className="font-serif text-lg font-medium text-[#FAF7F0] mt-1 tabular-nums">
                4:00 &ndash; 6:00 PM
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#DFC284]">
                Sat Counseling
              </p>
              <p className="font-serif text-lg font-medium text-[#FAF7F0] mt-1 tabular-nums">
                7:00 AM
              </p>
            </div>
          </section>

          {/* Dual-Campus Contact Panel */}
          <section
            aria-label="Global offices and contact lines"
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl"
          >
            <div className="rounded-lg bg-[#161C28]/85 border border-white/12 p-6 space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#DFC284]">
                01. Nigeria Global Headquarters
              </p>
              <p className="flex items-start gap-2.5 text-sm text-[#DED8CC] leading-relaxed">
                <MapPin className="w-4 h-4 text-[#DFC284] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={nigeriaMapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline decoration-white/20 underline-offset-4"
                >
                  {churchConfig.contact.fullAddress}
                </a>
              </p>
              <p className="flex items-center gap-2.5 text-sm tabular-nums text-[#FAF7F0]">
                <Phone className="w-4 h-4 text-[#DFC284] shrink-0" aria-hidden="true" />
                <a href={churchConfig.contact.phoneHref} className="font-medium hover:text-[#DFC284]">
                  {churchConfig.contact.phone} (Call &amp; WhatsApp)
                </a>
              </p>
            </div>

            <div className="rounded-lg bg-[#161C28]/85 border border-white/12 p-6 space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#DFC284] flex items-center gap-1.5">
                <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>02. Canada Church Office</span>
              </p>
              <p className="flex items-start gap-2.5 text-sm text-[#DED8CC] leading-relaxed">
                <MapPin className="w-4 h-4 text-[#DFC284] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={canadaMapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline decoration-white/20 underline-offset-4"
                >
                  {churchConfig.contact.canadaAddress}
                </a>
              </p>
              <p className="flex items-center gap-2.5 text-sm tabular-nums text-[#FAF7F0]">
                <Phone className="w-4 h-4 text-[#DFC284] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${churchConfig.contact.canadaPhone.replace(/[^\d+]/g, '')}`}
                  className="font-medium hover:text-[#DFC284]"
                >
                  {churchConfig.contact.canadaPhone}
                </a>
              </p>
            </div>
          </section>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-30 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#A8A29E]">
          <p>
            &copy; {new Date().getFullYear()} {churchConfig.identity.name}. All rights reserved.
          </p>
          <a
            href="https://fidelissibe.fidetv.online/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D6D3CD] hover:text-white underline decoration-white/25 underline-offset-4 transition-colors"
          >
            Powered by Fidetvmedia Studio
          </a>
        </div>
      </footer>
    </div>
  );
}
