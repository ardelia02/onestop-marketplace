import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Clock, MapPin, Users, BadgeCheck,
  ExternalLink, Building2, CalendarDays, BookOpen, ChevronRight, Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CourseCard } from '@/components/CourseCard';
import { StarRating } from '@/components/StarRating';
import { CourseDetailTabs } from './CourseDetailTabs';
import { getCourseBySlug } from '@/lib/data';
import { enrichedCourses } from '@/lib/data';
import { getRelatedCourses } from '@/lib/utils';
import { formatCurrency, formatDate, deliveryModeLabel, deliveryModeColor, levelLabel, cn } from '@/lib/utils';

export async function generateStaticParams() {
  const { courses } = await import('@/lib/data/courses');
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const course = getCourseBySlug(params.slug);
  if (!course) return { title: 'Course Not Found' };
  return {
    title: course.title,
    description: course.shortDescription,
  };
}

export default function CourseDetailPage({ params }: { params: { slug: string } }) {
  const course = getCourseBySlug(params.slug);
  if (!course) notFound();

  const related = getRelatedCourses(enrichedCourses, course, 3);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Breadcrumb */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-brand-600">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/courses" className="hover:text-brand-600">Courses</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            {course.category && (
              <>
                <Link href={`/courses?category=${course.categoryId}`} className="hover:text-brand-600">
                  {course.category.name}
                </Link>
                <ChevronRight className="h-3.5 w-3.5" />
              </>
            )}
            <span className="text-gray-900 dark:text-white font-medium line-clamp-1">{course.title}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* MAIN CONTENT */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero image */}
            <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden">
              <Image
                src={course.image}
                alt={course.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute top-4 left-4 flex gap-2">
                {course.isFeatured && (
                  <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">Featured</span>
                )}
                {course.isNew && (
                  <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">New</span>
                )}
                <span className={cn('text-xs font-semibold px-3 py-1 rounded-full', deliveryModeColor(course.deliveryMode))}>
                  {deliveryModeLabel(course.deliveryMode)}
                </span>
              </div>
              {course.skillsFutureClaimable && (
                <div className="absolute top-4 right-4">
                  <span className="bg-blue-900/90 text-blue-200 text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <BadgeCheck className="h-3.5 w-3.5" /> SkillsFuture Claimable
                  </span>
                </div>
              )}
            </div>

            {/* Title */}
            <div>
              {course.category && (
                <Link href={`/courses?category=${course.categoryId}`} className="text-sm text-brand-600 font-medium hover:underline">
                  {course.category.name}
                </Link>
              )}
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-1 mb-3">{course.title}</h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-4">{course.shortDescription}</p>
              <div className="flex flex-wrap items-center gap-5">
                <StarRating rating={course.rating} reviewCount={course.reviewCount} size="md" />
                <span className="text-sm text-gray-500 flex items-center gap-1.5"><Clock className="h-4 w-4" /> {course.duration}</span>
                <span className="text-sm text-gray-500 flex items-center gap-1.5"><Award className="h-4 w-4" /> {levelLabel(course.level)}</span>
                {course.location && <span className="text-sm text-gray-500 flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {course.location}</span>}
              </div>
            </div>

            {/* Provider */}
            {course.provider && (
              <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
                <Image src={course.provider.logo} alt={course.provider.name} width={48} height={48} className="rounded-xl flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Link href={`/providers/${course.provider.slug}`} className="font-semibold text-gray-900 dark:text-white hover:text-brand-600 transition-colors">
                      {course.provider.name}
                    </Link>
                    {course.provider.isVerified && <BadgeCheck className="h-4 w-4 text-blue-500" />}
                  </div>
                  <p className="text-sm text-gray-500">{course.provider.shortDescription}</p>
                </div>
                <Link href={`/providers/${course.provider.slug}`}><Button variant="outline" size="sm">View Profile</Button></Link>
              </div>
            )}

            {/* Tabs */}
            <CourseDetailTabs course={course} />
          </div>

          {/* STICKY SIDEBAR */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-4">
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-lg">
                <div className="mb-4">
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">{formatCurrency(course.price, course.currency)}</div>
                  {course.skillsFutureClaimable && course.skillsFutureCredit && (
                    <div className="text-sm text-blue-600 mt-1 flex items-center gap-1">
                      <BadgeCheck className="h-4 w-4" /> Up to {formatCurrency(course.skillsFutureCredit)} SkillsFuture claimable
                    </div>
                  )}
                </div>
                <a href={course.registrationUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="gradient" size="xl" className="w-full gap-2 mb-3" id="register-cta">
                    <ExternalLink className="h-5 w-5" /> Register on Provider Website
                  </Button>
                </a>
                <p className="text-xs text-center text-gray-400 mb-5">
                  You will be redirected to {course.provider?.name}&apos;s website.
                </p>
                <div className="space-y-3 border-t border-gray-100 dark:border-gray-800 pt-4">
                  {[
                    { icon: Clock, label: 'Duration', value: course.duration },
                    { icon: BookOpen, label: 'Level', value: levelLabel(course.level) },
                    { icon: Building2, label: 'Mode', value: deliveryModeLabel(course.deliveryMode) },
                    { icon: Award, label: 'Certification', value: course.certification },
                    ...(course.location ? [{ icon: MapPin, label: 'Location', value: course.location }] : []),
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <Icon className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-xs text-gray-400">{label}</div>
                        <div className="text-sm font-medium text-gray-700 dark:text-gray-300">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {course.schedules.length > 0 && (
                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-brand-600" /> Upcoming Dates
                  </h3>
                  <div className="space-y-3">
                    {course.schedules.slice(0, 3).map((sched) => (
                      <div key={sched.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">{formatDate(sched.startDate)}</div>
                          <div className="text-xs text-gray-500">{sched.location}</div>
                        </div>
                        <div className={cn(
                          'text-xs font-semibold',
                          sched.availableSeats > 5 ? 'text-green-600' : sched.availableSeats > 0 ? 'text-amber-600' : 'text-red-500'
                        )}>
                          {sched.availableSeats > 0 ? `${sched.availableSeats} seats left` : 'Fully booked'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Related Courses</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((c) => <CourseCard key={c.id} course={c} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
