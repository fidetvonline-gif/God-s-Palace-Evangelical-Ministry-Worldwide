import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Play } from 'lucide-react';
import { CHURCH_MEDIA, churchConfig } from '@/src/data/churchConfig';
import { getBundledVideoThumbnail } from '@/src/data/facebookBaselineVideos';
import { useFacebookVideos } from '../hooks/useFacebookVideos';
import { ResilientImage } from '../components/ResilientImage';
import { MinistryIcon } from '../components/MinistryIcon';
import heroChurchExteriorImg from '../assets/images/gpemww_hero_church_exterior.jpg';

export function HomePage() {
  const { videos: rankedVideos, loading: videosLoading, syncSource } =
    useFacebookVideos('latest');
  // Only present specific videos as "latest" once the live Facebook feed
  // has answered. The hook's initial state is an old saved snapshot, so
  // rendering it during loading (or when live sync is unavailable) would
  // present a stale video as the newest sermon.
  const hasLiveVideos = !videosLoading && syncSource !== 'cached';
  const topThreeVideos = hasLiveVideos
    ? [...rankedVideos].sort((a, b) => b.publishedAtMs - a.publishedAtMs).slice(0, 3)
    : [];
  const featuredServices = churchConfig.services.filter((s) => s.featuredOnHome);
  const featuredMinistries = churchConfig.ministries.filter((m) => m.featured).slice(0, 4);
  const seniorPastor = churchConfig.leadership.find((m) => m.isSeniorPastor);

  return (
    <div>
      {/* 1. Pure Full-Bleed Church Exterior Hero */}
      <section className="relative bg-[#10141D] border-b border-[#252B3B] overflow-hidden">
        <div className="relative w-full aspect-[1279/762] sm:aspect-auto sm:h-[460px] md:h-[540px] lg:h-[calc(100svh-110px)] lg:min-h-[600px] lg:max-h-[820px]">
          <ResilientImage
            src={heroChurchExteriorImg}
            fallbackSrc={CHURCH_MEDIA.heroSanctuary}
            alt="God's Palace Evangelical Ministry church exterior under blue skies with palm trees and A House of Prayer, Worship and Divine Encounter signage"
            loading="eager"
            className="w-full h-full object-cover object-[center_20%]"
            containerClassName="w-full h-full"
          />

          {/* Clean bottom gradient scrim confined to the courtyard so the church building & signage stay 100% clear */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#10141D]/95 via-[#10141D]/62 to-transparent pointer-events-none"
          />

          {/* Desktop/Tablet Overlay Copy anchored cleanly at the bottom over the courtyard */}
          <div className="hidden sm:flex absolute inset-x-0 bottom-0 z-10 max-w-6xl mx-auto px-5 sm:px-8 pb-8 lg:pb-11 flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-8 h-[1.5px] bg-[#DFC284]" aria-hidden="true" />
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#DFC284]">
                  City of the Great Kings &middot; {churchConfig.identity.shortName}
                </p>
              </div>
              <h1 className="font-serif text-[2rem] md:text-[2.65rem] lg:text-[3.25rem] font-semibold leading-[1.06] tracking-[-0.015em] text-[#FAF7F0] drop-shadow-sm">
                {churchConfig.identity.welcomeHeadline}
              </h1>
              <div className="mt-2.5 space-y-1 text-[13px] leading-relaxed text-[#E7E2D8] max-w-2xl">
                <p>
                  <strong className="font-semibold text-[#DFC284]">Nigeria HQ:</strong>{' '}
                  {churchConfig.contact.fullAddress}
                </p>
                <p>
                  <strong className="font-semibold text-[#DFC284]">Canada Office:</strong>{' '}
                  {churchConfig.contact.canadaAddress} &middot;{' '}
                  <a
                    href={`tel:${churchConfig.contact.canadaPhone.replace(/[^+\d]/g, '')}`}
                    className="underline-offset-4 hover:text-white hover:underline"
                  >
                    {churchConfig.contact.canadaPhone}
                  </a>
                </p>
                <p>
                  <strong className="font-semibold text-[#DFC284]">
                    For Counseling/Prayer Contact:
                  </strong>{' '}
                  Tel/WhatsApp{' '}
                  <a
                    href={churchConfig.contact.phoneHref}
                    className="underline-offset-4 hover:text-white hover:underline"
                  >
                    {churchConfig.contact.phone}
                  </a>{' '}
                  &middot;{' '}
                  <a
                    href={`mailto:${churchConfig.contact.email}`}
                    className="underline-offset-4 hover:text-white hover:underline"
                  >
                    {churchConfig.contact.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/visit"
                className="btn-ivory px-6 py-3 text-sm whitespace-nowrap shrink-0 shadow-lg"
              >
                <span>Plan Your Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/videos"
                className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#FAF7F0] hover:text-[#DFC284] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Latest Sermons</span>
              </Link>
              <Link
                to="/prayer"
                className="inline-flex items-center py-2 text-sm font-medium text-[#E7E2D8] hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                Prayer Request
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Copy Block cleanly below the uncropped photo */}
        <div className="sm:hidden px-5 pt-6 pb-7 bg-[#10141D]">
          <div className="flex items-center gap-3 mb-2">
            <span className="w-8 h-[1.5px] bg-[#DFC284]" aria-hidden="true" />
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#DFC284]">
              City of the Great Kings &middot; {churchConfig.identity.shortName}
            </p>
          </div>
          <h1 className="font-serif text-[2rem] font-semibold leading-[1.08] tracking-[-0.015em] text-[#FAF7F0]">
            {churchConfig.identity.welcomeHeadline}
          </h1>
          <div className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-[#DED8CC]">
            <p>
              <strong className="font-semibold text-[#DFC284]">Nigeria HQ:</strong>{' '}
              {churchConfig.contact.fullAddress}
            </p>
            <p>
              <strong className="font-semibold text-[#DFC284]">Canada Office:</strong>{' '}
              {churchConfig.contact.canadaAddress} &middot;{' '}
              <a
                href={`tel:${churchConfig.contact.canadaPhone.replace(/[^+\d]/g, '')}`}
                className="underline-offset-4 hover:text-white hover:underline"
              >
                {churchConfig.contact.canadaPhone}
              </a>
            </p>
            <p>
              <strong className="font-semibold text-[#DFC284]">
                For Counseling/Prayer Contact:
              </strong>{' '}
              Tel/WhatsApp{' '}
              <a
                href={churchConfig.contact.phoneHref}
                className="underline-offset-4 hover:text-white hover:underline"
              >
                {churchConfig.contact.phone}
              </a>{' '}
              &middot;{' '}
              <a
                href={`mailto:${churchConfig.contact.email}`}
                className="underline-offset-4 hover:text-white hover:underline"
              >
                {churchConfig.contact.email}
              </a>
            </p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link
              to="/visit"
              className="btn-ivory px-6 py-3 text-sm whitespace-nowrap shrink-0 shadow-lg"
            >
              <span>Plan Your Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/videos"
              className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#FAF7F0] hover:text-[#DFC284] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>Latest Sermons</span>
            </Link>
          </div>
        </div>

        {/* Sleek Full-Width Weekly Service Schedule Strip */}
        <div className="bg-[#10141D] border-t border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            <Link to="/services" className="group flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5">
              <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#DFC284]">
                Sunday Delight
              </p>
              <p className="font-serif text-base font-medium text-[#FAF7F0] group-hover:text-[#DFC284] transition-colors tabular-nums">
                8:00 AM
              </p>
            </Link>
            <Link to="/services" className="group flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5">
              <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#DFC284]">
                Mon Upperroom
              </p>
              <p className="font-serif text-base font-medium text-[#FAF7F0] group-hover:text-[#DFC284] transition-colors tabular-nums">
                5:00 &ndash; 6:30 PM
              </p>
            </Link>
            <Link to="/services" className="group flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5">
              <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#DFC284]">
                Thu Bible Study
              </p>
              <p className="font-serif text-base font-medium text-[#FAF7F0] group-hover:text-[#DFC284] transition-colors tabular-nums">
                4:00 PM
              </p>
            </Link>
            <Link to="/services" className="group flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5">
              <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#DFC284]">
                Sat Deliverance
              </p>
              <p className="font-serif text-base font-medium text-[#FAF7F0] group-hover:text-[#DFC284] transition-colors tabular-nums">
                6:00 AM
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Weekly Service Schedule */}
      <section
        aria-labelledby="home-schedule-heading"
        className="py-12 sm:py-16 border-b border-[#E2DACB] bg-[#FAF7F0]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
                Gather With Us
              </p>
              <h2
                id="home-schedule-heading"
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1"
              >
                Weekly Service Schedule
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162A4C] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>View full schedule</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service, index) => (
              <article
                key={service.id}
                className="sanctuary-card rounded-lg border-t-2 border-t-[#162A4C]/80 p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6520] tabular-nums">
                    0{index + 1} / {service.day}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#171614] mt-2 leading-snug">
                    {service.name}
                  </h3>
                  <p className="mt-3 flex items-start gap-2 text-sm font-medium text-[#162A4C] tabular-nums">
                    <Clock className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{service.time}</span>
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-[#E2DACB] flex items-start gap-1.5 text-xs text-[#57534E]">
                  <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#8A6520]" aria-hidden="true" />
                  <span>{service.venue}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. General Overseer Welcome (intro — full story on Leadership/About) */}
      {seniorPastor && (
        <section className="py-12 sm:py-16 bg-white border-b border-[#E2DACB]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-12 gap-8 sm:gap-12 items-center">
            <div className="sm:col-span-4 max-w-[280px] mx-auto sm:mx-0 w-full">
              <div className="gallery-mat">
                <div className="aspect-[3/4] overflow-hidden rounded border border-[#E2DACB] bg-[#F2EDE2]">
                  <ResilientImage
                    src={seniorPastor.photo}
                    alt={`${seniorPastor.name}, ${seniorPastor.role}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                    containerClassName="w-full h-full"
                    fallbackTitle={seniorPastor.name}
                  />
                </div>
              </div>
            </div>
            <div className="sm:col-span-8">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
                {churchConfig.generalOverseer.subtitle}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-2 leading-[1.08]">
                {churchConfig.about.pastorWelcome.heading}
              </h2>
              <p className="mt-2 text-sm font-medium text-[#162A4C]">
                {seniorPastor.name} &middot; {seniorPastor.role}
              </p>
              <p className="mt-4 text-base text-[#44403C] leading-relaxed max-w-2xl">
                {churchConfig.about.pastorWelcome.message[0]}{' '}
                {churchConfig.about.pastorWelcome.message[1]}
              </p>
              <blockquote className="mt-5 max-w-2xl">
                <p className="font-serif italic text-lg text-[#171614] leading-relaxed">
                  &ldquo;{churchConfig.identity.scriptureQuote}&rdquo;
                </p>
              </blockquote>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Link to="/leadership" className="btn-sanctuary px-5 py-3 text-sm whitespace-nowrap">
                  <span>Meet Our Leadership</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/about"
                  className="text-sm font-medium text-[#162A4C] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Our Story, Vision &amp; Beliefs
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Serving Together: Ministries & Sanctuary Choir */}
      <section className="py-12 sm:py-16 bg-[#FAF7F0] border-b border-[#E2DACB]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E2DACB] mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
                Serving Together
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
                Ministries &amp; Departments
              </h2>
            </div>
            <Link
              to="/ministries"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162A4C] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Explore all {churchConfig.ministries.length} ministries</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredMinistries.map((ministry) => (
              <Link
                key={ministry.id}
                to="/ministries"
                className="sanctuary-card rounded-lg p-6 hover:border-[#162A4C]/35 transition-colors flex items-start gap-4 group bg-white"
              >
                <div className="w-11 h-11 rounded-md bg-[#FAF7F0] border border-[#E2DACB] text-[#162A4C] flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#162A4C]/35 transition-colors">
                  <MinistryIcon icon={ministry.icon} className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-semibold text-[#171614] group-hover:text-[#162A4C] transition-colors">
                      {ministry.name}
                    </h3>
                  </div>
                  {ministry.schedule && (
                    <p className="text-xs text-[#8A6520] font-medium mt-1 tabular-nums">
                      {ministry.schedule}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-[#57534E] leading-relaxed line-clamp-2">
                    {ministry.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Charity teaser — full story, video & gallery on /charity */}
      <section aria-labelledby="home-charity-heading" className="py-12 sm:py-16 bg-white border-b border-[#E2DACB]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Link
            to="/charity"
            className="group grid grid-cols-1 md:grid-cols-2 rounded-lg overflow-hidden border border-[#E2DACB] bg-[#FAF7F0] hover:border-[#162A4C]/35 transition-colors"
          >
            <div className="aspect-[16/10] md:aspect-auto md:min-h-[300px] overflow-hidden bg-[#F2EDE2]">
              <ResilientImage
                src={CHURCH_MEDIA.charityPresentation}
                alt={churchConfig.charity.photos[0].alt}
                loading="lazy"
                className="w-full h-full object-cover object-[center_30%] transition-transform duration-500 group-hover:scale-[1.03]"
                containerClassName="w-full h-full"
              />
            </div>
            <div className="p-7 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
                {churchConfig.charity.eyebrow}
              </p>
              <h2
                id="home-charity-heading"
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1 group-hover:text-[#162A4C] transition-colors"
              >
                {churchConfig.charity.headline}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed line-clamp-3">
                {churchConfig.charity.intro}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#162A4C]">
                <span>See our charity outreach &amp; watch the video</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 6. Sermons teaser — full archive/player on /videos */}
      {(videosLoading || topThreeVideos.length > 0 || !hasLiveVideos) && (
        <section className="py-12 sm:py-16 bg-[#151A25] text-[#FAF7F0] border-b border-[#252B3B]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DFC284]">
                  Broadcast Sanctuary
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF7F0] mt-1">
                  Latest Sermons &amp; Ministry Videos
                </h2>
              </div>
              <Link
                to="/videos"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#DFC284] hover:text-white underline-offset-4 hover:underline whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Open full sermon archive</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            {videosLoading ? (
              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-6"
                role="status"
                aria-label="Loading the latest sermons"
              >
                {[0, 1, 2].map((slot) => (
                  <div key={slot} aria-hidden="true">
                    <div className="aspect-video rounded-lg bg-white/5 border border-white/10 animate-pulse" />
                    <div className="mt-3 h-3 w-24 rounded bg-white/10 animate-pulse" />
                    <div className="mt-2 h-5 w-4/5 rounded bg-white/10 animate-pulse" />
                  </div>
                ))}
              </div>
            ) : topThreeVideos.length === 0 ? (
              <Link
                to="/videos"
                className="group flex flex-col sm:flex-row sm:items-center gap-5 rounded-lg border border-white/10 bg-white/5 p-6 hover:border-[#DFC284]/50 transition-colors"
              >
                <span className="w-12 h-12 rounded-full bg-[#DFC284] text-[#10141D] flex items-center justify-center shrink-0">
                  <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                </span>
                <span>
                  <span className="font-serif text-xl font-semibold text-[#FAF7F0] group-hover:text-[#DFC284] transition-colors block">
                    Watch the latest messages from God&rsquo;s Palace
                  </span>
                  <span className="text-sm text-[#DED8CC] mt-1 block">
                    Open the sermon archive for the newest broadcasts from our Facebook page.
                  </span>
                </span>
                <ArrowRight
                  className="w-5 h-5 text-[#DFC284] shrink-0 sm:ml-auto transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {topThreeVideos.map((video) => (
                <Link
                  key={video.id}
                  to={`/videos?v=${encodeURIComponent(video.id)}`}
                  className="group block"
                  aria-label={`Watch sermon: ${video.title}`}
                >
                  <div className="relative aspect-video rounded-lg overflow-hidden bg-[#060B13] border border-white/10">
                    <ResilientImage
                      src={video.thumbnailUrl || getBundledVideoThumbnail(video.id)}
                      fallbackSrc={getBundledVideoThumbnail(video.id)}
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      containerClassName="w-full h-full"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <span className="w-11 h-11 rounded-full bg-white/95 text-[#10141D] flex items-center justify-center shadow">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </span>
                    </span>
                    <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/85 text-white text-[10px] font-mono tabular-nums">
                      {video.durationText}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-[#DFC284] font-medium tabular-nums">
                    {video.publishedText}
                    {video.viewsCount > 0 ? ` · ${video.viewsCount.toLocaleString()} views` : ''}
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-[#FAF7F0] mt-1 line-clamp-2 group-hover:text-[#DFC284] transition-colors leading-snug">
                    {video.title}
                  </h3>
                </Link>
              ))}
            </div>
            )}
          </div>
        </section>
      )}

      {/* 7. Visit / contact compact CTA — maps & offices on /contact, visit details on /visit */}
      <section className="py-12 sm:py-16 bg-[#FAF7F0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
              Worship With Us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
              Plan Your Visit to God&rsquo;s Palace
            </h2>
            <p className="mt-2 flex items-start gap-2 text-sm text-[#57534E] max-w-2xl">
              <MapPin className="w-4 h-4 text-[#162A4C] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Nigeria HQ: {churchConfig.contact.fullAddress} &middot; Canada Office:{' '}
                {churchConfig.contact.canadaAddress} &middot; Tel / WhatsApp:{' '}
                {churchConfig.contact.phone}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to="/visit" className="btn-sanctuary px-5 py-3 text-sm whitespace-nowrap">
              <span>Plan Your Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact#church-map"
              className="inline-flex items-center px-4 py-3 text-sm font-medium text-[#162A4C] border border-[#D6CFC3] bg-white rounded-md hover:bg-[#F2EDE2] transition-colors whitespace-nowrap"
            >
              Contact &amp; Directions
            </Link>
            <Link
              to="/prayer"
              className="inline-flex items-center px-4 py-3 text-sm font-medium text-[#162A4C] border border-[#D6CFC3] bg-white rounded-md hover:bg-[#F2EDE2] transition-colors whitespace-nowrap"
            >
              Prayer Request
            </Link>
            <Link
              to="/give"
              className="inline-flex items-center px-4 py-3 text-sm font-medium text-[#162A4C] border border-[#D6CFC3] bg-white rounded-md hover:bg-[#F2EDE2] transition-colors whitespace-nowrap"
            >
              Give
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
