"use client";

import { useEffect, useRef, useCallback } from 'react';

export function usePerformance() {
  const startTime = useRef<number>(0);
  const loadingStartTime = useRef<number>(0);

  const startLoading = useCallback(() => {
    loadingStartTime.current = performance.now();
  }, []);

  const endLoading = useCallback(() => {
    const endTime = performance.now();
    const duration = endTime - loadingStartTime.current;
    
    // Log performance metrics in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`Loading completed in ${duration.toFixed(2)}ms`);
    }
    
    return duration;
  }, []);

  const measurePerformance = useCallback((name: string, fn: () => void) => {
    const start = performance.now();
    fn();
    const end = performance.now();
    const duration = end - start;
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`${name} took ${duration.toFixed(2)}ms`);
    }
    
    return duration;
  }, []);

  // Preload critical resources
  const preloadResource = useCallback((url: string, type: 'image' | 'script' | 'style' = 'image') => {
    if (type === 'image') {
      const img = new Image();
      img.src = url;
    } else if (type === 'script') {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'script';
      link.href = url;
      document.head.appendChild(link);
    }
  }, []);

  // Debounce function for performance
  const debounce = useCallback((func: Function, wait: number) => {
    let timeout: NodeJS.Timeout;
    return function executedFunction(...args: any[]) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }, []);

  // Throttle function for performance
  const throttle = useCallback((func: Function, limit: number) => {
    let inThrottle: boolean;
    return function executedFunction(...args: any[]) {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }, []);

  return {
    startLoading,
    endLoading,
    measurePerformance,
    preloadResource,
    debounce,
    throttle,
  };
} 