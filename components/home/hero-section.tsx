"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import CollectionModal from './collection-modal';

const heroItems = [
  {
    id: 1,
    title: "Cargos",
    description: "",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
    link: "/categories/cargos",
    color: "#4ECDC4"
  },
  {
    id: 2,
    title: "Hoodies",
    description: "",
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
    link: "/categories/hoodies",
    color: "#FF5A5F"
  },
  {
    id: 3,
    title: "Dungarees",
    description: "",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
    link: "/categories/dungarees",
    color: "#FFD93D"
  },
  {
    id: 4,
    title: "Medieval Khadi",
    description: "",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
    link: "/categories/medieval-khadi",
    color: "#8E44AD"
  },
  {
    id: 5,
    title: "Baggy Pants",
    description: "",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
    link: "/categories/baggy-pants",
    color: "#27AE60"
  }
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollToCategories = (e: React.MouseEvent) => {
    e.preventDefault();
    const categoriesSection = document.getElementById('categories-section');
    if (categoriesSection) {
      const yOffset = -100;
      const y = categoriesSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#FFE5D4] overflow-hidden pt-20">
      {/* Background Elements with lower z-index */}
      <div className="absolute top-0 left-0 w-full h-16 bg-black transform -skew-y-6 z-0" />
      
      {/* Neobrutalism Bottom Banner */}
      <div className="absolute bottom-0 right-0 w-full h-20 bg-[#FF5A5F] border-t-4 border-b-4 border-black transform skew-y-6 z-0">
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 md:w-32 h-8 bg-black border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" />
        <div className="absolute -top-4 left-1/4 w-12 md:w-16 h-8 bg-[#FFD93D] border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" />
        <div className="absolute -top-4 right-1/4 w-12 md:w-16 h-8 bg-[#4ECDC4] border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" />
      </div>
      
      {/* Floating Shape */}
      <div className="absolute top-1/4 right-1/4 w-24 md:w-32 h-24 md:h-32 bg-[#FF5A5F] opacity-20 rounded-full blur-2xl z-0" />

      {/* Main Content Container with higher z-index */}
      <div className="relative w-full h-full flex items-center px-4 sm:px-6 md:px-8 py-16 md:py-0 z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-16 w-full max-w-[1920px] mx-auto">
          {/* Left Side - Text Content */}
          <div className="w-full lg:w-2/5 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-white p-3 sm:p-4 md:p-6 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] max-w-xl mx-auto">
                <div className="inline-flex items-center gap-2 bg-[#FF5A5F] text-white px-3 sm:px-4 py-1.5 sm:py-2 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] mb-3 sm:mb-4">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="font-black text-sm sm:text-base">UNISEX COLLECTION</span>
                </div>

                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-3 sm:mb-4">
                  <span className="block text-black/80">VELIN —</span>
                  <span className="block text-black">ONE FIT FOR ALL SEASONS</span>
                </h1>

                <p className="text-sm sm:text-base md:text-lg text-black/80 mb-3 sm:mb-4 max-w-xl">
                  Style has no season, no gender, no limits.
                  Hoodies and cargos, reimagined for the new generation of creators, dreamers, and rule-breakers.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-[#FF5A5F] text-white font-black px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all"
                  >
                    Shop Now
                  </Button>
                  <Button 
                    onClick={scrollToCategories}
                    type="button"
                    variant="outline"
                    className="bg-white text-black font-black px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all"
                  >
                    <span className="flex items-center gap-2">
                      View All
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Product Showcase */}
          <div className="w-full lg:w-4/5 relative mt-8 lg:mt-0">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3">
              {heroItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="relative group h-[200px] sm:h-[250px] md:h-[300px] lg:h-[400px]"
                >
                  <div 
                    className="relative w-full h-full border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] 
                      hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all"
                    style={{ backgroundColor: item.color }}
                  >
                    <div className={`relative w-full h-full`}>
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover mix-blend-multiply"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent">
                      <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-4 md:p-6 text-white">
                        <h3 className="font-black mb-1 sm:mb-2 text-base sm:text-lg md:text-xl">{item.title}</h3>
                        <Button 
                          asChild
                          className="bg-white text-black font-black px-2 sm:px-3 py-1 sm:py-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all text-xs sm:text-sm"
                        >
                          <Link href={item.link}>Shop Now</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Collection Modal */}
      <CollectionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}