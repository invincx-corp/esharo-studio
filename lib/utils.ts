import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price);
}

export function getDiscountedPrice(price: number, discount: number): number {
  return price - (price * (discount / 100));
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export function generateSKU(category: string, id: string): string {
  const categoryPrefix = category === 'hoodies' ? 'VH' : 'VC';
  return `${categoryPrefix}-${id}`;
}

export const seasons = [
  {
    name: 'Spring',
    value: 'spring',
    description: 'Lightweight, breathable style perfect for cool mornings and warm afternoons.',
    textColor: 'text-green-700',
    bgColor: 'bg-green-50',
  },
  {
    name: 'Summer',
    value: 'summer',
    description: 'Made with our coolest, lightest fabrics for hot summer days and nights.',
    textColor: 'text-amber-700',
    bgColor: 'bg-amber-50',
  },
  {
    name: 'Fall',
    value: 'fall',
    description: 'Cozy, layerable pieces perfect for the transitional autumn weather.',
    textColor: 'text-orange-700',
    bgColor: 'bg-orange-50',
  },
  {
    name: 'Winter',
    value: 'winter',
    description: 'Warm, insulating garments designed to keep you comfortable in cold weather.',
    textColor: 'text-blue-700',
    bgColor: 'bg-blue-50',
  },
];

export function getSeasonColorClass(season: string): string {
  switch (season) {
    case 'spring':
      return 'bg-green-100 text-green-800';
    case 'summer':
      return 'bg-amber-100 text-amber-800';
    case 'fall':
      return 'bg-orange-100 text-orange-800';
    case 'winter':
      return 'bg-blue-100 text-blue-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

// Orders localStorage utilities
export function saveOrder(order: any) {
  if (typeof window === 'undefined') return;
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));
}

export function getOrders() {
  if (typeof window === 'undefined') return [];
  return JSON.parse(localStorage.getItem('orders') || '[]');
}

// Address localStorage utilities
export function getAddresses() {
  if (typeof window === 'undefined') return [];
  return JSON.parse(localStorage.getItem('addresses') || '[]');
}

export function saveAddress(address: any) {
  if (typeof window === 'undefined') return;
  const addresses = JSON.parse(localStorage.getItem('addresses') || '[]');
  addresses.push(address);
  localStorage.setItem('addresses', JSON.stringify(addresses));
}

export function updateAddress(id: string, updated: any) {
  if (typeof window === 'undefined') return;
  let addresses = JSON.parse(localStorage.getItem('addresses') || '[]');
  addresses = addresses.map((addr: any) => addr.id === id ? { ...addr, ...updated } : addr);
  localStorage.setItem('addresses', JSON.stringify(addresses));
}

export function deleteAddress(id: string) {
  if (typeof window === 'undefined') return;
  let addresses = JSON.parse(localStorage.getItem('addresses') || '[]');
  addresses = addresses.filter((addr: any) => addr.id !== id);
  localStorage.setItem('addresses', JSON.stringify(addresses));
}

// Review localStorage utilities
export function saveReview(productId: string, review: any) {
  if (typeof window === 'undefined') return;
  const allReviews = JSON.parse(localStorage.getItem('reviews') || '{}');
  if (!allReviews[productId]) allReviews[productId] = [];
  allReviews[productId].push(review);
  localStorage.setItem('reviews', JSON.stringify(allReviews));
}

export function getReviewsForProduct(productId: string) {
  if (typeof window === 'undefined') return [];
  const allReviews = JSON.parse(localStorage.getItem('reviews') || '{}');
  return allReviews[productId] || [];
}