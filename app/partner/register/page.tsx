'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Building2, Globe, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type FormData = {
  companyName: string;
  website: string;
  companyType: string;
  description: string;
  courseCount: string;
  contactName: string;
  contactEmail: string;
  phone: string;
  address: string;
  country: string;
  termsAccepted: boolean;
};

const COMPANY_TYPES = [
  'Training Provider',
  'University / Polytechnic',
  'Consulting Firm',
  'Professional Association',
  'Certification Body',
  'Corporate Training Department',
];

const COURSE_COUNT_OPTIONS = ['1–10', '11–50', '51–100', '100+'];

const STEPS = [
  { number: 1, label: 'Company Info' },
  { number: 2, label: 'Contact Details' },
  { number: 3, label: 'Review & Submit' },
];

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center mb-10">
      {STEPS.map((step, idx) => (
        <div key={step.number} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                'h-10 w-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all',
                current > step.number
                  ? 'bg-brand-600 border-brand-600 text-white'
                  : current === step.number
                  ? 'bg-white dark:bg-gray-900 border-brand-600 text-brand-600'
                  : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-400'
              )}
            >
              {current > step.number ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                step.number
              )}
            </div>
            <span
              className={cn(
                'text-xs mt-1.5 font-medium',
                current >= step.number ? 'text-brand-600' : 'text-gray-400'
              )}
            >
              {step.label}
            </span>
          </div>
          {idx < STEPS.length - 1 && (
            <div
              className={cn(
                'h-0.5 w-16 sm:w-24 mx-2 mb-5 transition-all',
                current > step.number + 1
                  ? 'bg-brand-600'
                  : current > step.number
                  ? 'bg-brand-300'
                  : 'bg-gray-200 dark:bg-gray-700'
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function InputField({
  id, label, required, children, hint,
}: {
  id: string; label: string; required?: boolean; children: React.ReactNode; hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
    </div>
  );
}

const inputClass =
  'w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition';

export default function PartnerRegisterPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<FormData>({
    companyName: '',
    website: '',
    companyType: '',
    description: '',
    courseCount: '',
    contactName: '',
    contactEmail: '',
    phone: '',
    address: '',
    country: 'Singapore',
    termsAccepted: false,
  });

  const update = (field: keyof FormData, value: string | boolean) =>
    setForm(p => ({ ...p, [field]: value }));

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="h-24 w-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Application Submitted!</h1>
          <p className="text-gray-500 mb-2">
            Thank you, <strong>{form.companyName}</strong>! We've received your partner application.
          </p>
          <p className="text-gray-500 mb-8">
            Our team will review your application within <strong>2–3 business days</strong> and reach out to <strong>{form.contactEmail}</strong>.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/">
              <Button variant="default" size="lg">Back to Home</Button>
            </Link>
            <Link href="/courses">
              <Button variant="outline" size="lg">Browse Courses</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-900 via-brand-800 to-blue-900 text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-5 text-sm">
            <Building2 className="h-4 w-4 text-orange-400" />
            Training Provider Registration
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Become a Training Partner</h1>
          <p className="text-blue-100 max-w-xl mx-auto">
            Join Singapore's leading training marketplace and reach thousands of learners
            and L&D managers searching for professional development every day.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-blue-200">
            {['Free to list', 'No commission on referrals', '48,000+ monthly learners', 'SkillsFuture eligible'].map((b) => (
              <span key={b} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-green-400" /> {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-14 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <StepIndicator current={step} />

          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-8">
            {/* Step 1 — Company Info */}
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Company Information</h2>

                <InputField id="company-name" label="Company / Organisation Name" required>
                  <input
                    id="company-name"
                    type="text"
                    value={form.companyName}
                    onChange={e => update('companyName', e.target.value)}
                    placeholder="e.g. TechAcademy Singapore Pte Ltd"
                    className={inputClass}
                  />
                </InputField>

                <InputField id="company-website" label="Website URL" required hint="Include https://">
                  <input
                    id="company-website"
                    type="url"
                    value={form.website}
                    onChange={e => update('website', e.target.value)}
                    placeholder="https://www.yourcompany.com"
                    className={inputClass}
                  />
                </InputField>

                <InputField id="company-type" label="Organisation Type" required>
                  <select
                    id="company-type"
                    value={form.companyType}
                    onChange={e => update('companyType', e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select your organisation type</option>
                    {COMPANY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </InputField>

                <InputField id="company-description" label="Company Description" required hint="Describe your training expertise, specialisms, and target audience (min. 100 characters)">
                  <textarea
                    id="company-description"
                    rows={4}
                    value={form.description}
                    onChange={e => update('description', e.target.value)}
                    placeholder="We are a leading training provider specialising in..."
                    className={cn(inputClass, 'resize-none')}
                  />
                </InputField>

                <InputField id="course-count" label="How many courses do you plan to list?" required>
                  <select
                    id="course-count"
                    value={form.courseCount}
                    onChange={e => update('courseCount', e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select range</option>
                    {COURSE_COUNT_OPTIONS.map(o => <option key={o} value={o}>{o} courses</option>)}
                  </select>
                </InputField>

                <div className="pt-2">
                  <Button
                    variant="default"
                    size="lg"
                    className="w-full gap-2"
                    onClick={() => setStep(2)}
                    disabled={!form.companyName || !form.website || !form.companyType || !form.description || !form.courseCount}
                  >
                    Continue <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2 — Contact Details */}
            {step === 2 && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Contact Details</h2>

                <InputField id="contact-name" label="Contact Person Name" required>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.contactName}
                    onChange={e => update('contactName', e.target.value)}
                    placeholder="Full name of primary contact"
                    className={inputClass}
                  />
                </InputField>

                <InputField id="partner-contact-email" label="Business Email Address" required>
                  <input
                    id="partner-contact-email"
                    type="email"
                    value={form.contactEmail}
                    onChange={e => update('contactEmail', e.target.value)}
                    placeholder="contact@yourcompany.com"
                    className={inputClass}
                  />
                </InputField>

                <InputField id="partner-phone" label="Business Phone Number">
                  <input
                    id="partner-phone"
                    type="tel"
                    value={form.phone}
                    onChange={e => update('phone', e.target.value)}
                    placeholder="+65 6123 4567"
                    className={inputClass}
                  />
                </InputField>

                <InputField id="partner-address" label="Business Address" required>
                  <textarea
                    id="partner-address"
                    rows={3}
                    value={form.address}
                    onChange={e => update('address', e.target.value)}
                    placeholder="Street address, unit number, postal code"
                    className={cn(inputClass, 'resize-none')}
                  />
                </InputField>

                <InputField id="partner-country" label="Country">
                  <select
                    id="partner-country"
                    value={form.country}
                    onChange={e => update('country', e.target.value)}
                    className={inputClass}
                  >
                    {['Singapore', 'Malaysia', 'Australia', 'United Kingdom', 'United States', 'Other'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </InputField>

                <div className="flex gap-3 pt-2">
                  <Button variant="outline" size="lg" className="flex-1" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button
                    variant="default"
                    size="lg"
                    className="flex-1 gap-2"
                    onClick={() => setStep(3)}
                    disabled={!form.contactName || !form.contactEmail || !form.address}
                  >
                    Continue <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3 — Review & Submit */}
            {step === 3 && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Review & Submit</h2>

                <div className="space-y-4 mb-6">
                  {/* Company summary */}
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 uppercase tracking-wide">Company Info</h3>
                      <button onClick={() => setStep(1)} className="text-xs text-brand-600 hover:underline">Edit</button>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex gap-2">
                        <Building2 className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium text-gray-900 dark:text-white">{form.companyName}</span>
                          <span className="text-gray-400 ml-2">· {form.companyType}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Globe className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600 dark:text-gray-400">{form.website}</span>
                      </div>
                    </div>
                  </div>

                  {/* Contact summary */}
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 uppercase tracking-wide">Contact Details</h3>
                      <button onClick={() => setStep(2)} className="text-xs text-brand-600 hover:underline">Edit</button>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex gap-2">
                        <Mail className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600 dark:text-gray-400">{form.contactName} · {form.contactEmail}</span>
                      </div>
                      {form.phone && (
                        <div className="flex gap-2">
                          <Phone className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-600 dark:text-gray-400">{form.phone}</span>
                        </div>
                      )}
                      <div className="flex gap-2">
                        <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600 dark:text-gray-400">{form.address}, {form.country}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Terms */}
                <label className="flex items-start gap-3 mb-6 cursor-pointer">
                  <input
                    id="terms-checkbox"
                    type="checkbox"
                    checked={form.termsAccepted}
                    onChange={e => update('termsAccepted', e.target.checked)}
                    className="mt-0.5 rounded text-brand-600 h-4 w-4 border-gray-300"
                  />
                  <span className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    I agree to OneStop's{' '}
                    <a href="#" className="text-brand-600 hover:underline">Terms of Service</a>{' '}
                    and{' '}
                    <a href="#" className="text-brand-600 hover:underline">Partner Agreement</a>.
                    I confirm that all information provided is accurate and I am authorised to register this organisation.
                  </span>
                </label>

                <div className="flex gap-3">
                  <Button variant="outline" size="lg" className="flex-1" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <Button
                    variant="default"
                    size="lg"
                    className="flex-1 gap-2"
                    disabled={!form.termsAccepted || loading}
                    onClick={handleSubmit}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Submitting...
                      </span>
                    ) : (
                      <><CheckCircle2 className="h-4 w-4" /> Submit Application</>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
