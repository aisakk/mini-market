'use client';

import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ProductsQueryParams } from '@/lib/api';

interface ProductFiltersProps {
  onFiltersChange: (filters: ProductsQueryParams) => void;
  loading?: boolean;
}

export function ProductFilters({ onFiltersChange, loading }: ProductFiltersProps) {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'price' | 'name'>('name');
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [available, setAvailable] = useState<string>('all');

  const handleFiltersChange = () => {
    const filters: ProductsQueryParams = {
      search: search.trim() || undefined,
      sort,
      order,
      available: available === 'all' ? undefined : available === 'true',
      page: 1
    };
    
    onFiltersChange(filters);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleFiltersChange();
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="h-5 w-5 text-gray-500" />
        <h2 className="text-lg font-semibold text-gray-900">Filtros</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Buscar productos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
            disabled={loading}
          />
        </form>

        {/* Sort by */}
        <Select value={sort} onValueChange={(value: 'price' | 'name') => setSort(value)} disabled={loading}>
          <SelectTrigger>
            <SelectValue placeholder="Ordenar por" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Nombre</SelectItem>
            <SelectItem value="price">Precio</SelectItem>
          </SelectContent>
        </Select>

        {/* Order */}
        <Select value={order} onValueChange={(value: 'asc' | 'desc') => setOrder(value)} disabled={loading}>
          <SelectTrigger>
            <SelectValue placeholder="Orden" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="asc">Ascendente</SelectItem>
            <SelectItem value="desc">Descendente</SelectItem>
          </SelectContent>
        </Select>

        {/* Availability */}
        <Select value={available} onValueChange={setAvailable} disabled={loading}>
          <SelectTrigger>
            <SelectValue placeholder="Disponibilidad" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="true">En stock</SelectItem>
            <SelectItem value="false">Sin stock</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end mt-4">
        <Button onClick={handleFiltersChange} disabled={loading}>
          {loading ? 'Aplicando...' : 'Aplicar Filtros'}
        </Button>
      </div>
    </div>
  );
}