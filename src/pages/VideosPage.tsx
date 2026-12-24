import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Clock,
  ExternalLink,
  Eye,
  Flame,
  Heart,
  Play,
  RefreshCw,
  Video,
} from 'lucide-react';
import { CHURCH_MEDIA, churchConfig } from '@/src/data/churchConfig';
import { getBundledVideoThumbnail } from '@/src/data/facebookBaselineVideos';
import { useFacebookVideos } from '../hooks/useFacebookVideos';
import type { VideoSortMode } from '../utils/facebookVideoLogic';
import { FacebookVideoPlayer } from '../components/FacebookVideoPlayer';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';

const SORT_OPTIONS: Array<{ id: VideoSortMode; label: string }> = [
  { id: 'latest', label: 'Latest Posted' },
  { id: 'popular', label: 'Most Viewed' },
  { id: 'duration', label: 'Longest Messages' },
];

export function VideosPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    videos,
    lastSyncedAt,
    syncSource,
    facebookPageUrl,
    facebookVideosUrl,
    newVideoIds,
    loading,
    syncing,
    error,
    sortMode,
    setSortMode,
    syncNow,
  } = useFacebookVideos('latest');

  const requestedId = searchParams.get('v');
  const [selectedId, setSelectedId] = useState<string | null>(requestedId);
  const [autoPlayActive, setAutoPlayActive] = useState<boolean>(false);
  const [showLiveFeedFrame, setShowLiveFeedFrame] = useState(false);

  useEffect(() => {
    if (requestedId) {
      setSelectedId(requestedId);
    }
  }, [requestedId]);

  const activeVideo = useMemo(() => {
    if (videos.length === 0) return null;
    if (selectedId) {
      const found = videos.find((v) => v.id === selectedId);
      if (found) return found;
    }
    return videos[0];
  }, [videos, selectedId]);

  const activeRank = activeVideo
    ? videos.findIndex((v) => v.id === activeVideo.id) + 1
    : 1;

  const formattedSyncTime = lastSyncedAt
    ? new Date(lastSyncedAt).toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      })
    : 'Connected';

  const pagePluginUrl = `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
    churchConfig.contact.facebookUrl,
  )}&tabs=timeline&width=500&height=560&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false`;

  return (
    <div>
      <PageHeader
        eyebrow="Sermons &amp; Ministry Videos"
        title="Connected Live With Our Church Facebook Page"
        description="Every message, worship clip, and prayer broadcast posted on God's Palace Evangelical Ministry Worldwide (GPEMWW) on Facebook connects and ranks automatically here."
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
          {/* Ranking Tabs & Sync Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E2DACB]">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Video ranking order">
              {SORT_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={sortMode === option.id}
                  onClick={() => setSortMode(option.id)}
                  className={`px-4 py-2 min-h-[44px] rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    sortMode === option.id
                      ? 'bg-[#162A4C] text-white'
                      : 'bg-white border border-[#E2DACB] text-[#57534E] hover:bg-[#F2EDE2]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#57534E]">
              <span className="tabular-nums">
                {syncSource === 'cached'
                  ? `Saved copy from ${formattedSyncTime} · live sync unavailable`
                  : `Synced from Facebook · ${formattedSyncTime}`}
              </span>
              <button
                type="button"
                onClick={() => void syncNow()}
                disabled={syncing}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-lg text-xs font-medium text-[#162A4C] bg-white border border-[#D6CFC3] hover:bg-[#F2EDE2] disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>{syncing ? 'Checking Facebook...' : 'Sync New Videos'}</span>
              </button>
              <a
                href={facebookVideosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#162A4C] hover:underline whitespace-nowrap"
              >
                <span>Open on Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {newVideoIds.length > 0 && (
            <div
              role="status"
              className="p-4 rounded-lg border border-[#C6BEB0] bg-[#F2EDE2] text-sm text-[#171614] flex flex-wrap items-center justify-between gap-3"
            >
              <span>
                <strong>{newVideoIds.length}</strong> new church{' '}
                {newVideoIds.length === 1 ? 'video was' : 'videos were'} just picked up from Facebook,
                auto-titled, and ranked here.
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedId(newVideoIds[0]);
                  setAutoPlayActive(true);
                  setSearchParams({ v: newVideoIds[0] });
                }}
                className="text-xs font-semibold text-[#162A4C] hover:underline whitespace-nowrap"
              >
                Watch newest upload
              </button>
            </div>
          )}

          {syncSource === 'cached' && !loading && (
            <div
              role="status"
              className="p-4 rounded-lg border border-[#E2DACB] bg-[#FAF7F0] text-sm text-[#57534E]"
            >
              Live Facebook sync is unavailable right now, so you are seeing a saved copy of
              church videos from {formattedSyncTime}. New posts will appear here automatically
              once sync reconnects — or tap Sync New Videos to check again.
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="p-4 rounded-lg border border-[#FECACA] bg-[#FEF2F2] text-sm text-[#991B1B]"
            >
              {error}
            </div>
          )}

          {/* Featured Cinema Player for Selected / #1 Ranked Video */}
          {loading ? (
            <div className="sanctuary-card rounded-lg p-10 text-center text-sm text-[#57534E]">
              Loading latest sermons and videos from God&rsquo;s Palace Evangelical Ministry Worldwide...
            </div>
          ) : activeVideo ? (
            <div className="bg-[#151A25] text-[#FAF7F0] border border-[#252B3B] rounded-lg overflow-hidden shadow-[0_26px_64px_-24px_rgba(8,16,28,0.65)] grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-[#060B13] flex items-center justify-center">
                <div className="w-full">
                  <FacebookVideoPlayer
                    video={activeVideo}
                    showPosterBeforePlay={!autoPlayActive}
                    autoPlay={autoPlayActive}
                    onStartPlay={() => setAutoPlayActive(true)}
                  />
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#DFC284] tabular-nums">
                    <span>Rank #{activeRank}</span>
                    <span aria-hidden="true" className="text-[#57534E]">
                      &middot;
                    </span>
                    <span>
                      {sortMode === 'latest'
                        ? 'Latest Message'
                        : sortMode === 'popular'
                          ? 'Top Viewed'
                          : 'Featured Length'}
                    </span>
                    <span aria-hidden="true" className="text-[#57534E]">
                      &middot;
                    </span>
                    <span>{activeVideo.publishedText}</span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF7F0] mt-2.5 leading-snug tracking-[0.005em]">
                    {activeVideo.title}
                  </h2>

                  {activeVideo.originalTitle &&
                    activeVideo.originalTitle !== activeVideo.title &&
                    !/^god'?s palace evangelical ministry worldwide'?s video$/i.test(
                      activeVideo.originalTitle,
                    ) && (
                      <p className="mt-3 text-sm text-[#D6D3CD] leading-relaxed line-clamp-3">
                        {activeVideo.originalTitle}
                      </p>
                    )}

                  <div className="mt-5 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#D6D3CD] tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#DFC284]" aria-hidden="true" />
                      {activeVideo.durationText}
                    </span>
                    {activeVideo.viewsCount > 0 && (
                      <span className="inline-flex items-center gap-1.5">
                        <Eye className="w-4 h-4 text-[#DFC284]" aria-hidden="true" />
                        {activeVideo.viewsCount.toLocaleString()} views
                      </span>
                    )}
                    {activeVideo.reactionsCount > 0 && (
                      <span className="inline-flex items-center gap-1.5">
                        <Heart className="w-4 h-4 text-[#DFC284]" aria-hidden="true" />
                        {activeVideo.reactionsCount.toLocaleString()} reactions
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#A8A29E]">
                    Posted by {churchConfig.identity.shortName} on Facebook
                  </span>
                  <a
                    href={activeVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ivory px-4 py-2 text-xs whitespace-nowrap"
                  >
                    <span>Watch on Facebook</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          ) : null}

          {/* Automatically Ranked Video Grid */}
          {videos.length > 0 && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6520]">
                    Ranked Video Archive
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171614] mt-1">
                    {sortMode === 'latest'
                      ? 'Newest Church Videos First'
                      : sortMode === 'popular'
                        ? 'Most Watched Ministry Videos'
                        : 'Full Messages & Teachings'}
                  </h2>
                </div>
                <p className="text-xs text-[#78716C] tabular-nums">
                  Showing {videos.length} connected Facebook videos
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((video, index) => {
                  const rank = index + 1;
                  const isSelected = activeVideo?.id === video.id;
                  return (
                    <article
                      key={video.id}
                      className={`sanctuary-card rounded-lg overflow-hidden flex flex-col justify-between ${
                        isSelected ? '!border-[#162A4C] ring-1 ring-[#162A4C]' : ''
                      }`}
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedId(video.id);
                            setAutoPlayActive(true);
                            setSearchParams({ v: video.id });
                            window.scrollTo({ top: 180, behavior: 'smooth' });
                          }}
                          className="w-full text-left group relative block aspect-video overflow-hidden bg-[#171614]"
                          aria-label={`Play ranked video #${rank}: ${video.title}`}
                        >
                          <ResilientImage
                            src={video.thumbnailUrl || getBundledVideoThumbnail(video.id)}
                            fallbackSrc={getBundledVideoThumbnail(video.id)}
                            alt={video.title}
                            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                            containerClassName="w-full h-full"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
                          />
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#10141D]/90 text-[#FAF7F0] text-xs font-mono font-semibold tabular-nums">
                            #{rank}
                          </span>
                          <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 text-white text-xs font-mono font-medium tabular-nums">
                            {video.durationText}
                          </span>
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 flex items-center justify-center"
                          >
                            <span className="w-12 h-12 rounded-full bg-white/95 text-[#162A4C] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                              <Play className="w-5 h-5 fill-current ml-0.5" />
                            </span>
                          </span>
                        </button>

                        <div className="p-5">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C] tabular-nums">
                            <span className="font-medium text-[#8A6520]">
                              {video.publishedText}
                            </span>
                            {video.viewsCount > 0 && (
                              <>
                                <span aria-hidden="true">&middot;</span>
                                <span>{video.viewsCount.toLocaleString()} views</span>
                              </>
                            )}
                            {video.reactionsCount > 0 && (
                              <>
                                <span aria-hidden="true">&middot;</span>
                                <span>{video.reactionsCount} likes</span>
                              </>
                            )}
                          </div>

                          <h3 className="font-serif text-lg font-semibold text-[#171614] mt-2 line-clamp-2 leading-snug">
                            {video.title}
                          </h3>
                        </div>
                      </div>

                      <div className="px-5 pb-4 pt-3 border-t border-[#E2DACB] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedId(video.id);
                            setAutoPlayActive(true);
                            setSearchParams({ v: video.id });
                            window.scrollTo({ top: 180, behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#162A4C] hover:underline"
                        >
                          <Video className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {isSelected && autoPlayActive
                              ? 'Now Playing Above'
                              : isSelected
                                ? 'Selected · Click to Play'
                                : 'Play on Site'}
                          </span>
                        </button>
                        <a
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#57534E] hover:text-[#162A4C]"
                        >
                          <span>Facebook</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* Direct Facebook Page Timeline Embed */}
          <div className="sanctuary-card rounded-lg p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6520]">
                Official Facebook Connection
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#171614] mt-1">
                Follow God&rsquo;s Palace Evangelical Ministry Worldwide
              </h2>
              <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
                This website listens continuously to the church&rsquo;s Facebook page so newly
                uploaded reels, sermons, and prayer broadcasts are picked up automatically, given a
                clean sermon title, and ranked here without manual work.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowLiveFeedFrame((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#162A4C] bg-[#F2EDE2] rounded-md hover:bg-[#E7E2D8] transition-colors"
                >
                  <Flame className="w-4 h-4" aria-hidden="true" />
                  <span>{showLiveFeedFrame ? 'Hide Live Timeline' : 'Open Live Facebook Timeline'}</span>
                </button>
                <a
                  href={facebookPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#171614] border border-[#D6CFC3] rounded-md hover:bg-[#FAF7F0] transition-colors"
                >
                  <span>Visit Facebook Page</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {showLiveFeedFrame && (
              <div className="w-full lg:w-[500px] shrink-0 overflow-hidden rounded-lg border border-[#E2DACB] bg-[#FAF7F0]">
                <iframe
                  src={pagePluginUrl}
                  title="God's Palace Evangelical Ministry Worldwide Facebook Timeline"
                  className="w-full h-[560px] border-0"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
