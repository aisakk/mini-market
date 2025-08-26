import { Router, Request, Response } from 'express';
import { Product, ProductsQueryParams, ProductsResponse } from './types';
import { filterProducts, sortProducts, getTopCheapestAvailable } from './utils/algorithms';
import productsData from './data/products.json';

const router = Router();
const products: Product[] = productsData as Product[];

// GET /api/products
router.get('/', (req: Request, res: Response) => {
  try {
    const {
      search,
      sort = 'name',
      order = 'asc',
      page = 1,
      limit = 10,
      available
    } = req.query as unknown as ProductsQueryParams;

    // Filtrar productos
    let filteredProducts = filterProducts(products, {
      search: search as string,
      available: available !== undefined ? available === 'true' : undefined
    });

    // Ordenar productos
    if (sort && (sort === 'price' || sort === 'name')) {
      filteredProducts = sortProducts(filteredProducts, sort, order as 'asc' | 'desc');
    }

    // Paginación
    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.max(1, Math.min(50, Number(limit)));
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
    const totalPages = Math.ceil(filteredProducts.length / limitNum);

    const response: ProductsResponse = {
      products: paginatedProducts,
      total: filteredProducts.length,
      page: pageNum,
      totalPages
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/products/cheapest
router.get('/cheapest', (req: Request, res: Response) => {
  try {
    const { top = 3 } = req.query;
    const cheapestProducts = getTopCheapestAvailable(products, Number(top));
    
    res.json({
      products: cheapestProducts,
      total: cheapestProducts.length
    });
  } catch (error) {
    console.error('Error fetching cheapest products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/products/:id
router.get('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = products.find(p => p.id === id);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;