import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Search, Star, Handshake, Award, Globe, Zap,
  Shield, HeartHandshake, Users, ArrowRight, CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { stats } from '@/lib/data';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    "Learn about OneStop, Singapore's leading training marketplace connecting learners with 500+ professional development courses from 50+ verified providers.",
};

const team = [
  {
    name: 'Priya Sharma',
    role: 'CEO & Co-Founder',
    avatar: '👩‍💼',
    bio: 'Former Head of L&D at DBS Bank. 15+ years in corporate learning and talent development.',
  },
  {
    name: 'Jason Tan',
    role: 'CTO & Co-Founder',
    avatar: '👨‍💻',
    bio: 'Ex-Grab engineer. Passionate about making education technology accessible to everyone.',
  },
  {
    name: 'Michelle Loh',
    role: 'Head of Partnerships',
    avatar: '👩‍🤝‍👨',
    bio: 'Built a network of 200+ training providers across ASEAN. Previously at SkillsFuture Singapore.',
  },
  {
    name: 'David Chen',
    role: 'Head of Content',
    avatar: '✍️',
    bio: 'Former journalist and curriculum designer. Ensures every listing meets our quality standards.',
  },
];

const values = [
  {
    icon: Shield,
    title: 'Trust',
    desc: 'Every provider is verified. Every course is reviewed before going live.',
    color: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
  },
  {
    icon: Award,
    title: 'Quality',
    desc: 'We curate only the best programmes so learners spend time learning, not searching.',
    color: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400',
  },
  {
    icon: Globe,
    title: 'Accessibility',
    desc: 'From S$0 free webinars to executive programmes, we serve all learners and budgets.',
    color: 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400',
  },
  {
    icon: Zap,
    title: 'Innovation',
    desc: 'We continuously improve discovery tools so finding the right course is effortless.',
    color: 'bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400',
  },
];

const pillars = [
  {
    icon: Search,
    title: 'Discover',
    desc: 'Search 500+ courses across 20 professional categories — all in one place, with powerful filters.',
    color: 'from-brand-600 to-blue-600',
  },
  {
    icon: Star,
    title: 'Compare',
    desc: 'See ratings, pricing, delivery modes, and funding options side by side to make informed decisions.',
    color: 'from-orange-500 to-amber-500',
  },
  {
    icon: Handshake,
    title: 'Connect',
    desc: "Click through directly to the provider's registration page. No middleman, no hidden fees.",
    color: 'from-green-500 to-emerald-600',
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* ===== HERO ===== */}
      <section className="relative bg-gradient-to-br from-brand-900 via-brand-800 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-300 rounded-full filter blur-3xl translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-300 rounded-full filter blur-3xl -translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6 text-sm font-medium">
            <HeartHandshake className="h-4 w-4 text-orange-400" />
            Our Story
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 max-w-3xl mx-auto">
            Connecting Singapore's
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
              Learners & Trainers
            </span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            OneStop is Singapore's #1 training discovery platform — a single place where
            individuals and organisations find, compare, and access professional development programmes.
          </p>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Courses Listed', value: `${stats.totalCourses}+` },
              { label: 'Training Providers', value: `${stats.totalProviders}+` },
              { label: 'Learners Served', value: '48K+' },
              { label: 'Professional Categories', value: `${stats.totalCategories}` },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-4xl font-black text-brand-600 mb-1">{s.value}</div>
                <div className="text-sm text-gray-500 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MISSION / PILLARS ===== */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              How OneStop Works
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              We built the simplest way to find professional training — three steps to your next certification.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pillars.map((p, i) => (
              <div key={p.title} className="relative bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-8 text-center card-hover overflow-hidden">
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${p.color}`} />
                <div className={`inline-flex h-14 w-14 rounded-2xl bg-gradient-to-br ${p.color} items-center justify-center mb-5 mx-auto`}>
                  <p.icon className="h-7 w-7 text-white" />
                </div>
                <div className="text-5xl font-black text-gray-100 dark:text-gray-800 absolute top-6 right-6 select-none">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OUR STORY ===== */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center max-w-5xl mx-auto">
            <div>
              <div className="inline-flex items-center gap-2 bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 rounded-full px-3 py-1 text-xs font-semibold mb-6">
                Our Story
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                Born from a frustration every L&D manager knows
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  In 2023, our founders were L&D managers spending hours each week manually
                  searching Google, visiting multiple provider websites, and comparing spreadsheets
                  just to find the right training for their teams.
                </p>
                <p>
                  Singapore has world-class training providers — but no single place to discover them.
                  OneStop was built to fix that. Today, we aggregate courses from 50+ verified providers
                  into one searchable, filterable marketplace.
                </p>
                <p>
                  For individual learners, we surface SkillsFuture-eligible courses, show honest pricing,
                  and make it easy to connect directly with providers.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {['Founded 2023', 'Singapore HQ', 'SkillsFuture Partner', '48K+ Learners'].map((badge) => (
                  <span key={badge} className="inline-flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full px-3 py-1 text-sm font-medium">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-brand-600 to-blue-700 rounded-3xl p-8 text-white">
                <div className="text-6xl font-black opacity-20 absolute top-6 right-8">2023</div>
                <div className="text-sm font-semibold text-blue-200 mb-3 uppercase tracking-wide">Our Mission</div>
                <blockquote className="text-xl font-semibold leading-relaxed mb-6">
                  "To make professional development accessible to every learner and every organisation in Singapore — one search at a time."
                </blockquote>
                <div className="flex items-center gap-3 border-t border-white/20 pt-5">
                  <div className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center text-lg">👩‍💼</div>
                  <div>
                    <div className="font-semibold text-sm">Priya Sharma</div>
                    <div className="text-blue-200 text-xs">CEO & Co-Founder, OneStop</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 h-20 w-20 bg-orange-400 rounded-2xl opacity-20 blur-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Values</h2>
            <p className="text-gray-500">The principles that guide every decision we make.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {values.map((v) => (
              <div key={v.title} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 card-hover">
                <div className={`inline-flex p-3 rounded-xl mb-4 ${v.color}`}>
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TEAM ===== */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Meet the Team</h2>
            <p className="text-gray-500">The people behind Singapore's training marketplace.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {team.map((member) => (
              <div key={member.name} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 text-center card-hover">
                <div className="h-20 w-20 bg-gradient-to-br from-brand-100 to-blue-100 dark:from-brand-900/40 dark:to-blue-900/40 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4">
                  {member.avatar}
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white">{member.name}</h3>
                <p className="text-xs font-medium text-brand-600 dark:text-brand-400 mb-3">{member.role}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-brand-900 to-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Level Up?</h2>
          <p className="text-blue-100 text-lg mb-10">
            Whether you're a learner looking to grow or a provider looking to reach more learners — OneStop is the place to be.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/courses">
              <Button variant="orange" size="xl" className="gap-2">
                Start Discovering Training <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/partner/register">
              <Button variant="outline" size="xl" className="border-white/30 text-white hover:bg-white/10 gap-2">
                Partner With Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
