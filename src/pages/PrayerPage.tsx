import { Shield } from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';
import { PageHeader } from '../components/PageHeader';
import { SubmissionForm } from '../components/SubmissionForm';

export function PrayerPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Prayer Ministry"
        breadcrumb="Prayer Request"
        title="Submit a Prayer Request"
        description="Whatever season you are walking through, our pastors and prayer team would be honored to bring your needs before God in prayer."
      />

      <section className="py-16 sm:py-20 bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E4DFD5] rounded-lg p-7 space-y-4">
              <div className="w-10 h-10 rounded-md bg-[#EFECE5] text-[#162C4E] flex items-center justify-center">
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
                You may submit a request anonymously by leaving your name and contact
                fields blank, or include your details if you would welcome pastoral
                encouragement.
              </p>
            </div>

            <div className="p-7 rounded-lg border border-[#E4DFD5] bg-[#EFECE5]/70">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
                Corporate Prayer &amp; Intercession
              </p>
              <p className="mt-2 font-serif text-2xl font-semibold text-[#171614]">
                {churchConfig.services.find((s) => s.id === 'prayer-service')?.name ??
                  'Weekly Corporate Prayer'}
              </p>
              <p className="mt-1.5 text-sm text-[#57534E] tabular-nums">
                {churchConfig.services.find((s) => s.id === 'prayer-service')?.day ??
                  'Weekly'}{' '}
                &middot; Confirm hours via {churchConfig.contact.phone}
              </p>
              <p className="mt-1 text-sm text-[#57534E]">
                Main Sanctuary &middot; {churchConfig.contact.fullAddress}
              </p>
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
