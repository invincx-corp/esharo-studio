"use client";
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const categories = [
  {
    name: "Cargos",
    description: "Daywear and denim cargos across 6 signature patterns",
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
    link: "/categories/cargos",
    color: "#eac61b"
  },
  {
    name: "Summer Hoodies",
    description: "Long-sleeve, short-sleeve, denim, and medieval print hoodies",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
    link: "/categories/hoodies",
    color: "#eac61b"
  },
  {
    name: "Baggy Khadi Pants",
    description: "Casual handspun khadi pants with separate male & female sizing options",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
    link: "/categories/baggy-pants",
    color: "#eac61b"
  },
  {
    name: "Dungarees",
    description: "Utilitarian dungarees in khadi, denim, and breathable cotton",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    link: "/categories/dungarees",
    color: "#eac61b"
  },
  {
    name: "Medieval Shirts",
    description: "Side-buttoned, polo neck, unique neck khadi, and K-drama shirts",
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
    link: "/categories/medieval-shirts",
    color: "#eac61b"
  },
  {
    name: "Medieval Summer Jackets",
    description: "Lightweight draped haori & kimono jackets in organic khadi",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    link: "/categories/jackets",
    color: "#eac61b"
  },
  {
    name: "Medieval Tank Tops",
    description: "Hooded and raw-edge summer tank tops for effortless coolness",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
    link: "/categories/tank-tops",
    color: "#eac61b"
  }
];

export default function SortByCategory() {
  return (
    <section id="categories-section" className="w-full py-12 sm:py-20 bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-12 sm:h-20 md:h-24 bg-black/5 -skew-y-3"></div>
      <div className="absolute bottom-0 left-0 w-full h-12 sm:h-20 md:h-24 bg-black/5 skew-y-3"></div>
      
      <div className="w-full px-2.5 xs:px-4 sm:px-8 md:px-12 lg:px-16 relative">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mb-4 sm:mb-8">
            <div className="bg-white p-2 sm:p-3 rounded-full border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <Sparkles className="w-5 h-5 sm:w-8 sm:h-8 text-[#FFD93D]" />
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black leading-tight break-words">
              <span className="block text-black/80 tracking-tight mb-1 sm:mb-2">SORT BY</span>
              <span className="block text-black tracking-tight">CATEGORY</span>
              <span className="inline-block align-middle ml-0 xs:ml-2 sm:ml-6 bg-[#FFD93D] text-black text-xs xs:text-sm sm:text-base md:text-xl font-black px-3 xs:px-4 sm:px-6 md:px-8 py-1.5 xs:py-2 sm:py-3 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mt-3 sm:mt-4">UNISEX STYLE</span>
            </h2>
          </div>
          <p className="text-xs xs:text-sm sm:text-base md:text-lg text-black/80 max-w-3xl mx-auto font-medium px-2 sm:px-4">
            You won't have to wait for winter to arrive to be able to wear cool hoodies, dungarees, & cargos anymore.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {categories.map((category) => (
            <motion.div 
              key={category.name} 
              className="group"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              {/* Category Card */}
              <div className="relative bg-white border-3 sm:border-4 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all">
                {/* Category Header */}
                <div className="p-3 xs:p-4 sm:p-6 border-b-3 sm:border-b-4 border-black">
                  <h3 className="text-lg xs:text-xl sm:text-2xl md:text-3xl font-black text-black mb-2 sm:mb-3 tracking-tight break-words">{category.name}</h3>
                  <div className="flex flex-wrap gap-1.5 xs:gap-2">
                    <span className="px-2 sm:px-3 py-0.5 xs:py-1 sm:py-1.5 bg-[#FFD93D] text-black text-[10px] xs:text-xs font-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">Mix & Match</span>
                    <span className="px-2 sm:px-3 py-0.5 xs:py-1 sm:py-1.5 bg-[#4ECDC4] text-white text-[10px] xs:text-xs font-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">Seasonless</span>
                    <span className="px-2 sm:px-3 py-0.5 xs:py-1 sm:py-1.5 bg-[#FF5A5F] text-white text-[10px] xs:text-xs font-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">Unisex</span>
                  </div>
                </div>
                
                {/* Product Images */}
                <div className="p-3 xs:p-4 sm:p-5">
                  <div className="relative group/item mx-auto max-w-[92%] xs:max-w-[85%]">
                    {/* Stack of background cards */}
                    <div className="absolute -top-2 -left-2 w-[102%] h-[102%] bg-[#FFD93D] rounded-xl rotate-4 sm:rotate-6 z-0 transition-transform duration-300 group-hover/item:rotate-3 opacity-60" />
                    <div className="absolute -top-1 -left-1 w-[101%] h-[101%] bg-[#4ECDC4] rounded-xl rotate-3 sm:rotate-5 z-0 transition-transform duration-300 group-hover/item:rotate-2 opacity-45" />
                    <div className="absolute top-0 left-0 w-[100%] h-[100%] bg-[#FF5A5F] rounded-xl rotate-2 sm:rotate-4 z-0 transition-transform duration-300 group-hover/item:rotate-1 opacity-30" />
                    
                    {/* Main image */}
                    <div className="relative w-full h-[200px] xs:h-[250px] sm:h-[300px] md:h-[350px] overflow-hidden rounded-xl border-3 sm:border-4 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-10 rotate-[-2deg] sm:rotate-[-3deg] transition-transform duration-300 group-hover/item:rotate-[-1deg]">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover/item:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 p-3 xs:p-4 sm:p-5 text-white opacity-0 group-hover/item:opacity-100 transition-all duration-300 translate-y-4 group-hover/item:translate-y-0">
                        <h4 className="font-black text-sm xs:text-base sm:text-lg">{category.name}</h4>
                        <p className="text-[10px] xs:text-xs sm:text-sm mt-1">{category.description}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Shop Button */}
                <div className="p-3 xs:p-4 sm:p-6 pt-0">
                  <Button 
                    asChild
                    className="w-full bg-[#FFD93D] text-black font-black px-3 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 text-xs xs:text-sm sm:text-base border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                  >
                    <Link href={category.link}>
                      Shop Collection
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 ml-1.5 sm:ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
} 