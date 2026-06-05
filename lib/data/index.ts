import { providers } from './providers';
import { courses } from './courses';
import { categories } from './categories';
import type { Course, Provider } from '../types';

// Attach provider objects to courses
export const enrichedCourses: Course[] = courses.map((course) => ({
  ...course,
  provider: providers.find((p) => p.id === course.providerId),
  category: categories.find((c) => c.id === course.categoryId),
}));

export { providers, courses, categories };

export function getFeaturedCourses(limit = 8): Course[] {
  return enrichedCourses
    .filter((c) => c.isFeatured)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

export function getPopularCourses(limit = 8): Course[] {
  return enrichedCourses
    .filter((c) => c.isPopular)
    .sort((a, b) => b.viewCount - a.viewCount)
    .slice(0, limit);
}

export function getNewCourses(limit = 8): Course[] {
  return enrichedCourses
    .filter((c) => c.isNew)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}

export function getFeaturedProviders(limit = 6): Provider[] {
  return providers
    .filter((p) => p.isFeatured)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

export function getCoursesByCategory(categoryId: string, limit = 12): Course[] {
  return enrichedCourses
    .filter((c) => c.categoryId === categoryId)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

export function getProviderCourses(providerId: string): Course[] {
  return enrichedCourses.filter((c) => c.providerId === providerId);
}

export function getCourseBySlug(slug: string): Course | undefined {
  return enrichedCourses.find((c) => c.slug === slug);
}

export function getProviderBySlug(slug: string): Provider | undefined {
  return providers.find((p) => p.slug === slug);
}

export const stats = {
  totalCourses: courses.length,
  totalProviders: providers.length,
  totalCategories: categories.length,
  totalLearners: 48200,
};
