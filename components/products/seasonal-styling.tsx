import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { seasons } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface SeasonalStylingProps {
  productId: string;
}

// Map of season-specific styling images
const seasonalStylingImages: Record<string, Record<string, string>> = {
  'essential-hoodie': {
    spring: 'https://images.pexels.com/photos/6311662/pexels-photo-6311662.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    summer: 'https://images.pexels.com/photos/6311596/pexels-photo-6311596.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    fall: 'https://images.pexels.com/photos/6311599/pexels-photo-6311599.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    winter: 'https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  'khadi-signature-hoodie': {
    spring: 'https://images.pexels.com/photos/5384423/pexels-photo-5384423.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    summer: 'https://images.pexels.com/photos/5384445/pexels-photo-5384445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    fall: 'https://images.pexels.com/photos/6646967/pexels-photo-6646967.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    winter: 'https://images.pexels.com/photos/6647272/pexels-photo-6647272.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  'adaptive-cargo-pants': {
    spring: 'https://images.pexels.com/photos/7691103/pexels-photo-7691103.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    summer: 'https://images.pexels.com/photos/6775242/pexels-photo-6775242.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    fall: 'https://images.pexels.com/photos/6775268/pexels-photo-6775268.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    winter: 'https://images.pexels.com/photos/6775262/pexels-photo-6775262.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  'default': {
    spring: 'https://images.pexels.com/photos/5384423/pexels-photo-5384423.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    summer: 'https://images.pexels.com/photos/6311666/pexels-photo-6311666.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    fall: 'https://images.pexels.com/photos/6775268/pexels-photo-6775268.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    winter: 'https://images.pexels.com/photos/6311672/pexels-photo-6311672.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  }
};

// Styling tips for each season
const seasonalTips: Record<string, string[]> = {
  spring: [
    'Layer over a light t-shirt for cool mornings',
    'Roll up sleeves as the day warms up',
    'Pair with lightweight bottoms for transitional weather',
    'Ideal for outdoor activities with changing temperatures'
  ],
  summer: [
    'Perfect for cool summer evenings or air-conditioned environments',
    'Natural fabric helps wick away moisture on humid days',
    'Roll up cuffs for added ventilation',
    'Lightweight enough to carry for unexpected temperature drops'
  ],
  fall: [
    'Layer under a light jacket for extra warmth',
    'Perfect weight for variable autumn temperatures',
    'Pairs well with scarves and other light accessories',
    'Adjust layers throughout the day as temperatures fluctuate'
  ],
  winter: [
    'Use as a mid-layer under heavier coats',
    'Add thermal layers underneath for extreme cold',
    'Provides excellent insulation without bulk',
    'Perfect for indoor environments during winter'
  ]
};

export default function SeasonalStyling({ productId }: SeasonalStylingProps) {
  const productImages = seasonalStylingImages[productId] || seasonalStylingImages.default;

  return (
    <section className="mt-8 sm:mt-16 md:mt-24 bg-white p-3.5 xs:p-5 sm:p-8 rounded-xl sm:rounded-lg border-3 sm:border-4 border-black shadow-[4px_4px_0_0_#000] sm:shadow-[8px_8px_0_0_#000]">
      <div className="mb-4 sm:mb-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-playfair font-bold">Seasonal Styling</h2>
        <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-muted-foreground">
          See how this item adapts to different seasons while maintaining comfort and style.
        </p>
      </div>
      
      <Tabs defaultValue="spring">
        <TabsList className="grid grid-cols-2 xs:grid-cols-4 h-auto gap-1 mb-4 sm:mb-8 bg-gray-100 p-1 rounded-lg">
          {seasons.map((season) => (
            <TabsTrigger 
              key={season.value} 
              value={season.value}
              className={`text-xs sm:text-sm py-1.5 font-bold data-[state=active]:bg-[#FFD93D] data-[state=active]:text-black ${season.textColor}`}
            >
              {season.name}
            </TabsTrigger>
          ))}
        </TabsList>
        
        {seasons.map((season) => (
          <TabsContent key={season.value} value={season.value}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
              <div className="relative aspect-square rounded-lg overflow-hidden border-2 border-black">
                <Image
                  src={productImages[season.value]}
                  alt={`${season.name} styling`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-2.5 sm:top-4 left-2.5 sm:left-4">
                  <Badge className="bg-primary text-black text-xs">
                    {season.name}
                  </Badge>
                </div>
              </div>
              
              <div className="flex flex-col justify-center">
                <div className="p-3.5 sm:p-6 rounded-lg bg-white">
                  <h3 className="text-lg sm:text-xl font-playfair font-semibold mb-2 sm:mb-4 text-black">
                    {season.name} Styling Tips
                  </h3>
                  
                  <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                    {seasonalTips[season.value].map((tip, index) => (
                      <li key={index} className="flex items-start">
                        <span className="inline-block w-1.5 h-1.5 rounded-full mt-1.5 mr-2 bg-primary flex-shrink-0" />
                        <span className="text-black leading-relaxed">{tip}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <p className="mt-3 sm:mt-4 italic text-xs sm:text-sm text-black">
                    "{season.description}"
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
