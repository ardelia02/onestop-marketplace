import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, BadgeCheck, TrendingUp, Building2, Zap, Globe, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CourseCard } from '@/components/CourseCard';
import { ProviderCard } from '@/components/ProviderCard';
import { SearchBar } from '@/components/SearchBar';
import { getFeaturedCourses, getPopularCourses, getFeaturedProviders, stats } from '@/lib/data';
import { categories } from '@/lib/data/categories';
import { formatCurrency } from '@/lib/utils';

export default function HomePage() {
  const featuredCourses = getFeaturedCourses(6);
  const popularCourses = getPopularCourses(6);
  const featuredProviders = getFeaturedProviders(6);

  return (
    <div className="flex flex-col">
      {/* ===== HERO SECTION ===== */}
      <section className="relative bg-gradient-to-br from-brand-900 via-brand-800 to-blue-900 text-white overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300 rounded-full filter blur-3xl translate-x-1/2 translate-y-1/2" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-orange-300 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2" />
        </div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6 text-sm font-medium">
            <Zap className="h-4 w-4 text-orange-400" />
            Singapore&apos;s #1 Training Discovery Platform
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 max-w-4xl">
            Find the Perfect
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
              Training Programme
            </span>
            For Your Team
          </h1>

          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl leading-relaxed">
            Compare {stats.totalCourses}+ courses from {stats.totalProviders}+ providers.
            SkillsFuture eligible. One search. Every training option.
          </p>

          {/* Search Bar */}
          <SearchBar variant="hero" className="max-w-3xl" />

          {/* Popular tags */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-sm text-blue-200">Trending:</span>
            {['AI & Data', 'Leadership', 'PMP', 'CISSP', 'SkillsFuture', 'Python', 'Digital Marketing'].map((tag) => (
              <Link
                key={tag}
                href={`/courses?q=${encodeURIComponent(tag)}`}
                className="text-xs bg-white/10 hover:bg-white/20 border border-white/20 rounded-full px-3 py-1.5 transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            {[
              { label: 'Courses', value: `${stats.totalCourses}+` },
              { label: 'Providers', value: `${stats.totalProviders}+` },
              { label: 'Learners', value: '48K+' },
              { label: 'Categories', value: `${stats.totalCategories}` },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-blue-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TRUSTED BY ===== */}
      <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500 mb-6">Trusted training from Singapore&apos;s leading providers</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            {['AI Singapore', 'SMU Exec Ed', 'NTU Prof Dev', 'IBF Singapore', 'CyberShield', 'ProjectPro'].map((name) => (
              <span key={name} className="text-sm font-semibold text-gray-600 dark:text-gray-400">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Browse by Category</h2>
              <p className="text-gray-500 mt-1">Explore training across {categories.length} professional domains</p>
            </div>
            <Link href="/courses" className="hidden md:flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/courses?category=${cat.id}`}
                className="group relative flex flex-col items-center p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 card-hover text-center overflow-hidden"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${cat.color}`} />
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="text-xs font-semibold text-gray-800 dark:text-gray-200 group-hover:text-brand-600 transition-colors leading-tight">
                  {cat.name}
                </h3>
                <span className="text-xs text-gray-400 mt-1">{cat.count} courses</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED COURSES ===== */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded-full px-3 py-1 text-xs font-semibold mb-3">
                <Star className="h-3.5 w-3.5 fill-current" /> Featured
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Handpicked Courses</h2>
              <p className="text-gray-500 mt-1">Top-rated programmes selected by our curation team</p>
            </div>
            <Link href="/courses?featured=true" className="hidden md:flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/courses?featured=true">
              <Button variant="outline" size="lg" className="gap-2">
                See all featured courses <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== SKILLSFUTURE BANNER ===== */}
      <section className="py-12 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border-y border-blue-100 dark:border-blue-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <BadgeCheck className="h-7 w-7 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1">SkillsFuture Eligible Courses</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm max-w-md">
                  Use your SkillsFuture Credit to fund training. All Singapore Citizens aged 25+ receive SGD 500 credit.
                </p>
              </div>
            </div>
            <Link href="/courses?funding=skillsfuture">
              <Button variant="default" size="lg" className="gap-2 whitespace-nowrap">
                Browse SF Courses <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== POPULAR COURSES ===== */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full px-3 py-1 text-xs font-semibold mb-3">
                <TrendingUp className="h-3.5 w-3.5" /> Popular
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Most Popular Programmes</h2>
              <p className="text-gray-500 mt-1">Courses loved by learners across Singapore</p>
            </div>
            <Link href="/courses?popular=true" className="hidden md:flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularCourses.map((course) => (
              <CourseCard key={course.id} course={course} compact />
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROVIDERS ===== */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full px-3 py-1 text-xs font-semibold mb-3">
                <Building2 className="h-3.5 w-3.5" /> Providers
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Top Training Providers</h2>
              <p className="text-gray-500 mt-1">Verified and trusted organisations in Singapore</p>
            </div>
            <Link href="/providers" className="hidden md:flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredProviders.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/providers">
              <Button variant="outline" size="lg" className="gap-2">
                View all {stats.totalProviders} providers <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CORPORATE CTA ===== */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-brand-900 to-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6 text-sm">
              <Globe className="h-4 w-4 text-blue-400" /> Corporate Learning Solutions
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Upskill Your Entire Team
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              From leadership development to technical upskilling, we help L&D managers find, compare, and organise training for teams of all sizes.
              Enterprise discounts available.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/register?type=corporate">
                <Button variant="orange" size="xl" className="gap-2">
                  Get Corporate Access <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/courses">
                <Button variant="outline" size="xl" className="border-white/30 text-white hover:bg-white/10 gap-2">
                  Browse Training Catalogue
                </Button>
              </Link>
            </div>

            {/* Feature grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
              {[
                { icon: Award, title: 'Curated Quality', desc: 'Every provider is verified. Every course is reviewed.' },
                { icon: BadgeCheck, title: 'SkillsFuture Ready', desc: 'All SkillsFuture eligible courses clearly flagged.' },
                { icon: TrendingUp, title: 'L&D Analytics', desc: 'Track team learning activity in one dashboard.' },
              ].map((item) => (
                <div key={item.title} className="flex flex-col items-center text-center p-6 bg-white/5 rounded-2xl border border-white/10">
                  <item.icon className="h-8 w-8 text-blue-400 mb-3" />
                  <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-blue-200">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
