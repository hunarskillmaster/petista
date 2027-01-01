'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import type { AnimationItem } from 'lottie-web';

type TransitionPhase = 'initial' | 'navigation' | 'hidden';

const NAVIGATION_TRANSITION_MS = 360;
const INITIAL_ANIMATION_TIMEOUT_MS = 4500;
const FAILURE_FALLBACK_MS = 450;
const AUTH_PATHS = new Set(['/login', '/register', '/forgot-password', '/reset-password']);

function isAuthPath(pathname: string) {
  return AUTH_PATHS.has(pathname) || pathname.startsWith('/auth/');
}

export default function RouteTransition() {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<AnimationItem | null>(null);
  const phaseRef = useRef<TransitionPhase>('initial');
  const previousPathnameRef = useRef(pathname);
  const prefersReducedMotionRef = useRef(false);
  const navigationTimeoutRef = useRef<number | null>(null);
  const [phase, setPhase] = useState<TransitionPhase>('initial');
  const [animationReady, setAnimationReady] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cancelled = false;
    let animation: AnimationItem | null = null;
    let initialTimeout: number | undefined;

    const dismissInitial = () => {
      if (cancelled || phaseRef.current !== 'initial') return;
      if (initialTimeout !== undefined) window.clearTimeout(initialTimeout);
      phaseRef.current = 'hidden';
      setPhase('hidden');
    };

    const handleAnimationFailure = (error?: unknown) => {
      if (cancelled || phaseRef.current !== 'initial') return;
      if (error) {
        console.error('The PETISTA loading animation failed; showing the static brand fallback.', error);
      } else {
        console.error('The PETISTA loading animation failed; showing the static brand fallback.');
      }
      animation?.destroy();
      animation = null;
      animationRef.current = null;
      setAnimationReady(false);
      if (initialTimeout !== undefined) window.clearTimeout(initialTimeout);
      initialTimeout = window.setTimeout(dismissInitial, FAILURE_FALLBACK_MS);
    };

    const handleMotionPreferenceChange = () => {
      prefersReducedMotionRef.current = motionPreference.matches;
      if (!motionPreference.matches) return;
      if (navigationTimeoutRef.current !== null) {
        window.clearTimeout(navigationTimeoutRef.current);
        navigationTimeoutRef.current = null;
      }
      animation?.destroy();
      animation = null;
      animationRef.current = null;
      phaseRef.current = 'hidden';
      setPhase('hidden');
    };

    motionPreference.addEventListener('change', handleMotionPreferenceChange);
    handleMotionPreferenceChange();

    if (motionPreference.matches) {
      return () => motionPreference.removeEventListener('change', handleMotionPreferenceChange);
    }

    initialTimeout = window.setTimeout(handleAnimationFailure, INITIAL_ANIMATION_TIMEOUT_MS);

    const loadAnimation = async () => {
      try {
        const [player, response] = await Promise.all([
          import('lottie-web'),
          fetch('/animations/petista-loading.json', { cache: 'force-cache' }),
        ]);
        if (!response.ok) {
          throw new Error(`Animation request failed with status ${response.status}.`);
        }

        const animationData = await response.json();
        if (cancelled || phaseRef.current !== 'initial' || !containerRef.current) return;

        animation = player.default.loadAnimation({
          container: containerRef.current,
          renderer: 'svg',
          loop: false,
          autoplay: true,
          animationData,
          rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
        });
        animationRef.current = animation;
        animation.addEventListener('DOMLoaded', () => {
          if (!cancelled) setAnimationReady(true);
        });
        animation.addEventListener('complete', dismissInitial);
        animation.addEventListener('data_failed', handleAnimationFailure);
        animation.addEventListener('error', handleAnimationFailure);
      } catch (error) {
        handleAnimationFailure(error);
      }
    };

    void loadAnimation();

    return () => {
      cancelled = true;
      if (initialTimeout !== undefined) window.clearTimeout(initialTimeout);
      if (navigationTimeoutRef.current !== null) {
        window.clearTimeout(navigationTimeoutRef.current);
        navigationTimeoutRef.current = null;
      }
      motionPreference.removeEventListener('change', handleMotionPreferenceChange);
      animation?.destroy();
      animationRef.current = null;
    };
  }, []);

  useEffect(() => {
    const previousPathname = previousPathnameRef.current;
    previousPathnameRef.current = pathname;
    if (previousPathname === pathname || prefersReducedMotionRef.current) return;
    animationRef.current?.pause();

    if (isAuthPath(previousPathname) || isAuthPath(pathname)) {
      if (navigationTimeoutRef.current !== null) {
        window.clearTimeout(navigationTimeoutRef.current);
        navigationTimeoutRef.current = null;
      }
      phaseRef.current = 'hidden';
      setPhase('hidden');
      return;
    }

    if (navigationTimeoutRef.current !== null) {
      window.clearTimeout(navigationTimeoutRef.current);
    }
    phaseRef.current = 'navigation';
    setPhase('navigation');
    navigationTimeoutRef.current = window.setTimeout(() => {
      phaseRef.current = 'hidden';
      setPhase('hidden');
      navigationTimeoutRef.current = null;
    }, NAVIGATION_TRANSITION_MS);
  }, [pathname]);

  return (
    <div className="route-transition-overlay" data-phase={phase} aria-hidden="true">
      <div className="route-transition-stage" data-animation-ready={animationReady}>
        <div className="route-transition-animation" ref={containerRef} />
        <div className="route-transition-brand">
          <span className="route-transition-brand-mark">P</span>
          <span className="route-transition-brand-name">PETISTA</span>
        </div>
      </div>
    </div>
  );
}
