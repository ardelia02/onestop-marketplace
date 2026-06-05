import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BadgeCheck, Search, Star, BookOpen, ArrowRight } from 'lucide-react';
import { providers } from '@/lib/data/providers';
import { ProviderCard } from '@/components/ProviderCard';

export const metadata: Metadata = {
  title: 'Training Providers Directory',
  description: 'Browse Singapore\'s leading training providers. Compare ratings, specialisms, and course offerings from 50+ verified organisations.',
};

export default function ProvidersPage() {
  const featuredProviders = providers.filter(p => p.isFeatured);
  const verifiedProviders = providers.filter(p => p.isVerified && !p.isFeatured);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="bg-gradient-to-br from-brand-900 via-brand-800 to-blue-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Training Providers Directory</h1>
          <p className="text-blue-100 text-lg max-w-2xl">
            {providers.length}+ verified training organisations in Singapore — from boutique specialists to leading universities.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 mt-8">
            {[
              { label: 'Verified Providers', value: providers.filter(p => p.isVerified).length },
              { label: 'SkillsFuture Approved', value: providers.filter(p => p.isSkillsFutureApproved).length },
              { label: 'Average Rating', value: (providers.reduce((s, p) => s + p.rating, 0) / providers.length).toFixed(1) },
              { label: 'Total Courses', value: providers.reduce((s, p) => s + p.courseCount, 0) + '+' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-blue-200 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Featured Providers */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-6 w-1.5 bg-orange-500 rounded-full" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Featured Providers</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredProviders.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>
        </section>

        {/* All Providers */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-6 w-1.5 bg-brand-600 rounded-full" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">All Training Providers</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {verifiedProviders.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>
        </section>

        {/* Become a Partner CTA */}
        <div className="mt-16 bg-gradient-to-r from-brand-600 to-blue-700 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-3">List Your Training Programmes</h3>
          <p className="text-blue-100 mb-6 max-w-xl mx-auto">
            Join Singapore&apos;s leading training marketplace. Reach thousands of learners and L&D managers searching for training every day.
          </p>
          <Link href="/partner/register">
            <button className="bg-white text-brand-600 font-semibold px-8 py-3 rounded-xl hover:bg-gray-50 transition-colors inline-flex items-center gap-2">
              Become a Partner <ArrowRight className="h-4 w-4" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
