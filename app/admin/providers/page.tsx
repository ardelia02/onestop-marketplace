'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search, AlertTriangle, CheckCircle2, XCircle,
  Edit, Ban, PlusCircle, BadgeCheck, Star, BookOpen,
  Building2, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { providers } from '@/lib/data/providers';
import { cn } from '@/lib/utils';

const PAGE_SIZE = 15;
type FilterTab = 'all' | 'approved' | 'pending' | 'disabled';

// Augment providers with mock status
const augmented = providers.map((p, i) => ({
  ...p,
  status: i % 7 === 0 ? 'pending' : i % 13 === 0 ? 'disabled' : 'approved',
}));

export default function AdminProvidersPage() {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<FilterTab>('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return augmented.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.categories.some(c => c.toLowerCase().includes(search.toLowerCase()));
      const matchTab = tab === 'all' || p.status === tab;
      return matchSearch && matchTab;
    });
  }, [search, tab]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const counts = {
    all: augmented.length,
    approved: augmented.filter(p => p.status === 'approved').length,
    pending: augmented.filter(p => p.status === 'pending').length,
    disabled: augmented.filter(p => p.status === 'disabled').length,
  };

  const statusBadge = (status: string) => {
    if (status === 'approved') return 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400';
    if (status === 'pending') return 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400';
    return 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400';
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
                <span className="text-gray-700 dark:text-gray-300">Providers</span>
              </nav>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Providers</h1>
              <p className="text-sm text-gray-500 mt-0.5">{augmented.length} training providers registered</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="default" size="sm" className="gap-2">
                <PlusCircle className="h-4 w-4" /> Add Provider
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search + filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-5">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              id="admin-provider-search"
              type="text"
              placeholder="Search providers..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          {/* Filter tabs */}
          <div className="flex items-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-1 gap-1">
            {(['all', 'approved', 'pending', 'disabled'] as FilterTab[]).map(t => (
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
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-5">Provider</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">Specialisms</th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">Courses</th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">Rating</th>
                  <th className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">SF</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">Status</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                {paginated.map((provider) => (
                  <tr key={provider.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 bg-gradient-to-br from-brand-100 to-blue-100 dark:from-brand-900/40 dark:to-blue-900/40 rounded-xl flex items-center justify-center flex-shrink-0 text-sm font-bold text-brand-600">
                          {provider.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white flex items-center gap-1.5">
                            {provider.name}
                            {provider.isVerified && <CheckCircle2 className="h-3.5 w-3.5 text-blue-500" />}
                          </div>
                          <div className="text-xs text-gray-400">{provider.country}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-wrap gap-1 max-w-[180px]">
                        {provider.specialisms.slice(0, 2).map(s => (
                          <span key={s} className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full px-2 py-0.5">
                            {s}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="font-semibold text-gray-900 dark:text-white">{provider.courseCount}</span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Star className="h-3.5 w-3.5 text-amber-400 fill-current" />
                        <span className="font-medium text-gray-900 dark:text-white">{provider.rating.toFixed(1)}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center">
                      {provider.isSkillsFutureApproved ? (
                        <span title="SkillsFuture Approved">
                          <BadgeCheck className="h-4 w-4 text-blue-500 mx-auto" />
                        </span>
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize', statusBadge(provider.status))}>
                        {provider.status}
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-1.5">
                        {provider.status === 'pending' && (
                          <button
                            className="flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 dark:bg-green-900/20 hover:bg-green-100 px-2 py-1 rounded-lg transition-colors"
                            title="Approve"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                          </button>
                        )}
                        <button
                          className="p-1.5 text-gray-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/20 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </button>
                        {provider.status !== 'disabled' && (
                          <button
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            title="Disable"
                          >
                            <Ban className="h-3.5 w-3.5" />
                          </button>
                        )}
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
