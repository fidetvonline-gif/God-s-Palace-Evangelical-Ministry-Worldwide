import { ArrowRight, Award, BookOpen, GraduationCap, Heart, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { churchConfig } from '@/src/data/churchConfig';
import { ResilientImage } from '../components/ResilientImage';

function getInitials(name: string): string {
  const parts = name
    .replace(/^(Rev\.|Dr\.|Pastor|Elder|Deaconess|Deacon)\s+/gi, '')
    .trim()
    .split(/\s+/);
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export function LeadershipPage() {
  const go = churchConfig.generalOverseer;
  const otherLeaders = churchConfig.leadership.filter((member) => !member.isSeniorPastor);

  return (
    <div>
      {/* 1. General Overseer Hero Section */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E4DFD5]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <figure className="lg:col-span-5 max-w-md mx-auto lg:mx-0 w-full">
            <div className="aspect-[3/4] overflow-hidden rounded-lg border border-[#E4DFD5] bg-[#EFECE5]">
              <ResilientImage
                src={go.photo}
                alt={`${go.fullName}, ${go.role}`}
                className="w-full h-full object-cover object-top"
                containerClassName="w-full h-full"
                fallbackTitle={go.fullName}
              />
            </div>
            <figcaption className="mt-3 font-serif italic text-sm text-[#57534E]">
              {go.fullName} (&ldquo;{go.affectionateTitle}&rdquo;) &middot; Founder &amp; General Overseer
            </figcaption>
          </figure>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
              {go.eyebrow} &middot; {churchConfig.identity.shortName}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.1rem] font-semibold text-[#171614] leading-[1.08] mt-2">
              {go.headline}
            </h1>
            <p className="mt-3 font-serif italic text-xl sm:text-2xl text-[#846338]">
              {go.subtitle}
            </p>
            <p className="mt-6 text-base text-[#44403C] leading-relaxed max-w-2xl">
              {go.overview}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/visit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#162C4E] rounded-md hover:bg-[#0F203A] transition-colors whitespace-nowrap"
              >
                <span>Plan Your Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={`mailto:${go.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#162C4E] border border-[#D6CFC3] bg-[#F8F6F1] rounded-md hover:bg-[#EFECE5] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{go.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Call & Ministry Mandate */}
      <section className="py-16 sm:py-20 border-b border-[#E4DFD5] bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
              {go.mandate.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
              {go.mandate.heading}
            </h2>
            <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
              Ukana, Essien Udim LGA &middot; Ikot Anwa &middot; Federal Polytechnic Ukana
              Annex Campus Road
            </p>
          </div>

          <div className="lg:col-span-8 bg-white border border-[#E4DFD5] rounded-lg p-7 sm:p-9 space-y-4">
            {go.mandate.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`text-base text-[#44403C] leading-relaxed ${
                  index === 0
                    ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#162C4E]'
                    : ''
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Academic & Leadership Excellence */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E4DFD5]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
              {go.academic.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
              {go.academic.heading}
            </h2>
            <p className="mt-3 text-base text-[#57534E] leading-relaxed">
              {go.academic.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {go.academic.credentials.map((cred) => (
              <div
                key={`${cred.degree}-${cred.institution}`}
                className="p-6 rounded-lg border border-[#E4DFD5] bg-[#F8F6F1] flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-md bg-white border border-[#E4DFD5] text-[#162C4E] flex items-center justify-center mb-4">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#846338]">
                    {cred.honour ? `${cred.degree} · ${cred.honour}` : cred.degree}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#171614] mt-1.5">
                    {cred.institution}
                  </h3>
                  <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
                    {cred.field}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 p-7 rounded-lg border border-[#162C4E] bg-[#162C4E] text-white flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-md bg-white/10 text-white flex items-center justify-center mb-4">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E4D5BC]">
                  Higher Education Leadership
                </p>
                <h3 className="font-serif text-2xl font-semibold mt-1.5">
                  Federal Polytechnic Ukana
                </h3>
                <p className="mt-2.5 text-sm text-[#E7E5E4] leading-relaxed">
                  Lecturer in Management and Acting Director of Academic Planning,
                  mentoring future leaders in character and academic excellence.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 p-7 rounded-lg border border-[#E4DFD5] bg-[#F8F6F1] flex flex-col justify-center">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#846338] mb-2">
                <BookOpen className="w-4 h-4 text-[#162C4E]" aria-hidden="true" />
                <span>Bridging Faith &amp; Intellect</span>
              </div>
              <p className="text-base text-[#44403C] leading-relaxed">
                {go.academic.researchSummary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Family & First Home */}
      <section className="py-16 sm:py-20 border-b border-[#E4DFD5] bg-[#EFECE5]/65">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="bg-white border border-[#E4DFD5] rounded-lg p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-md bg-[#EFECE5] text-[#162C4E] flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#846338]">
                    {go.family.eyebrow}
                  </p>
                  <h2 className="font-serif text-3xl font-semibold text-[#171614]">
                    {go.family.heading}
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-base text-[#44403C] leading-relaxed">
                {go.family.body}
              </p>
            </div>

            <figure className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#E4DFD5]">
                <ResilientImage
                  src={go.family.photo}
                  alt="Rev. Dr. Anthony Agbonmwanre Omorogieva and his wife worshipping together at GPEMWW"
                  className="w-full h-full object-cover object-top"
                  containerClassName="w-full h-full"
                />
              </div>
              <figcaption className="mt-2.5 font-serif italic text-xs text-[#57534E]">
                Rev. Dr. Omorogieva and his wife ministering together in the sanctuary.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 5. Ministerial Departments & Council */}
      <section className="py-16 sm:py-20 border-b border-[#E4DFD5] bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
              Ministry &amp; Council
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
              Pastoral Teams &amp; Ministry Leadership
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherLeaders.map((leader) => (
              <article
                key={leader.id}
                className="bg-white border border-[#E4DFD5] rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  {leader.photo ? (
                    <div className="w-20 h-20 rounded-full overflow-hidden border border-[#E4DFD5] mb-4">
                      <ResilientImage
                        src={leader.photo}
                        alt={leader.name}
                        className="w-full h-full object-cover"
                        containerClassName="w-full h-full"
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="w-12 h-12 rounded-md bg-[#EFECE5] border border-[#E4DFD5] text-[#162C4E] font-serif text-lg font-semibold flex items-center justify-center mb-4"
                    >
                      {getInitials(leader.name)}
                    </div>
                  )}

                  <p className="text-xs font-semibold uppercase tracking-wider text-[#846338]">
                    {leader.role}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#171614] mt-1">
                    {leader.name}
                  </h3>
                  <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                    {leader.bio}
                  </p>
                </div>

                {leader.email && (
                  <a
                    href={`mailto:${leader.email}`}
                    className="mt-5 pt-4 border-t border-[#E4DFD5] inline-flex items-center gap-2 text-xs font-medium text-[#162C4E] hover:underline"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{leader.email}</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Plan Your Visit Location Callout */}
      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
              Worship With Us
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#171614] mt-1">
              Plan Your Visit to God&rsquo;s Palace
            </h2>
            <p className="mt-2 flex items-start gap-2 text-sm text-[#57534E]">
              <MapPin className="w-4 h-4 text-[#162C4E] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{churchConfig.contact.fullAddress}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/visit"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#162C4E] rounded-md hover:bg-[#0F203A] transition-colors whitespace-nowrap"
            >
              <span>Plan Your Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-[#171614] border border-[#D6CFC3] bg-[#F8F6F1] rounded-md hover:bg-[#EFECE5] transition-colors whitespace-nowrap"
            >
              Contact Office
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
