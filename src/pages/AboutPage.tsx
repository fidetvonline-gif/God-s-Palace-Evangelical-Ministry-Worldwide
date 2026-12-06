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
      <section className="py-16 sm:py-20 border-b border-[#E2DACB] bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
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
                      ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#162A4C]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <figure className="lg:col-span-5">
            <div className="gallery-mat">
              <div className="overflow-hidden rounded border border-[#E2DACB] aspect-[4/3]">
                <ResilientImage
                  src={CHURCH_MEDIA.sanctuaryPrayer}
                  alt="Members standing in prayer and Scripture reading inside the GPEMWW sanctuary"
                  className="w-full h-full object-cover object-center"
                  containerClassName="w-full h-full"
                />
              </div>
            </div>
            <figcaption className="mt-3.5 font-serif italic text-sm text-[#57534E]">
              Fig. 1 &mdash; Members standing in prayer and Scripture reading inside the GPEMWW sanctuary.
            </figcaption>
          </figure>
        </div>

        <figure className="max-w-6xl mx-auto px-5 sm:px-8 mt-14 pt-12 border-t border-[#E2DACB]">
          <div className="gallery-mat">
            <div className="aspect-[1008/477] overflow-hidden rounded border border-[#E2DACB] bg-[#F2EDE2]">
              <ResilientImage
                src={CHURCH_MEDIA.pastorWithMembers}
                alt="General Overseer Rev. Dr. Anthony Agbonmwanre Omorogieva, First Lady, and church members gathered together inside the sanctuary"
                className="w-full h-full object-cover object-center"
                containerClassName="w-full h-full"
              />
            </div>
          </div>
          <figcaption className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-serif italic text-sm text-[#57534E]">
            <span>
              Fig. 2 &mdash; Our General Overseer and First Lady alongside church members and brethren inside God&rsquo;s Palace sanctuary.
            </span>
            <span className="not-italic font-sans text-xs font-medium tracking-[0.12em] uppercase text-[#8A6520] shrink-0">
              Fellowship &amp; Unity
            </span>
          </figcaption>
        </figure>
      </section>

      {/* Vision & Mission */}
      <section
        id="vision-mission"
        className="py-16 sm:py-20 bg-[#FAF7F0] border-b border-[#E2DACB]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
              {churchConfig.identity.name} &middot; aka {churchConfig.about.akaName}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
              Our Missions &amp; Vision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 sm:p-9 rounded-lg sanctuary-card border-t-2 border-t-[#162A4C]">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
                01 &middot; Our Missions
              </p>
              <h3 className="font-serif text-3xl font-semibold text-[#171614] mt-2">
                What We Are Called To Do
              </h3>
              <ol className="mt-6 divide-y divide-[#E2DACB] border-y border-[#E2DACB]">
                {churchConfig.about.missionPoints.map((point, index) => (
                  <li key={point} className="flex items-start gap-4 py-3.5">
                    <span className="font-serif text-lg font-semibold text-[#162A4C] tabular-nums shrink-0">
                      0{index + 1}.
                    </span>
                    <span className="text-sm sm:text-base text-[#44403C] leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="p-8 sm:p-9 rounded-lg sanctuary-card border-t-2 border-t-[#8A6520]">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
                02 &middot; Our Vision
              </p>
              <h3 className="font-serif text-3xl font-semibold text-[#171614] mt-2">
                Where God Is Leading Us
              </h3>
              <ol className="mt-6 divide-y divide-[#E2DACB] border-y border-[#E2DACB]">
                {churchConfig.about.visionPoints.map((point, index) => (
                  <li key={point} className="flex items-start gap-4 py-3.5">
                    <span className="font-serif text-lg font-semibold text-[#8A6520] tabular-nums shrink-0">
                      0{index + 1}.
                    </span>
                    <span className="text-sm sm:text-base text-[#44403C] leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* International Presence & Canada Registration */}
      <InternationalPresenceSection className="bg-white" />

      {/* Statement of Faith / Beliefs */}
      <section className="py-16 sm:py-20 border-b border-[#E2DACB] bg-[#FAF7F0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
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
                className="p-7 sm:p-8 sanctuary-card rounded-lg"
              >
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6520] tabular-nums">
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
      <section className="py-16 sm:py-20 bg-white border-b border-[#E2DACB]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
              Core Values
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#171614] mt-1 mb-6">
              How We Walk Together
            </h2>
            <div className="divide-y divide-[#E2DACB] border-y border-[#E2DACB]">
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
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
              Church Objectives
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#171614] mt-1 mb-6">
              Our Pastoral Focus
            </h2>
            <ol className="divide-y divide-[#E2DACB] border-y border-[#E2DACB]">
              {churchConfig.about.objectives.map((objective, idx) => (
                <li key={idx} className="flex items-start gap-4 py-4">
                  <span className="font-serif text-xl font-semibold text-[#162A4C] tabular-nums shrink-0">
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
      <section className="py-16 sm:py-20 bg-[#FAF7F0]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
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
              className="btn-sanctuary px-5 py-2.5 text-sm whitespace-nowrap"
            >
              <span>Plan Your Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/leadership"
              className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-[#171614] border border-[#D6CFC3] bg-white rounded-md hover:bg-[#F2EDE2] transition-colors"
            >
              Meet Our Leadership
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
