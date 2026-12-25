"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCart } from '@/components/providers/cart-provider';
import { useAuth } from '@/components/providers/auth-provider';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import MiniCart from '@/components/ui/mini-cart';
import { ShoppingBag, Menu, X, User, Heart, LogOut, UserPlus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

const routes = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Hoodies',
    href: '/categories/hoodies',
  },
  {
    label: 'Cargos',
    href: '/categories/cargos',
  },
  {
    label: 'Dungarees',
    href: '/categories/dungarees',
  },
  {
    label: 'Medieval Shirts',
    href: '/categories/medieval-shirts',
  },
  {
    label: 'Baggy Pants',
    href: '/categories/baggy-pants',
  },
  {
    label: 'Our Story',
    href: '/our-story',
  },
  {
    label: 'Customization',
    href: '/customize',
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMiniCartOpen, setIsMiniCartOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "bg-[#FFE5D4] sticky top-0 z-50 border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
      isScrolled ? "shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]" : ""
    )}>
      <div className="container mx-auto px-2.5 sm:px-6 md:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="flex items-center group flex-shrink-0">
            <div className="relative h-8 xs:h-10 sm:h-12 w-28 xs:w-36 sm:w-44">
              <Image
                src="/images/esharo-logo-nav.png"
                alt="Esharo"
                fill
                priority
                sizes="(max-width: 640px) 144px, 176px"
                className="object-contain object-left"
              />
            </div>
          </Link>
          <nav className="hidden lg:flex flex-1 justify-center items-center space-x-1.5 xl:space-x-3 px-2">
            {routes.map((route) => (
              <Link 
                key={route.href} 
                href={route.href}
                className={cn(
                  "text-xs xl:text-sm font-black transition-all relative group px-2 py-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none whitespace-nowrap",
                  pathname === route.href ? "bg-[#FFD93D] text-black" : "bg-white text-black hover:bg-[#FFD93D] hover:text-black"
                )}
              >
                {route.label}
              </Link>
            ))}
          </nav>

          {/* Wishlist, Cart, and Auth Icons Group */}
          <div className="flex items-center space-x-1 sm:space-x-2">
            {/* Wishlist Icon */}
            <Link href="/wishlist" className="p-1.5 sm:p-2 rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFD93D] hover:text-black flex items-center justify-center">
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
            {/* Cart Icon */}
            <button
              aria-label="Cart"
              onClick={() => setIsMiniCartOpen(true)}
              className="relative p-1.5 sm:p-2 rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFD93D] hover:text-black flex items-center justify-center"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold rounded-full h-4 min-w-4 px-1 flex items-center justify-center border border-white">
                  {totalItems}
                </span>
              )}
            </button>
            <MiniCart isOpen={isMiniCartOpen} onClose={() => setIsMiniCartOpen(false)} />
            {/* Auth Icons */}
            {user ? (
              <div className="relative group ml-2">
                <button className="flex items-center gap-2 px-3 py-1 border-2 border-black rounded-full bg-white text-black font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <User className="w-5 h-5" />
                  {user.name || user.email}
                  <Menu className="w-4 h-4 ml-1" />
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white border-2 border-black rounded-xl shadow-lg z-50 hidden group-hover:block">
                  <Link href="/account/profile" className="block px-4 py-2 hover:bg-gray-100">Profile</Link>
                  <Link href="/account/orders" className="block px-4 py-2 hover:bg-gray-100">Orders</Link>
                  <Link href="/account/addresses" className="block px-4 py-2 hover:bg-gray-100">Addresses</Link>
                  <button onClick={logout} className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"><LogOut className="w-4 h-4" />Logout</button>
                </div>
              </div>
            ) : (
              <>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link href="/login" className="ml-2 p-2 rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFD93D] hover:text-black flex items-center justify-center">
                      <User className="w-5 h-5" />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    Login
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link href="/register" className="ml-2 p-2 rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFD93D] hover:text-black flex items-center justify-center">
                      <UserPlus className="w-5 h-5" />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    Register
                  </TooltipContent>
                </Tooltip>
              </>
            )}
          </div>
          
          <Sheet>
            <SheetTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="lg:hidden ml-1 p-1.5 sm:p-2 h-8 w-8 sm:h-10 sm:w-10 bg-white text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none flex items-center justify-center"
              >
                <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-[320px] bg-[#FFE5D4] border-l-4 border-black p-4 sm:p-6">
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center py-4">
                  <Link href="/" className="flex items-center">
                    <div className="relative h-9 w-32">
                      <Image
                        src="/images/esharo-logo-nav.png"
                        alt="Esharo"
                        fill
                        sizes="128px"
                        className="object-contain object-left"
                      />
                    </div>
                  </Link>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="bg-white text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none">
                      <X className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                </div>
                
                <nav className="flex flex-col space-y-3 pt-8">
                  {routes.map((route) => (
                    <Link 
                      key={route.href} 
                      href={route.href}
                      className={cn(
                        "text-base font-black transition-all px-2 py-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none",
                        pathname === route.href ? "bg-[#FFD93D] text-black" : "bg-white text-black hover:bg-[#FFD93D] hover:text-black"
                      )}
                    >
                      {route.label}
                    </Link>
                  ))}
                </nav>
                
                <div className="mt-auto pt-6">
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-black/60">© 2025 Esharo</p>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}