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
import heroChurchExteriorImg from '../assets/images/gpemww_hero_church_exterior.jpg';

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
  const upcomingActivities = filterActivities(churchConfig.activities, 'upcoming').slice(0, 6);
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
              <p className="mt-2 text-sm md:text-base text-[#E7E2D8] max-w-xl">
                Headquartered in Ikot Anwa, Ukana, Nigeria &middot; Canada Church Office in
                Georgetown, ON.
              </p>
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
          <p className="mt-2.5 text-sm text-[#DED8CC] leading-relaxed">
            Headquartered in Ikot Anwa, Ukana, Nigeria &middot; Canada Church Office in Georgetown,
            ON.
          </p>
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
            <Link to="/activities" className="group flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5">
              <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#DFC284]">
                Mon Upperroom
              </p>
              <p className="font-serif text-base font-medium text-[#FAF7F0] group-hover:text-[#DFC284] transition-colors tabular-nums">
                5:00 &ndash; 6:30 PM
              </p>
            </Link>
            <Link to="/activities" className="group flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5">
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

      {/* Operational Sanctuary Utility Ribbon */}
      <section
        aria-label="Sanctuary quick facts"
        className="bg-white border-b border-[#E2DACB]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2DACB]">
            <Link
              to="/contact#church-map"
              className="relative py-5 sm:pr-6 lg:px-6 lg:first:pl-0 group block hover:bg-[#FAF8F4] transition-colors before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-[#8A6520] before:scale-x-0 hover:before:scale-x-100 before:origin-left before:transition-transform before:duration-200"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8A6520]">
                Nigeria Headquarters
              </p>
              <p className="font-serif text-lg font-semibold text-[#171614] mt-1 group-hover:text-[#162A4C] transition-colors">
                Ikot Anwa, Ukana &middot; Nigeria
              </p>
              <p className="text-xs text-[#57534E] mt-0.5 tabular-nums">
                Tel / WhatsApp: {churchConfig.contact.phone}
              </p>
            </Link>

            <Link
              to="/contact?subject=Canada%20Church%20Office"
              className="relative py-5 sm:pl-6 lg:px-6 group block hover:bg-[#FAF8F4] transition-colors before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-[#8A6520] before:scale-x-0 hover:before:scale-x-100 before:origin-left before:transition-transform before:duration-200"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8A6520]">
                Canada Church Office
              </p>
              <p className="font-serif text-lg font-semibold text-[#171614] mt-1 group-hover:text-[#162A4C] transition-colors">
                15370 Danby Rd, Georgetown ON
              </p>
              <p className="text-xs text-[#14532D] font-medium mt-0.5 tabular-nums">
                L7G 0N2, Canada &middot; {churchConfig.contact.canadaPhone}
              </p>
            </Link>

            <Link
              to="/give"
              className="relative py-5 sm:pr-6 lg:px-6 group block hover:bg-[#FAF8F4] transition-colors before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-[#8A6520] before:scale-x-0 hover:before:scale-x-100 before:origin-left before:transition-transform before:duration-200"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8A6520]">
                Tithes &amp; Offerings
              </p>
              <p className="font-serif text-lg font-semibold text-[#171614] mt-1 group-hover:text-[#162A4C] transition-colors">
                Kingdom Giving &amp; Partnership
              </p>
              <p className="text-xs text-[#57534E] mt-0.5">Click to view account details &amp; give</p>
            </Link>

            <Link
              to="/prayer"
              className="relative py-5 sm:pl-6 lg:px-6 lg:last:pr-0 group block hover:bg-[#FAF8F4] transition-colors before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-[#8A6520] before:scale-x-0 hover:before:scale-x-100 before:origin-left before:transition-transform before:duration-200"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8A6520]">
                Prayer &amp; Ministry Office
              </p>
              <p className="font-serif text-lg font-semibold text-[#171614] mt-1 group-hover:text-[#162A4C] transition-colors">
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
        className="py-16 sm:py-22 border-b border-[#E2DACB] bg-[#FAF7F0]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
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

      {/* 3. General Overseer Welcome & Sanctuary Mandate (Editorial Spread) */}
      {seniorPastor && (
        <section className="py-16 sm:py-24 bg-white border-b border-[#E2DACB]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 max-w-md mx-auto lg:mx-0 w-full">
              <figure>
                <div className="gallery-mat">
                  <div className="aspect-[3/4] overflow-hidden rounded border border-[#E2DACB] bg-[#F2EDE2]">
                    <ResilientImage
                      src={seniorPastor.photo}
                      alt={`${seniorPastor.name}, ${seniorPastor.role}`}
                      className="w-full h-full object-cover object-top"
                      containerClassName="w-full h-full"
                      fallbackTitle={seniorPastor.name}
                    />
                  </div>
                </div>
                <figcaption className="mt-3.5 font-serif italic text-sm text-[#57534E]">
                  Fig. 1 &mdash; {seniorPastor.name}, Founder &amp; General Overseer
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
                {churchConfig.generalOverseer.subtitle}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#171614] mt-2 leading-[1.08]">
                {churchConfig.about.pastorWelcome.heading}
              </h2>
              <p className="mt-2.5 text-sm font-medium text-[#162A4C]">
                {seniorPastor.name} &middot; {seniorPastor.role}
              </p>

              <div className="mt-6 space-y-4 text-base text-[#44403C] leading-relaxed max-w-2xl">
                {churchConfig.about.pastorWelcome.message.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#162A4C]'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <blockquote className="mt-8 py-5 border-y border-[#E2DACB] max-w-2xl">
                <p className="font-serif italic text-xl sm:text-2xl text-[#171614] leading-relaxed">
                  &ldquo;{churchConfig.identity.scriptureQuote}&rdquo;
                </p>
                <footer className="mt-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6520]">
                  {churchConfig.identity.themeScripture} &middot;{' '}
                  {churchConfig.identity.themeTitle}
                </footer>
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to="/leadership"
                  className="btn-sanctuary px-5 py-3 text-sm whitespace-nowrap"
                >
                  <span>Meet Our General Overseer</span>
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
      <section className="py-16 sm:py-24 bg-[#FAF7F0] border-b border-[#E2DACB]">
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
                  <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
                    {ministry.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Charity, Widows & Orphans Compassion Outreach */}
      <section
        id="charity-outreach"
        aria-labelledby="home-charity-heading"
        className="py-16 sm:py-24 bg-white border-b border-[#E2DACB]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E2DACB] mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
                {churchConfig.charity.eyebrow}
              </p>
              <h2
                id="home-charity-heading"
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1"
              >
                {churchConfig.charity.headline}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
                {churchConfig.charity.intro}
              </p>
            </div>
            <Link
              to="/give"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162A4C] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Partner with Charity Outreach</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E2DACB] border border-[#E2DACB] rounded-lg bg-[#FAF7F0] mb-10 overflow-hidden">
            {churchConfig.charity.pillars.map((pillar) => (
              <div key={pillar.code} className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6520] tabular-nums">
                  {pillar.code} / Mission Mandate
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#171614] mt-1.5">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#57534E] leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>



          <div className="mt-10 pt-8 border-t border-[#E2DACB] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <p className="text-sm text-[#57534E] max-w-xl">
              To contribute toward widow food baskets, orphan school sponsorships, or emergency family assistance, support online or reach our Welfare &amp; Care desk confidentially.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/give"
                className="btn-sanctuary px-5 py-3 text-sm whitespace-nowrap"
              >
                <span>Support Charity &amp; Welfare</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact?subject=Charity%20%26%20Welfare%20Support"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#162A4C] border border-[#D6CFC3] bg-[#FAF7F0] rounded-md hover:bg-[#F2EDE2] transition-colors whitespace-nowrap"
              >
                <span>Refer Someone in Need</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dark Sanctuary Broadcast Theater — Connected Facebook Sermons */}
      {leadVideo && (
        <section className="relative overflow-hidden py-16 sm:py-24 bg-[#151A25] text-[#FAF7F0] border-y border-[#252B3B]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(216,190,148,0.09),transparent_55%)]"
          />
          <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/15 mb-10">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DFC284]">
                  Connected With Facebook &middot; Broadcast Sanctuary
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF7F0] mt-1 tracking-[0.005em]">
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

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Lead Cinema Player */}
              <div className="lg:col-span-7 bg-[#060B13] border border-[#1E2F4A] rounded-lg overflow-hidden shadow-[0_24px_60px_-22px_rgba(0,0,0,0.65)]">
                <FacebookVideoPlayer
                  video={leadVideo}
                  showPosterBeforePlay={!playingHomeVideo}
                  autoPlay={playingHomeVideo}
                  onStartPlay={() => setPlayingHomeVideo(true)}
                />

                <div className="p-6 sm:p-7 border-t border-white/10">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#DFC284] font-medium tabular-nums tracking-[0.02em]">
                    <span className="uppercase tracking-wider">Featured Message</span>
                    <span aria-hidden="true" className="text-[#57534E]">
                      &middot;
                    </span>
                    <span>{leadVideo.publishedText}</span>
                    {leadVideo.viewsCount > 0 && (
                      <>
                        <span aria-hidden="true" className="text-[#57534E]">
                          &middot;
                        </span>
                        <span>{leadVideo.viewsCount.toLocaleString()} views</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF7F0] mt-2 leading-snug tracking-[0.005em]">
                    {leadVideo.title}
                  </h3>
                  <div className="mt-5 flex flex-wrap items-center gap-5">
                    <Link
                      to={`/videos?v=${encodeURIComponent(leadVideo.id)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#DFC284] hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      <span>Open in Video Player</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={leadVideo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#A8A29E] hover:text-white transition-colors"
                    >
                      <span>Watch on Facebook</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Ranked Archive Column — Click any item to play */}
              <div className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10">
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
                      className={`w-full text-left group py-4 flex items-center gap-4 px-3.5 rounded-md transition-colors ${
                        isActive && playingHomeVideo
                          ? 'bg-[#122038] ring-1 ring-[#DFC284]/50'
                          : 'hover:bg-white/[0.06]'
                      }`}
                      aria-label={`Play sermon #${index + 1}: ${video.title}`}
                    >
                      <div className="relative w-32 aspect-video rounded-md overflow-hidden bg-[#060B13] border border-white/10 shrink-0">
                        <ResilientImage
                          src={video.thumbnailUrl || getBundledVideoThumbnail(video.id)}
                          fallbackSrc={getBundledVideoThumbnail(video.id)}
                          alt={video.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          containerClassName="w-full h-full"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <span className="w-8 h-8 rounded-full bg-white/95 text-[#10141D] flex items-center justify-center shadow">
                            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                          </span>
                        </span>
                        <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/85 text-white text-[10px] font-mono tabular-nums">
                          {video.durationText}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[#DFC284] font-medium tabular-nums">
                          0{index + 1} &middot; {video.publishedText}
                          {video.viewsCount > 0
                            ? ` · ${video.viewsCount.toLocaleString()} views`
                            : ''}
                          {isActive && playingHomeVideo ? ' · Playing' : ''}
                        </p>
                        <h3 className="font-serif text-lg font-semibold text-[#FAF7F0] mt-1 line-clamp-2 group-hover:text-[#DFC284] transition-colors leading-snug">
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
      <section className="py-16 sm:py-24 bg-white border-b border-[#E2DACB]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E2DACB] mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
                Life of the Church
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
                Weekly Activities &amp; Programmes
              </h2>
            </div>
            <Link
              to="/activities"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162A4C] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>See full calendar</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <figure className="lg:col-span-5">
              <div className="gallery-mat">
                <div className="aspect-[4/3] overflow-hidden rounded border border-[#E2DACB]">
                  <ResilientImage
                    src={CHURCH_MEDIA.communityFellowship}
                    alt="Multi-generational church family seated together with Bibles during worship at God's Palace Evangelical Ministry Worldwide"
                    className="w-full h-full object-cover object-center"
                    containerClassName="w-full h-full"
                  />
                </div>
              </div>
              <figcaption className="mt-3.5 font-serif italic text-sm text-[#57534E]">
                Fig. 2 &mdash; Worshippers and families gathered in the sanctuary along Federal Polytechnic Ukana Annex Campus Road.
              </figcaption>
            </figure>

            <div className="lg:col-span-7 divide-y divide-[#E2DACB] border-y border-[#E2DACB]">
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
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#162A4C] hover:underline underline-offset-4 whitespace-nowrap shrink-0 mt-1"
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
      <InternationalPresenceSection compact className="bg-[#FAF7F0]" />

      {/* 8. Interactive Sanctuary Map & Live Directions */}
      <section
        id="church-map"
        className="py-16 sm:py-24 bg-white border-b border-[#E2DACB]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E2DACB] mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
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
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162A4C] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Nigeria &amp; Canada Maps</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <ChurchDirectionsMap compact />
        </div>
      </section>

      {/* 9. Unified 3-Pillar Sanctuary Callout Strip */}
      <section className="py-16 sm:py-20 bg-[#FAF7F0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="sanctuary-card rounded-lg grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#E2DACB] overflow-hidden">
            <div className="p-8 sm:p-9 flex flex-col justify-between bg-white">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6520]">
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
                  className="btn-sanctuary px-4 py-2.5 text-sm whitespace-nowrap"
                >
                  <span>Plan Your Visit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#162A4C] border border-[#D6CFC3] bg-[#FAF7F0] rounded-md hover:bg-[#F2EDE2] transition-colors whitespace-nowrap"
                >
                  <span>Member Register</span>
                </Link>
              </div>
            </div>

            <div className="p-8 sm:p-9 flex flex-col justify-between bg-white">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6520]">
                  Stewardship &amp; Giving
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171614] mt-2">
                  Tithes, Offerings &amp; Seeds
                </h2>
                <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                  Remit your tithes, offerings, thanksgiving, and sanctuary support directly
                  to the church account and confirm your transfer online.
                </p>

              </div>
              <div className="mt-7">
                <Link
                  to="/give"
                  className="btn-sanctuary px-4 py-2.5 text-sm whitespace-nowrap"
                >
                  <span>Give &amp; View Account</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="p-8 sm:p-9 flex flex-col justify-between bg-white">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6520]">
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
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#162A4C] border border-[#162A4C] bg-white rounded-md hover:bg-[#162A4C] hover:text-white transition-colors whitespace-nowrap"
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
