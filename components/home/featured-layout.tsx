"use client";
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function FeaturedLayout() {
  return (
    <section className="relative w-full bg-[#FFE5D4] py-10 sm:py-24 md:py-32 overflow-hidden border-y-4 border-black">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-12 sm:h-20 md:h-24 bg-black/5 -skew-y-3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-12 sm:h-20 md:h-24 bg-black/5 skew-y-3 pointer-events-none"></div>
      
      <div className="w-full px-2.5 sm:px-8 md:px-12 lg:px-16 relative">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-16 md:mb-20"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 mb-3 sm:mb-8">
            <div className="bg-white p-2 sm:p-3 rounded-full border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <Sparkles className="w-5 h-5 sm:w-8 sm:h-8 text-[#FFD93D]" />
            </div>
            <h2 className="text-xl xs:text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-black leading-tight break-words">
              <span className="block text-black/80 tracking-tight mb-1 sm:mb-2">DISCOVER OUR</span>
              <span className="block text-black tracking-tight">FEATURED COLLECTION</span>
            </h2>
          </div>
          <p className="text-xs sm:text-base md:text-lg text-black/80 max-w-2xl mx-auto font-medium px-2">
            Explore our curated selection of premium fashion pieces, crafted with attention to detail and designed for those who appreciate sophistication.
          </p>
        </motion.div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-7xl mx-auto">
          {/* Featured Item 1 */}
          <motion.div 
            className="group relative bg-white border-3 sm:border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all rounded-xl sm:rounded-none overflow-hidden"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.2 }}
          >
            <div className="relative h-[220px] sm:h-[350px] md:h-[400px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80"
                alt="Featured Collection 1"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-wrap gap-1.5 sm:gap-2">
                <span className="bg-[#FFD93D] text-black text-xs sm:text-sm font-black px-2.5 sm:px-4 py-1 sm:py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">#Premium</span>
                <span className="bg-[#4ECDC4] text-white text-xs sm:text-sm font-black px-2.5 sm:px-4 py-1 sm:py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">#Comfort</span>
              </div>
            </div>
            <div className="p-3 sm:p-6">
              <h3 className="text-lg sm:text-2xl font-black mb-1.5 sm:mb-3">Premium Hoodies</h3>
              <p className="text-xs sm:text-base text-black/80 mb-3 sm:mb-4">Luxurious comfort meets bold style in our signature collection.</p>
              <Button 
                asChild
                className="w-full bg-[#FFD93D] text-black font-black px-3 sm:px-6 py-2 sm:py-3 text-xs sm:text-base border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
              >
                <Link href="/categories/all" className="flex items-center justify-center">
                  Shop Now
                  <ArrowUpRight className="w-4 h-4 ml-1.5 sm:ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Featured Item 2 */}
          <motion.div 
            className="group relative bg-white border-3 sm:border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all rounded-xl sm:rounded-none overflow-hidden"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.2 }}
          >
            <div className="relative h-[220px] sm:h-[350px] md:h-[400px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80"
                alt="Featured Collection 2"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-wrap gap-1.5 sm:gap-2">
                <span className="bg-[#4ECDC4] text-white text-xs sm:text-sm font-black px-2.5 sm:px-4 py-1 sm:py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">#Urban</span>
                <span className="bg-[#FF5A5F] text-white text-xs sm:text-sm font-black px-2.5 sm:px-4 py-1 sm:py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">#Street</span>
              </div>
            </div>
            <div className="p-3 sm:p-6">
              <h3 className="text-lg sm:text-2xl font-black mb-1.5 sm:mb-3">Urban Cargos</h3>
              <p className="text-xs sm:text-base text-black/80 mb-3 sm:mb-4">Street-ready style with a touch of sophistication.</p>
              <Button 
                asChild
                className="w-full bg-[#4ECDC4] text-white font-black px-3 sm:px-6 py-2 sm:py-3 text-xs sm:text-base border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
              >
                <Link href="/categories/all" className="flex items-center justify-center">
                  Shop Now
                  <ArrowUpRight className="w-4 h-4 ml-1.5 sm:ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Featured Item 3 */}
          <motion.div 
            className="group relative bg-white border-3 sm:border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all rounded-xl sm:rounded-none overflow-hidden"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.2 }}
          >
            <div className="relative h-[220px] sm:h-[350px] md:h-[400px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80"
                alt="Featured Collection 3"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-wrap gap-1.5 sm:gap-2">
                <span className="bg-[#FF5A5F] text-white text-xs sm:text-sm font-black px-2.5 sm:px-4 py-1 sm:py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">#Classic</span>
                <span className="bg-[#FFD93D] text-black text-xs sm:text-sm font-black px-2.5 sm:px-4 py-1 sm:py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">#Timeless</span>
              </div>
            </div>
            <div className="p-3 sm:p-6">
              <h3 className="text-lg sm:text-2xl font-black mb-1.5 sm:mb-3">Classic Dungarees</h3>
              <p className="text-xs sm:text-base text-black/80 mb-3 sm:mb-4">Timeless design meets modern comfort.</p>
              <Button 
                asChild
                className="w-full bg-[#FF5A5F] text-white font-black px-3 sm:px-6 py-2 sm:py-3 text-xs sm:text-base border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
              >
                <Link href="/categories/all" className="flex items-center justify-center">
                  Shop Now
                  <ArrowUpRight className="w-4 h-4 ml-1.5 sm:ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
