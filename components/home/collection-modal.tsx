"use client";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const collections = [
  {
    name: "Cargos",
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
    link: "/categories/cargos",
  },
  {
    name: "Hoodies",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
    link: "/categories/hoodies",
  },
  {
    name: "Dungarees",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
    link: "/categories/dungarees",
  },
  {
    name: "Medieval Shirts",
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=800&q=80",
    link: "/categories/medieval-shirts",
  },
  {
    name: "Medieval Pants",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
    link: "/categories/medieval-pants",
  },
  {
    name: "Baggy Pants",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
    link: "/categories/baggy-pants",
  }
];

interface CollectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CollectionModal({ isOpen, onClose }: CollectionModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-0 mx-auto my-auto">
        <div className="relative">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute -top-4 -right-4 z-50 bg-white p-2 rounded-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="p-4 border-b-4 border-black bg-[#FFE5D4]">
            <h2 className="text-2xl md:text-3xl font-black text-center">
              Which collection do you want to explore first?
            </h2>
          </div>

          {/* Collections Grid */}
          <div className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {collections.map((collection) => (
                <motion.div
                  key={collection.name}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="h-[250px]"
                >
                  <div className="relative bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all h-full">
                    {/* Collection Image */}
                    <div className="relative h-full overflow-hidden">
                      <Image
                        src={collection.image}
                        alt={collection.name}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <h3 className="text-xl font-black text-white mb-2">{collection.name}</h3>
                        <Button
                          asChild
                          className="bg-white text-black text-xs font-black px-3 py-1.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
                        >
                          <Link href={collection.link} className="flex items-center gap-1.5">
                            Shop Now
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
} 