import { useCallback, useEffect, useRef, useState } from 'react';
import {
  buildBaselineVideoFeed,
  FACEBOOK_PAGE_URL,
  FACEBOOK_VIDEOS_URL,
} from '@/src/data/facebookBaselineVideos';
import type { FacebookVideoItem, VideoSortMode } from '../utils/facebookVideoLogic';
import { safeReadJsonResponse } from '../utils/httpJson';

interface VideosFeedState {
  videos: FacebookVideoItem[];
  lastSyncedAt: string;
  syncSource: 'facebook-live' | 'facebook-graph' | 'cached';
  facebookPageUrl: string;
  facebookVideosUrl: string;
  newVideoIds: string[];
  loading: boolean;
  syncing: boolean;
  error: string | null;
}

interface VideosApiPayload {
  ok?: boolean;
  error?: string;
  videos?: FacebookVideoItem[];
  lastSyncedAt?: string;
  syncSource?: 'facebook-live' | 'facebook-graph' | 'cached';
  facebookPageUrl?: string;
  facebookVideosUrl?: string;
  newVideoIds?: string[];
  supportsStream?: boolean;
}

const SERVERLESS_POLL_INTERVAL_MS = 60_000;

export function useFacebookVideos(initialSort: VideoSortMode = 'latest') {
  const [sortMode, setSortMode] = useState<VideoSortMode>(initialSort);
  const [streamEnabled, setStreamEnabled] = useState<boolean>(false);
  const mountedRef = useRef(true);
  const knownIdsRef = useRef<Set<string>>(new Set());

  const [state, setState] = useState<VideosFeedState>(() => {
    const initial = buildBaselineVideoFeed(initialSort);
    for (const v of initial.videos) {
      knownIdsRef.current.add(v.id);
    }
    return {
      videos: initial.videos,
      lastSyncedAt: initial.lastSyncedAt,
      syncSource: initial.syncSource,
      facebookPageUrl: FACEBOOK_PAGE_URL,
      facebookVideosUrl: FACEBOOK_VIDEOS_URL,
      newVideoIds: [],
      loading: true,
      syncing: false,
      error: null,
    };
  });

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const fetchFeed = useCallback(async (mode: VideoSortMode, detectNew = false) => {
    try {
      const response = await fetch(`/api/videos?sort=${encodeURIComponent(mode)}`);
      const parsed = await safeReadJsonResponse<VideosApiPayload>(response);

      if (!mountedRef.current) return;

      if (parsed.ok && parsed.data?.ok && Array.isArray(parsed.data.videos)) {
        const data = parsed.data;
        const incoming = data.videos ?? [];
        const discovered =
          detectNew && knownIdsRef.current.size > 0
            ? incoming.filter((v) => !knownIdsRef.current.has(v.id)).map((v) => v.id)
            : [];
        for (const v of incoming) {
          knownIdsRef.current.add(v.id);
        }

        setStreamEnabled(Boolean(data.supportsStream));
        setState((prev) => ({
          ...prev,
          videos: incoming.length > 0 ? incoming : prev.videos,
          lastSyncedAt: data.lastSyncedAt || prev.lastSyncedAt,
          syncSource: data.syncSource || 'cached',
          facebookPageUrl: data.facebookPageUrl || FACEBOOK_PAGE_URL,
          facebookVideosUrl: data.facebookVideosUrl || FACEBOOK_VIDEOS_URL,
          newVideoIds:
            Array.isArray(data.newVideoIds) && data.newVideoIds.length > 0
              ? data.newVideoIds
              : discovered.length > 0
                ? discovered
                : prev.newVideoIds,
          loading: false,
          error: null,
        }));
        return;
      }

      // Graceful client fallback when /api/videos returns a 404/non-JSON response
      const fallback = buildBaselineVideoFeed(mode);
      setStreamEnabled(false);
      setState((prev) => ({
        ...prev,
        videos: fallback.videos,
        lastSyncedAt: fallback.lastSyncedAt,
        syncSource: 'cached',
        facebookPageUrl: fallback.facebookPageUrl,
        facebookVideosUrl: fallback.facebookVideosUrl,
        loading: false,
        error: null,
      }));
    } catch {
      if (!mountedRef.current) return;
      const fallback = buildBaselineVideoFeed(mode);
      setStreamEnabled(false);
      setState((prev) => ({
        ...prev,
        videos: fallback.videos,
        lastSyncedAt: fallback.lastSyncedAt,
        syncSource: 'cached',
        facebookPageUrl: fallback.facebookPageUrl,
        facebookVideosUrl: fallback.facebookVideosUrl,
        loading: false,
        error: null,
      }));
    }
  }, []);

  useEffect(() => {
    void fetchFeed(sortMode, false);
  }, [sortMode, fetchFeed]);

  // Real-time SSE listener when running on persistent Express server (local/VM)
  useEffect(() => {
    if (!streamEnabled || typeof EventSource === 'undefined') {
      return undefined;
    }

    const stream = new EventSource(`/api/videos/stream?sort=${encodeURIComponent(sortMode)}`);
    const handleUpdate = (event: MessageEvent<string>) => {
      try {
        const data = JSON.parse(event.data);
        if (!data || !Array.isArray(data.videos)) return;
        for (const v of data.videos as FacebookVideoItem[]) {
          knownIdsRef.current.add(v.id);
        }
        setState((prev) => ({
          ...prev,
          videos: data.videos,
          lastSyncedAt: data.lastSyncedAt || prev.lastSyncedAt,
          syncSource: data.syncSource || prev.syncSource,
          facebookPageUrl: data.facebookPageUrl || prev.facebookPageUrl,
          facebookVideosUrl: data.facebookVideosUrl || prev.facebookVideosUrl,
          newVideoIds: Array.isArray(data.newVideoIds) ? data.newVideoIds : [],
          loading: false,
          error: null,
        }));
      } catch {
        // Ignore malformed event frame
      }
    };

    stream.addEventListener('videos-updated', handleUpdate as EventListener);
    return () => {
      stream.removeEventListener('videos-updated', handleUpdate as EventListener);
      stream.close();
    };
  }, [sortMode, streamEnabled]);

  // Automatic periodic polling in serverless production (when SSE stream is unavailable)
  useEffect(() => {
    if (streamEnabled || typeof window === 'undefined') {
      return undefined;
    }

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void fetchFeed(sortMode, true);
      }
    }, SERVERLESS_POLL_INTERVAL_MS);

    const handleFocus = () => {
      void fetchFeed(sortMode, true);
    };

    window.addEventListener('focus', handleFocus);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', handleFocus);
    };
  }, [sortMode, streamEnabled, fetchFeed]);

  const syncNow = useCallback(async () => {
    setState((prev) => ({ ...prev, syncing: true, error: null }));
    try {
      const response = await fetch(`/api/videos/sync?sort=${encodeURIComponent(sortMode)}`, {
        method: 'POST',
      });
      const parsed = await safeReadJsonResponse<VideosApiPayload>(response);

      if (!mountedRef.current) return;

      if (parsed.ok && parsed.data?.ok && Array.isArray(parsed.data.videos)) {
        const data = parsed.data;
        const incoming = data.videos ?? [];
        const discovered =
          knownIdsRef.current.size > 0
            ? incoming.filter((v) => !knownIdsRef.current.has(v.id)).map((v) => v.id)
            : [];
        for (const v of incoming) {
          knownIdsRef.current.add(v.id);
        }

        setState((prev) => ({
          ...prev,
          videos: incoming.length > 0 ? incoming : prev.videos,
          lastSyncedAt: data.lastSyncedAt || prev.lastSyncedAt,
          syncSource: data.syncSource || prev.syncSource,
          newVideoIds:
            Array.isArray(data.newVideoIds) && data.newVideoIds.length > 0
              ? data.newVideoIds
              : discovered,
          syncing: false,
          error: null,
        }));
        return;
      }

      const fallback = buildBaselineVideoFeed(sortMode);
      setState((prev) => ({
        ...prev,
        videos: prev.videos.length > 0 ? prev.videos : fallback.videos,
        lastSyncedAt: fallback.lastSyncedAt,
        syncing: false,
        error: null,
      }));
    } catch {
      if (!mountedRef.current) return;
      setState((prev) => ({
        ...prev,
        syncing: false,
        error: null,
      }));
    }
  }, [sortMode]);

  return {
    ...state,
    sortMode,
    setSortMode,
    syncNow,
  };
}
