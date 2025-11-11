"use client";

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from '@/lib/utils';

interface ProductImageGalleryProps {
  images: string[];
  name: string;
}

export default function ProductImageGallery({ images, name }: ProductImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomedIndex, setZoomedIndex] = useState(0);

  const nextImage = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="space-y-4">
      <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
        <Image
          src={images[activeIndex]}
          alt={`${name} - Image ${activeIndex + 1}`}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
          priority
        />
        
        <div className="absolute inset-0 flex items-center justify-between p-2">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={prevImage}
            className="bg-background/80 backdrop-blur-sm hover:bg-background"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={nextImage}
            className="bg-background/80 backdrop-blur-sm hover:bg-background"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button 
              variant="outline" 
              size="icon" 
              className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm hover:bg-background"
              onClick={() => setZoomedIndex(activeIndex)}
            >
              <ZoomIn className="h-5 w-5" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-5xl w-full h-[80vh]">
            <div className="relative w-full h-full">
              <Image
                src={images[zoomedIndex]}
                alt={`${name} - Image ${zoomedIndex + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
              <div className="absolute inset-0 flex items-center justify-between p-4">
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={() => setZoomedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                  className="bg-background/80 backdrop-blur-sm hover:bg-background"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={() => setZoomedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                  className="bg-background/80 backdrop-blur-sm hover:bg-background"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      
      <div className="flex space-x-2 overflow-x-auto py-2">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "relative w-20 h-20 rounded-md overflow-hidden flex-shrink-0 border-2",
              activeIndex === index ? "border-accent" : "border-transparent"
            )}
          >
            <Image
              src={image}
              alt={`${name} - Thumbnail ${index + 1}`}
              fill
              sizes="80px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}