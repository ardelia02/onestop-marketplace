import { Suspense } from 'react';
import { CoursesClient } from './CoursesClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Browse Training Courses',
  description: 'Discover and compare professional training courses, workshops, and certifications from top providers in Singapore.',
};

export default function CoursesPage() {
  return (
    <Suspense fallback={
      <div className="container mx-auto px-4 py-12">
        <div className="h-8 bg-gray-200 rounded w-64 animate-pulse mb-4" />
        <div className="grid grid-cols-3 gap-6">
          {Array.from({length: 6}).map((_, i) => (
            <div key={i} className="h-80 bg-gray-200 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    }>
      <CoursesClient />
    </Suspense>
  );
}
