import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BadgeCheck, Globe, Mail, Phone, MapPin, Star, BookOpen, ChevronRight, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CourseCard } from '@/components/CourseCard';
import { StarRating } from '@/components/StarRating';
import { getProviderBySlug, getProviderCourses } from '@/lib/data';
import { providers } from '@/lib/data/providers';

export async function generateStaticParams() {
  return providers.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const provider = getProviderBySlug(params.slug);
  if (!provider) return { title: 'Provider Not Found' };
  return {
    title: `${provider.name} — Training Provider`,
    description: provider.shortDescription,
  };
}

export default function ProviderProfilePage({ params }: { params: { slug: string } }) {
  const provider = getProviderBySlug(params.slug);
  if (!provider) notFound();

  const courses = getProviderCourses(provider.id);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Breadcrumb */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-brand-600">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/providers" className="hover:text-brand-600">Providers</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gray-900 dark:text-white font-medium">{provider.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-brand-900 to-blue-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="relative">
              <Image
                src={provider.logo}
                alt={provider.name}
                width={96}
                height={96}
                className="rounded-2xl"
              />
              {provider.isVerified && (
                <div className="absolute -bottom-2 -right-2 bg-blue-500 rounded-full p-1">
                  <BadgeCheck className="h-5 w-5 text-white" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="text-2xl md:text-3xl font-bold">{provider.name}</h1>
                {provider.isVerified && (
                  <span className="text-xs bg-blue-500/30 border border-blue-400/50 text-blue-200 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <BadgeCheck className="h-3 w-3" /> Verified
                  </span>
                )}
                {provider.isSkillsFutureApproved && (
                  <span className="text-xs bg-green-500/20 border border-green-400/50 text-green-200 px-2.5 py-1 rounded-full">
                    SkillsFuture Approved
                  </span>
                )}
              </div>
              <p className="text-blue-100 text-lg mb-4">{provider.shortDescription}</p>
              <div className="flex flex-wrap gap-4 text-sm text-blue-200">
                <StarRating rating={provider.rating} reviewCount={provider.reviewCount} size="sm" className="text-white" />
                <span className="flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4" /> {provider.courseCount} courses
                </span>
                {provider.founded && (
                  <span>Est. {provider.founded}</span>
                )}
              </div>
            </div>
            <a href={provider.website} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 gap-2">
                <Globe className="h-4 w-4" /> Visit Website
              </Button>
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 mb-6">
              <h2 className="font-bold text-gray-900 dark:text-white text-xl mb-4">About {provider.name}</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{provider.description}</p>

              <div className="mt-5">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Areas of Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {provider.specialisms.map((s) => (
                    <span
                      key={s}
                      className="text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 px-3 py-1.5 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Courses */}
            {courses.length > 0 && (
              <div>
                <h2 className="font-bold text-gray-900 dark:text-white text-xl mb-5">
                  Courses by {provider.name} ({courses.length})
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {courses.map((course) => (
                    <CourseCard key={course.id} course={course} compact />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 sticky top-20 space-y-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">Contact Information</h3>

              {[
                { icon: Globe, label: 'Website', value: provider.website, href: provider.website },
                { icon: Mail, label: 'Email', value: provider.email, href: `mailto:${provider.email}` },
                { icon: Phone, label: 'Phone', value: provider.phone, href: `tel:${provider.phone}` },
                { icon: MapPin, label: 'Address', value: provider.address, href: undefined },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-xs text-gray-400">{label}</div>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="text-sm text-brand-600 hover:underline break-all">
                        {value}
                      </a>
                    ) : (
                      <div className="text-sm text-gray-700 dark:text-gray-300">{value}</div>
                    )}
                  </div>
                </div>
              ))}

              {/* Quick stats */}
              <div className="border-t border-gray-100 dark:border-gray-800 pt-4 grid grid-cols-2 gap-3">
                {[
                  { label: 'Rating', value: provider.rating.toFixed(1) },
                  { label: 'Reviews', value: provider.reviewCount },
                  { label: 'Courses', value: provider.courseCount },
                  { label: 'Founded', value: provider.founded ?? 'N/A' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <div className="font-bold text-lg text-gray-900 dark:text-white">{stat.value}</div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>

              <a href={provider.website} target="_blank" rel="noopener noreferrer">
                <Button variant="default" size="lg" className="w-full gap-2 mt-2">
                  <ExternalLink className="h-4 w-4" /> Visit Provider Website
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
