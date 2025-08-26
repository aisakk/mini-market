//'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, ShoppingBag, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { api, Product } from '@/lib/api';
import Link from 'next/link';
// import FavoriteButton from './FavoriteButton';
// If FavoriteButton exists elsewhere, update the path, e.g.:
import FavoriteButton from './FavoriteButton';



export async function generateStaticParams() {
  const products = await api.products.list({ limit: 100 }); // Ajusta el límite según tu cantidad de productos
  return products.products.map((product: { id: string }) => ({
    id: product.id,
  }));
}


interface ProductDetailPageProps {
  params: { id: string };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  let product: Product | null = null;
  let error: string | null = null;

  try {
    product = await api.products.getById(params.id);
  } catch (err) {
    error = 'Error al cargar el producto';
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-semibold text-gray-900 mb-2">
            {error || 'Producto no encontrado'}
          </h1>
          <Link href="/products">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver a productos
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/products">
                <Button
                  variant="ghost"
                  size="sm"
                  className="mr-4"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Volver
                </Button>
              </Link>
              <ShoppingBag className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">Mini Market</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Product Detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="relative aspect-square max-w-lg mx-auto">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover rounded-lg"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-center">
              <div className="mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 capitalize mb-4">
                  {product.category}
                </span>
                
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {product.name}
                </h1>

                <div className="flex items-center justify-between mb-6">
                  <p className="text-3xl font-bold text-blue-600">
                    ${product.price.toFixed(2)}
                  </p>
                  
                  <span
                    className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
                      product.isAvailable
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {product.isAvailable ? '✓ En stock' : '✗ Sin stock'}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <FavoriteButton productId={product.id} />

                <Button
                  disabled={!product.isAvailable}
                  size="lg"
                  className="flex-1"
                >
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  {product.isAvailable ? 'Agregar al carrito' : 'No disponible'}
                </Button>
              </div>

              {/* Product Details */}
              <div className="mt-8 border-t pt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Detalles del producto</h3>
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">ID del producto</dt>
                    <dd className="text-sm text-gray-900">{product.id}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Categoría</dt>
                    <dd className="text-sm text-gray-900 capitalize">{product.category}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Precio</dt>
                    <dd className="text-sm text-gray-900">${product.price.toFixed(2)}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Disponibilidad</dt>
                    <dd className="text-sm text-gray-900">
                      {product.isAvailable ? 'Disponible' : 'No disponible'}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}