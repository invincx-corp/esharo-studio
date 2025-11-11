"use client";

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export function NavigationLoading() {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [pathname]);

  if (!isLoading) return null;

  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-lime-400 via-blue-500 to-lime-400 z-[9999] animate-pulse">
      <div className="h-full bg-gradient-to-r from-transparent via-white to-transparent animate-[shimmer_1.5s_ease-in-out_infinite]"></div>
    </div>
  );
} 