"use client";
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sparkles, ChevronRight, Leaf, Users, Award, Heart } from 'lucide-react';
import BrandManifesto from '@/components/home/brand-manifesto';
import FinalManifesto from '@/components/home/final-manifesto';

const fadeInLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8 }
};

const fadeInRight = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8 }
};

export default function OurStoryPage() {
  return (
    <main className="flex flex-col items-center w-full">
      <BrandManifesto />
      <FinalManifesto />
    </main>
  );
} 