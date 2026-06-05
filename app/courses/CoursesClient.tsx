'use client';
import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SlidersHorizontal, Grid3X3, List, X, ChevronDown, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CourseCard } from '@/components/CourseCard';
import { SearchBar } from '@/components/SearchBar';
import { Badge } from '@/components/ui/badge';
import { enrichedCourses } from '@/lib/data';
import { categories } from '@/lib/data/categories';
import { providers } from '@/lib/data/providers';
import { filterCourses, paginateResults, deliveryModeLabel } from '@/lib/utils';
import type { SearchFilters, DeliveryMode } from '@/lib/types';
import { cn } from '@/lib/utils';

const PAGE_SIZE = 12;

export function CoursesClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState<SearchFilters>({
    query: searchParams.get('q') ?? '',
    categoryId: searchParams.get('category') ?? '',
    deliveryMode: [],
    fundingTypes: [],
    sortBy: 'relevance',
    minPrice: undefined,
    maxPrice: undefined,
  });

  const [priceRange, setPriceRange] = useState([0, 10000]);

  const filtered = useMemo(() => {
    return filterCourses(enrichedCourses, {
      ...filters,
      minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
      maxPrice: priceRange[1] < 10000 ? priceRange[1] : undefined,
    });
  }, [filters, priceRange]);

  const paginated = useMemo(() => paginateResults(filtered, page, PAGE_SIZE), [filtered, page]);

  const activeFilterCount = [
    filters.query,
    filters.categoryId,
    (filters.deliveryMode?.length ?? 0) > 0,
    (filters.fundingTypes?.length ?? 0) > 0,
    priceRange[0] > 0 || priceRange[1] < 10000,
  ].filter(Boolean).length;

  const clearFilters = () => {
    setFilters({ query: '', categoryId: '', deliveryMode: [], fundingTypes: [], sortBy: 'relevance' });
    setPriceRange([0, 10000]);
    setPage(1);
  };

  const toggleDeliveryMode = (mode: DeliveryMode) => {
    setFilters(prev => ({
      ...prev,
      deliveryMode: prev.deliveryMode?.includes(mode)
        ? prev.deliveryMode.filter(m => m !== mode)
        : [...(prev.deliveryMode ?? []), mode],
    }));
    setPage(1);
  };

  const toggleFunding = (ft: string) => {
    const fundingType = ft as any; // Cast safely for state
    setFilters(prev => ({
      ...prev,
      fundingTypes: prev.fundingTypes?.includes(fundingType)
        ? prev.fundingTypes.filter(f => f !== fundingType)
        : [...(prev.fundingTypes ?? []), fundingType],
    }));
    setPage(1);
  };

  const deliveryModes: DeliveryMode[] = ['classroom', 'virtual', 'hybrid', 'self-paced'];
  const fundingOptions = [
    { id: 'skillsfuture', label: 'SkillsFuture Eligible' },
    { id: 'government', label: 'Government Funded' },
    { id: 'corporate', label: 'Corporate Sponsored' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Browse Training Courses</h1>
          <SearchBar
            defaultQuery={filters.query}
            defaultCategory={filters.categoryId}
            variant="compact"
            className="max-w-2xl"
          />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* ===== FILTER SIDEBAR ===== */}
          <aside className={cn(
            'w-72 flex-shrink-0',
            'hidden lg:block'
          )}>
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 sticky top-20">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-semibold text-gray-900 dark:text-white">Filters</h2>
                {activeFilterCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-brand-600 hover:underline flex items-center gap-1"
                  >
                    <X className="h-3 w-3" /> Clear all
                  </button>
                )}
              </div>

              {/* Category */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Category</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      checked={!filters.categoryId}
                      onChange={() => { setFilters(p => ({...p, categoryId: ''})); setPage(1); }}
                      className="text-brand-600"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">All Categories</span>
                  </label>
                  {categories.map((cat) => (
                    <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={filters.categoryId === cat.id}
                        onChange={() => { setFilters(p => ({...p, categoryId: cat.id})); setPage(1); }}
                        className="text-brand-600"
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-400 flex-1">{cat.name}</span>
                      <span className="text-xs text-gray-400">{cat.count}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Delivery Mode */}
              <div className="mb-6 border-t border-gray-100 dark:border-gray-800 pt-5">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Training Mode</h3>
                <div className="space-y-2">
                  {deliveryModes.map((mode) => (
                    <label key={mode} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.deliveryMode?.includes(mode) ?? false}
                        onChange={() => toggleDeliveryMode(mode)}
                        className="rounded text-brand-600"
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{deliveryModeLabel(mode)}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6 border-t border-gray-100 dark:border-gray-800 pt-5">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Price Range (SGD)</h3>
                <div className="flex gap-2 items-center">
                  <input
                    type="number"
                    placeholder="Min"
                    value={priceRange[0] || ''}
                    onChange={(e) => setPriceRange([Number(e.target.value) || 0, priceRange[1]])}
                    className="w-full p-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 dark:text-white"
                  />
                  <span className="text-gray-400 text-sm">–</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={priceRange[1] < 10000 ? priceRange[1] : ''}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value) || 10000])}
                    className="w-full p-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 dark:text-white"
                  />
                </div>
              </div>

              {/* Funding */}
              <div className="border-t border-gray-100 dark:border-gray-800 pt-5">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Funding Eligibility</h3>
                <div className="space-y-2">
                  {fundingOptions.map((opt) => (
                    <label key={opt.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={(filters.fundingTypes as string[] ?? []).includes(opt.id)}
                        onChange={() => toggleFunding(opt.id)}
                        className="rounded text-brand-600"
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* ===== MAIN CONTENT ===== */}
          <div className="flex-1 min-w-0">
            {/* Sort & View Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">
                  <strong className="text-gray-900 dark:text-white">{paginated.total}</strong> courses found
                </span>

                {/* Active filter chips */}
                {filters.categoryId && (
                  <button
                    onClick={() => { setFilters(p => ({...p, categoryId: ''})); setPage(1); }}
                    className="inline-flex items-center gap-1 text-xs bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800 rounded-full px-2.5 py-1 hover:bg-brand-100 transition-colors"
                  >
                    {categories.find(c => c.id === filters.categoryId)?.name}
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                {/* Mobile filter toggle */}
                <button
                  className="lg:hidden flex items-center gap-2 text-sm font-medium border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2"
                  onClick={() => setFilterOpen(!filterOpen)}
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="bg-brand-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                {/* Sort */}
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters(p => ({...p, sortBy: e.target.value as SearchFilters['sortBy']}))}
                  className="text-sm border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                >
                  <option value="relevance">Relevance</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="popular">Most Popular</option>
                  <option value="newest">Newest</option>
                </select>

                {/* View toggle */}
                <div className="hidden md:flex items-center border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={cn(
                      'p-2 transition-colors',
                      viewMode === 'grid' ? 'bg-brand-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-500 hover:bg-gray-50'
                    )}
                    title="Grid view"
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={cn(
                      'p-2 transition-colors',
                      viewMode === 'list' ? 'bg-brand-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-500 hover:bg-gray-50'
                    )}
                    title="List view"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Course grid */}
            {paginated.data.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No courses found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your filters or search terms</p>
                <Button onClick={clearFilters}>Clear all filters</Button>
              </div>
            ) : (
              <>
                <div className={cn(
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
                    : 'flex flex-col gap-4'
                )}>
                  {paginated.data.map((course) => (
                    <CourseCard key={course.id} course={course} compact={viewMode === 'list'} />
                  ))}
                </div>

                {/* Pagination */}
                {paginated.totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-10">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                    >
                      Previous
                    </Button>

                    {Array.from({ length: paginated.totalPages }, (_, i) => i + 1)
                      .filter(p => p === 1 || p === paginated.totalPages || Math.abs(p - page) <= 1)
                      .map((p, i, arr) => (
                        <>
                          {i > 0 && arr[i - 1] !== p - 1 && (
                            <span key={`ellipsis-${p}`} className="text-gray-400 px-1">...</span>
                          )}
                          <button
                            key={p}
                            onClick={() => setPage(p)}
                            className={cn(
                              'h-9 w-9 rounded-lg text-sm font-medium transition-colors',
                              page === p
                                ? 'bg-brand-600 text-white'
                                : 'border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50'
                            )}
                          >
                            {p}
                          </button>
                        </>
                      ))
                    }

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage(p => Math.min(paginated.totalPages, p + 1))}
                      disabled={page === paginated.totalPages}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
