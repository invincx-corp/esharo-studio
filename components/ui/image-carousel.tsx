"use client";

import * as React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface ImageCarouselProps {
  images: {
    id: number;
    src: string;
    alt: string;
  }[];
  className?: string;
  autoPlay?: boolean;
  interval?: number;
  showIndicators?: boolean;
  aspectRatio?: string;
  onNext?: () => void;
  onPrev?: () => void;
}

const ImageCarousel = React.forwardRef<{ nextSlide: () => void; prevSlide: () => void }, ImageCarouselProps>(({
  images,
  className = "",
  autoPlay = true,
  interval = 5000,
  showIndicators = true,
  aspectRatio = "aspect-[3/4]",
  onNext,
  onPrev
}, ref) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    if (!autoPlay) return;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, interval, images.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    onNext?.();
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    onPrev?.();
  };

  React.useImperativeHandle(ref, () => ({
    nextSlide,
    prevSlide
  }));

  const getCardStyle = (index: number) => {
    const isActive = index === currentIndex;
    const isNext = index === (currentIndex + 1) % images.length;
    const isNext2 = index === (currentIndex + 2) % images.length;
    const isPrev = index === (currentIndex - 1 + images.length) % images.length;
    const isPrev2 = index === (currentIndex - 2 + images.length) % images.length;

    if (isActive) {
      return {
        scale: 1,
        rotate: 0,
        y: 0,
        x: 0,
        zIndex: 50,
        opacity: 1
      };
    } else if (isNext) {
      return {
        scale: 0.9,
        rotate: 2,
        y: -20,
        x: 40,
        zIndex: 40,
        opacity: 0.9
      };
    } else if (isNext2) {
      return {
        scale: 0.8,
        rotate: 4,
        y: -40,
        x: 80,
        zIndex: 30,
        opacity: 0.8
      };
    } else if (isPrev) {
      return {
        scale: 0.9,
        rotate: -2,
        y: 20,
        x: -40,
        zIndex: 40,
        opacity: 0.9
      };
    } else if (isPrev2) {
      return {
        scale: 0.8,
        rotate: -4,
        y: 40,
        x: -80,
        zIndex: 30,
        opacity: 0.8
      };
    } else {
      // Additional cards for bottom-right peeking
      const remainingIndex = (index - currentIndex + images.length) % images.length;
      if (remainingIndex === 3) {
        return {
          scale: 0.8,
          rotate: 4,
          y: 40,
          x: 80,
          zIndex: 30,
          opacity: 0.8
        };
      } else if (remainingIndex === 4) {
        return {
          scale: 0.7,
          rotate: 6,
          y: 60,
          x: 120,
          zIndex: 20,
          opacity: 0.7
        };
      }
      return {
        scale: 0.7,
        rotate: 0,
        y: 0,
        x: 0,
        zIndex: 20,
        opacity: 0.7
      };
    }
  };

  return (
    <div className={`relative ${className}`} style={{ isolation: 'isolate' }}>
      {/* Stacked Cards Container */}
      <div className="relative w-full h-full">
        <div className="relative w-full h-full">
          {images.map((image, index) => {
            const style = getCardStyle(index);
            
            return (
              <motion.div
                key={image.id}
                initial={false}
                animate={style}
                transition={{ 
                  type: "spring",
                  stiffness: 300,
                  damping: 30
                }}
                className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl"
                style={{
                  transformOrigin: 'center center',
                  cursor: 'pointer',
                  boxShadow: style.zIndex === 50 
                    ? '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
                    : '0 20px 40px -12px rgba(0, 0, 0, 0.2)',
                  zIndex: style.zIndex,
                  willChange: 'transform, opacity',
                  isolation: 'isolate'
                }}
              >
                {/* Card background effect */}
                <div className="absolute inset-0 bg-[#eac61b]/10 rounded-2xl"></div>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 hover:scale-110"
                  priority={style.zIndex === 50}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>

        {/* Indicators */}
        {showIndicators && (
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-3" style={{ zIndex: 60 }}>
            {images.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-black w-6' : 'bg-black/20 w-2'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
});

ImageCarousel.displayName = 'ImageCarousel';

export default ImageCarousel; 