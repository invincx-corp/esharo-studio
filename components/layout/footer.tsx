"use client";
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Youtube, Twitter, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <div className="bg-[#FFE5D4] text-black border-t-4 border-black">
      <div className="max-w-7xl mx-auto divide-y-3 sm:divide-y-4 divide-black">
        {/* Main Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 text-center md:text-left">
          <div className="border-b-3 sm:border-b-4 md:border-b-0 md:border-r-4 border-black p-4 xs:p-6 md:p-8">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3 sm:mb-4">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFD93D]" />
              <h3 className="font-black text-xs md:text-sm tracking-widest uppercase">Our Story</h3>
            </div>
            <div className="mb-3 sm:mb-4">
              <Link href="/" className="inline-block">
                <div className="relative h-8 xs:h-10 sm:h-11 w-28 xs:w-36 sm:w-40 mx-auto md:mx-0">
                  <Image
                    src="/images/esharo-logo-nav.png"
                    alt="Esharo"
                    fill
                    sizes="(max-width: 640px) 144px, 160px"
                    className="object-contain object-center md:object-left"
                  />
                </div>
              </Link>
            </div>
            <p className="text-black/80 text-xs md:text-sm leading-relaxed">One Fit for All Seasons. Timeless unisex hoodies, cargos, and streetwear staples crafted with authentic Indian heritage and medieval boldness for everyday expression.</p>
          </div>
          <div className="border-b-3 sm:border-b-4 md:border-b-0 md:border-r-4 border-black p-4 xs:p-6 md:p-8">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3 sm:mb-4">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#4ECDC4]" />
              <h3 className="font-black text-xs md:text-sm tracking-widest uppercase">Info & Location</h3>
            </div>
            <p className="text-xs md:text-sm leading-relaxed">Warehouse 1, Near Military Cantonment<br/>Aurangabad (now Chhatrapati Sambhajinagar) - 431001<br/>esharo@gmail.com<br/>Tel: +91 8149274994</p>
          </div>
          <div className="border-b-3 sm:border-b-4 md:border-b-0 md:border-r-4 border-black p-4 xs:p-6 md:p-8">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3 sm:mb-4">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF5A5F]" />
              <h3 className="font-black text-xs md:text-sm tracking-widest uppercase">Policy</h3>
            </div>
            <ul className="text-xs md:text-sm space-y-1.5 sm:space-y-2">
              <li><Link href="#" className="hover:text-amber-600 transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-amber-600 transition-colors">Shipping & Returns</Link></li>
              <li><Link href="#" className="hover:text-amber-600 transition-colors">Refund Policy</Link></li>
              <li><Link href="#" className="hover:text-amber-600 transition-colors">Terms & Conditions</Link></li>
              <li><Link href="#" className="hover:text-amber-600 transition-colors">Accessibility Statement</Link></li>
              <li><Link href="#" className="hover:text-amber-600 transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div className="p-4 xs:p-6 md:p-8">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3 sm:mb-4">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFD93D]" />
              <h3 className="font-black text-xs md:text-sm tracking-widest uppercase">Shop</h3>
            </div>
            <ul className="text-xs md:text-sm space-y-1.5 sm:space-y-2">
              <li><Link href="/categories/hoodies" className="hover:text-amber-600 transition-colors">Hoodies</Link></li>
              <li><Link href="/categories/cargos" className="hover:text-amber-600 transition-colors">Cargos</Link></li>
              <li><Link href="/categories/medieval-shirts" className="hover:text-amber-600 transition-colors">Medieval Shirts</Link></li>
              <li><Link href="/categories/dungarees" className="hover:text-amber-600 transition-colors">Dungarees</Link></li>
              <li><Link href="/categories/baggy-pants" className="hover:text-amber-600 transition-colors">Baggy Pants</Link></li>
              <li><Link href="/categories/all" className="hover:text-amber-600 transition-colors">All Products</Link></li>
            </ul>
          </div>
        </div>

        {/* Social Icons Section */}
        <div className="py-4 sm:py-8 px-2 sm:px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-4 divide-x-2 sm:divide-x-4 divide-black">
              <div className="flex justify-center items-center py-2 sm:py-4">
                <Link href="https://www.facebook.com/esharo" target="_blank" rel="noopener noreferrer" className="text-black hover:text-amber-600 transition-colors p-2">
                  <Facebook className="w-5 h-5 sm:w-6 sm:h-6" />
                </Link>
              </div>
              <div className="flex justify-center items-center py-2 sm:py-4">
                <Link href="https://www.instagram.com/esharo" target="_blank" rel="noopener noreferrer" className="text-black hover:text-amber-600 transition-colors p-2">
                  <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
                </Link>
              </div>
              <div className="flex justify-center items-center py-2 sm:py-4">
                <Link href="https://www.youtube.com/esharo" target="_blank" rel="noopener noreferrer" className="text-black hover:text-amber-600 transition-colors p-2">
                  <Youtube className="w-5 h-5 sm:w-6 sm:h-6" />
                </Link>
              </div>
              <div className="flex justify-center items-center py-2 sm:py-4">
                <Link href="https://www.x.com/esharo" target="_blank" rel="noopener noreferrer" className="text-black hover:text-amber-600 transition-colors p-2">
                  <Twitter className="w-5 h-5 sm:w-6 sm:h-6" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="py-8 sm:py-12 px-3 sm:px-4">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4 sm:mb-6">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#FFD93D]" />
              <h3 className="font-black text-xs sm:text-sm tracking-widest uppercase text-center">Sign up for our newsletter</h3>
            </div>
            <form className="flex flex-col md:flex-row items-center gap-3 sm:gap-4">
              <input 
                type="email" 
                placeholder="Your email *" 
                className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 bg-white text-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:outline-none focus:ring-2 focus:ring-[#FFD93D] w-full text-xs sm:text-sm" 
              />
              <button 
                type="submit" 
                className="bg-[#FFD93D] text-black px-6 sm:px-8 py-2.5 sm:py-3 font-black text-xs sm:text-sm border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all w-full md:w-auto"
              >
                Submit
              </button>
            </form>
            <div className="mt-3 sm:mt-4 flex justify-center">
              <label className="flex items-center text-[10px] sm:text-xs text-black/80 text-center">
                <input type="checkbox" className="mr-2 accent-[#FFD93D]" />
                Yes, subscribe me to your newsletter.
              </label>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="text-center py-4 sm:py-6 px-2 text-[10px] sm:text-xs text-black/60">
          © 2025 by Esharo. Built by Invincx Corp
        </div>
      </div>
    </div>
  );
}
