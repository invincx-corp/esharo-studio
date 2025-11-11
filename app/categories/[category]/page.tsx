import { notFound } from 'next/navigation';
import { getProductsByCategory } from '@/lib/data';
import CategoryPageClient from './category-page-client';

export function generateStaticParams() {
  return [
    { category: 'hoodies' },
    { category: 'cargos' },
    { category: 'all' }
  ];
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  if (params.category !== 'hoodies' && params.category !== 'cargos' && params.category !== 'all') {
    notFound();
  }
  
  // Get products based on category
  let products = params.category === 'all' 
    ? [...getProductsByCategory('hoodies'), ...getProductsByCategory('cargos')]
    : getProductsByCategory(params.category as 'hoodies' | 'cargos');
  
  const categoryTitle = params.category === 'cargos' ? 'Cargos' 
    : params.category.charAt(0).toUpperCase() + params.category.slice(1);
  
  const categoryDescriptions: { [key: string]: string } = {
    'hoodies': 'Our premium hoodies are designed for year-round comfort with breathable fabrics that adapt to every season.',
    'cargos': 'Discover our collection of premium cargo pants, crafted with attention to detail and designed for both style and functionality.'
  };

  return (
    <CategoryPageClient 
      categoryTitle={categoryTitle}
      categoryDescription={categoryDescriptions[params.category] || ''}
      category={params.category}
      products={products}
      allProducts={[...getProductsByCategory('hoodies'), ...getProductsByCategory('cargos')]}
    />
  );
}