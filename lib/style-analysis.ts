import { Product } from "./data";

export interface StyleAnalysis {
  styleType: string;
  confidence: number;
  keyFeatures: string[];
  colorPalette: string[];
  occasions: string[];
}

export interface StylePreferences {
  preferredColors: string[];
  preferredStyles: string[];
  bodyType: string;
  occasions: string[];
}

// Style type definitions
const styleTypes = {
  "Urban Minimalist": {
    keyFeatures: [
      "Clean lines and structured silhouette",
      "Versatile for multiple occasions",
      "Premium fabric quality",
      "Modern utility details"
    ],
    colorPalette: ["#2C3E50", "#414535", "#7D7463", "#000000"],
    occasions: ["Casual", "Street Style", "Weekend", "Urban"]
  },
  "Classic Elegant": {
    keyFeatures: [
      "Timeless design elements",
      "Sophisticated tailoring",
      "Premium materials",
      "Refined details"
    ],
    colorPalette: ["#2C3E50", "#34495E", "#7F8C8D", "#000000"],
    occasions: ["Formal", "Business", "Evening", "Special Occasions"]
  },
  "Street Style": {
    keyFeatures: [
      "Bold design elements",
      "Urban aesthetics",
      "Comfortable fit",
      "Trendy details"
    ],
    colorPalette: ["#2C3E50", "#E74C3C", "#F1C40F", "#000000"],
    occasions: ["Street", "Casual", "Urban", "Weekend"]
  }
};

// Analyze product style
export function analyzeProductStyle(product: Product): StyleAnalysis {
  // Determine style type based on product attributes
  let styleType = "Urban Minimalist";
  let confidence = 85;

  // Adjust style type based on product name and description
  if (product.name.toLowerCase().includes("classic") || 
      product.name.toLowerCase().includes("elegant")) {
    styleType = "Classic Elegant";
    confidence = 90;
  } else if (product.name.toLowerCase().includes("street") || 
             product.name.toLowerCase().includes("urban")) {
    styleType = "Street Style";
    confidence = 88;
  }

  // Get style details
  const styleDetails = styleTypes[styleType as keyof typeof styleTypes];

  return {
    styleType,
    confidence,
    keyFeatures: styleDetails.keyFeatures,
    colorPalette: styleDetails.colorPalette,
    occasions: styleDetails.occasions
  };
}

// Get style recommendations based on preferences
export function getStyleRecommendations(
  preferences: StylePreferences,
  products: Product[]
): Product[] {
  return products
    .filter(product => {
      // Match based on color preferences
      const colorMatch = preferences.preferredColors.some(color =>
        product.colors.includes(color)
      );

      // Match based on style preferences
      const styleMatch = preferences.preferredStyles.some(style =>
        product.name.toLowerCase().includes(style.toLowerCase())
      );

      // Match based on occasions
      const occasionMatch = preferences.occasions.some(occasion =>
        product.seasons.includes(occasion.toLowerCase())
      );

      return colorMatch || styleMatch || occasionMatch;
    })
    .sort((a, b) => {
      // Sort by relevance score
      const scoreA = calculateRelevanceScore(a, preferences);
      const scoreB = calculateRelevanceScore(b, preferences);
      return scoreB - scoreA;
    });
}

// Calculate relevance score for a product
function calculateRelevanceScore(product: Product, preferences: StylePreferences): number {
  let score = 0;

  // Color matching
  const colorMatches = product.colors.filter(color =>
    preferences.preferredColors.includes(color)
  ).length;
  score += colorMatches * 2;

  // Style matching
  const styleMatches = preferences.preferredStyles.filter(style =>
    product.name.toLowerCase().includes(style.toLowerCase())
  ).length;
  score += styleMatches * 3;

  // Occasion matching
  const occasionMatches = preferences.occasions.filter(occasion =>
    product.seasons.includes(occasion.toLowerCase())
  ).length;
  score += occasionMatches * 2;

  return score;
}

// Get style inspiration based on product
export function getStyleInspiration(product: Product): {
  outfitIdeas: string[];
  stylingTips: string[];
} {
  const styleType = analyzeProductStyle(product).styleType;
  
  const inspirationMap = {
    "Urban Minimalist": {
      outfitIdeas: [
        "Pair with a crisp white shirt for a clean look",
        "Layer with a minimalist jacket",
        "Complete with minimalist sneakers",
        "Accessorize with simple jewelry"
      ],
      stylingTips: [
        "Keep the look clean and uncluttered",
        "Focus on quality over quantity",
        "Choose neutral accessories",
        "Maintain a monochromatic palette"
      ]
    },
    "Classic Elegant": {
      outfitIdeas: [
        "Pair with a tailored blazer",
        "Complete with leather loafers",
        "Add a silk pocket square",
        "Layer with a cashmere sweater"
      ],
      stylingTips: [
        "Pay attention to fit and tailoring",
        "Invest in quality accessories",
        "Keep the look sophisticated",
        "Choose timeless pieces"
      ]
    },
    "Street Style": {
      outfitIdeas: [
        "Pair with a graphic tee",
        "Layer with a bomber jacket",
        "Complete with high-top sneakers",
        "Add statement accessories"
      ],
      stylingTips: [
        "Mix high and low fashion",
        "Don't be afraid to experiment",
        "Add personal touches",
        "Keep it comfortable"
      ]
    }
  };

  return inspirationMap[styleType as keyof typeof inspirationMap];
} 