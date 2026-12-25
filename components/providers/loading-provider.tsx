"use client";

import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

interface LoadingContextType {
  startLoading: () => void;
  stopLoading: () => void;
  isLoading: boolean;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const pendingCount = useRef(0);
  const originalFetchRef = useRef<typeof fetch | null>(null);

  const startLoading = useCallback(() => {
    setIsLoading(true);
    setIsVisible(true);
  }, []);

  const stopLoading = useCallback(() => {
    setIsVisible(false);
    setIsLoading(false);
  }, []);

  // Handle route changes with Next.js App Router
  useEffect(() => {
    startLoading();
    const timer = setTimeout(() => {
      stopLoading();
    }, 100);
    return () => clearTimeout(timer);
  }, [pathname, searchParams, startLoading, stopLoading]);

  // Handle initial page load
  useEffect(() => {
    const handleInitialLoad = () => {
      stopLoading();
    };

    if (document.readyState === 'complete') {
      handleInitialLoad();
    } else {
      window.addEventListener('load', handleInitialLoad);
      return () => window.removeEventListener('load', handleInitialLoad);
    }
  }, [stopLoading]);

  // Handle beforeunload for page refreshes
  useEffect(() => {
    const handleBeforeUnload = () => {
      startLoading();
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [startLoading]);

  // Start loading on in-app link clicks and history navigations for instant feedback
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      // Only left-click without modifier keys
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      let el = e.target as HTMLElement | null;
      while (el && el !== document.body) {
        if (el instanceof HTMLAnchorElement) {
          const a = el as HTMLAnchorElement;
          // Ignore external links or new tab/window
          if (a.target === '_blank' || a.download) return;
          const url = new URL(a.href, window.location.href);
          if (url.origin !== window.location.origin) return;
          // Same-origin navigation
          startLoading();
          return;
        }
        el = el.parentElement;
      }
    };

    const originalPush = history.pushState.bind(history);
    const originalReplace = history.replaceState.bind(history);
    const patchHistory = () => startLoading();

    history.pushState = function (...args: Parameters<History['pushState']>) {
      patchHistory();
      return originalPush(...args);
    } as any;

    history.replaceState = function (...args: Parameters<History['replaceState']>) {
      patchHistory();
      return originalReplace(...args);
    } as any;

    window.addEventListener('popstate', patchHistory);
    document.addEventListener('click', onDocumentClick);

    return () => {
      history.pushState = originalPush as any;
      history.replaceState = originalReplace as any;
      window.removeEventListener('popstate', patchHistory);
      document.removeEventListener('click', onDocumentClick);
    };
  }, [startLoading]);

  // Instrument global fetch to reflect any client-side network activity
  useEffect(() => {
    if (typeof window === 'undefined' || (window as any).__esharoFetchPatched) return;
    (window as any).__esharoFetchPatched = true;

    originalFetchRef.current = window.fetch.bind(window);

    window.fetch = async (...args: Parameters<typeof fetch>): Promise<Response> => {
      try {
        pendingCount.current += 1;
        startLoading();
        const res = await originalFetchRef.current!(...args);
        return res;
      } finally {
        pendingCount.current = Math.max(0, pendingCount.current - 1);
        if (pendingCount.current === 0) {
          stopLoading();
        }
      }
    };

    return () => {
      if (originalFetchRef.current) {
        window.fetch = originalFetchRef.current as any;
        originalFetchRef.current = null;
        (window as any).__esharoFetchPatched = false;
      }
    };
  }, [startLoading, stopLoading]);

  return (
    <LoadingContext.Provider value={{ startLoading, stopLoading, isLoading }}>
      {children}
      {isLoading && (
        <div 
          className={`fixed top-0 left-0 right-0 h-1 z-[9999] transition-opacity duration-150 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="h-full bg-gradient-to-r from-lime-400 via-blue-500 to-lime-400 animate-pulse">
            <div className="h-full bg-gradient-to-r from-transparent via-white to-transparent animate-[shimmer_1.2s_ease-in-out_infinite]"></div>
          </div>
        </div>
      )}
    </LoadingContext.Provider>
  );
}

export function useLoading() {
  const context = useContext(LoadingContext);
  if (context === undefined) {
    throw new Error('useLoading must be used within a LoadingProvider');
  }
  return context;
} 