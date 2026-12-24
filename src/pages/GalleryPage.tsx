import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Flame,
  Heart,
  Maximize2,
  RefreshCw,
  X,
} from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';
import { getBundledGalleryFallback } from '@/src/data/facebookBaselineGallery';
import { useFacebookGallery } from '../hooks/useFacebookGallery';
import {
  filterGalleryPhotosByCategory,
  type FacebookPhotoItem,
  type GalleryFilterCategory,
  type GallerySortMode,
} from '../utils/facebookGalleryLogic';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';

const CATEGORY_OPTIONS: Array<{ id: GalleryFilterCategory; label: string }> = [
  { id: 'All', label: 'All Photos' },
  { id: 'Events & Programmes', label: 'Events' },
  { id: 'Services & Worship', label: 'Services' },
  { id: 'Congregation & Members', label: 'Congregation' },
];

const SORT_OPTIONS: Array<{ id: GallerySortMode; label: string }> = [
  { id: 'latest', label: 'Newest First' },
  { id: 'popular', label: 'Most Liked' },
];

export function GalleryPage() {
  const {
    photos,
    lastSyncedAt,
    facebookPageUrl,
    facebookPhotosUrl,
    newPhotoIds,
    loading,
    syncing,
    error,
    sortMode,
    setSortMode,
    syncNow,
  } = useFacebookGallery('latest');

  const [activeCategory, setActiveCategory] = useState<GalleryFilterCategory>('All');
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);
  const [showLiveTimeline, setShowLiveTimeline] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const visiblePhotos = useMemo(
    () => filterGalleryPhotosByCategory(photos, activeCategory),
    [photos, activeCategory],
  );

  const featuredPhoto = visiblePhotos[0] || photos[0] || null;

  const activeLightboxIndex = useMemo(() => {
    if (!lightboxPhotoId) return -1;
    return visiblePhotos.findIndex((p) => p.id === lightboxPhotoId);
  }, [lightboxPhotoId, visiblePhotos]);

  const activeLightboxPhoto: FacebookPhotoItem | null =
    activeLightboxIndex >= 0 ? visiblePhotos[activeLightboxIndex] : null;

  useEffect(() => {
    if (!activeLightboxPhoto) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxPhotoId(null);
      } else if (event.key === 'ArrowRight' && visiblePhotos.length > 1) {
        const nextIndex = (activeLightboxIndex + 1) % visiblePhotos.length;
        setLightboxPhotoId(visiblePhotos[nextIndex].id);
      } else if (event.key === 'ArrowLeft' && visiblePhotos.length > 1) {
        const prevIndex =
          (activeLightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
        setLightboxPhotoId(visiblePhotos[prevIndex].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeLightboxPhoto, activeLightboxIndex, visiblePhotos]);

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
        eyebrow="Church Photo Archive"
        breadcrumb="Gallery"
        title="Life at God's Palace"
        description="Event pictures, special ministry programmes, Sunday worship moments, and joyful church member fellowship synced with our official Facebook page alongside every original post caption."
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
          {/* Category Filter & Live Facebook Sync Bar */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 border-b border-[#E2DACB]">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Gallery photo categories"
            >
              {CATEGORY_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === option.id}
                  onClick={() => setActiveCategory(option.id)}
                  className={`px-3.5 py-2 min-h-[44px] rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    activeCategory === option.id
                      ? 'bg-[#162A4C] text-white'
                      : 'bg-white border border-[#E2DACB] text-[#57534E] hover:bg-[#F2EDE2]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#57534E]">
              <div className="inline-flex rounded-lg border border-[#E2DACB] bg-white p-0.5">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSortMode(opt.id)}
                    className={`px-3 py-2 min-h-[44px] rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                      sortMode === opt.id
                        ? 'bg-[#F2EDE2] text-[#162A4C]'
                        : 'text-[#57534E] hover:text-[#171614]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <span className="tabular-nums hidden sm:inline">
                Synced &middot; {formattedSyncTime}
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
                <span>{syncing ? 'Checking Facebook...' : 'Sync New Photos'}</span>
              </button>

              <a
                href={facebookPhotosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#162A4C] hover:underline whitespace-nowrap"
              >
                <span>Open Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {newPhotoIds.length > 0 && (
            <div
              role="status"
              className="p-4 rounded-lg border border-[#C6BEB0] bg-[#F2EDE2] text-sm text-[#171614] flex flex-wrap items-center justify-between gap-3"
            >
              <span>
                <strong>{newPhotoIds.length}</strong> new church{' '}
                {newPhotoIds.length === 1 ? 'photo was' : 'photos were'} just synced from
                Facebook with {newPhotoIds.length === 1 ? 'its post caption' : 'their captions'}.
              </span>
              <button
                type="button"
                onClick={() => setLightboxPhotoId(newPhotoIds[0])}
                className="text-xs font-semibold text-[#162A4C] hover:underline whitespace-nowrap"
              >
                View newest photo
              </button>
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

          {/* Featured Gallery Moment */}
          {loading ? (
            <div className="sanctuary-card rounded-lg p-10 text-center text-sm text-[#57534E]">
              Loading latest event, programme, and fellowship photos from God&rsquo;s Palace
              Evangelical Ministry Worldwide...
            </div>
          ) : featuredPhoto ? (
            <div className="bg-[#151A25] text-[#FAF7F0] border border-[#252B3B] rounded-lg overflow-hidden shadow-[0_26px_64px_-24px_rgba(8,16,28,0.65)] grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-[#060B13] relative group">
                <button
                  type="button"
                  onClick={() => setLightboxPhotoId(featuredPhoto.id)}
                  className="block w-full aspect-[4/3] overflow-hidden text-left"
                  aria-label={`Inspect featured photo: ${featuredPhoto.caption}`}
                >
                  <ResilientImage
                    src={featuredPhoto.imageUrl}
                    fallbackSrc={
                      featuredPhoto.fallbackImageUrl ||
                      getBundledGalleryFallback(featuredPhoto.id)
                    }
                    alt={featuredPhoto.caption}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    containerClassName="w-full h-full"
                  />
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#10141D]/85 text-[#FAF7F0] text-xs font-medium border border-white/15">
                    <Maximize2 className="w-3.5 h-3.5 text-[#DFC284]" aria-hidden="true" />
                    <span>Expand Photo</span>
                  </span>
                </button>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#DFC284] tabular-nums">
                    <span>Featured Capture</span>
                    <span aria-hidden="true" className="text-[#57534E]">
                      &middot;
                    </span>
                    <span>{featuredPhoto.category}</span>
                    <span aria-hidden="true" className="text-[#57534E]">
                      &middot;
                    </span>
                    <span>{featuredPhoto.publishedText}</span>
                  </div>

                  <p className="font-serif text-xl sm:text-2xl font-medium text-[#FAF7F0] mt-4 leading-relaxed">
                    &ldquo;{featuredPhoto.caption}&rdquo;
                  </p>

                  {featuredPhoto.reactionsCount > 0 && (
                    <p className="mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#D6D3CD] tabular-nums">
                      <Heart className="w-4 h-4 text-[#DFC284]" aria-hidden="true" />
                      <span>{featuredPhoto.reactionsCount.toLocaleString()} reactions on Facebook</span>
                    </p>
                  )}
                </div>

                <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setLightboxPhotoId(featuredPhoto.id)}
                    className="btn-ivory px-4 py-2 text-xs whitespace-nowrap"
                  >
                    <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View Full Photo</span>
                  </button>
                  <a
                    href={featuredPhoto.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DFC284] hover:text-white transition-colors whitespace-nowrap"
                  >
                    <span>Open Original Post</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          ) : null}

          {/* Museum Photo Archive Grid */}
          {visiblePhotos.length > 0 ? (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6520]">
                    Synced Facebook Photo Wall
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171614] mt-1">
                    {activeCategory === 'All'
                      ? 'Events, Programmes & Member Fellowship'
                      : activeCategory}
                  </h2>
                </div>
                <p className="text-xs text-[#78716C] tabular-nums">
                  Showing {visiblePhotos.length}{' '}
                  {visiblePhotos.length === 1 ? 'photo' : 'photos'} with captions
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visiblePhotos.map((photo) => (
                  <article
                    key={photo.id}
                    className="sanctuary-card rounded-lg overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setLightboxPhotoId(photo.id)}
                        className="w-full text-left group relative block aspect-[4/3] overflow-hidden bg-[#F2EDE2]"
                        aria-label={`Inspect photo: ${photo.caption}`}
                      >
                        <ResilientImage
                          src={photo.imageUrl}
                          fallbackSrc={
                            photo.fallbackImageUrl || getBundledGalleryFallback(photo.id)
                          }
                          alt={photo.caption}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                          containerClassName="w-full h-full"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        />
                        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-[#10141D]/85 text-[#FAF7F0] text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1">
                          <Maximize2 className="w-3 h-3 text-[#DFC284]" aria-hidden="true" />
                          <span>Expand</span>
                        </span>
                      </button>

                      <div className="p-5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C] tabular-nums">
                          <span className="font-medium text-[#8A6520]">{photo.category}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{photo.publishedText}</span>
                          {photo.reactionsCount > 0 && (
                            <>
                              <span aria-hidden="true">&middot;</span>
                              <span>{photo.reactionsCount} likes</span>
                            </>
                          )}
                        </div>

                        <p className="mt-2.5 text-sm text-[#171614] leading-relaxed line-clamp-3">
                          {photo.caption}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-4 pt-3 border-t border-[#E2DACB] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setLightboxPhotoId(photo.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#162A4C] hover:underline"
                      >
                        <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View Photo &amp; Caption</span>
                      </button>
                      <a
                        href={photo.postUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#57534E] hover:text-[#162A4C]"
                      >
                        <span>Facebook</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div className="sanctuary-card rounded-lg p-10 text-center text-sm text-[#57534E]">
              No photos found in this category yet. Select &ldquo;All Photos&rdquo; or sync from
              Facebook to refresh.
            </div>
          )}

          {/* Direct Facebook Connection Callout */}
          <div className="sanctuary-card rounded-lg p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6520]">
                Automatic Facebook Photo Sync
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#171614] mt-1">
                From Our Church Facebook Page Straight Into This Gallery
              </h2>
              <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
                Whenever event pictures, programme highlights, or post-service fellowship photos of
                our members are posted on God&rsquo;s Palace Evangelical Ministry Worldwide on
                Facebook, this website checks continuously and adds them here alongside the
                original post caption.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowLiveTimeline((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#162A4C] bg-[#F2EDE2] rounded-md hover:bg-[#E7E2D8] transition-colors"
                >
                  <Flame className="w-4 h-4" aria-hidden="true" />
                  <span>{showLiveTimeline ? 'Hide Live Timeline' : 'Open Live Facebook Feed'}</span>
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

            {showLiveTimeline && (
              <div className="w-full lg:w-[500px] shrink-0 overflow-hidden rounded-lg border border-[#E2DACB] bg-[#FAF7F0]">
                <iframe
                  src={pagePluginUrl}
                  title="God's Palace Evangelical Ministry Worldwide Facebook Photo Feed"
                  className="w-full h-[560px] border-0"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {activeLightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Church gallery photo viewer"
          onClick={() => setLightboxPhotoId(null)}
          onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || visiblePhotos.length < 2) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) < 40) return;
            const step = delta < 0 ? 1 : -1;
            const next = (activeLightboxIndex + step + visiblePhotos.length) % visiblePhotos.length;
            setLightboxPhotoId(visiblePhotos[next].id);
          }}
          className="fixed inset-0 z-[80] bg-[#10141D]/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#151A25] border border-[#252B3B] rounded-lg overflow-hidden max-w-5xl w-full shadow-2xl grid grid-cols-1 lg:grid-cols-12 max-h-[92dvh] overflow-y-auto"
          >
            <div className="lg:col-span-8 bg-[#060B13] relative flex items-center justify-center min-h-[280px] sm:min-h-[420px]">
              <ResilientImage
                src={activeLightboxPhoto.imageUrl}
                fallbackSrc={
                  activeLightboxPhoto.fallbackImageUrl ||
                  getBundledGalleryFallback(activeLightboxPhoto.id)
                }
                alt={activeLightboxPhoto.caption}
                className="w-full max-h-[68vh] lg:max-h-[82vh] object-contain"
                containerClassName="w-full h-full"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const prevIndex =
                        (activeLightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
                      setLightboxPhotoId(visiblePhotos[prevIndex].id);
                    }}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 text-white hover:bg-black flex items-center justify-center border border-white/15"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIndex = (activeLightboxIndex + 1) % visiblePhotos.length;
                      setLightboxPhotoId(visiblePhotos[nextIndex].id);
                    }}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 text-white hover:bg-black flex items-center justify-center border border-white/15"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="lg:col-span-4 p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 text-[#FAF7F0] overflow-y-auto">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="text-xs font-medium uppercase tracking-wider text-[#DFC284] tabular-nums">
                    {activeLightboxPhoto.category} &middot; {activeLightboxPhoto.publishedText}
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxPhotoId(null)}
                    aria-label="Close photo viewer"
                    className="w-11 h-11 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#FAF7F0] shrink-0"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-4 text-sm sm:text-base text-[#FAF7F0] leading-relaxed">
                  {activeLightboxPhoto.caption}
                </p>

                {activeLightboxPhoto.reactionsCount > 0 && (
                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-[#D6D3CD] tabular-nums">
                    <Heart className="w-3.5 h-3.5 text-[#DFC284]" aria-hidden="true" />
                    <span>{activeLightboxPhoto.reactionsCount} reactions</span>
                  </p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#A8A29E] tabular-nums">
                  Photo {activeLightboxIndex + 1} of {visiblePhotos.length}
                </span>
                <a
                  href={activeLightboxPhoto.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ivory px-3.5 py-2 text-xs whitespace-nowrap"
                >
                  <span>View Post on Facebook</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
