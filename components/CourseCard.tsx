import Link from 'next/link';
import Image from 'next/image';
import { Star, Clock, MapPin, Users, BadgeCheck, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn, formatCurrency, deliveryModeLabel, deliveryModeColor, truncate } from '@/lib/utils';
import type { Course } from '@/lib/types';

interface CourseCardProps {
  course: Course;
  className?: string;
  compact?: boolean;
}

export function CourseCard({ course, className, compact = false }: CourseCardProps) {
  return (
    <div
      className={cn(
        'group relative flex flex-col bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden card-hover',
        className
      )}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: compact ? '160px' : '200px' }}>
        <Image
          src={course.image}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Overlay badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {course.isFeatured && (
            <span className="bg-orange-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              Featured
            </span>
          )}
          {course.isNew && (
            <span className="bg-green-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              New
            </span>
          )}
        </div>
        {/* SkillsFuture badge */}
        {course.skillsFutureClaimable && (
          <div className="absolute top-3 right-3">
            <span className="bg-blue-900/90 text-blue-200 text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
              <BadgeCheck className="h-3 w-3" /> SF Claimable
            </span>
          </div>
        )}
        {/* Price tag */}
        <div className="absolute bottom-3 right-3">
          <span className="bg-white/95 dark:bg-gray-900/95 text-gray-900 dark:text-white text-sm font-bold px-3 py-1 rounded-full shadow-md">
            {formatCurrency(course.price, course.currency)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        {/* Category & mode */}
        <div className="flex items-center gap-2 mb-2">
          <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', deliveryModeColor(course.deliveryMode))}>
            {deliveryModeLabel(course.deliveryMode)}
          </span>
          {course.provider?.isSkillsFutureApproved && !course.skillsFutureClaimable && (
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400">
              SF Approved
            </span>
          )}
        </div>

        {/* Title */}
        <Link href={`/courses/${course.slug}`} className="group/link">
          <h3 className="font-semibold text-gray-900 dark:text-white leading-snug mb-1 group-hover/link:text-brand-600 transition-colors line-clamp-2">
            {course.title}
          </h3>
        </Link>

        {/* Provider */}
        <Link href={`/providers/${course.provider?.slug}`} className="text-sm text-brand-600 dark:text-blue-400 font-medium hover:underline mb-2">
          {course.provider?.name}
        </Link>

        {!compact && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
            {truncate(course.shortDescription, 100)}
          </p>
        )}

        {/* Meta */}
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400 mb-3">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {course.duration}
          </span>
          {course.location && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> {course.location}
            </span>
          )}
          {course.reviewCount > 0 && (
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" /> {course.reviewCount} reviews
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-4">
          <div className="flex items-center">
            {[1,2,3,4,5].map((star) => (
              <Star
                key={star}
                className={cn(
                  'h-3.5 w-3.5',
                  star <= Math.round(course.rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'fill-gray-200 text-gray-200'
                )}
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{course.rating.toFixed(1)}</span>
          <span className="text-xs text-gray-400">({course.reviewCount})</span>
        </div>

        {/* CTA */}
        <div className="mt-auto">
          <a href={course.registrationUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="default" size="sm" className="w-full gap-2">
              <ExternalLink className="h-3.5 w-3.5" />
              Visit Provider Website
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
