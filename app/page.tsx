import HeroSection from '@/components/home/hero-section';
import FeaturedCollection from '@/components/home/featured-collection';
import UnisexShowcase from '@/components/home/unisex-showcase';
import WhyEsharo from '@/components/home/why-esharo';
import CustomizationSection from '@/components/home/customization-section';
import SectionBanner from '@/components/home/section-banner';
import SortByCategory from '@/components/home/sort-by-category';
import LifestyleSection from '@/components/home/lifestyle-section';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useRef } from 'react';
 

export default function Home() {
  const scrollToCategories = () => {
    const categoriesSection = document.getElementById('categories-section');
    if (categoriesSection) {
      categoriesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <HeroSection />
      <UnisexShowcase />
      <SortByCategory />
      <CustomizationSection />
      <WhyEsharo />
      <LifestyleSection />
      <FeaturedCollection />
      <SectionBanner items={[
        'Premium Quality',
        'Seasonless Style',
        'Unisex Design',
        'Sustainable Fashion',
        'Limited Edition',
        'Mix & Match',
        'Customizable',
        'Year-Round Comfort',
        'Trending Now',
        'Shop Collection'
      ]} />
    </main>
  );
}