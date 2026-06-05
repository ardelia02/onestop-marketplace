'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search, AlertTriangle, Eye, Edit, Archive, Trash2,
  Star, BadgeCheck, PlusCircle, ChevronLeft, ChevronRight,
  Filter,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { enrichedCourses } from '@/lib/data';
import { categories } from '@/lib/data/categories';
import { formatCurrency, cn } from '@/lib/utils';

const PAGE_SIZE = 15;
type FilterTab = 'all' | 'active' | 'pending' | 'archived';

const deliveryModeColors: Record<string, string> = {
  classroom: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400',
  virtual: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400',
  hybrid: 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400',
  'self-paced': 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400',
};

const deliveryModeLabels: Record<string, string> = {
  classroom: 'Classroom',
  virtual: 'Virtual',
  hybrid: 'Hybrid',
  'self-paced': 'Self-Paced',
};

// Augment with mock status
const augmented = enrichedCourses.map((c, i) => ({
  ...c,
  adminStatus: i % 9 === 0 ? 'pending' : i % 15 === 0 ? 'archived' : 'active',
}));

export default function AdminCoursesPage() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [tab, setTab] = useState<FilterTab>('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return augmented.filter(c => {
      const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
        (c.provider?.name ?? '').toLowerCase().includes(search.toLowerCase());
      const matchCategory = !categoryFilter || c.categoryId === categoryFilter;
      const matchTab = tab === 'all' || c.adminStatus === tab;
      return matchSearch && matchCategory && matchTab;
    });
  }, [search, categoryFilter, tab]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const counts = {
    all: augmented.length,
    active: augmented.filter(c => c.adminStatus === 'active').length,
    pending: augmented.filter(c => c.adminStatus === 'pending').length,
    archived: augmented.filter(c => c.adminStatus === 'archived').length,
  };

  const statusBadge = (status: string) => {
    if (status === 'active') return 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400';
    if (status === 'pending') return 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400';
    return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Warning banner */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border-b border-amber-200 dark:border-amber-800 px-4 py-2.5">
        <div className="container mx-auto flex items-center gap-2 text-sm text-amber-800 dark:text-amber-300">
          <AlertTriangle className="h-4 w-4 flex-shrink-0" />
          <span><strong>Admin Portal</strong> — Internal Access Only.</span>
        </div>
      </div>

      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <nav className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                <Link href="/admin" className="hover:text-brand-600">Admin</Link>
                <span>›</span>
                <span className="text-gray-700 dark:text-gray-300">Courses</span>
              </nav>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Courses</h1>
              <p className="text-sm text-gray-500 mt-0.5">{augmented.length} courses listed on the marketplace</p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/partner/courses/new">
                <Button variant="default" size="sm" className="gap-2">
                  <PlusCircle className="h-4 w-4" /> Add Course
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search + filters */}
        <div className="flex flex-wrap gap-3 mb-5">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              id="admin-course-search"
              type="text"
              placeholder="Search courses or providers..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <select
              id="admin-course-category-filter"
              value={categoryFilter}
              onChange={e => { setCategoryFilter(e.target.value); setPage(1); }}
              className="pl-9 pr-8 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 appearance-none"
            >
              <option value="">All Categories</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-1 gap-1">
            {(['all', 'active', 'pending', 'archived'] as FilterTab[]).map(t => (
              <button
                key={t}
                onClick={() => { setTab(t); setPage(1); }}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-sm font-medium transition-all capitalize',
                  tab === t ? 'bg-brand-600 text-white' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                )}
              >
                {t} <span className="ml-1 text-xs opacity-70">({counts[t]})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-5">Course</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">Provider</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">Category</th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">Price</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">Mode</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">Status</th>
                  <th className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">Featured</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                {paginated.map((course) => (
                  <tr key={course.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-12 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-lg flex items-center justify-center flex-shrink-0 text-lg">
                          {categories.find(c => c.id === course.categoryId)?.icon ?? '📚'}
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-gray-900 dark:text-white text-xs leading-tight line-clamp-2 max-w-[180px]">
                            {course.title}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-xs text-gray-600 dark:text-gray-400 whitespace-nowrap">
                        {course.provider?.name ?? '—'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-xs text-gray-500 capitalize">
                        {categories.find(c => c.id === course.categoryId)?.name ?? '—'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="font-semibold text-gray-900 dark:text-white text-xs">
                        {course.price === 0 ? 'Free' : formatCurrency(course.price, course.currency)}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', deliveryModeColors[course.deliveryMode])}>
                        {deliveryModeLabels[course.deliveryMode]}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize', statusBadge(course.adminStatus))}>
                        {course.adminStatus}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <Star className={cn('h-4 w-4 mx-auto', course.isFeatured ? 'text-amber-400 fill-current' : 'text-gray-200 dark:text-gray-700')} />
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-1">
                        <Link href={`/courses/${course.slug}`}>
                          <button className="p-1.5 text-gray-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/20 rounded-lg transition-colors" title="View">
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                        </Link>
                        <button className="p-1.5 text-gray-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/20 rounded-lg transition-colors" title="Edit">
                          <Edit className="h-3.5 w-3.5" />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-lg transition-colors" title="Archive">
                          <Archive className="h-3.5 w-3.5" />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="Remove">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100 dark:border-gray-800">
              <span className="text-sm text-gray-500">
                Showing {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-400 hover:text-gray-600 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{page} / {totalPages}</span>
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-400 hover:text-gray-600 disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
