import { useCallback, useEffect, useRef, useState } from 'react';
import {
  buildBaselineGalleryFeed,
  FACEBOOK_PHOTOS_URL,
} from '@/src/data/facebookBaselineGallery';
import { FACEBOOK_PAGE_URL } from '@/src/data/facebookBaselineVideos';
import type { FacebookPhotoItem, GallerySortMode } from '../utils/facebookGalleryLogic';
import { safeReadJsonResponse } from '../utils/httpJson';

interface GalleryFeedState {
  photos: FacebookPhotoItem[];
  lastSyncedAt: string;
  syncSource: 'facebook-live' | 'facebook-graph' | 'cached';
  facebookPageUrl: string;
  facebookPhotosUrl: string;
  newPhotoIds: string[];
  loading: boolean;
  syncing: boolean;
  error: string | null;
}

interface GalleryApiPayload {
  ok?: boolean;
  error?: string;
  photos?: FacebookPhotoItem[];
  lastSyncedAt?: string;
  syncSource?: 'facebook-live' | 'facebook-graph' | 'cached';
  facebookPageUrl?: string;
  facebookPhotosUrl?: string;
  newPhotoIds?: string[];
  supportsStream?: boolean;
}

const SERVERLESS_POLL_INTERVAL_MS = 60_000;

