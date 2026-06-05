'use client';
import { useState } from 'react';
import {
  Mail, Phone, MapPin, Clock, ChevronDown, ChevronUp,
  Linkedin, Twitter, Instagram, Send, CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const faqs = [
  {
    q: 'Is OneStop free to use for learners?',
    a: 'Yes, completely free. OneStop is a discovery platform — you can search, browse, and compare any course at no cost. You only interact with the provider directly when you decide to register.',
  },
  {
    q: 'How do I register for a course?',
    a: "Click the 'Visit Provider Website' button on any course detail page. You'll be redirected to the training provider's own registration page to complete your enrolment and payment.",
  },
  {
    q: 'Are all providers on OneStop verified?',
    a: 'Yes. Every training provider goes through our verification process before their listings go live. We check business registration, credentials, and course quality before approving any provider.',
  },
  {
    q: 'How can my organisation list training courses?',
    a: "Apply through our Partner Portal at /partner/register. Once approved (typically 2–3 business days), you can add and manage your course listings directly from your partner dashboard.",
  },
  {
    q: 'Are the courses on OneStop SkillsFuture eligible?',
    a: 'Many of our listed courses are SkillsFuture Credit (SFC) eligible. Look for the SkillsFuture badge on course listings, or use the SkillsFuture filter on our search page to find only eligible courses.',
  },
  {
    q: 'Can my company use OneStop for team training?',
    a: 'Absolutely. HR managers and L&D professionals regularly use OneStop to discover and shortlist training programmes for their teams. Sign up for a Corporate Account to get team features and priority support.',
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={cn(
        'border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden transition-all',
        open && 'border-brand-300 dark:border-brand-700'
      )}
    >
      <button
        className="w-full text-left flex items-center justify-between px-5 py-4 gap-4"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-semibold text-gray-900 dark:text-white text-sm">{q}</span>
        {open ? (
          <ChevronUp className="h-4 w-4 text-brand-600 flex-shrink-0" />
        ) : (
          <ChevronDown className="h-4 w-4 text-gray-400 flex-shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-4">
          {a}
        </div>
      )}
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const subjects = [
    'General Enquiry',
    'Partner with Us',
    'Technical Support',
    'Press & Media',
    'Career Opportunities',
  ];

  return (
    <div className="flex flex-col">
      {/* ===== HEADER ===== */}
      <section className="bg-gradient-to-br from-brand-900 via-brand-800 to-blue-900 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Whether you're a learner, a provider, or a corporate buyer — we'd love to hear from you.
          </p>
        </div>
      </section>

      {/* ===== MAIN CONTENT ===== */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {/* ===== CONTACT FORM ===== */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="h-20 w-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="h-10 w-10 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Message Sent!</h2>
                    <p className="text-gray-500 mb-8 max-w-sm mx-auto">
                      Thanks for reaching out. We typically respond within 1–2 business days.
                    </p>
                    <Button variant="outline" onClick={() => { setSubmitted(false); setForm({ firstName: '', lastName: '', email: '', phone: '', subject: '', message: '' }); }}>
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Send Us a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                            First Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="contact-first-name"
                            type="text"
                            required
                            value={form.firstName}
                            onChange={e => setForm(p => ({ ...p, firstName: e.target.value }))}
                            placeholder="e.g. Priya"
                            className="w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                            Last Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="contact-last-name"
                            type="text"
                            required
                            value={form.lastName}
                            onChange={e => setForm(p => ({ ...p, lastName: e.target.value }))}
                            placeholder="e.g. Sharma"
                            className="w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={form.email}
                            onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                            placeholder="you@company.com"
                            className="w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                            Phone Number
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            value={form.phone}
                            onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                            placeholder="+65 9123 4567"
                            className="w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          Subject <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="contact-subject"
                          required
                          value={form.subject}
                          onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                        >
                          <option value="">Select a subject</option>
                          {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          Message <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          required
                          rows={5}
                          value={form.message}
                          onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                          placeholder="Tell us how we can help you..."
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition resize-none"
                        />
                      </div>

                      <Button
                        type="submit"
                        variant="default"
                        size="lg"
                        className="w-full gap-2"
                        disabled={loading}
                      >
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Sending...
                          </span>
                        ) : (
                          <>
                            <Send className="h-4 w-4" /> Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </div>

            {/* ===== CONTACT INFO ===== */}
            <div className="space-y-5">
              {/* Contact details */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
                <h3 className="font-bold text-gray-900 dark:text-white mb-5">Contact Information</h3>
                <div className="space-y-4">
                  {[
                    { icon: Mail, label: 'Email', value: 'hello@onestop.sg', href: 'mailto:hello@onestop.sg' },
                    { icon: Phone, label: 'Phone', value: '+65 6123 4567', href: 'tel:+6561234567' },
                    { icon: MapPin, label: 'Address', value: '1 Raffles Place #12-01\nSingapore 048616', href: null },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className="h-8 w-8 bg-brand-50 dark:bg-brand-900/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <item.icon className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 mb-0.5">{item.label}</div>
                        {item.href ? (
                          <a href={item.href} className="text-sm font-medium text-gray-900 dark:text-white hover:text-brand-600 transition-colors">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-gray-900 dark:text-white whitespace-pre-line">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Office Hours */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="h-4 w-4 text-brand-600" />
                  <h3 className="font-bold text-gray-900 dark:text-white">Office Hours</h3>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    { day: 'Monday – Friday', hours: '9:00 AM – 6:00 PM' },
                    { day: 'Saturday', hours: '10:00 AM – 2:00 PM' },
                    { day: 'Sunday & PH', hours: 'Closed' },
                  ].map((row) => (
                    <div key={row.day} className="flex justify-between">
                      <span className="text-gray-500">{row.day}</span>
                      <span className={cn('font-medium', row.hours === 'Closed' ? 'text-red-500' : 'text-gray-900 dark:text-white')}>
                        {row.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">Follow Us</h3>
                <div className="flex items-center gap-3">
                  {[
                    { icon: Linkedin, label: 'LinkedIn', href: '#', color: 'hover:bg-blue-600' },
                    { icon: Twitter, label: 'Twitter/X', href: '#', color: 'hover:bg-gray-900' },
                    { icon: Instagram, label: 'Instagram', href: '#', color: 'hover:bg-pink-600' },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      title={social.label}
                      className={cn(
                        'h-9 w-9 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:text-white transition-all',
                        social.color
                      )}
                    >
                      <social.icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">Frequently Asked Questions</h2>
            <p className="text-gray-500">Quick answers to the questions we hear most often.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
