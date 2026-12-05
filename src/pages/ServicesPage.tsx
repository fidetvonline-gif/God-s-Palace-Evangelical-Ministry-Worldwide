import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { CHURCH_MEDIA, churchConfig } from '@/src/data/churchConfig';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';

export function ServicesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Worship & Gatherings"
        breadcrumb="Service Schedule"
        title="Weekly Service Schedule"
        description="Join us on Sundays and throughout the week for worship, biblical teaching, prayer, and fellowship across all ages."
      />

      <section className="py-16 sm:py-20 bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 divide-y divide-[#E4DFD5] border-y border-[#E4DFD5] bg-white px-6 sm:px-8 rounded-lg border">
            {churchConfig.services.map((service, index) => (
              <article key={service.id} className="py-7">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#846338] uppercase tracking-[0.14em] tabular-nums">
                  <span>0{index + 1}</span>
                  <span aria-hidden="true">/</span>
                  <span>{service.day}</span>
                </div>
                <h2 className="font-serif text-3xl font-semibold text-[#171614] mt-2">
                  {service.name}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#57534E]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#162C4E]">
                    <Clock className="w-3.5 h-3.5 text-[#162C4E]" aria-hidden="true" />
                    <span>{service.time}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#846338]" aria-hidden="true" />
                    <span>{service.venue}</span>
                  </span>
                </div>
              </article>
            ))}
          </div>

          <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="bg-white border border-[#E4DFD5] rounded-lg overflow-hidden">
              <div className="aspect-[16/9] overflow-hidden">
                <ResilientImage
                  src={CHURCH_MEDIA.sanctuaryPrayer}
                  alt="Congregation standing together in prayer and Scripture reading inside God's Palace Evangelical Ministry Worldwide sanctuary"
                  className="w-full h-full object-cover object-top"
                  containerClassName="w-full h-full"
                />
              </div>
              <div className="p-7">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#846338]">
                  First-Time Guests
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#171614] mt-1">
                  Joining Us This Week?
                </h2>
                <p className="mt-2.5 text-sm text-[#57534E] leading-relaxed">
                  Our hospitality and ushering teams welcome every first-time guest at our
                  sanctuary in Nigeria and through our registered Canada church office.
                </p>
                <div className="mt-4 space-y-2.5 text-xs text-[#171614] bg-[#F8F6F1] border border-[#E4DFD5] rounded-md p-3.5">
                  <div>
                    <p className="font-semibold uppercase tracking-[0.12em] text-[#846338] text-[10px]">
                      Nigeria Headquarters
                    </p>
                    <p className="mt-0.5 font-medium">{churchConfig.contact.fullAddress}</p>
                    <p className="text-[#57534E]">{churchConfig.contact.phone}</p>
                  </div>
                  <div className="pt-2 border-t border-[#E4DFD5]">
                    <p className="font-semibold uppercase tracking-[0.12em] text-[#846338] text-[10px]">
                      Canada Church Office
                    </p>
                    <p className="mt-0.5 font-medium">{churchConfig.contact.canadaAddress}</p>
                    <p className="text-[#57534E]">{churchConfig.contact.canadaPhone}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/visit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#162C4E] rounded-md hover:bg-[#0F203A] transition-colors whitespace-nowrap"
                  >
                    <span>Plan Your Visit</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/prayer"
                    className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-[#171614] border border-[#D6CFC3] rounded-md hover:bg-[#EFECE5] transition-colors whitespace-nowrap"
                  >
                    Prayer Request
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
