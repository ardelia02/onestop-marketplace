'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  ChevronRight, BookOpen, Clock, DollarSign, Globe,
  MonitorPlay, Users, MapPin, BadgeCheck, PlusCircle,
  AlertCircle, CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { categories } from '@/lib/data/categories';
import { cn } from '@/lib/utils';

const DELIVERY_MODES = [
  { value: 'classroom', label: 'Classroom', icon: '🏫' },
  { value: 'virtual', label: 'Virtual / Online', icon: '💻' },
  { value: 'hybrid', label: 'Hybrid', icon: '🔄' },
  { value: 'self-paced', label: 'Self-Paced', icon: '⏱️' },
];

const inputClass =
  'w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition';

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 mb-5">
      <h2 className="font-bold text-gray-900 dark:text-white mb-5 pb-4 border-b border-gray-100 dark:border-gray-800">
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function FieldLabel({ label, required, hint }: { label: string; required?: boolean; hint?: string }) {
  return (
    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
      {label} {required && <span className="text-red-500">*</span>}
      {hint && <span className="text-xs text-gray-400 font-normal ml-2">{hint}</span>}
    </label>
  );
}

export default function NewCoursePage() {
  const [form, setForm] = useState({
    title: '',
    categoryId: '',
    shortDescription: '',
    description: '',
    deliveryMode: 'classroom',
    duration: '',
    location: '',
    price: '',
    isSkillsFuture: false,
    sfCredit: '',
    registrationUrl: '',
    outcomes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const update = (field: string, value: string | boolean) =>
    setForm(p => ({ ...p, [field]: value }));

  const selectedCategory = categories.find(c => c.id === form.categoryId);
  const modeLabel = DELIVERY_MODES.find(m => m.value === form.deliveryMode)?.label ?? '';

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="h-24 w-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Course Submitted for Review</h1>
          <p className="text-gray-500 mb-2">
            <strong className="text-gray-700 dark:text-gray-300">"{form.title}"</strong> has been submitted.
          </p>
          <p className="text-gray-500 mb-8">
            Our team will review your listing within <strong>1–2 business days</strong> before it goes live.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/partner">
              <Button variant="default" size="lg">Back to Dashboard</Button>
            </Link>
            <Button variant="outline" size="lg" onClick={() => { setSubmitted(false); setForm({ title: '', categoryId: '', shortDescription: '', description: '', deliveryMode: 'classroom', duration: '', location: '', price: '', isSkillsFuture: false, sfCredit: '', registrationUrl: '', outcomes: '' }); }}>
              Add Another Course
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Breadcrumb Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-3">
            <Link href="/partner" className="hover:text-brand-600">Partner Portal</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/partner" className="hover:text-brand-600">Courses</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gray-900 dark:text-white font-medium">Add New Course</span>
          </nav>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Add New Course</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8 items-start">
          {/* ===== FORM ===== */}
          <div className="flex-1 min-w-0">
            {/* Course Details */}
            <SectionCard title="Course Details">
              <div>
                <FieldLabel label="Course Title" required />
                <input
                  id="new-course-title"
                  type="text"
                  value={form.title}
                  onChange={e => update('title', e.target.value)}
                  placeholder="e.g. Advanced Leadership Programme"
                  className={inputClass}
                />
              </div>

              <div>
                <FieldLabel label="Category" required />
                <select
                  id="new-course-category"
                  value={form.categoryId}
                  onChange={e => update('categoryId', e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select a category</option>
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <FieldLabel label="Short Description" required hint={`${form.shortDescription.length}/200 chars`} />
                <textarea
                  id="new-course-short-desc"
                  rows={2}
                  maxLength={200}
                  value={form.shortDescription}
                  onChange={e => update('shortDescription', e.target.value)}
                  placeholder="A brief, compelling summary shown in search results..."
                  className={cn(inputClass, 'resize-none')}
                />
              </div>

              <div>
                <FieldLabel label="Full Course Description" required />
                <textarea
                  id="new-course-description"
                  rows={6}
                  value={form.description}
                  onChange={e => update('description', e.target.value)}
                  placeholder="Provide a comprehensive description of the course, including what participants will learn, who it's for, and why it's valuable..."
                  className={cn(inputClass, 'resize-none')}
                />
              </div>
            </SectionCard>

            {/* Delivery & Scheduling */}
            <SectionCard title="Delivery & Scheduling">
              <div>
                <FieldLabel label="Training Mode" required />
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {DELIVERY_MODES.map(mode => (
                    <button
                      key={mode.value}
                      type="button"
                      onClick={() => update('deliveryMode', mode.value)}
                      className={cn(
                        'flex flex-col items-center gap-2 p-3 rounded-xl border-2 text-sm font-medium transition-all',
                        form.deliveryMode === mode.value
                          ? 'border-brand-600 bg-brand-50 dark:bg-brand-900/20 text-brand-600'
                          : 'border-gray-200 dark:border-gray-700 text-gray-500 hover:border-gray-300'
                      )}
                    >
                      <span className="text-xl">{mode.icon}</span>
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <FieldLabel label="Duration" required hint="e.g. '2 days' or '16 hours'" />
                  <input
                    id="new-course-duration"
                    type="text"
                    value={form.duration}
                    onChange={e => update('duration', e.target.value)}
                    placeholder="e.g. 2 days"
                    className={inputClass}
                  />
                </div>
                {form.deliveryMode !== 'self-paced' && (
                  <div>
                    <FieldLabel label="Location" hint="City or venue name" />
                    <input
                      id="new-course-location"
                      type="text"
                      value={form.location}
                      onChange={e => update('location', e.target.value)}
                      placeholder="e.g. Singapore CBD"
                      className={inputClass}
                    />
                  </div>
                )}
              </div>
            </SectionCard>

            {/* Pricing & Funding */}
            <SectionCard title="Pricing & Funding">
              <div>
                <FieldLabel label="Course Fee (SGD)" required />
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-400">SGD</span>
                  <input
                    id="new-course-price"
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={e => update('price', e.target.value)}
                    placeholder="0"
                    className={cn(inputClass, 'pl-14')}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">Enter 0 for free courses or webinars</p>
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    id="new-course-sf-eligible"
                    type="checkbox"
                    checked={form.isSkillsFuture}
                    onChange={e => update('isSkillsFuture', e.target.checked)}
                    className="h-4 w-4 rounded text-brand-600 border-gray-300"
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      SkillsFuture Credit Eligible
                    </span>
                    <p className="text-xs text-gray-400">Check if learners can use their SFC for this course</p>
                  </div>
                </label>
              </div>

              {form.isSkillsFuture && (
                <div>
                  <FieldLabel label="Claimable SkillsFuture Credit Amount (SGD)" />
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-400">SGD</span>
                    <input
                      id="new-course-sf-credit"
                      type="number"
                      min="0"
                      max="500"
                      value={form.sfCredit}
                      onChange={e => update('sfCredit', e.target.value)}
                      placeholder="500"
                      className={cn(inputClass, 'pl-14')}
                    />
                  </div>
                </div>
              )}
            </SectionCard>

            {/* Registration */}
            <SectionCard title="Registration">
              <div>
                <FieldLabel label="Registration URL" required hint="Link to your registration page" />
                <input
                  id="new-course-reg-url"
                  type="url"
                  value={form.registrationUrl}
                  onChange={e => update('registrationUrl', e.target.value)}
                  placeholder="https://www.yoursite.com/register/course"
                  className={inputClass}
                />
                <p className="text-xs text-gray-400 mt-1">
                  Learners will be redirected to this URL when they click "Visit Provider Website"
                </p>
              </div>

              <button
                type="button"
                className="flex items-center gap-2 text-sm text-brand-600 hover:text-brand-700 font-medium border border-dashed border-brand-300 dark:border-brand-700 rounded-xl px-4 py-3 w-full hover:bg-brand-50 dark:hover:bg-brand-900/10 transition-colors"
              >
                <PlusCircle className="h-4 w-4" />
                Add Training Dates (optional)
              </button>
            </SectionCard>

            {/* Learning Outcomes */}
            <SectionCard title="Learning Outcomes">
              <div>
                <FieldLabel label="What will participants learn?" hint="One outcome per line" />
                <textarea
                  id="new-course-outcomes"
                  rows={5}
                  value={form.outcomes}
                  onChange={e => update('outcomes', e.target.value)}
                  placeholder={"Apply strategic thinking frameworks to business challenges\nDevelop high-performance team cultures\nCoach and mentor team members effectively"}
                  className={cn(inputClass, 'resize-none font-mono text-xs')}
                />
              </div>
            </SectionCard>

            <div className="flex gap-3">
              <Link href="/partner" className="flex-1">
                <Button variant="outline" size="lg" className="w-full">Cancel</Button>
              </Link>
              <Button
                variant="default"
                size="lg"
                className="flex-1 gap-2"
                onClick={() => setSubmitted(true)}
                disabled={!form.title || !form.categoryId || !form.shortDescription || !form.registrationUrl}
              >
                <CheckCircle2 className="h-4 w-4" />
                Submit for Review
              </Button>
            </div>
          </div>

          {/* ===== PREVIEW PANEL ===== */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-20 space-y-4">
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 h-36 flex items-center justify-center">
                  <BookOpen className="h-12 w-12 text-gray-400" />
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {selectedCategory && (
                      <span className="text-xs bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 rounded-full px-2.5 py-1 font-medium">
                        {selectedCategory.icon} {selectedCategory.name}
                      </span>
                    )}
                    {form.deliveryMode && (
                      <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full px-2.5 py-1 font-medium">
                        {modeLabel}
                      </span>
                    )}
                    {form.isSkillsFuture && (
                      <span className="text-xs bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full px-2.5 py-1 font-medium flex items-center gap-1">
                        <BadgeCheck className="h-3 w-3" /> SkillsFuture
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-2 line-clamp-2">
                    {form.title || 'Your Course Title'}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2 mb-4">
                    {form.shortDescription || 'Your short description will appear here in search results...'}
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
                    <span className="text-lg font-black text-gray-900 dark:text-white">
                      {form.price ? `SGD ${Number(form.price).toLocaleString()}` : 'SGD —'}
                    </span>
                    {form.duration && (
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {form.duration}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-amber-800 dark:text-amber-300 mb-1">Review Process</p>
                    <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
                      Courses are reviewed within 1–2 business days before going live on the marketplace.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
