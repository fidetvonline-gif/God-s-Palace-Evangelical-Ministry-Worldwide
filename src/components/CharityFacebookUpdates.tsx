import { useMemo } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { useFacebookVideos } from '../hooks/useFacebookVideos';
import { useFacebookGallery } from '../hooks/useFacebookGallery';
import { selectCharityFeedItems } from '../utils/charityFeedLogic';
import { ResilientImage } from './ResilientImage';

/**
 * Latest charity updates pulled automatically from the church Facebook
 * page: any post whose caption mentions charity, widows, orphans,
 * outreach, welfare, or benevolence (hashtags included) appears here,
 * newest first. Renders nothing when there are no matches or the feed
 * is unavailable — the page's own video and gallery remain the fallback.
 */
export function CharityFacebookUpdates() {
  const { videos } = useFacebookVideos('latest');
  const { photos } = useFacebookGallery('latest');

  const items = useMemo(
    () => selectCharityFeedItems(videos, photos, 6),
    [videos, photos],
  );

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="charity-facebook-heading"
      className="py-14 sm:py-20 bg-white border-b border-[#E2DACB]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6520]">
          From Our Facebook Page
        </p>
        <h2
          id="charity-facebook-heading"
          className="font-serif text-3xl font-semibold text-[#171614] mt-1"
        >
          Latest Charity Updates From Facebook
        </h2>
        <p className="mt-2 text-sm text-[#57534E] max-w-2xl leading-relaxed">
          Charity posts from the church Facebook page appear here automatically,
          newest first.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <article
              key={`${item.kind}-${item.id}`}
              className="sanctuary-card rounded-lg overflow-hidden flex flex-col"
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-video overflow-hidden bg-[#171614] group"
                aria-label={`Open charity ${item.kind} on Facebook: ${item.caption}`}
              >
                <ResilientImage
                  src={item.imageUrl}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  containerClassName="w-full h-full"
                />
                {item.kind === 'video' && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="w-12 h-12 rounded-full bg-white/95 text-[#162A4C] flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </span>
                    {item.durationText && (
                      <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 text-white text-xs font-mono tabular-nums">
                        {item.durationText}
                      </span>
                    )}
                  </>
                )}
              </a>
              <div className="p-5 flex flex-col gap-2 grow">
                <p className="text-xs font-medium text-[#8A6520] tabular-nums">
                  {item.publishedText} · {item.kind === 'video' ? 'Video' : 'Photo'}
                </p>
                <p className="text-sm text-[#171614] leading-relaxed line-clamp-3">
                  {item.caption}
                </p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1 text-xs font-medium text-[#162A4C] hover:underline"
                >
                  <span>View on Facebook</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
