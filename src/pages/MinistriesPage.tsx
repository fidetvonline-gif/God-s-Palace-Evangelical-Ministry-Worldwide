import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';
import { PageHeader } from '../components/PageHeader';
import { MinistryIcon } from '../components/MinistryIcon';
import { ResilientImage } from '../components/ResilientImage';

export function MinistriesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Serving & Fellowship"
        breadcrumb="Ministries"
        title="Departments & Ministries"
        description="Every member has a place to grow, build friendships, and serve the church family. Explore our ministries and find out how to connect."
      />

      <section className="py-16 sm:py-20 bg-[#FAF7F0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {churchConfig.ministries.map((ministry) => (
              <article
                key={ministry.id}
                className="sanctuary-card group rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {ministry.image && (
                    <div className="aspect-[4/3] overflow-hidden border-b border-[#E2DACB]">
                      <ResilientImage
                        src={ministry.image}
                        alt={ministry.name}
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        containerClassName="w-full h-full"
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-7">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-md bg-[#F2EDE2] text-[#162A4C] flex items-center justify-center shrink-0">
                        <MinistryIcon icon={ministry.icon} className="w-5 h-5" />
                      </div>
                      <h2 className="font-serif text-2xl font-semibold text-[#171614]">
                        {ministry.name}
                      </h2>
                    </div>

                    <p className="text-sm font-medium text-[#162A4C] leading-snug">
                      {ministry.purpose}
                    </p>
                    <p className="mt-2.5 text-sm text-[#57534E] leading-relaxed">
                      {ministry.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#E2DACB] space-y-2 text-xs text-[#57534E]">
                  {ministry.schedule && (
                    <p className="flex items-center gap-1.5 font-medium text-[#171614] tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-[#8A6520]" aria-hidden="true" />
                      <span>{ministry.schedule}</span>
                    </p>
                  )}
                  {ministry.contactInfo && <p>{ministry.contactInfo}</p>}
                  <div className="pt-1">
                    <Link
                      to={`/contact?subject=${encodeURIComponent(`Joining ${ministry.name}`)}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#162A4C] hover:underline underline-offset-4"
                    >
                      <span>Ask about this ministry</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