export function useFacebookGallery(initialSort: GallerySortMode = 'latest') {
  const [sortMode, setSortMode] = useState<GallerySortMode>(initialSort);
  const [streamEnabled, setStreamEnabled] = useState<boolean>(false);
  const mountedRef = useRef(true);
  const knownIdsRef = useRef<Set<string>>(new Set());

  const [state, setState] = useState<GalleryFeedState>(() => {
    const initial = buildBaselineGalleryFeed(initialSort);
    for (const p of initial.photos) {
      knownIdsRef.current.add(p.id);
    }
    return {
      photos: initial.photos,
      lastSyncedAt: initial.lastSyncedAt,
      syncSource: initial.syncSource,
      facebookPageUrl: FACEBOOK_PAGE_URL,
      facebookPhotosUrl: FACEBOOK_PHOTOS_URL,
      newPhotoIds: [],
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

  const fetchGallery = useCallback(async (mode: GallerySortMode, detectNew = false) => {
    try {
      const response = await fetch(`/api/gallery?sort=${encodeURIComponent(mode)}`);
      const parsed = await safeReadJsonResponse<GalleryApiPayload>(response);

      if (!mountedRef.current) return;

      if (parsed.ok && parsed.data?.ok && Array.isArray(parsed.data.photos)) {
        const data = parsed.data;
        const incoming = data.photos ?? [];
        const discovered =
          detectNew && knownIdsRef.current.size > 0
            ? incoming.filter((p) => !knownIdsRef.current.has(p.id)).map((p) => p.id)
            : [];

        for (const p of incoming) {
          knownIdsRef.current.add(p.id);
        }

        setStreamEnabled(Boolean(data.supportsStream));
        setState((prev) => ({
          ...prev,
          photos: incoming.length > 0 ? incoming : prev.photos,
          lastSyncedAt: data.lastSyncedAt || prev.lastSyncedAt,
          syncSource: data.syncSource || 'cached',
          facebookPageUrl: data.facebookPageUrl || FACEBOOK_PAGE_URL,
          facebookPhotosUrl: data.facebookPhotosUrl || FACEBOOK_PHOTOS_URL,
          newPhotoIds:
            Array.isArray(data.newPhotoIds) && data.newPhotoIds.length > 0
              ? data.newPhotoIds
              : discovered.length > 0
                ? discovered
                : prev.newPhotoIds,
          loading: false,
          error: null,
        }));
        return;
      }

      const fallback = buildBaselineGalleryFeed(mode);
      setStreamEnabled(false);
      setState((prev) => ({
        ...prev,
        photos: fallback.photos,
        lastSyncedAt: fallback.lastSyncedAt,
        syncSource: 'cached',
        facebookPageUrl: fallback.facebookPageUrl,
        facebookPhotosUrl: fallback.facebookPhotosUrl,
        loading: false,
        error: null,
      }));
    } catch {
      if (!mountedRef.current) return;
      const fallback = buildBaselineGalleryFeed(mode);
      setStreamEnabled(false);
      setState((prev) => ({
        ...prev,
        photos: fallback.photos,
        lastSyncedAt: fallback.lastSyncedAt,
        syncSource: 'cached',
        facebookPageUrl: fallback.facebookPageUrl,
        facebookPhotosUrl: fallback.facebookPhotosUrl,
        loading: false,
        error: null,
      }));
    }
  }, []);

  useEffect(() => {
    void fetchGallery(sortMode, false);
  }, [sortMode, fetchGallery]);

  useEffect(() => {
    if (!streamEnabled || typeof EventSource === 'undefined') {
      return undefined;
    }

    const stream = new EventSource(`/api/gallery/stream?sort=${encodeURIComponent(sortMode)}`);
    const handleUpdate = (event: MessageEvent<string>) => {
      try {
        const data = JSON.parse(event.data);
        if (!data || !Array.isArray(data.photos)) return;
        for (const p of data.photos as FacebookPhotoItem[]) {
          knownIdsRef.current.add(p.id);
        }
        setState((prev) => ({
          ...prev,
          photos: data.photos,
          lastSyncedAt: data.lastSyncedAt || prev.lastSyncedAt,
          syncSource: data.syncSource || prev.syncSource,
          facebookPageUrl: data.facebookPageUrl || prev.facebookPageUrl,
          facebookPhotosUrl: data.facebookPhotosUrl || prev.facebookPhotosUrl,
          newPhotoIds: Array.isArray(data.newPhotoIds) ? data.newPhotoIds : [],
          loading: false,
          error: null,
        }));
      } catch {
        // Ignore malformed SSE event payload
      }
    };

    stream.addEventListener('gallery-updated', handleUpdate as EventListener);
    return () => {
      stream.removeEventListener('gallery-updated', handleUpdate as EventListener);
      stream.close();
    };
  }, [sortMode, streamEnabled]);

  useEffect(() => {
    if (streamEnabled || typeof window === 'undefined') {
      return undefined;
    }

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void fetchGallery(sortMode, true);
      }
    }, SERVERLESS_POLL_INTERVAL_MS);

    const handleFocus = () => {
      void fetchGallery(sortMode, true);
    };

    window.addEventListener('focus', handleFocus);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', handleFocus);
    };
  }, [sortMode, streamEnabled, fetchGallery]);

  const syncNow = useCallback(async () => {
    setState((prev) => ({ ...prev, syncing: true, error: null }));
    try {
      const response = await fetch(`/api/gallery/sync?sort=${encodeURIComponent(sortMode)}`, {
        method: 'POST',
      });
      const parsed = await safeReadJsonResponse<GalleryApiPayload>(response);

      if (!mountedRef.current) return;

      if (parsed.ok && parsed.data?.ok && Array.isArray(parsed.data.photos)) {
        const data = parsed.data;
        const incoming = data.photos ?? [];
        const discovered =
          knownIdsRef.current.size > 0
            ? incoming.filter((p) => !knownIdsRef.current.has(p.id)).map((p) => p.id)
            : [];
        for (const p of incoming) {
          knownIdsRef.current.add(p.id);
        }

        setState((prev) => ({
          ...prev,
          photos: incoming.length > 0 ? incoming : prev.photos,
          lastSyncedAt: data.lastSyncedAt || prev.lastSyncedAt,
          syncSource: data.syncSource || prev.syncSource,
          newPhotoIds:
            Array.isArray(data.newPhotoIds) && data.newPhotoIds.length > 0
              ? data.newPhotoIds
              : discovered,
          syncing: false,
          error: null,
        }));
        return;
      }

      const fallback = buildBaselineGalleryFeed(sortMode);
      setState((prev) => ({
        ...prev,
        photos: prev.photos.length > 0 ? prev.photos : fallback.photos,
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
