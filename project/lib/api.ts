const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3001';

export interface Product {
  id: string;
  name: string;
  price: number;
  isAvailable: boolean;
  category: string;
  image: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  page: number;
  totalPages: number;
}

export interface ProductsQueryParams {
  search?: string;
  sort?: 'price' | 'name';
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
  available?: boolean;
}

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function fetchApi<T>(endpoint: string): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    
    if (!response.ok) {
      throw new ApiError(response.status, `HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    
    console.error('API fetch error:', error);
    throw new Error('Failed to fetch data from API');
  }
}

export const api = {
  products: {
    list: async (params?: ProductsQueryParams): Promise<ProductsResponse> => {
      const searchParams = new URLSearchParams();
      
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            searchParams.append(key, value.toString());
          }
        });
      }
      
      const queryString = searchParams.toString();
      const endpoint = `/api/products${queryString ? `?${queryString}` : ''}`;
      
      return fetchApi<ProductsResponse>(endpoint);
    },
    
    getById: async (id: string): Promise<Product> => {
      return fetchApi<Product>(`/api/products/${id}`);
    },
    
    getCheapest: async (top: number = 3): Promise<{ products: Product[]; total: number }> => {
      return fetchApi<{ products: Product[]; total: number }>(`/api/products/cheapest?top=${top}`);
    }
  }
};