import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, ExternalLink, MapPin, Play } from 'lucide-react';
import { CHURCH_MEDIA, churchConfig } from '@/src/data/churchConfig';
import { getBundledVideoThumbnail } from '@/src/data/facebookBaselineVideos';
import { useFacebookVideos } from '../hooks/useFacebookVideos';
import { filterActivities } from '../utils/churchLogic';
import type { GivingConfig } from '../utils/givingLogic';
import { safeReadJsonResponse } from '../utils/httpJson';
import { FacebookVideoPlayer } from '../components/FacebookVideoPlayer';
import { ResilientImage } from '../components/ResilientImage';
import { MinistryIcon } from '../components/MinistryIcon';
import { ChurchDirectionsMap } from '../components/ChurchDirectionsMap';
import { InternationalPresenceSection } from '../components/InternationalPresenceSection';

export function HomePage() {
  const { videos: rankedVideos } = useFacebookVideos('latest');
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [playingHomeVideo, setPlayingHomeVideo] = useState(false);
  const [givingConfig, setGivingConfig] = useState<GivingConfig | null>(null);
  const topThreeVideos = rankedVideos.slice(0, 3);
  const leadVideo =
    (selectedVideoId ? topThreeVideos.find((v) => v.id === selectedVideoId) : undefined) ||
    topThreeVideos[0];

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
      <section className="relative bg-[#0B1524] border-b border-[#1D2D44] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(216,190,148,0.10),transparent_52%)]"
        />
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Authentic GPEMWW Sanctuary Frame (Top on Mobile, Full-Height Right Half on Desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-6 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[600px] overflow-hidden bg-[#101D31]">
            <ResilientImage
              src={CHURCH_MEDIA.heroSanctuary}
              alt="Rev. Dr. Anthony Agbonmwanre Omorogieva leading worship with uplifted hands at the altar of God's Palace Evangelical Ministry Worldwide (City of the Great King)"
              loading="eager"
              className="w-full h-full object-cover object-[50%_18%]"
              containerClassName="w-full h-full"
              fallbackTitle="God's Palace Evangelical Ministry Worldwide"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-[#0B1524] via-[#0B1524]/50 to-transparent pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0B1524]/60 via-[#0B1524]/15 to-transparent pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B1524]/95 via-[#0B1524]/40 to-transparent pointer-events-none"
            />
            <p className="hidden lg:block absolute bottom-5 right-6 text-[11px] font-medium tracking-[0.14em] uppercase text-[#E4D5BC]/95 text-right pointer-events-none">
              Main Sanctuary Altar &middot; Ikot Anwa, Ukana &middot; Georgetown, Canada
            </p>
          </div>

          {/* Authoritative Editorial & Pastoral Column (Left Half on Desktop, Aligned to max-w-6xl Grid) */}
          <div className="order-2 lg:order-1 lg:col-span-6 px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-12 py-11 sm:py-16 lg:py-18 flex flex-col justify-between text-white">
            <div className="max-w-xl">
              <div className="w-10 h-[1.5px] bg-[#D8BE94] mb-4" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#D8BE94]">
                City of the Great King &middot; {churchConfig.identity.shortName}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.65rem] font-semibold leading-[1.04] tracking-tight text-[#F8F6F1] mt-3.5">
                {churchConfig.identity.welcomeHeadline}
              </h1>
              <p className="mt-5 text-sm sm:text-base text-[#D6D3CD] leading-relaxed max-w-lg">
                {churchConfig.identity.welcomeSubtext}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to="/visit"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#F8F6F1] text-[#162C4E] rounded-md hover:bg-[#EFECE5] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Plan Your Visit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/videos"
                  className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#F8F6F1] hover:text-[#D8BE94] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Watch Latest Sermons</span>
                </Link>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-xl">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D8BE94] whitespace-nowrap">
                  Sunday Worship
                </p>
                <p className="font-serif text-lg font-medium text-[#F8F6F1] mt-1">
                  Weekly Service
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D8BE94] whitespace-nowrap">
                  Morning Dew
                </p>
                <p className="font-serif text-lg font-medium text-[#F8F6F1] mt-1 tabular-nums">
                  1st of Month &middot; 6 AM
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D8BE94] whitespace-nowrap">
                  Pastoral Line
                </p>
                <p className="font-serif text-lg font-medium text-[#F8F6F1] mt-1 tabular-nums whitespace-nowrap">
                  {churchConfig.contact.phone}
                </p>
              </div>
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
              className="py-5 sm:pr-6 lg:px-6 lg:first:pl-0 group block hover:bg-[#F8F6F1]/75 transition-colors"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#846338]">
                Nigeria Headquarters
              </p>
              <p className="font-serif text-lg font-semibold text-[#171614] mt-1 group-hover:text-[#162C4E]">
                Ikot Anwa, Ukana &middot; Nigeria
              </p>
              <p className="text-xs text-[#57534E] mt-0.5 tabular-nums">
                Tel / WhatsApp: {churchConfig.contact.phone}
              </p>
            </Link>

            <Link
              to="/contact?subject=Canada%20Church%20Office"
              className="py-5 sm:pl-6 lg:px-6 group block hover:bg-[#F8F6F1]/75 transition-colors"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#846338]">
                Canada Church Office
              </p>
              <p className="font-serif text-lg font-semibold text-[#171614] mt-1 group-hover:text-[#162C4E]">
                15370 Danby Rd, Georgetown ON
              </p>
              <p className="text-xs text-[#14532D] font-medium mt-0.5 tabular-nums">
                L7G 0N2, Canada &middot; {churchConfig.contact.canadaPhone}
              </p>
            </Link>

            <Link
              to="/give"
              className="py-5 sm:pr-6 lg:px-6 group block hover:bg-[#F8F6F1]/75 transition-colors"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#846338]">
                Tithes &amp; Offerings
              </p>
              <p className="font-mono text-base font-semibold text-[#162C4E] mt-1 tabular-nums">
                {givingConfig?.primaryAccount.bankName || churchConfig.giving.bankName} &middot;{' '}
                {givingConfig?.primaryAccount.accountNumber || churchConfig.giving.accountNumber}
              </p>
              <p className="text-xs text-[#57534E] mt-0.5">Direct transfer &amp; confirmation</p>
            </Link>

            <Link
              to="/prayer"
              className="py-5 sm:pl-6 lg:px-6 lg:last:pr-0 group block hover:bg-[#F8F6F1]/75 transition-colors"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#846338]">
                Prayer &amp; Ministry Office
              </p>
              <p className="font-serif text-lg font-semibold text-[#171614] mt-1 group-hover:text-[#162C4E]">
                Confidential Intercession
              </p>
              <p className="text-xs text-[#57534E] mt-0.5">{churchConfig.contact.email}</p>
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
                <FacebookVideoPlayer
                  video={leadVideo}
                  showPosterBeforePlay={!playingHomeVideo}
                  autoPlay={playingHomeVideo}
                  onStartPlay={() => setPlayingHomeVideo(true)}
                />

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

              {/* Ranked Archive Column — Click any item to play immediately */}
              <div className="lg:col-span-5 divide-y divide-[#E4DFD5] border-y border-[#E4DFD5]">
                {topThreeVideos.map((video, index) => {
                  const isActive = leadVideo.id === video.id;
                  return (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => {
                        setSelectedVideoId(video.id);
                        setPlayingHomeVideo(true);
                      }}
                      className={`w-full text-left group py-4 flex items-center gap-4 px-3 -mx-1 rounded-md transition-colors ${
                        isActive && playingHomeVideo
                          ? 'bg-[#F8F6F1] ring-1 ring-[#162C4E]/20'
                          : 'hover:bg-[#F8F6F1]/70'
                      }`}
                      aria-label={`Play sermon #${index + 1}: ${video.title}`}
                    >
                      <div className="relative w-32 aspect-video rounded-md overflow-hidden bg-[#171614] shrink-0">
                        <ResilientImage
                          src={video.thumbnailUrl || getBundledVideoThumbnail(video.id)}
                          fallbackSrc={getBundledVideoThumbnail(video.id)}
                          alt={video.title}
                          className="w-full h-full object-cover"
                          containerClassName="w-full h-full"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <span className="w-8 h-8 rounded-full bg-white/95 text-[#162C4E] flex items-center justify-center shadow">
                            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                          </span>
                        </span>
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
                          {isActive && playingHomeVideo ? ' · Playing' : ''}
                        </p>
                        <h3 className="font-serif text-lg font-semibold text-[#171614] mt-1 line-clamp-2 group-hover:text-[#162C4E] transition-colors leading-snug">
                          {video.title}
                        </h3>
                      </div>
                    </button>
                  );
                })}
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
                Nigeria HQ: {churchConfig.contact.fullAddress}. Canada Office:{' '}
                {churchConfig.contact.canadaAddress}.
              </p>
            </div>
            <Link
              to="/contact#church-map"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162C4E] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Nigeria &amp; Canada Maps</span>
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
