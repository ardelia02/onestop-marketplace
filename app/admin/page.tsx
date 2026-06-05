'use client';
import Link from 'next/link';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  BookOpen, Building2, Users, Eye, TrendingUp,
  ArrowRight, AlertTriangle, Clock, CheckCircle2, PlusCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { stats } from '@/lib/data';

// Mock monthly listing growth
const listingsGrowth = [
  { month: 'Jan', courses: 34, providers: 3 },
  { month: 'Feb', courses: 47, providers: 5 },
  { month: 'Mar', courses: 62, providers: 4 },
  { month: 'Apr', courses: 51, providers: 6 },
  { month: 'May', courses: 78, providers: 8 },
  { month: 'Jun', courses: 93, providers: 7 },
];

// Mock top categories
const topCategories = [
  { category: 'Leadership', courses: 84 },
  { category: 'Technology', courses: 72 },
  { category: 'Project Mgmt', courses: 61 },
  { category: 'HR & People', courses: 58 },
  { category: 'Finance', courses: 49 },
  { category: 'Data & AI', courses: 46 },
];

const kpis = [
  { label: 'Total Courses', value: stats.totalCourses.toLocaleString(), change: '+93', icon: BookOpen, color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400' },
  { label: 'Total Providers', value: stats.totalProviders.toLocaleString(), change: '+7', icon: Building2, color: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20 dark:text-purple-400' },
  { label: 'Learner Accounts', value: '48,291', change: '+1,204', icon: Users, color: 'text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400' },
  { label: 'Monthly Page Views', value: '124,580', change: '+18%', icon: Eye, color: 'text-orange-600 bg-orange-50 dark:bg-orange-900/20 dark:text-orange-400' },
];

const recentActivity = [
  { type: 'provider', text: 'New provider registered: TechAcademy Singapore', time: '10 min ago', icon: Building2, iconClass: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20' },
  { type: 'course', text: 'Course approved: "Python for Data Science Professionals"', time: '1 hour ago', icon: CheckCircle2, iconClass: 'text-green-600 bg-green-50 dark:bg-green-900/20' },
  { type: 'provider', text: 'Provider verified: NTUC LearningHub', time: '3 hours ago', icon: CheckCircle2, iconClass: 'text-green-600 bg-green-50 dark:bg-green-900/20' },
  { type: 'course', text: 'New course submission: "Agile & Scrum Masterclass"', time: '5 hours ago', icon: Clock, iconClass: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20' },
  { type: 'provider', text: 'Provider applied: Digital Marketing Institute SG', time: '1 day ago', icon: Clock, iconClass: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-3 shadow-lg text-xs">
        <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">{label}</p>
        {payload.map((entry: any) => (
          <div key={entry.dataKey} className="flex items-center gap-2">
            <span className="font-medium capitalize">{entry.dataKey}:</span>
            <span className="text-gray-900 dark:text-white">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Admin warning banner */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border-b border-amber-200 dark:border-amber-800 px-4 py-2.5">
        <div className="container mx-auto flex items-center gap-2 text-sm text-amber-800 dark:text-amber-300">
          <AlertTriangle className="h-4 w-4 flex-shrink-0" />
          <span><strong>Admin Portal</strong> — Internal Access Only. Do not share this URL.</span>
        </div>
      </div>

      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Admin Portal</p>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
              <p className="text-sm text-gray-500 mt-0.5">
                Last updated: {new Date().toLocaleDateString('en-SG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="gap-2">
                Export Report
              </Button>
              <Link href="/partner/courses/new">
                <Button variant="default" size="sm" className="gap-2">
                  <PlusCircle className="h-4 w-4" /> Add Listing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
              <div className={cn('inline-flex p-2 rounded-xl mb-3', kpi.color)}>
                <kpi.icon className="h-5 w-5" />
              </div>
              <div className="text-2xl font-black text-gray-900 dark:text-white">{kpi.value}</div>
              <div className="text-sm text-gray-500 mt-0.5">{kpi.label}</div>
              <div className="text-xs text-green-600 dark:text-green-400 font-semibold mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> {kpi.change} this month
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Monthly growth */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
            <h2 className="font-bold text-gray-900 dark:text-white mb-1">Monthly Listings Growth</h2>
            <p className="text-xs text-gray-400 mb-5">New courses and providers added per month</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={listingsGrowth} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="courses" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Courses" />
                <Bar dataKey="providers" fill="#10b981" radius={[4, 4, 0, 0]} name="Providers" />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-4 mt-3">
              <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="h-2 w-2 rounded-full bg-brand-600 inline-block" />Courses</span>
              <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="h-2 w-2 rounded-full bg-green-500 inline-block" />Providers</span>
            </div>
          </div>

          {/* Top categories */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
            <h2 className="font-bold text-gray-900 dark:text-white mb-1">Top Categories by Courses</h2>
            <p className="text-xs text-gray-400 mb-5">Distribution of active listings</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={topCategories} layout="vertical" margin={{ top: 0, right: 10, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
                <YAxis dataKey="category" type="category" tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} width={80} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="courses" fill="#f59e0b" radius={[0, 4, 4, 0]} name="Courses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
            <h2 className="font-bold text-gray-900 dark:text-white mb-5">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={cn('h-8 w-8 rounded-xl flex items-center justify-center flex-shrink-0', item.iconClass)}>
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700 dark:text-gray-300">{item.text}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
            <h2 className="font-bold text-gray-900 dark:text-white mb-5">Quick Actions</h2>
            <div className="space-y-3">
              {[
                { label: 'Manage Providers', desc: '3 pending approvals', href: '/admin/providers', icon: Building2, badge: '3', badgeColor: 'bg-amber-500' },
                { label: 'Manage Courses', desc: '7 awaiting review', href: '/admin/courses', icon: BookOpen, badge: '7', badgeColor: 'bg-amber-500' },
                { label: 'View Analytics', desc: 'Full performance report', href: '#', icon: TrendingUp },
                { label: 'Manage Users', desc: 'Learner accounts', href: '#', icon: Users },
              ].map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group"
                >
                  <div className="h-9 w-9 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-50 dark:group-hover:bg-brand-900/20 transition-colors">
                    <action.icon className="h-4 w-4 text-gray-500 group-hover:text-brand-600 transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2">
                      {action.label}
                      {action.badge && (
                        <span className={`text-xs text-white rounded-full h-4 w-4 flex items-center justify-center ${action.badgeColor}`}>
                          {action.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-400">{action.desc}</div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-gray-300 group-hover:text-brand-600 transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
