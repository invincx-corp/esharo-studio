"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Star, Heart, Zap, Crown } from 'lucide-react';
import Link from 'next/link';

export default function FinalManifesto() {
  return (
    <section className="w-full py-12 sm:py-16 bg-gradient-to-br from-[#FFF7F0] via-white to-[#FFF7F0] relative overflow-hidden">
      {/* Modern Background Elements */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
      <div className="absolute top-1/4 left-4 sm:left-8 w-24 sm:w-40 h-24 sm:h-40 bg-[#FFD93D] rounded-full opacity-10 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-4 sm:right-12 w-28 sm:w-48 h-28 sm:h-48 bg-[#4ECDC4] rounded-full opacity-10 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Main Content Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white/80 backdrop-blur-sm border-3 sm:border-4 border-black rounded-2xl sm:rounded-[2.5rem_1.5rem_2.5rem_1.5rem] shadow-[6px_6px_0_0_rgba(0,0,0,1)] sm:shadow-[12px_12px_0_0_rgba(0,0,0,1)] p-4 xs:p-6 sm:p-8 md:p-10 relative group hover:shadow-[10px_10px_0_0_rgba(0,0,0,1)] sm:hover:shadow-[16px_16px_0_0_rgba(0,0,0,1)] transition-all duration-300"
          >
            {/* Modern Decorative Elements */}
            <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-9 h-9 sm:w-14 sm:h-14 bg-[#FFD93D] rounded-xl sm:rounded-2xl border-2 sm:border-4 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] sm:shadow-[4px_4px_0_0_rgba(0,0,0,1)] group-hover:scale-110 transition-transform duration-300">
              <Sparkles className="w-4 h-4 sm:w-7 sm:h-7 text-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 w-9 h-9 sm:w-14 sm:h-14 bg-[#4ECDC4] rounded-xl sm:rounded-2xl border-2 sm:border-4 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] sm:shadow-[4px_4px_0_0_rgba(0,0,0,1)] group-hover:scale-110 transition-transform duration-300">
              <Heart className="w-4 h-4 sm:w-7 sm:h-7 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            
            {/* Content */}
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
              {/* Left Column - Title and Badge */}
              <div className="relative">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-4 sm:space-y-6"
                >
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-[#FFD93D] to-[#FFD93D]/90 text-black px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] sm:shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all duration-300">
                    <Zap className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                    <span className="font-black text-xs sm:text-sm uppercase tracking-wider">Final Manifesto</span>
                  </div>
                  
                  <div className="relative">
                    <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] break-words">
                      <span className="bg-gradient-to-r from-black to-black/80 bg-clip-text text-transparent">
                        This is
                      </span>
                      <br />
                      <span className="relative inline-block">
                        <span className="bg-gradient-to-r from-[#D1B218] to-[#FFD93D] bg-clip-text text-transparent">
                          Esharo
                        </span>
                        <motion.div
                          animate={{ rotate: [0, 5, 0, -5, 0] }}
                          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute -right-6 -top-3 sm:-right-8 sm:-top-4 w-7 h-7 sm:w-10 sm:h-10"
                        >
                          <Crown className="w-7 h-7 sm:w-10 sm:h-10 text-[#FF5A5F]" />
                        </motion.div>
                      </span>
                    </h2>
                    
                    <div className="hidden sm:block absolute -right-6 top-1/2 w-14 h-14 bg-[#FF5A5F] rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] -translate-y-1/2">
                      <Star className="w-7 h-7 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4 pt-3 sm:pt-6">
                    <div className="w-10 sm:w-16 h-1 sm:h-1.5 bg-[#FFD93D] rounded-full" />
                    <p className="text-sm sm:text-lg md:text-xl font-semibold text-black/70">Where style meets freedom</p>
                  </div>
                </motion.div>
              </div>

              {/* Right Column - Manifesto Text and CTA */}
              <div className="space-y-4 sm:space-y-6">
                <div className="space-y-2.5 sm:space-y-4">
                  <motion.p 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-sm sm:text-lg text-black/80 leading-relaxed font-medium"
                  >
                    We aren't chasing fast trends.
                  </motion.p>
                  <motion.p 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="text-sm sm:text-lg text-black/80 leading-relaxed font-medium"
                  >
                    We're building a movement for the bold, the free, the ones who build their own world.
                  </motion.p>
                  <motion.p 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="text-sm sm:text-lg text-black/80 leading-relaxed font-medium"
                  >
                    Style doesn't have to obey seasons.
                  </motion.p>
                  <motion.p 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="text-sm sm:text-lg text-black/80 leading-relaxed font-medium"
                  >
                    Comfort shouldn't come with limits.
                  </motion.p>
                  <motion.p 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 1 }}
                    className="text-sm sm:text-lg text-black/80 leading-relaxed font-medium"
                  >
                    And who you are doesn't belong in a box.
                  </motion.p>
                </div>

                {/* Modern CTA Button */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                >
                  <Button 
                    asChild
                    className="w-full sm:w-auto bg-gradient-to-r from-[#FFD93D] to-[#FFD93D]/90 text-black font-black px-4 xs:px-6 sm:px-8 py-3 sm:py-4 text-xs xs:text-sm sm:text-lg border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] sm:shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:translate-x-[2px] sm:hover:translate-x-[4px] hover:translate-y-[2px] sm:hover:translate-y-[4px] hover:shadow-none transition-all group relative overflow-hidden"
                  >
                    <Link href="/categories/all" className="flex items-center justify-center gap-2 sm:gap-3 relative z-10">
                      Start Your Story
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
