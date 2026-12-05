import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Loader2, Play, Volume2, VolumeX } from 'lucide-react';
import { getBundledVideoThumbnail } from '@/src/data/facebookBaselineVideos';
import { isSafeFacebookUrl, type FacebookVideoItem } from '../utils/facebookVideoLogic';
import { safeReadJsonResponse } from '../utils/httpJson';
import { ResilientImage } from './ResilientImage';

interface VideoPlayApiResponse {
  ok?: boolean;
  streamUrl?: string;
  hdUrl?: string;
  sdUrl?: string;
  width?: number;
  height?: number;
  embedUrl?: string;
}

interface FacebookVideoPlayerProps {
  video: FacebookVideoItem;
  autoPlay?: boolean;
  showPosterBeforePlay?: boolean;
  onStartPlay?: () => void;
}

interface ResolvedMediaOverride {
  videoId: string;
  streamUrl: string;
  sdUrl?: string;
  width?: number;
  height?: number;
}

export function FacebookVideoPlayer({
  video,
  autoPlay = false,
  showPosterBeforePlay = true,
  onStartPlay,
}: FacebookVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const refreshedForIdRef = useRef<string | null>(null);
  const triedSdForIdRef = useRef<string | null>(null);

  const [startedId, setStartedId] = useState<string | null>(
    !showPosterBeforePlay || autoPlay ? video.id : null,
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [autoplayMuted, setAutoplayMuted] = useState(false);
  const [override, setOverride] = useState<ResolvedMediaOverride | null>(null);
  const [resolvingStream, setResolvingStream] = useState(false);
  const [iframeFallbackId, setIframeFallbackId] = useState<string | null>(null);

  const started = !showPosterBeforePlay || autoPlay || startedId === video.id;
  const activeOverride = override?.videoId === video.id ? override : null;
  const activeSrc = activeOverride?.streamUrl ?? video.streamUrl ?? video.sdStreamUrl;
  const sdFallback = activeOverride?.sdUrl ?? video.sdStreamUrl;
  const mediaDims = {
    width: activeOverride?.width ?? video.mediaWidth,
    height: activeOverride?.height ?? video.mediaHeight,
  };
  const useIframeFallback = iframeFallbackId === video.id;

  const posterUrl = video.thumbnailUrl || getBundledVideoThumbnail(video.id);
  const fallbackPoster = getBundledVideoThumbnail(video.id);

  // Reset transient playback UI whenever the active video changes
  useEffect(() => {
    setIsPlaying(false);
    setIsBuffering(false);
    setAutoplayMuted(false);
    setResolvingStream(false);
  }, [video.id]);

  // Resolve fresh MP4 stream on demand when started without a pre-resolved streamUrl
  useEffect(() => {
    if (
      !started ||
      activeSrc ||
      useIframeFallback ||
      refreshedForIdRef.current === video.id
    ) {
      return;
    }

    let cancelled = false;
    const targetVideoId = video.id;
    refreshedForIdRef.current = targetVideoId;
    setResolvingStream(true);

    fetch(`/api/video-play?url=${encodeURIComponent(video.url)}`)
      .then((res) => safeReadJsonResponse<VideoPlayApiResponse>(res))
      .then(({ ok, data }) => {
        if (cancelled) return;
        setResolvingStream(false);
        if (ok && data?.ok && data.streamUrl) {
          setOverride({
            videoId: targetVideoId,
            streamUrl: data.streamUrl,
            sdUrl: data.sdUrl,
            width: data.width,
            height: data.height,
          });
        } else {
          setIframeFallbackId(targetVideoId);
        }
      })
      .catch(() => {
        if (cancelled) return;
        setResolvingStream(false);
        setIframeFallbackId(targetVideoId);
      });

    return () => {
      cancelled = true;
    };
  }, [started, activeSrc, useIframeFallback, video.id, video.url]);

  const attemptPlayback = async (el: HTMLVideoElement) => {
    if (!el.paused) {
      setIsPlaying(true);
      setAutoplayMuted(el.muted);
      return;
    }
    try {
      await el.play();
      if (videoRef.current !== el) return;
      setIsPlaying(true);
      setAutoplayMuted(el.muted);
    } catch (err) {
      if (videoRef.current !== el) return;
      const errName = err instanceof DOMException ? err.name : '';
      if (errName === 'AbortError') {
        return;
      }
      // If browser blocks unmuted autoplay after an async network resolve, mute and start immediately
      try {
        el.muted = true;
        await el.play();
        if (videoRef.current !== el) return;
        setAutoplayMuted(el.muted);
        setIsPlaying(true);
      } catch {
        if (videoRef.current !== el) return;
        setIsPlaying(false);
      }
    }
  };

  // Start playback immediately when autoPlay is requested
  useEffect(() => {
    if (!started || !autoPlay || !activeSrc || useIframeFallback) return;
    const el = videoRef.current;
    if (!el) return;
    void attemptPlayback(el);
  }, [started, autoPlay, activeSrc, useIframeFallback, video.id]);

  const handlePosterPlayClick = () => {
    setStartedId(video.id);
    onStartPlay?.();
    const el = videoRef.current;
    if (el && activeSrc) {
      void attemptPlayback(el);
    }
  };

  const handleVideoError = () => {
    if (triedSdForIdRef.current !== video.id && sdFallback && activeSrc !== sdFallback) {
      triedSdForIdRef.current = video.id;
      setOverride({
        videoId: video.id,
        streamUrl: sdFallback,
        sdUrl: sdFallback,
        width: mediaDims.width,
        height: mediaDims.height,
      });
      return;
    }

    if (refreshedForIdRef.current !== video.id) {
      const targetVideoId = video.id;
      refreshedForIdRef.current = targetVideoId;
      setResolvingStream(true);
      fetch(`/api/video-play?url=${encodeURIComponent(video.url)}`)
        .then((res) => safeReadJsonResponse<VideoPlayApiResponse>(res))
        .then(({ ok, data }) => {
          setResolvingStream(false);
          if (ok && data?.ok && data.streamUrl && data.streamUrl !== activeSrc) {
            setOverride({
              videoId: targetVideoId,
              streamUrl: data.streamUrl,
              sdUrl: data.sdUrl,
              width: data.width,
              height: data.height,
            });
          } else {
            setIframeFallbackId(targetVideoId);
          }
        })
        .catch(() => {
          setResolvingStream(false);
          setIframeFallbackId(targetVideoId);
        });
      return;
    }

    setIframeFallbackId(video.id);
  };

  const handleToggleUnmute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    el.volume = 1;
    setAutoplayMuted(false);
  };

  const isPortrait =
    typeof mediaDims.width === 'number' &&
    typeof mediaDims.height === 'number' &&
    mediaDims.height > mediaDims.width;

  const safeIframeSrc = (() => {
    if (!isSafeFacebookUrl(video.url) || !video.embedUrl) return '';
    if (isPortrait) {
      return `${video.embedUrl}&width=340`;
    }
    return video.embedUrl;
  })();

  if (showPosterBeforePlay && !started) {
    return (
      <div className="aspect-video bg-[#0B111C] relative overflow-hidden">
        <button
          type="button"
          onClick={handlePosterPlayClick}
          className="w-full h-full relative group text-left block"
          aria-label={`Play latest Facebook video: ${video.title}`}
        >
          <ResilientImage
            src={posterUrl}
            fallbackSrc={fallbackPoster}
            alt={video.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            containerClassName="w-full h-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
          />
          <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 text-white text-xs font-mono tabular-nums">
            {video.durationText}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="w-16 h-16 rounded-full bg-white/95 text-[#162C4E] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Play className="w-7 h-7 fill-current ml-0.5" />
            </span>
          </span>
        </button>
      </div>
    );
  }

  if (useIframeFallback && safeIframeSrc) {
    return (
      <div className="bg-[#0B111C] w-full flex items-center justify-center overflow-hidden">
        <div
          className={
            isPortrait
              ? 'w-full max-w-[340px] aspect-[2/3] max-h-[520px] mx-auto bg-[#0B111C]'
              : 'w-full aspect-video bg-[#0B111C]'
          }
        >
          <iframe
            key={video.id}
            src={safeIframeSrc}
            title={video.title}
            className="w-full h-full border-0"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-video bg-[#0B111C] relative flex items-center justify-center overflow-hidden">
      {activeSrc ? (
        <>
          <video
            ref={videoRef}
            key={`${video.id}:${activeSrc}`}
            src={activeSrc}
            poster={posterUrl}
            controls
            autoPlay={autoPlay || startedId === video.id}
            playsInline
            preload="metadata"
            onLoadStart={() => setIsBuffering(true)}
            onCanPlay={() => setIsBuffering(false)}
            onPlaying={(e) => {
              setIsBuffering(false);
              setIsPlaying(true);
              setStartedId(video.id);
              setAutoplayMuted(e.currentTarget.muted);
            }}
            onVolumeChange={(e) => setAutoplayMuted(e.currentTarget.muted)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onError={handleVideoError}
            className="w-full h-full object-contain bg-[#0B111C]"
          />

          {!isPlaying && !isBuffering && !autoPlay && (
            <button
              type="button"
              onClick={handlePosterPlayClick}
              aria-label={`Play video: ${video.title}`}
              className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors group"
            >
              <span className="w-16 h-16 rounded-full bg-white/95 text-[#162C4E] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <Play className="w-7 h-7 fill-current ml-0.5" />
              </span>
            </button>
          )}

          {isBuffering && !isPlaying && (
            <div
              aria-live="polite"
              className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30"
            >
              <Loader2 className="w-9 h-9 text-white animate-spin" aria-hidden="true" />
            </div>
          )}

          {autoplayMuted && isPlaying && (
            <button
              type="button"
              onClick={handleToggleUnmute}
              className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-black/80 text-white text-xs font-medium hover:bg-black transition-colors shadow"
            >
              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tap for Sound</span>
              <Volume2 className="w-3.5 h-3.5 ml-0.5 opacity-75" aria-hidden="true" />
            </button>
          )}
        </>
      ) : resolvingStream ? (
        <div className="relative w-full h-full flex items-center justify-center">
          <ResilientImage
            src={posterUrl}
            fallbackSrc={fallbackPoster}
            alt={video.title}
            className="w-full h-full object-cover opacity-60"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white">
            <Loader2 className="w-8 h-8 animate-spin" aria-hidden="true" />
            <span className="text-xs font-medium tracking-wide">Loading video...</span>
          </div>
        </div>
      ) : (
        <div className="relative w-full h-full flex items-center justify-center">
          <ResilientImage
            src={posterUrl}
            fallbackSrc={fallbackPoster}
            alt={video.title}
            className="w-full h-full object-cover opacity-70"
            containerClassName="w-full h-full"
          />
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white text-[#162C4E] text-sm font-medium shadow-lg hover:bg-[#EFECE5]"
          >
            <span>Watch on Facebook</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
