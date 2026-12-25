"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const unisexItems = [
  {
    id: 1,
    title: "Unisex Hoodies",
    description: "Comfortable and stylish hoodies for everyone",
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Unisex Cargos",
    description: "Versatile cargo pants for any occasion",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Unisex Dungarees",
    description: "Classic dungarees with a modern twist",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80"
  }
];

export default function UnisexShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % unisexItems.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const scrollToFeatured = () => {
    const featuredSection = document.getElementById('featured-collection');
    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getCardStyle = (index: number) => {
    const isActive = index === currentIndex;
    const isNext = index === (currentIndex + 1) % unisexItems.length;
    const isNext2 = index === (currentIndex + 2) % unisexItems.length;
    const isNext3 = index === (currentIndex + 3) % unisexItems.length;
    const isPrev = index === (currentIndex - 1 + unisexItems.length) % unisexItems.length;
    const isPrev2 = index === (currentIndex - 2 + unisexItems.length) % unisexItems.length;
    const isPrev3 = index === (currentIndex - 3 + unisexItems.length) % unisexItems.length;

    const baseH = isMobile ? '280px' : '400px';
    const next1H = isMobile ? '250px' : '340px';
    const next2H = isMobile ? '230px' : '300px';
    const next3H = isMobile ? '210px' : '260px';

    const offsetX1 = isMobile ? 20 : 60;
    const offsetX2 = isMobile ? 35 : 90;
    const offsetX3 = isMobile ? 50 : 120;

    if (isActive) {
      return {
        scale: 1,
        rotate: 0,
        y: 0,
        x: 0,
        zIndex: 50,
        opacity: 1,
        height: baseH
      };
    } else if (isNext) {
      return {
        scale: 0.88,
        rotate: 3,
        y: 15,
        x: offsetX1,
        zIndex: 40,
        opacity: 0.9,
        height: next1H
      };
    } else if (isNext2) {
      return {
        scale: 0.78,
        rotate: 6,
        y: 25,
        x: offsetX2,
        zIndex: 30,
        opacity: 0.8,
        height: next2H
      };
    } else if (isNext3) {
      return {
        scale: 0.68,
        rotate: 9,
        y: 35,
        x: offsetX3,
        zIndex: 20,
        opacity: 0.7,
        height: next3H
      };
    } else if (isPrev) {
      return {
        scale: 0.88,
        rotate: -3,
        y: 15,
        x: -offsetX1,
        zIndex: 40,
        opacity: 0.9,
        height: next1H
      };
    } else if (isPrev2) {
      return {
        scale: 0.78,
        rotate: -6,
        y: 25,
        x: -offsetX2,
        zIndex: 30,
        opacity: 0.8,
        height: next2H
      };
    } else if (isPrev3) {
      return {
        scale: 0.68,
        rotate: -9,
        y: 35,
        x: -offsetX3,
        zIndex: 20,
        opacity: 0.7,
        height: next3H
      };
    } else {
      return {
        scale: 0.68,
        rotate: 0,
        y: 35,
        x: 0,
        zIndex: 10,
        opacity: 0.6,
        height: next3H
      };
    }
  };

  return (
    <section className="w-full py-20 bg-[#FFF7F0] relative overflow-hidden">
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16">
        <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-12 md:gap-16 lg:gap-24">
          {/* Left Side: Stacked Cards Carousel */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative w-full max-w-[600px] h-[350px] sm:h-[400px] md:h-[450px] mx-auto lg:mx-0 lg:ml-12 lg:mr-8" style={{ isolation: 'isolate' }}>
              <AnimatePresence>
                {unisexItems.map((item, index) => {
                  const style = getCardStyle(index);
                  
                  return (
                    <motion.div
                      key={item.id}
                      initial={style}
                      animate={style}
                      exit={{ scale: 0.8, rotate: 0, y: 20, opacity: 0 }}
                      transition={{ 
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                        opacity: { duration: 0.2 }
                      }}
                      className="absolute inset-0 overflow-hidden border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
                      style={{
                        transformOrigin: 'center center',
                        cursor: 'pointer',
                        zIndex: style.zIndex,
                        willChange: 'transform, opacity',
                        isolation: 'isolate'
                      }}
                    >
                      {/* Card background effect */}
                      <div className="absolute inset-0 bg-[#FFD93D]/10"></div>
                      <div className="relative w-full h-full">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover object-center transition-transform duration-700 hover:scale-110"
                          priority={style.zIndex === 50}
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              
              {/* Stacked Cards Indicator */}
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
                {unisexItems.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 sm:h-3 w-2 sm:w-3 border-2 border-black transition-all duration-300 ${
                      index === currentIndex 
                        ? 'bg-[#FFD93D] scale-125' 
                        : 'bg-white hover:bg-[#FFD93D]/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Text Content */}
          <div className="w-full lg:w-1/2 relative z-10">
            <div className="max-w-xl mx-auto lg:mx-0 lg:mr-12 xl:mr-20">
              {/* Icon and Badge */}
              <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-[#FFD93D]" />
                <span className="bg-[#FFD93D] text-black text-xs sm:text-sm font-black px-4 sm:px-6 py-1.5 sm:py-2 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  INCLUSIVE STYLE
                </span>
              </div>

              {/* Main Heading */}
              <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 sm:mb-8">
                <span className="block text-black/80 tracking-tight mb-2">Everything is</span>
                <span className="block text-black tracking-tight">Unisex here</span>
              </h2>

              {/* Description */}
              <p className="text-sm sm:text-base md:text-lg text-black/80 mb-8 sm:mb-12 max-w-lg font-medium">
                Discover our collection where style transcends gender. Each piece is designed to be worn by anyone, anywhere, anytime.
              </p>

              {/* CTA Button */}
              <Button 
                onClick={scrollToFeatured}
                className="bg-[#FFD93D] text-black font-black px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all"
              >
                <span className="flex items-center">
                  Explore Collection
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 