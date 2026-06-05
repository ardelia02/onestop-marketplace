'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Search, BookOpen, Users, LayoutDashboard, Info, Mail, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Courses', href: '/courses', icon: BookOpen },
  { label: 'Providers', href: '/providers', icon: Users },
  { label: 'Partner Portal', href: '/partner', icon: LayoutDashboard },
  { label: 'About', href: '/about', icon: Info },
  { label: 'Contact', href: '/contact', icon: Mail },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="h-8 w-8 bg-gradient-to-br from-brand-600 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-sm">O</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">
              one<span className="text-brand-600">stop</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-blue-400 transition-colors px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              className="text-xs font-semibold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-full px-2.5 py-1 ml-1 hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors"
            >
              Admin
            </Link>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/courses">
              <Button variant="ghost" size="sm" className="gap-2">
                <Search className="h-4 w-4" />
                Search
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="outline" size="sm">Log in</Button>
            </Link>
            <Link href="/partner/register">
              <Button variant="default" size="sm">List Your Courses</Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            id="mobile-nav-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 py-2.5 px-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/10 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  <link.icon className="h-4 w-4 flex-shrink-0" />
                  {link.label}
                </Link>
              ))}
              <Link
                href="/admin"
                className="flex items-center gap-3 py-2.5 px-3 rounded-xl text-sm font-medium text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/10 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                <ShieldAlert className="h-4 w-4 flex-shrink-0" />
                Admin Portal
              </Link>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 flex flex-col gap-2">
              <Link href="/auth/login" onClick={() => setMobileOpen(false)}>
                <Button variant="outline" size="sm" className="w-full">Log in</Button>
              </Link>
              <Link href="/partner/register" onClick={() => setMobileOpen(false)}>
                <Button variant="default" size="sm" className="w-full">List Your Courses</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
