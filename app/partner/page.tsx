import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BarChart2, Eye, MousePointerClick, TrendingUp, BookOpen,
  PlusCircle, Edit, Archive, Settings, ArrowRight, Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PartnerAnalytics } from './PartnerAnalytics';

export const metadata: Metadata = {
  title: 'Partner Portal — Manage Your Training Listings',
  description: 'Manage your training courses, view analytics, and track lead generation on the OneStop Partner Portal.',
};

// Mock partner data
const partnerStats = [
  { label: 'Listing Views', value: '12,840', change: '+18%', icon: Eye, color: 'text-blue-500 bg-blue-50' },
  { label: 'Click-throughs', value: '2,156', change: '+24%', icon: MousePointerClick, color: 'text-green-500 bg-green-50' },
  { label: 'Enquiries', value: '342', change: '+12%', icon: Users, color: 'text-purple-500 bg-purple-50' },
  { label: 'Active Courses', value: '18', change: '+3', icon: BookOpen, color: 'text-orange-500 bg-orange-50' },
];

const mockCourses = [
  { id: '1', title: 'Advanced Leadership Programme', views: 2840, clicks: 456, enquiries: 87, status: 'active', price: 3800 },
  { id: '2', title: 'Coaching Skills for Leaders', views: 1920, clicks: 312, enquiries: 54, status: 'active', price: 2400 },
  { id: '3', title: 'Managing People & Performance', views: 3240, clicks: 567, enquiries: 102, status: 'active', price: 1600 },
  { id: '4', title: 'Strategic Thinking Workshop', views: 1540, clicks: 234, enquiries: 41, status: 'active', price: 2800 },
  { id: '5', title: 'Emotional Intelligence Programme', views: 980, clicks: 145, enquiries: 28, status: 'draft', price: 1800 },
];

export default function PartnerPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-sm text-gray-500 mb-1">Partner Portal</div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Institute of Leadership & Management Singapore</h1>
              <p className="text-sm text-gray-500 mt-1">Verified Provider · SkillsFuture Approved</p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/partner/courses/new">
                <Button variant="default" size="sm" className="gap-2">
                  <PlusCircle className="h-4 w-4" /> Add Course
                </Button>
              </Link>
              <Link href="/partner/settings">
                <Button variant="outline" size="sm" className="gap-2">
                  <Settings className="h-4 w-4" /> Settings
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {partnerStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5"
            >
              <div className={`inline-flex p-2 rounded-xl mb-3 ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
              <div className="text-xs text-green-600 font-semibold mt-1">{stat.change} this month</div>
            </div>
          ))}
        </div>

        {/* Analytics Charts */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 mb-8">
          <h2 className="font-bold text-gray-900 dark:text-white text-lg mb-6">Performance Overview (Last 30 Days)</h2>
          <PartnerAnalytics />
        </div>

        {/* Course Management */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-gray-900 dark:text-white text-lg">Your Courses</h2>
            <Link href="/partner/courses/new">
              <Button variant="default" size="sm" className="gap-2">
                <PlusCircle className="h-4 w-4" /> Add Course
              </Button>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 pr-4">Course</th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">Views</th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">Clicks</th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">Enquiries</th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 px-4">Price</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 pl-4">Status</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide py-3 pl-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockCourses.map((course) => (
                  <tr key={course.id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                    <td className="py-4 pr-4">
                      <div className="font-medium text-gray-900 dark:text-white">{course.title}</div>
                    </td>
                    <td className="text-right py-4 px-4 text-gray-600 dark:text-gray-400">
                      {course.views.toLocaleString()}
                    </td>
                    <td className="text-right py-4 px-4 text-gray-600 dark:text-gray-400">
                      {course.clicks.toLocaleString()}
                    </td>
                    <td className="text-right py-4 px-4">
                      <span className="font-semibold text-green-600">{course.enquiries}</span>
                    </td>
                    <td className="text-right py-4 px-4 font-medium text-gray-900 dark:text-white">
                      SGD {course.price.toLocaleString()}
                    </td>
                    <td className="py-4 pl-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        course.status === 'active'
                          ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                          : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                      }`}>
                        {course.status === 'active' ? 'Active' : 'Draft'}
                      </span>
                    </td>
                    <td className="py-4 pl-4">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors" title="Edit">
                          <Edit className="h-3.5 w-3.5" />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors" title="Archive">
                          <Archive className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
