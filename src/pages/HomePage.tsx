import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, ExternalLink, MapPin, Play } from 'lucide-react';
import { CHURCH_MEDIA, churchConfig } from '@/src/data/churchConfig';
import { getBundledVideoThumbnail } from '@/src/data/facebookBaselineVideos';
import { useFacebookVideos } from '../hooks/useFacebookVideos';
import { filterActivities } from '../utils/churchLogic';
import { isSafeFacebookUrl } from '../utils/facebookVideoLogic';
import type { GivingConfig } from '../utils/givingLogic';
import { safeReadJsonResponse } from '../utils/httpJson';
import { ResilientImage } from '../components/ResilientImage';
import { MinistryIcon } from '../components/MinistryIcon';
import { ChurchDirectionsMap } from '../components/ChurchDirectionsMap';
import { InternationalPresenceSection } from '../components/InternationalPresenceSection';

export function HomePage() {
  const { videos: rankedVideos } = useFacebookVideos('latest');
  const [playingHomeVideo, setPlayingHomeVideo] = useState(false);
  const [givingConfig, setGivingConfig] = useState<GivingConfig | null>(null);
  const topThreeVideos = rankedVideos.slice(0, 3);
  const leadVideo = topThreeVideos[0];

  useEffect(() => {
    let active = true;
    fetch('/api/giving-config')
      .then((res) => safeReadJsonResponse<{ ok?: boolean; config?: GivingConfig }>(res))
      .then(({ ok, data }) => {
        if (active && ok && data?.ok && data.config) {
          setGivingConfig(data.config);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const featuredServices = churchConfig.services.filter((s) => s.featuredOnHome);
  const featuredMinistries = churchConfig.ministries.filter((m) => m.featured).slice(0, 4);
  const upcomingActivities = filterActivities(churchConfig.activities, 'upcoming').slice(0, 3);
  const seniorPastor = churchConfig.leadership.find((m) => m.isSeniorPastor);

  return (
    <div>
      {/* 1. Architectural Sanctuary Hero */}
      <section className="relative min-h-[560px] lg:min-h-[640px] flex items-end overflow-hidden bg-[#101826]">
        <div className="absolute inset-0">
          <ResilientImage
            src={CHURCH_MEDIA.heroSanctuary}
            alt="Rev. Dr. Anthony Agbonmwanre Omorogieva ministering at the altar of God's Palace Evangelical Ministry Worldwide (City of the Great King)"
            loading="eager"
            className="w-full h-full object-cover object-[center_18%]"
            containerClassName="w-full h-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#091322]/92 via-[#091322]/66 to-[#091322]/22"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#091322]/78 via-transparent to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl text-white">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E4D5BC] mb-4">
              {churchConfig.identity.themeTitle} &middot; {churchConfig.identity.themeScripture}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.85rem] font-semibold leading-[1.06] tracking-tight text-white">
              {churchConfig.identity.welcomeHeadline}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#E7E5E4] leading-relaxed max-w-xl">
              {churchConfig.identity.welcomeSubtext}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/visit"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-white text-[#171614] rounded-md hover:bg-[#EFECE5] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Plan Your Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/videos"
                className="inline-flex items-center px-5 py-3 text-sm font-medium text-white border border-white/45 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                Watch Latest Sermons
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Sanctuary Utility Ribbon */}
      <section
        aria-label="Sanctuary quick facts"
        className="bg-white border-b border-[#E4DFD5]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E4DFD5]">
            <Link
              to="/contact#church-map"
              className="py-5 sm:pr-6 lg:px-6 lg:first:pl-0 group block hover:bg-[#F8F6F1]/70 transition-colors"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#846338]">
                Global Headquarters
              </p>
              <p className="font-serif text-lg font-semibold text-[#171614] mt-1 group-hover:text-[#162C4E]">
                Ikot Anwa, Ukana &middot; Nigeria
              </p>
              <p className="text-xs text-[#78716C] mt-0.5">
                Federal Polytechnic Ukana Annex Campus Rd
              </p>
            </Link>

            <Link
              to="/about#international"
              className="py-5 sm:pl-6 lg:px-6 group block hover:bg-[#F8F6F1]/70 transition-colors"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#846338]">
                International Presence
              </p>
              <p className="font-serif text-lg font-semibold text-[#171614] mt-1 group-hover:text-[#162C4E]">
                Approved &amp; Registered in Canada
              </p>
              <p className="text-xs text-[#14532D] font-medium mt-0.5">
                Official international recognition
              </p>
            </Link>

            <Link
              to="/give"
              className="py-5 sm:pr-6 lg:px-6 group block hover:bg-[#F8F6F1]/70 transition-colors"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#846338]">
                Tithes &amp; Offerings
              </p>
              <p className="font-mono text-base font-semibold text-[#162C4E] mt-1 tabular-nums">
                {givingConfig?.primaryAccount.bankName || churchConfig.giving.bankName} &middot;{' '}
                {givingConfig?.primaryAccount.accountNumber || churchConfig.giving.accountNumber}
              </p>
              <p className="text-xs text-[#78716C] mt-0.5">Transfer details &amp; receipt</p>
            </Link>

            <Link
              to="/services"
              className="py-5 sm:pl-6 lg:px-6 lg:last:pr-0 group block hover:bg-[#F8F6F1]/70 transition-colors"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#846338]">
                Weekly Gatherings
              </p>
              <p className="font-serif text-lg font-semibold text-[#171614] mt-1 group-hover:text-[#162C4E]">
                Worship, Word &amp; Intercession
              </p>
              <p className="text-xs text-[#78716C] mt-0.5 tabular-nums">
                Office line: {churchConfig.contact.phone}
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Weekly Service Schedule */}
      <section
        aria-labelledby="home-schedule-heading"
        className="py-16 sm:py-20 border-b border-[#E4DFD5] bg-[#F8F6F1]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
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
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162C4E] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>View full schedule</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredServices.map((service, index) => (
              <div
                key={service.id}
                className="border-t border-[#D6CFC3] pt-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#846338] tabular-nums">
                    0{index + 1} / {service.day}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#171614] mt-2 leading-snug">
                    {service.name}
                  </h3>
                  <p className="mt-3 flex items-start gap-2 text-sm font-medium text-[#162C4E]">
                    <Clock className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{service.time}</span>
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#E4DFD5] flex items-start gap-1.5 text-xs text-[#57534E]">
                  <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#846338]" aria-hidden="true" />
                  <span>{service.venue}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. General Overseer Welcome & Sanctuary Mandate (Editorial Spread) */}
      {seniorPastor && (
        <section className="py-16 sm:py-24 bg-white border-b border-[#E4DFD5]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 max-w-md mx-auto lg:mx-0 w-full">
              <figure>
                <div className="aspect-[3/4] overflow-hidden rounded-lg border border-[#E4DFD5] bg-[#EFECE5]">
                  <ResilientImage
                    src={seniorPastor.photo}
                    alt={`${seniorPastor.name}, ${seniorPastor.role}`}
                    className="w-full h-full object-cover object-top"
                    containerClassName="w-full h-full"
                    fallbackTitle={seniorPastor.name}
                  />
                </div>
                <figcaption className="mt-3 font-serif italic text-sm text-[#57534E]">
                  Fig. 1 &mdash; {seniorPastor.name}, Founder &amp; General Overseer
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
                {churchConfig.generalOverseer.subtitle}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#171614] mt-2 leading-[1.1]">
                {churchConfig.about.pastorWelcome.heading}
              </h2>
              <p className="mt-2 text-sm font-medium text-[#162C4E]">
                {seniorPastor.name} &middot; {seniorPastor.role}
              </p>

              <div className="mt-6 space-y-4 text-base text-[#44403C] leading-relaxed max-w-2xl">
                {churchConfig.about.pastorWelcome.message.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#162C4E]'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <blockquote className="mt-8 py-5 border-y border-[#E4DFD5] max-w-2xl">
                <p className="font-serif italic text-xl sm:text-2xl text-[#171614] leading-relaxed">
                  &ldquo;{churchConfig.identity.scriptureQuote}&rdquo;
                </p>
                <footer className="mt-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#846338]">
                  {churchConfig.identity.themeScripture} &middot;{' '}
                  {churchConfig.identity.themeTitle}
                </footer>
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to="/leadership"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#162C4E] rounded-md hover:bg-[#0F203A] transition-colors whitespace-nowrap"
                >
                  <span>Meet Our General Overseer</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/about"
                  className="text-sm font-medium text-[#162C4E] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Our Story, Vision &amp; Beliefs
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Serving Together: Ministries & Sanctuary Choir */}
      <section className="py-16 sm:py-24 bg-[#F8F6F1] border-b border-[#E4DFD5]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E4DFD5] mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
                Serving Together
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
                Ministries &amp; Departments
              </h2>
            </div>
            <Link
              to="/ministries"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162C4E] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Explore all {churchConfig.ministries.length} ministries</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <figure className="h-full flex flex-col">
                <div className="flex-1 overflow-hidden rounded-lg border border-[#E4DFD5] aspect-[4/3] lg:aspect-auto min-h-[280px]">
                  <ResilientImage
                    src={CHURCH_MEDIA.worshipChoir}
                    alt="God's Palace Evangelical Ministry Worldwide sanctuary choir leading worship in white and royal blue uniforms"
                    className="w-full h-full object-cover object-top"
                    containerClassName="w-full h-full"
                  />
                </div>
                <figcaption className="mt-3 font-serif italic text-sm text-[#57534E]">
                  Fig. 2 &mdash; Sanctuary Choir &amp; Worship Band ministering during Sunday celebration.
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E4DFD5] border-y border-[#E4DFD5]">
              {featuredMinistries.map((ministry) => (
                <div
                  key={ministry.id}
                  className="py-5 first:pt-4 last:pb-4 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-md bg-white border border-[#E4DFD5] text-[#162C4E] flex items-center justify-center shrink-0 mt-0.5">
                    <MinistryIcon icon={ministry.icon} className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-2xl font-semibold text-[#171614]">
                        {ministry.name}
                      </h3>
                      {ministry.schedule && (
                        <span className="text-xs text-[#78716C]">{ministry.schedule}</span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm text-[#57534E] leading-relaxed">
                      {ministry.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Connected Facebook Sermons & Ministry Videos */}
      {leadVideo && (
        <section className="py-16 sm:py-24 bg-white border-b border-[#E4DFD5]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E4DFD5] mb-10">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
                  Connected With Facebook &middot; Live Sermon Archive
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
                  Latest Sermons &amp; Ministry Videos
                </h2>
              </div>
              <Link
                to="/videos"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162C4E] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>Open full sermon archive</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Lead Video */}
              <div className="lg:col-span-7 bg-[#F8F6F1] border border-[#E4DFD5] rounded-lg overflow-hidden">
                <div className="aspect-video bg-[#111827] relative overflow-hidden">
                  {playingHomeVideo && isSafeFacebookUrl(leadVideo.url) && leadVideo.embedUrl ? (
                    <iframe
                      src={leadVideo.embedUrl}
                      title={leadVideo.title}
                      className="w-full h-full border-0"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayingHomeVideo(true)}
                      className="w-full h-full relative group text-left block"
                      aria-label={`Play latest Facebook video: ${leadVideo.title}`}
                    >
                      <ResilientImage
                        src={leadVideo.thumbnailUrl || getBundledVideoThumbnail(leadVideo.id)}
                        fallbackSrc={getBundledVideoThumbnail(leadVideo.id)}
                        alt={leadVideo.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        containerClassName="w-full h-full"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                      />
                      <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 text-white text-xs font-mono tabular-nums">
                        {leadVideo.durationText}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <span className="w-14 h-14 rounded-full bg-white/95 text-[#162C4E] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        </span>
                      </span>
                    </button>
                  )}
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#846338] font-medium tabular-nums">
                    <span className="uppercase tracking-wider">Featured Message</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{leadVideo.publishedText}</span>
                    {leadVideo.viewsCount > 0 && (
                      <>
                        <span aria-hidden="true">&middot;</span>
                        <span>{leadVideo.viewsCount.toLocaleString()} views</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171614] mt-2 leading-snug">
                    {leadVideo.title}
                  </h3>
                  <div className="mt-5 flex flex-wrap items-center gap-5">
                    <Link
                      to={`/videos?v=${encodeURIComponent(leadVideo.id)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162C4E] hover:underline underline-offset-4"
                    >
                      <span>Open in Video Player</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={leadVideo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#57534E] hover:text-[#162C4E]"
                    >
                      <span>Watch on Facebook</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Ranked Archive Column */}
              <div className="lg:col-span-5 divide-y divide-[#E4DFD5] border-y border-[#E4DFD5]">
                {topThreeVideos.map((video, index) => (
                  <Link
                    key={video.id}
                    to={`/videos?v=${encodeURIComponent(video.id)}`}
                    className="group py-4 flex items-center gap-4 hover:bg-[#F8F6F1]/70 px-2 -mx-2 rounded-md transition-colors"
                  >
                    <div className="relative w-32 aspect-video rounded-md overflow-hidden bg-[#171614] shrink-0">
                      <ResilientImage
                        src={video.thumbnailUrl || getBundledVideoThumbnail(video.id)}
                        fallbackSrc={getBundledVideoThumbnail(video.id)}
                        alt={video.title}
                        className="w-full h-full object-cover"
                        containerClassName="w-full h-full"
                      />
                      <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/80 text-white text-[10px] font-mono tabular-nums">
                        {video.durationText}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#846338] font-medium tabular-nums">
                        0{index + 1} &middot; {video.publishedText}
                        {video.viewsCount > 0
                          ? ` · ${video.viewsCount.toLocaleString()} views`
                          : ''}
                      </p>
                      <h3 className="font-serif text-lg font-semibold text-[#171614] mt-1 line-clamp-2 group-hover:text-[#162C4E] transition-colors leading-snug">
                        {video.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. Upcoming Church Activities & Congregation Fellowship */}
      <section className="py-16 sm:py-24 bg-[#F8F6F1] border-b border-[#E4DFD5]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E4DFD5] mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
                Life of the Church
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
                Upcoming Activities &amp; Programmes
              </h2>
            </div>
            <Link
              to="/activities"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162C4E] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>See full calendar</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <figure className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#E4DFD5]">
                <ResilientImage
                  src={CHURCH_MEDIA.communityFellowship}
                  alt="Multi-generational church family seated together with Bibles during worship at God's Palace Evangelical Ministry Worldwide"
                  className="w-full h-full object-cover object-center"
                  containerClassName="w-full h-full"
                />
              </div>
              <figcaption className="mt-3 font-serif italic text-sm text-[#57534E]">
                Fig. 3 &mdash; Worshippers and families gathered in the sanctuary along Federal Polytechnic Ukana Annex Campus Road.
              </figcaption>
            </figure>

            <div className="lg:col-span-7 divide-y divide-[#E4DFD5] border-y border-[#E4DFD5]">
              {upcomingActivities.map((activity) => (
                <article
                  key={activity.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C] tabular-nums">
                      <span className="font-semibold text-[#14532D] uppercase tracking-wider">
                        {activity.status}
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{activity.category}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        {activity.date}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#171614]">
                      {activity.title}
                    </h3>
                    <p className="text-sm text-[#57534E] leading-relaxed max-w-xl">
                      {activity.description}
                    </p>
                    <p className="text-xs text-[#78716C] pt-1 tabular-nums">
                      {activity.time} &middot; {activity.venue}
                    </p>
                  </div>

                  {activity.registrationHref && (
                    <Link
                      to={activity.registrationHref}
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#162C4E] hover:underline underline-offset-4 whitespace-nowrap shrink-0 mt-1"
                    >
                      <span>{activity.registrationLabel || 'Learn more'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. International Presence & Canada Registration */}
      <InternationalPresenceSection compact className="bg-white" />

      {/* 8. Interactive Sanctuary Map & Live Directions */}
      <section
        id="church-map"
        className="py-16 sm:py-24 bg-[#F8F6F1] border-b border-[#E4DFD5]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E4DFD5] mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#846338]">
                Sanctuary Location &amp; Directions
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
                Find Us &amp; Get Live Directions
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#57534E] max-w-2xl">
                {churchConfig.contact.fullAddress}. Click the map or tap below to pick your
                location and get turn-by-turn directions straight to church.
              </p>
            </div>
            <Link
              to="/contact#church-map"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162C4E] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Full directions page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <ChurchDirectionsMap compact />
        </div>
      </section>

      {/* 9. Unified 3-Pillar Sanctuary Callout Strip */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="border border-[#E4DFD5] rounded-lg bg-[#F8F6F1] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#E4DFD5]">
            <div className="p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#846338]">
                  First-Time Guests
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171614] mt-2">
                  Planning Your First Visit?
                </h2>
                <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                  Let us know which Sunday works for you. Our welcome team can meet you at
                  the entrance and help you settle in comfortably.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/visit"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#162C4E] rounded-md hover:bg-[#0F203A] transition-colors whitespace-nowrap"
                >
                  <span>Plan Your Visit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#162C4E] border border-[#D6CFC3] bg-white rounded-md hover:bg-[#EFECE5] transition-colors whitespace-nowrap"
                >
                  <span>Member Register</span>
                </Link>
              </div>
            </div>

            <div className="p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#846338]">
                  Stewardship &amp; Giving
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171614] mt-2">
                  Tithes, Offerings &amp; Seeds
                </h2>
                <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                  Remit your tithes, offerings, thanksgiving, and sanctuary support directly
                  to the church account and confirm your transfer online.
                </p>
                {givingConfig?.isConfigured && (
                  <div className="mt-4 pt-3 border-t border-[#E4DFD5] text-xs space-y-0.5">
                    <p className="font-medium text-[#57534E]">
                      {givingConfig.primaryAccount.bankName} &middot;{' '}
                      {givingConfig.primaryAccount.accountName}
                    </p>
                    <p className="font-mono text-base font-semibold text-[#162C4E] tabular-nums">
                      {givingConfig.primaryAccount.accountNumber}
                    </p>
                  </div>
                )}
              </div>
              <div className="mt-7">
                <Link
                  to="/give"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#162C4E] rounded-md hover:bg-[#0F203A] transition-colors whitespace-nowrap"
                >
                  <span>Give &amp; View Account</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#846338]">
                  Confidential Care
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171614] mt-2">
                  How Can We Pray For You?
                </h2>
                <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                  Our pastors and prayer ministry count it a privilege to pray with you.
                  Requests are kept private according to your chosen preference.
                </p>
              </div>
              <div className="mt-7">
                <Link
                  to="/prayer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#162C4E] border border-[#162C4E] bg-white rounded-md hover:bg-[#162C4E] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Submit Prayer Request</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
