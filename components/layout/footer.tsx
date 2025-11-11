"use client";
import Link from 'next/link';
import { Facebook, Instagram, Youtube, Twitter, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <div className="bg-[#FFE5D4] text-black border-t-4 border-black">
      <div className="max-w-7xl mx-auto divide-y-4 divide-black">
        {/* Main Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 text-center md:text-left">
          <div className="border-b-4 md:border-b-0 md:border-r-4 border-black p-8">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-[#FF5A5F]" />
              <h3 className="font-black text-xs md:text-sm tracking-widest uppercase">Our Story</h3>
            </div>
            <p className="text-black/80 text-xs md:text-sm">This is a space to welcome visitors to the site. Grab their attention with copy that clearly states what the site is about, and add an engaging image or video.</p>
          </div>
          <div className="border-b-4 md:border-b-0 md:border-r-4 border-black p-8">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-[#4ECDC4]" />
              <h3 className="font-black text-xs md:text-sm tracking-widest uppercase">Info & Location</h3>
            </div>
            <p className="text-xs md:text-sm">Warehouse 1, Near Military Cantonment<br/>Aurangabad (now Chhatrapati Sambhajinagar) - 431001<br/>velincasuals@gmail.com<br/>Tel: +91 8149274994</p>
          </div>
          <div className="border-b-4 md:border-b-0 md:border-r-4 border-black p-8">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-[#FFD93D]" />
              <h3 className="font-black text-xs md:text-sm tracking-widest uppercase">Policy</h3>
            </div>
            <ul className="text-xs md:text-sm space-y-2">
              <li><Link href="#" className="hover:text-[#FF5A5F] transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-[#FF5A5F] transition-colors">Shipping & Returns</Link></li>
              <li><Link href="#" className="hover:text-[#FF5A5F] transition-colors">Refund Policy</Link></li>
              <li><Link href="#" className="hover:text-[#FF5A5F] transition-colors">Terms & Conditions</Link></li>
              <li><Link href="#" className="hover:text-[#FF5A5F] transition-colors">Accessibility Statement</Link></li>
              <li><Link href="#" className="hover:text-[#FF5A5F] transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div className="p-8">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-[#FF5A5F]" />
              <h3 className="font-black text-xs md:text-sm tracking-widest uppercase">Shop</h3>
            </div>
            <ul className="text-xs md:text-sm space-y-2">
              <li><Link href="#" className="hover:text-[#FF5A5F] transition-colors">Women</Link></li>
              <li><Link href="#" className="hover:text-[#FF5A5F] transition-colors">Men</Link></li>
              <li><Link href="#" className="hover:text-[#FF5A5F] transition-colors">Accessories</Link></li>
              <li><Link href="#" className="hover:text-[#FF5A5F] transition-colors">Sale</Link></li>
              <li><Link href="#" className="hover:text-[#FF5A5F] transition-colors">Gift Card</Link></li>
            </ul>
          </div>
        </div>

        {/* Social Icons Section */}
        <div className="py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-4 divide-x-4 divide-black">
              <div className="flex justify-center items-center py-4">
                <Link href="https://www.facebook.com/velincasuals" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#FF5A5F] transition-colors">
                  <Facebook className="w-6 h-6" />
                </Link>
              </div>
              <div className="flex justify-center items-center py-4">
                <Link href="https://www.instagram.com/velincasuals" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#FF5A5F] transition-colors">
                  <Instagram className="w-6 h-6" />
                </Link>
              </div>
              <div className="flex justify-center items-center py-4">
                <Link href="https://www.youtube.com/velincasuals" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#FF5A5F] transition-colors">
                  <Youtube className="w-6 h-6" />
                </Link>
              </div>
              <div className="flex justify-center items-center py-4">
                <Link href="https://www.x.com/velincasuals" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#FF5A5F] transition-colors">
                  <Twitter className="w-6 h-6" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="py-12 px-4">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-[#FF5A5F]" />
              <h3 className="font-black text-sm tracking-widest uppercase">Sign up for our newsletter</h3>
            </div>
            <form className="flex flex-col md:flex-row items-center gap-4">
              <input 
                type="email" 
                placeholder="Your email *" 
                className="flex-1 px-6 py-3 bg-white text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:outline-none focus:ring-2 focus:ring-[#FF5A5F] w-full md:w-auto" 
              />
              <button 
                type="submit" 
                className="bg-[#FF5A5F] text-white px-8 py-3 font-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all w-full md:w-auto"
              >
                Submit
              </button>
            </form>
            <div className="mt-4 flex justify-center">
              <label className="flex items-center text-xs text-black/80">
                <input type="checkbox" className="mr-2 accent-[#FF5A5F]" />
                Yes, subscribe me to your newsletter.
              </label>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="text-center py-6 text-xs text-black/60">
          © 2025 by Velin. Built by Invincx Corp
        </div>
      </div>
    </div>
  );
}