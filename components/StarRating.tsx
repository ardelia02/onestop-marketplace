import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md' | 'lg';
  showCount?: boolean;
  className?: string;
}

export function StarRating({ rating, reviewCount, size = 'md', showCount = true, className }: StarRatingProps) {
  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= Math.floor(rating);
          const halfFilled = !filled && star - 0.5 <= rating;
          return (
            <Star
              key={star}
              className={cn(
                sizeClasses[size],
                filled || halfFilled ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200'
              )}
            />
          );
        })}
      </div>
      <span className={cn('font-semibold text-gray-800 dark:text-gray-200', textSizes[size])}>
        {rating.toFixed(1)}
      </span>
      {showCount && reviewCount !== undefined && (
        <span className={cn('text-gray-400', textSizes[size])}>({reviewCount} reviews)</span>
      )}
    </div>
  );
}
