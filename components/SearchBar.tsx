'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { categories } from '@/lib/data/categories';

interface SearchBarProps {
  defaultQuery?: string;
  defaultCategory?: string;
  variant?: 'hero' | 'compact';
  className?: string;
}

export function SearchBar({ defaultQuery = '', defaultCategory = '', variant = 'hero', className }: SearchBarProps) {
  const [query, setQuery] = useState(defaultQuery);
  const [category, setCategory] = useState(defaultCategory);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (category) params.set('category', category);
    router.push(`/courses?${params.toString()}`);
  };

  if (variant === 'hero') {
    return (
      <form
        onSubmit={handleSearch}
        className={cn(
          'flex flex-col md:flex-row bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700',
          className
        )}
      >
        {/* Category */}
        <div className="relative flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-700 min-w-[180px]">
          <ChevronDown className="absolute left-4 h-4 w-4 text-gray-400 pointer-events-none z-10" />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full pl-6 pr-2 bg-transparent text-sm text-gray-700 dark:text-gray-200 focus:outline-none appearance-none cursor-pointer"
            id="search-category"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        {/* Search input */}
        <div className="flex-1 flex items-center px-4 py-3">
          <Search className="h-5 w-5 text-gray-400 flex-shrink-0 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for courses, skills, providers..."
            className="flex-1 bg-transparent text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none"
            id="search-query"
          />
        </div>

        {/* Location placeholder */}
        <div className="hidden md:flex items-center px-4 py-3 border-l border-gray-100 dark:border-gray-700 text-sm text-gray-500">
          <MapPin className="h-4 w-4 mr-2 text-gray-400" />
          Singapore
        </div>

        {/* CTA */}
        <button
          type="submit"
          className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-8 py-4 transition-colors flex items-center justify-center gap-2 text-sm"
          id="search-submit"
        >
          <Search className="h-4 w-4" />
          Search
        </button>
      </form>
    );
  }

  // Compact variant
  return (
    <form onSubmit={handleSearch} className={cn('flex gap-2', className)}>
      <div className="flex-1 flex items-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3">
        <Search className="h-4 w-4 text-gray-400 mr-2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search courses..."
          className="flex-1 py-2 bg-transparent text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none"
        />
      </div>
      <Button type="submit" size="sm">Search</Button>
    </form>
  );
}
