import { notFound } from 'next/navigation';
import { getProductsByCategory, products as allProductsData } from '@/lib/data';
import CategoryPageClient from './category-page-client';

const validCategories = [
  'all',
  'cargos',
  'hoodies',
  'baggy-pants',
  'dungarees',
  'medieval-khadi',
  'medieval-shirts',
  'shirts',
  'jackets',
  'tank-tops'
];

export function generateStaticParams() {
  return validCategories.map((cat) => ({ category: cat }));
}

const categoryTitles: { [key: string]: string } = {
  'all': 'All Products',
  'cargos': 'Cargos',
  'hoodies': 'Summer Hoodies',
  'baggy-pants': 'Casual Baggy Khadi Pants',
  'dungarees': 'Dungarees',
  'medieval-khadi': 'Medieval Shirts',
  'medieval-shirts': 'Medieval Shirts',
  'shirts': 'Medieval Shirts',
  'jackets': 'Medieval Summer Jackets',
  'tank-tops': 'Medieval Style Tank Tops'
};

const categoryDescriptions: { [key: string]: string } = {
  'all': 'Explore the full Esharo seasonless collection — hoodies, cargos, medieval shirts, dungarees, and artisan khadi.',
  'cargos': 'Daywear and denim cargos tailored with authentic khadi, raw denim, and breathable cotton.',
  'hoodies': 'Casual summer hoodies: long-sleeved, short-sleeved, medieval prints, and lightweight denim.',
  'baggy-pants': 'Flowing, ultra-breathable casual baggy pants handwoven from premium Indian khadi.',
  'dungarees': 'Rugged medieval utility meets modern street comfort in khadi, denim, and pure breathable cotton.',
  'medieval-khadi': 'Side-buttoned shirts, medieval polo aesthetics, unique neck khadi shirts, K-drama fluid cuts, and graphic baggy tees.',
  'medieval-shirts': 'Side-buttoned shirts, medieval polo aesthetics, unique neck khadi shirts, K-drama fluid cuts, and graphic baggy tees.',
  'shirts': 'Side-buttoned shirts, medieval polo aesthetics, unique neck khadi shirts, K-drama fluid cuts, and graphic baggy tees.',
  'jackets': 'Lightweight summer haori and kimono jackets with architectural medieval draping.',
  'tank-tops': 'Medieval cut hooded and raw-edge summer tank tops crafted from breathable cotton khadi.'
};

export default function CategoryPage({ params }: { params: { category: string } }) {
  if (!validCategories.includes(params.category)) {
    notFound();
  }
  
  const products = getProductsByCategory(params.category);
  const categoryTitle = categoryTitles[params.category] || params.category.charAt(0).toUpperCase() + params.category.slice(1);
  const categoryDescription = categoryDescriptions[params.category] || 'Explore the Esharo collection.';

  return (
    <CategoryPageClient 
      categoryTitle={categoryTitle}
      categoryDescription={categoryDescription}
      category={params.category}
      products={products}
      allProducts={allProductsData}
    />
  );
}
