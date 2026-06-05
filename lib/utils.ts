import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Course, SearchFilters, PaginatedResult, Provider } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = 'SGD'): string {
  return new Intl.NumberFormat('en-SG', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-SG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

export function filterCourses(
  courses: Course[],
  filters: SearchFilters
): Course[] {
  let result = [...courses];

  if (filters.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q)) ||
        (c.provider?.name ?? '').toLowerCase().includes(q)
    );
  }

  if (filters.categoryId) {
    result = result.filter((c) => c.categoryId === filters.categoryId);
  }

  if (filters.deliveryMode && filters.deliveryMode.length > 0) {
    result = result.filter((c) => filters.deliveryMode!.includes(c.deliveryMode));
  }

  if (filters.minPrice !== undefined) {
    result = result.filter((c) => c.price >= filters.minPrice!);
  }

  if (filters.maxPrice !== undefined) {
    result = result.filter((c) => c.price <= filters.maxPrice!);
  }

  if (filters.level && filters.level.length > 0) {
    result = result.filter((c) => filters.level!.includes(c.level));
  }

  if (filters.fundingTypes && filters.fundingTypes.length > 0) {
    result = result.filter((c) =>
      filters.fundingTypes!.some((ft) => c.fundingTypes.includes(ft))
    );
  }

  if (filters.providerId) {
    result = result.filter((c) => c.providerId === filters.providerId);
  }

  if (filters.isFeatured) {
    result = result.filter((c) => c.isFeatured);
  }

  // Sort
  switch (filters.sortBy) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      result.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case 'popular':
      result.sort((a, b) => b.viewCount - a.viewCount);
      break;
    default:
      // relevance - featured first, then by rating
      result.sort((a, b) => {
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        return b.rating - a.rating;
      });
  }

  return result;
}

export function paginateResults<T>(
  data: T[],
  page: number,
  pageSize: number
): PaginatedResult<T> {
  const total = data.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  return {
    data: data.slice(start, end),
    total,
    page,
    pageSize,
    totalPages,
  };
}

export function getProviderById(providers: Provider[], id: string): Provider | undefined {
  return providers.find((p) => p.id === id);
}

export function getProviderBySlug(providers: Provider[], slug: string): Provider | undefined {
  return providers.find((p) => p.slug === slug);
}

export function getCourseBySlug(courses: Course[], slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function getRelatedCourses(courses: Course[], course: Course, limit = 4): Course[] {
  return courses
    .filter((c) => c.id !== course.id && c.categoryId === course.categoryId)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

export function deliveryModeLabel(mode: string): string {
  const labels: Record<string, string> = {
    classroom: 'Classroom',
    virtual: 'Virtual',
    hybrid: 'Hybrid',
    'self-paced': 'Self-Paced',
  };
  return labels[mode] ?? mode;
}

export function deliveryModeColor(mode: string): string {
  const colors: Record<string, string> = {
    classroom: 'bg-blue-100 text-blue-700',
    virtual: 'bg-purple-100 text-purple-700',
    hybrid: 'bg-teal-100 text-teal-700',
    'self-paced': 'bg-orange-100 text-orange-700',
  };
  return colors[mode] ?? 'bg-gray-100 text-gray-700';
}

export function levelLabel(level: string): string {
  const labels: Record<string, string> = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
    'all-levels': 'All Levels',
  };
  return labels[level] ?? level;
}
