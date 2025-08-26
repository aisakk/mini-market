import Link from 'next/link';
import { ShoppingBag, ArrowRight, Package, Search, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <ShoppingBag className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">Mini Market</h1>
            </div>
            <Link href="/products">
              <Button>
                Ver Productos
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Bienvenido a Mini Market
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
            Descubre nuestra selección de productos de alta calidad. Desde equipamiento deportivo 
            hasta accesorios esenciales, encuentra todo lo que necesitas en un solo lugar.
          </p>

          <div className="flex justify-center gap-4 mb-16">
            <Link href="/products">
              <Button size="lg" className="text-lg px-8 py-4">
                Explorar Productos
                <Package className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4">
              Más Información
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <Package className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Amplio Catálogo</h3>
              <p className="text-gray-600">
                Encuentra productos de diferentes categorías con filtros avanzados y búsqueda inteligente.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <Search className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Búsqueda Fácil</h3>
              <p className="text-gray-600">
                Sistema de filtros intuitivo por precio, nombre, disponibilidad y categoría.
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <Heart className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Favoritos</h3>
              <p className="text-gray-600">
                Guarda tus productos preferidos y accede a ellos fácilmente cuando quieras.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}