import Link from 'next/link';
import { BookOpen, Users, LayoutDashboard, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { categories } from '@/lib/data/categories';

export function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-8 w-8 bg-gradient-to-br from-brand-600 to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-sm">O</span>
              </div>
              <span className="font-bold text-xl text-white">
                one<span className="text-blue-400">stop</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Singapore&apos;s leading training marketplace. Discover, compare, and access professional training from 50+ providers in one place.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-400 flex-shrink-0" />
                hello@onestop.sg
              </span>
              <span className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-400 flex-shrink-0" />
                +65 6000 0000
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-400 flex-shrink-0" />
                Singapore
              </span>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold mb-4">Browse Categories</h4>
            <ul className="space-y-2 text-sm">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/courses?category=${cat.id}`}
                    className="hover:text-white hover:text-blue-400 transition-colors flex items-center gap-2"
                  >
                    <span>{cat.icon}</span> {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Clients */}
          <div>
            <h4 className="text-white font-semibold mb-4">For Learners</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/courses" className="hover:text-white transition-colors">Browse Courses</Link></li>
              <li><Link href="/providers" className="hover:text-white transition-colors">Training Providers</Link></li>
              <li><Link href="/courses?funding=skillsfuture" className="hover:text-white transition-colors">SkillsFuture Courses</Link></li>
              <li><Link href="/courses?mode=virtual" className="hover:text-white transition-colors">Online Training</Link></li>
              <li><Link href="/auth/register" className="hover:text-white transition-colors">Create Account</Link></li>
              <li><Link href="/account/favourites" className="hover:text-white transition-colors">Saved Courses</Link></li>
            </ul>
          </div>

          {/* For Partners */}
          <div>
            <h4 className="text-white font-semibold mb-4">For Partners</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/partner" className="hover:text-white transition-colors">Partner Portal</Link></li>
              <li><Link href="/partner/register" className="hover:text-white transition-colors">List Your Courses</Link></li>
              <li><Link href="/partner/analytics" className="hover:text-white transition-colors">Analytics Dashboard</Link></li>
              <li><Link href="/admin" className="hover:text-white transition-colors">Admin</Link></li>
              <li>
                <a href="mailto:partners@onestop.sg" className="hover:text-white transition-colors flex items-center gap-1">
                  Contact Us <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 OneStop Training Marketplace Pte. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
