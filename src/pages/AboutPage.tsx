import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CHURCH_MEDIA, churchConfig } from '@/src/data/churchConfig';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { InternationalPresenceSection } from '../components/InternationalPresenceSection';

export function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="About the Church"
        breadcrumb="About Us"
        title={`Our Story, Vision & Beliefs at ${churchConfig.identity.name}`}
        description={churchConfig.about.overview}
      />

      {/* History & Community Image */}
      <section className="py-16 sm:py-20 border-b border-[#E4DFD5] bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
              Church History
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614]">
              Our Heritage &amp; Journey
            </h2>
            <div className="space-y-4 text-base text-[#44403C] leading-relaxed max-w-prose">
              {churchConfig.about.history.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#162C4E]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <figure className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#E4DFD5] aspect-[4/3]">
              <ResilientImage
                src={CHURCH_MEDIA.sanctuaryPrayer}
                alt="Members standing in prayer and Scripture reading inside the GPEMWW sanctuary"
                className="w-full h-full object-cover object-center"
                containerClassName="w-full h-full"
              />
            </div>
            <figcaption className="mt-3 font-serif italic text-sm text-[#57534E]">
              Fig. 1 &mdash; Members standing in prayer and Scripture reading inside the GPEMWW sanctuary.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 sm:py-20 bg-[#F8F6F1] border-b border-[#E4DFD5]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-lg border border-[#E4DFD5] bg-white">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
              01 &middot; Our Vision
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#171614] mt-2">
              Where God Is Leading Us
            </h2>
            <p className="mt-4 text-base text-[#44403C] leading-relaxed">
              {churchConfig.about.vision}
            </p>
          </div>

          <div className="p-8 rounded-lg border border-[#E4DFD5] bg-white">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
              02 &middot; Our Mission
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#171614] mt-2">
              What We Are Called To Do
            </h2>
            <p className="mt-4 text-base text-[#44403C] leading-relaxed">
              {churchConfig.about.mission}
            </p>
          </div>
        </div>
      </section>

      {/* International Presence & Canada Registration */}
      <InternationalPresenceSection className="bg-white" />

      {/* Statement of Faith / Beliefs */}
      <section className="py-16 sm:py-20 border-b border-[#E4DFD5] bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
              Statement of Faith
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
              Core Biblical Beliefs
            </h2>
            <p className="mt-3 text-base text-[#57534E]">
              Our foundational confession anchored in the authority of Scripture and the gospel of
              our Lord Jesus Christ.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {churchConfig.about.beliefs.map((belief, index) => (
              <div
                key={belief.title}
                className="p-7 bg-white border border-[#E4DFD5] rounded-lg"
              >
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#846338] tabular-nums">
                  Article 0{index + 1}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#171614] mt-1.5">
                  {belief.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
                  {belief.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values & Church Objectives */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E4DFD5]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
              Core Values
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#171614] mt-1 mb-6">
              How We Walk Together
            </h2>
            <div className="divide-y divide-[#E4DFD5] border-y border-[#E4DFD5]">
              {churchConfig.about.coreValues.map((value) => (
                <div key={value.title} className="py-4">
                  <h3 className="font-serif text-xl font-semibold text-[#171614]">
                    {value.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#57534E] leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
              Church Objectives
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#171614] mt-1 mb-6">
              Our Pastoral Focus
            </h2>
            <ol className="divide-y divide-[#E4DFD5] border-y border-[#E4DFD5]">
              {churchConfig.about.objectives.map((objective, idx) => (
                <li key={idx} className="flex items-start gap-4 py-4">
                  <span className="font-serif text-xl font-semibold text-[#162C4E] tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span className="text-sm sm:text-base text-[#44403C] leading-relaxed">
                    {objective}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Pastor's Welcome Message */}
      <section className="py-16 sm:py-20 bg-[#F8F6F1]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
            Pastoral Note
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-2">
            {churchConfig.about.pastorWelcome.heading}
          </h2>
          <div className="mt-6 space-y-4 text-base text-[#44403C] leading-relaxed text-left max-w-2xl mx-auto">
            {churchConfig.about.pastorWelcome.message.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-8 font-serif text-xl font-semibold text-[#171614]">
            {churchConfig.about.pastorWelcome.authorName}
          </p>
          <p className="text-xs text-[#78716C] mt-1">
            {churchConfig.about.pastorWelcome.authorTitle}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/visit"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#162C4E] rounded-md hover:bg-[#0F203A] transition-colors"
            >
              <span>Plan Your Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/leadership"
              className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-[#171614] border border-[#D6CFC3] bg-white rounded-md hover:bg-[#EFECE5] transition-colors"
            >
              Meet Our Leadership
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
