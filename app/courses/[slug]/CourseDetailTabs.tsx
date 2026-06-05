'use client';
import { useState } from 'react';
import Image from 'next/image';
import { CheckCircle2, Users } from 'lucide-react';
import { StarRating } from '@/components/StarRating';
import { formatDate, levelLabel, cn } from '@/lib/utils';
import type { Course } from '@/lib/types';

export function CourseDetailTabs({ course }: { course: Course }) {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'reviews', label: `Reviews (${course.reviewCount})` },
  ];

  return (
    <div>
      {/* Tab bar */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px',
              activeTab === tab.id
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-3">About this Course</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{course.description}</p>
          </div>

          {course.learningOutcomes.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-3">What You&apos;ll Learn</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {course.learningOutcomes.map((outcome, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {course.targetAudience.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-3">Who Should Attend</h3>
              <div className="flex flex-wrap gap-2">
                {course.targetAudience.map((aud, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 px-3 py-1.5 rounded-full"
                  >
                    <Users className="h-3.5 w-3.5" /> {aud}
                  </span>
                ))}
              </div>
            </div>
          )}

          {course.trainers.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-4">Your Trainer</h3>
              {course.trainers.map((trainer) => (
                <div key={trainer.id} className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <Image
                    src={trainer.avatar}
                    alt={trainer.name}
                    width={56}
                    height={56}
                    className="rounded-full flex-shrink-0"
                  />
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">{trainer.name}</div>
                    <div className="text-sm text-brand-600 dark:text-blue-400 mb-2">{trainer.title}</div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{trainer.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Curriculum */}
      {activeTab === 'curriculum' && (
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Course Agenda</h3>
          {course.agenda.map((item, i) => (
            <div
              key={i}
              className="flex gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800"
            >
              <div className="flex-shrink-0 h-8 w-8 bg-brand-50 dark:bg-brand-900/20 text-brand-600 rounded-full flex items-center justify-center text-sm font-bold">
                {i + 1}
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
            </div>
          ))}

          {course.prerequisites.length > 0 && (
            <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-100 dark:border-amber-800">
              <h4 className="font-semibold text-amber-900 dark:text-amber-200 mb-2">Prerequisites</h4>
              <ul className="space-y-1">
                {course.prerequisites.map((req, i) => (
                  <li key={i} className="text-sm text-amber-800 dark:text-amber-300 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-amber-500 rounded-full" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Reviews */}
      {activeTab === 'reviews' && (
        <div className="space-y-5">
          <div className="flex items-center gap-6 p-5 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="text-center">
              <div className="text-5xl font-bold text-gray-900 dark:text-white">{course.rating.toFixed(1)}</div>
              <StarRating rating={course.rating} showCount={false} size="sm" className="justify-center mt-1" />
              <div className="text-xs text-gray-400 mt-1">{course.reviewCount} reviews</div>
            </div>
          </div>

          {course.reviews.map((review) => (
            <div
              key={review.id}
              className="p-5 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{review.authorName}</div>
                  {review.authorCompany && (
                    <div className="text-xs text-gray-500">{review.authorCompany}</div>
                  )}
                </div>
                <div className="text-xs text-gray-400">{formatDate(review.date)}</div>
              </div>
              <StarRating rating={review.rating} showCount={false} size="sm" className="mb-2" />
              <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-1">{review.title}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{review.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
