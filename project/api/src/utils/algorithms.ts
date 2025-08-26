import { Product } from '../types';

/**
 * Obtiene los N productos más baratos que están disponibles
 * @param products - Array de productos
 * @param top - Número de productos a devolver (default: 3)
 * @returns Array de productos más baratos disponibles
 */
export function getTopCheapestAvailable(products: Product[], top: number = 3): Product[] {
  return products
    .filter(product => product.isAvailable)
    .sort((a, b) => a.price - b.price)
    .slice(0, top);
}

/**
 * Filtra productos por criterios específicos
 */
export function filterProducts(
  products: Product[], 
  params: {
    search?: string;
    available?: boolean;
    category?: string;
  }
): Product[] {
  let filtered = [...products];

  if (params.search) {
    const searchLower = params.search.toLowerCase();
    filtered = filtered.filter(product => 
      product.name.toLowerCase().includes(searchLower) ||
      product.category.toLowerCase().includes(searchLower)
    );
  }

  if (params.available !== undefined) {
    filtered = filtered.filter(product => product.isAvailable === params.available);
  }

  if (params.category) {
    filtered = filtered.filter(product => product.category === params.category);
  }

  return filtered;
}

/**
 * Ordena productos según criterio especificado
 */
export function sortProducts(
  products: Product[], 
  sortBy: 'price' | 'name', 
  order: 'asc' | 'desc' = 'asc'
): Product[] {
  const sorted = [...products].sort((a, b) => {
    let comparison = 0;
    
    if (sortBy === 'price') {
      comparison = a.price - b.price;
    } else if (sortBy === 'name') {
      comparison = a.name.localeCompare(b.name);
    }
    
    return order === 'desc' ? -comparison : comparison;
  });
  
  return sorted;
}