import { Mail, MessageCircle, Shield } from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';
import { buildWhatsAppUrl } from '../utils/churchLogic';
import { PageHeader } from '../components/PageHeader';
import { SubmissionForm } from '../components/SubmissionForm';

export function PrayerPage() {
  const prayerWhatsAppHref = buildWhatsAppUrl(
    churchConfig.contact.whatsappNumber,
    "Hello God's Palace Evangelical Ministry Worldwide (GPEMWW), I would like to share a confidential prayer request:",
  );
  const prayerEmailHref = `mailto:${churchConfig.contact.prayerEmail}?subject=${encodeURIComponent(
    '[GPEMWW Prayer Request] Confidential Petition',
  )}`;

  return (
    <div>
      <PageHeader
        eyebrow="Prayer Ministry"
        breadcrumb="Prayer Request"
        title="Submit a Prayer Request"
        description="Whatever season you are walking through, our pastors and prayer team stand with you in faith. Every prayer request goes directly to gpemww@gmail.com or our official WhatsApp prayer line."
      />

      <section className="py-16 sm:py-20 bg-[#FAF7F0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="sanctuary-card border-t-2 border-t-[#162A4C] rounded-lg p-7 space-y-4">
              <div className="w-10 h-10 rounded-md bg-[#F2EDE2] text-[#162A4C] flex items-center justify-center">
                <Shield className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[#171614]">
                Handled With Reverence &amp; Privacy
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Every prayer request submitted here is kept confidential and shared only
                with the intended prayer team or Senior Pastor according to your chosen
                preference.
              </p>
              <p className="text-sm text-[#57534E] leading-relaxed">
                You may submit anonymously by leaving your name and contact details blank, or send
                your request straight to our official WhatsApp or church email below.
              </p>

              <div className="pt-3 border-t border-[#E2DACB] flex flex-wrap gap-3">
                <a
                  href={prayerWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span className="tabular-nums">WhatsApp Prayer ({churchConfig.contact.phone})</span>
                </a>
                <a
                  href={prayerEmailHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#162A4C] bg-[#FAF7F0] border border-[#D6CFC3] rounded-md hover:bg-[#F2EDE2] transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{churchConfig.contact.prayerEmail}</span>
                </a>
              </div>
            </div>

            <div className="p-7 rounded-lg border border-[#E2DACB] bg-[#F2EDE2]/70 space-y-3">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
                Corporate Prayer &amp; Intercession
              </p>
              <p className="font-serif text-2xl font-semibold text-[#171614]">
                {churchConfig.services.find((s) => s.id === 'amazing-grace-prophetic-deliverance')?.name ??
                  'Amazing Grace Prophetic and Deliverance Service'}
              </p>
              <p className="text-xs text-[#57534E] tabular-nums">
                Wednesdays &middot; Upper Room Experience (5:00 PM &ndash; 6:30 PM) &bull; Thursdays
                &middot; Amazing Grace Prophetic and Deliverance Service (4:00 PM &ndash; 6:00 PM)
              </p>
              <div className="space-y-1.5 text-xs sm:text-sm text-[#57534E] tabular-nums">
                <p>
                  <strong className="font-medium text-[#171614]">Nigeria HQ:</strong>{' '}
                  {churchConfig.contact.fullAddress} &middot; {churchConfig.contact.phone}
                </p>
                <p>
                  <strong className="font-medium text-[#171614]">Canada Office:</strong>{' '}
                  {churchConfig.contact.canadaAddress} &middot; {churchConfig.contact.canadaPhone}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SubmissionForm mode="prayer" />
          </div>
        </div>
      </section>
    </div>
  );
}
