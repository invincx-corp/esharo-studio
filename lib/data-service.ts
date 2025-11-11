// Data Service Abstraction for Orders, Reviews, Addresses, and Customizations
// Swap localStorage logic for real API calls as needed

// --- Orders ---
export function getOrders() {
  if (typeof window === 'undefined') return [];
  return JSON.parse(localStorage.getItem('orders') || '[]');
}

export function saveOrder(order: any) {
  if (typeof window === 'undefined') return;
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));
}

// --- Reviews ---
export function getReviewsForProduct(productId: string) {
  if (typeof window === 'undefined') return [];
  const allReviews = JSON.parse(localStorage.getItem('reviews') || '{}');
  return allReviews[productId] || [];
}

export function saveReview(productId: string, review: any) {
  if (typeof window === 'undefined') return;
  const allReviews = JSON.parse(localStorage.getItem('reviews') || '{}');
  if (!allReviews[productId]) allReviews[productId] = [];
  allReviews[productId].push(review);
  localStorage.setItem('reviews', JSON.stringify(allReviews));
}

// --- Addresses ---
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

// --- Customizations ---
export function getCustomizations() {
  if (typeof window === 'undefined') return [];
  return JSON.parse(localStorage.getItem('customizations') || '[]');
}

export function saveCustomization(customization: any) {
  if (typeof window === 'undefined') return;
  const customizations = JSON.parse(localStorage.getItem('customizations') || '[]');
  customizations.push(customization);
  localStorage.setItem('customizations', JSON.stringify(customizations));
} 