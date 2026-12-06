import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { churchConfig } from '@/src/data/churchConfig';
import { ChurchLogo } from './ChurchLogo';

const INITIAL_MIN_DURATION_MS = 850;
const INITIAL_MAX_DURATION_MS = 1400;
const ROUTE_TRANSITION_DURATION_MS = 480;
const FADE_OUT_MS = 300;
const REDUCED_MOTION_MS = 160;

export function ChurchPreloader() {
  const { pathname, hash } = useLocation();
  const prevPathnameRef = useRef<string | null>(null);

  const [mounted, setMounted] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const isInitialMount = prevPathnameRef.current === null;
    const pathChanged = prevPathnameRef.current !== null && prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (!isInitialMount && !pathChanged) {
      return;
    }

    setMounted(true);
    setFadingOut(false);

    if (pathChanged && !hash && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    let fadeTimer: number | undefined;
    let unmountTimer: number | undefined;
    let maxGuardTimer: number | undefined;
    let settled = false;

    const beginFadeOut = () => {
      if (settled) return;
      settled = true;
      setFadingOut(true);
      unmountTimer = window.setTimeout(() => {
        setMounted(false);
      }, prefersReducedMotion ? 50 : FADE_OUT_MS);
    };

    if (isInitialMount) {
      const minWait = prefersReducedMotion ? REDUCED_MOTION_MS : INITIAL_MIN_DURATION_MS;
      const startTime = Date.now();

      const triggerWhenReady = () => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, minWait - elapsed);
        fadeTimer = window.setTimeout(beginFadeOut, remaining);
      };

      if (document.readyState === 'complete') {
        triggerWhenReady();
      } else {
        window.addEventListener('load', triggerWhenReady, { once: true });
        maxGuardTimer = window.setTimeout(beginFadeOut, INITIAL_MAX_DURATION_MS);
      }

      return () => {
        window.removeEventListener('load', triggerWhenReady);
        if (fadeTimer) window.clearTimeout(fadeTimer);
        if (unmountTimer) window.clearTimeout(unmountTimer);
        if (maxGuardTimer) window.clearTimeout(maxGuardTimer);
      };
    }

    // Route change transition preloader
    const routeHoldMs = prefersReducedMotion ? REDUCED_MOTION_MS : ROUTE_TRANSITION_DURATION_MS;
    fadeTimer = window.setTimeout(beginFadeOut, routeHoldMs);

    return () => {
      if (fadeTimer) window.clearTimeout(fadeTimer);
      if (unmountTimer) window.clearTimeout(unmountTimer);
    };
  }, [pathname, hash]);

  if (!mounted) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${churchConfig.identity.name}`}
      data-preloader-state={fadingOut ? 'fading' : 'active'}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#10141D] text-[#FAF7F0] px-6 transition-opacity duration-300 ease-out select-none ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(223,194,132,0.14),transparent_60%)]"
      />

      <div className="relative flex flex-col items-center text-center max-w-xl">
        {/* Circular Architectural Preloader Rings Around the Church Emblem */}
        <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-[#DFC284]/20"
          />
          <div
            aria-hidden="true"
            className="preloader-orbit absolute inset-0 rounded-full border-2 border-transparent border-t-[#DFC284] border-r-[#DFC284]/45"
          />
          <div
            aria-hidden="true"
            className="preloader-orbit-reverse absolute inset-2.5 rounded-full border border-transparent border-b-[#DFC284]/70 border-l-[#DFC284]/25"
          />

          <div className="relative w-22 h-22 sm:w-24 sm:h-24 rounded-full bg-[#FAF7F0] p-3.5 shadow-[0_0_36px_rgba(223,194,132,0.24)] ring-1 ring-[#DFC284]/60 flex items-center justify-center">
            <ChurchLogo className="w-full h-full" />
          </div>
        </div>

        <p className="mt-7 text-[11px] font-semibold tracking-[0.24em] uppercase text-[#DFC284]">
          {churchConfig.identity.themeScripture} &middot; City of the Great King
        </p>

        <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-[#FAF7F0] tracking-tight leading-tight">
          {churchConfig.identity.name}
        </h2>

        <p className="mt-2 text-xs text-[#B6B0A6] tracking-wide">
          {churchConfig.contact.sundaySummary}
        </p>

        <div
          aria-hidden="true"
          className="mt-6 w-36 h-[2px] rounded-full bg-white/10 overflow-hidden"
        >
          <div className="preloader-shimmer h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#DFC284] to-transparent" />
        </div>
      </div>
    </div>
  );
}
