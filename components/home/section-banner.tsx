"use client";
import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Link from 'next/link';

interface SectionBannerProps {
  items: string[];
}

export default function SectionBanner({ items }: SectionBannerProps) {
  return (
    <div className="relative w-full overflow-hidden bg-[#4A90E2] py-6 border-y-2 border-black">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[#4A90E2]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-black/5 via-transparent to-transparent" />
      </div>
      
      {/* Scrolling container */}
      <div className="relative w-full">
        <motion.div 
          className="flex items-center gap-6 md:gap-8"
          animate={{ 
            x: [0, -1000],
          }}
          transition={{ 
            x: {
              duration: 40,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear"
            }
          }}
        >
          {/* First set of items */}
          {items.map((item, idx) => (
            <motion.div
              key={`first-${idx}`}
              className="group flex items-center gap-6 md:gap-8"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link 
                href={`/categories/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                className="flex items-center gap-2 cursor-pointer relative"
              >
                <div className="relative">
                  <div className="bg-white p-1.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <Sparkles className="w-4 h-4 text-[#4A90E2]" />
                  </div>
                </div>
                <span className="font-black text-white text-base md:text-xl tracking-tight whitespace-nowrap group-hover:text-[#FF6B6B] transition-colors duration-300 relative">
                  {item}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-1 bg-[#FF6B6B] group-hover:w-full transition-all duration-300" />
                </span>
              </Link>
              {idx < items.length - 1 && (
                <div className="h-6 w-[2px] bg-black/20" />
              )}
            </motion.div>
          ))}

          {/* Duplicate set for seamless loop */}
          {items.map((item, idx) => (
            <motion.div
              key={`second-${idx}`}
              className="group flex items-center gap-6 md:gap-8"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link 
                href={`/categories/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                className="flex items-center gap-2 cursor-pointer relative"
              >
                <div className="relative">
                  <div className="bg-white p-1.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <Sparkles className="w-4 h-4 text-[#4A90E2]" />
                  </div>
                </div>
                <span className="font-black text-white text-base md:text-xl tracking-tight whitespace-nowrap group-hover:text-[#FF6B6B] transition-colors duration-300 relative">
                  {item}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-1 bg-[#FF6B6B] group-hover:w-full transition-all duration-300" />
                </span>
              </Link>
              {idx < items.length - 1 && (
                <div className="h-6 w-[2px] bg-black/20" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
} 