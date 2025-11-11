"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Star, Heart, Zap, Crown } from 'lucide-react';
import Link from 'next/link';

export default function FinalManifesto() {
  return (
    <section className="w-full py-16 bg-gradient-to-br from-[#FFF7F0] via-white to-[#FFF7F0] relative overflow-hidden">
      {/* Modern Background Elements */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
      <div className="absolute top-1/4 left-8 w-40 h-40 bg-[#FF5A5F] rounded-full opacity-10 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-12 w-48 h-48 bg-[#4ECDC4] rounded-full opacity-10 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Main Content Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white/80 backdrop-blur-sm border-4 border-black rounded-[2.5rem_1.5rem_2.5rem_1.5rem] shadow-[12px_12px_0_0_rgba(0,0,0,1)] p-8 md:p-10 relative group hover:shadow-[16px_16px_0_0_rgba(0,0,0,1)] transition-all duration-300"
          >
            {/* Modern Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-14 h-14 bg-[#FF5A5F] rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] group-hover:scale-110 transition-transform duration-300">
              <Sparkles className="w-7 h-7 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-14 h-14 bg-[#4ECDC4] rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] group-hover:scale-110 transition-transform duration-300">
              <Heart className="w-7 h-7 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            
            {/* Content */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left Column - Title and Badge */}
              <div className="relative">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF5A5F] to-[#FF5A5F]/90 text-white px-4 py-2 rounded-full border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:shadow-[5px_5px_0_0_rgba(0,0,0,1)] transition-all duration-300">
                    <Zap className="w-5 h-5" />
                    <span className="font-black text-sm uppercase tracking-wider">Final Manifesto</span>
                  </div>
                  
                  <div className="relative">
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1]">
                      <span className="bg-gradient-to-r from-black to-black/80 bg-clip-text text-transparent">
                        This is
                      </span>
                      <br />
                      <span className="relative inline-block">
                        <span className="bg-gradient-to-r from-[#FF5A5F] to-[#FF5A5F]/90 bg-clip-text text-transparent">
                          Velin
                        </span>
                        <motion.div
                          animate={{ rotate: [0, 5, 0, -5, 0] }}
                          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute -right-8 -top-4 w-10 h-10"
                        >
                          <Crown className="w-10 h-10 text-[#FFD93D]" />
                        </motion.div>
                      </span>
                    </h2>
                    
                    <div className="absolute -right-6 top-1/2 w-14 h-14 bg-[#FFD93D] rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] -translate-y-1/2">
                      <Star className="w-7 h-7 text-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div className="flex items-center gap-4 pt-6">
                    <div className="w-16 h-1.5 bg-[#FF5A5F] rounded-full" />
                    <p className="text-lg md:text-xl font-semibold text-black/70">Where style meets freedom</p>
                  </div>
                </motion.div>
              </div>

              {/* Right Column - Manifesto Text and CTA */}
              <div className="space-y-6">
                <div className="space-y-4">
                  <motion.p 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-lg text-black/80 leading-relaxed font-medium"
                  >
                    We aren't chasing fast trends.
                  </motion.p>
                  <motion.p 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="text-lg text-black/80 leading-relaxed font-medium"
                  >
                    We're building a movement for the bold, the free, the ones who build their own world.
                  </motion.p>
                  <motion.p 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="text-lg text-black/80 leading-relaxed font-medium"
                  >
                    Because style doesn't obey seasons.
                  </motion.p>
                  <motion.p 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="text-lg text-black/80 leading-relaxed font-medium"
                  >
                    Comfort shouldn't come with limits.
                  </motion.p>
                  <motion.p 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 1 }}
                    className="text-lg text-black/80 leading-relaxed font-medium"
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
                    className="bg-gradient-to-r from-[#FF5A5F] to-[#FF5A5F]/90 text-white font-black px-8 py-4 text-lg border-2 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all group relative overflow-hidden"
                  >
                    <Link href="/collections" className="flex items-center gap-3 relative z-10">
                      Start Your Story
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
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