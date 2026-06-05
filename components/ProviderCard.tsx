import Link from 'next/link';
import Image from 'next/image';
import { Star, BookOpen, BadgeCheck, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Provider } from '@/lib/types';

interface ProviderCardProps {
  provider: Provider;
  className?: string;
  compact?: boolean;
}

export function ProviderCard({ provider, className, compact = false }: ProviderCardProps) {
  return (
    <Link href={`/providers/${provider.slug}`}>
      <div
        className={cn(
          'group relative flex flex-col bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden p-5 card-hover',
          className
        )}
      >
        {/* Header */}
        <div className="flex items-start gap-4 mb-3">
          <div className="relative flex-shrink-0">
            <Image
              src={provider.logo}
              alt={provider.name}
              width={56}
              height={56}
              className="rounded-xl"
            />
            {provider.isVerified && (
              <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-0.5">
                <BadgeCheck className="h-3.5 w-3.5 text-white" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight group-hover:text-brand-600 transition-colors line-clamp-2">
              {provider.name}
            </h3>
            {provider.isSkillsFutureApproved && (
              <span className="inline-flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 font-medium mt-0.5">
                <BadgeCheck className="h-3 w-3" /> SkillsFuture Approved
              </span>
            )}
          </div>
        </div>

        {!compact && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
            {provider.shortDescription}
          </p>
        )}

        {/* Specialisms */}
        <div className="flex flex-wrap gap-1 mb-3">
          {provider.specialisms.slice(0, 3).map((s) => (
            <span
              key={s}
              className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full"
            >
              {s}
            </span>
          ))}
          {provider.specialisms.length > 3 && (
            <span className="text-xs text-gray-400">+{provider.specialisms.length - 3} more</span>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{provider.rating.toFixed(1)}</span>
            <span className="text-xs text-gray-400">({provider.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{provider.courseCount} courses</span>
          </div>
          <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-brand-600 group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </Link>
  );
}
