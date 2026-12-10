import React from 'react';
import Link from 'next/link';
import { MapPin, BookOpen, Layers, ArrowRight, Phone, ShieldCheck, Globe } from 'lucide-react';
import { SERVICES_DATA } from '@/lib/data';
import { BLOG_ARTICLES } from '@/lib/blogArticles';

const FEATURED_CITIES = [
  { name: 'Etawah (HQ)', slug: 'etawah', state: 'UP' },
  { name: 'Lucknow', slug: 'lucknow', state: 'UP' },
  { name: 'Kanpur', slug: 'kanpur-nagar', state: 'UP' },
  { name: 'Noida', slug: 'gautam-buddha-nagar', state: 'NCR' },
  { name: 'Ghaziabad', slug: 'ghaziabad', state: 'NCR' },
  { name: 'Agra', slug: 'agra', state: 'UP' },
  { name: 'Varanasi', slug: 'varanasi', state: 'UP' },
  { name: 'Prayagraj', slug: 'prayagraj', state: 'UP' },
  { name: 'Patna', slug: 'patna', state: 'Bihar' },
  { name: 'Gaya', slug: 'gaya', state: 'Bihar' },
  { name: 'Jaipur', slug: 'jaipur', state: 'Rajasthan' },
  { name: 'New Delhi', slug: 'new-delhi', state: 'Delhi' },
];

export default function SeoHubSection() {
  return (
    <section
      aria-label="Service Locations & Commercial Resource Hub"
      className="py-12 sm:py-16 bg-slate-50 dark:bg-[#050b1a] border-t border-slate-200 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Row: Commercial Guides & All Core Services */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Commercial Client Guides (Direct internal links for Google indexing) */}
          <div className="lg:col-span-7 p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#0b152d] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                    Business Guides &amp; Cost Breakdowns
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Detailed planning guides for schools, clinics, retail stores &amp; startups
                  </p>
                </div>
              </div>
              <Link
                href="/blogs"
                className="text-xs font-bold text-amber-500 hover:underline flex items-center gap-1 shrink-0"
              >
                <span>All Guides</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BLOG_ARTICLES.map((article) => (
                <Link
                  key={article.slug}
                  href={`/blogs/${article.slug}`}
                  className="group p-3.5 rounded-2xl bg-slate-50 dark:bg-[#070e22] border border-slate-200/80 dark:border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      {article.category}
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors line-clamp-2 mt-0.5">
                      {article.title}
                    </h3>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 group-hover:text-amber-500">
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Core Engineering Services Quick Index */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#0b152d] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                      Specialized Services
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Fast 3–7 day delivery &amp; 100% ownership
                    </p>
                  </div>
                </div>
                <Link
                  href="/services"
                  className="text-xs font-bold text-emerald-500 hover:underline flex items-center gap-1 shrink-0"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <ul className="space-y-2">
                {SERVICES_DATA.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070e22] border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500/50 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-emerald-500 transition-all group"
                    >
                      <span>{service.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified IT Agency • India</span>
              </span>
              <a href="tel:+917895094129" className="font-bold text-slate-800 dark:text-white hover:text-amber-500 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-emerald-500" />
                <span>+91 7895094129</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Row: Top Service Cities & Pan-India Presence */}
        <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#0b152d] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-500 flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                  Website &amp; App Development Across India &amp; Global Markets
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Headquartered in Bharthana, Etawah (UP) — serving 319+ districts across India and international clients
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-bold shrink-0">
              <Link href="/locations" className="text-amber-500 hover:underline flex items-center gap-1">
                <span>All 319+ Cities</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/bihar" className="text-emerald-500 hover:underline flex items-center gap-1">
                <span>Bihar Hub</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/global" className="text-blue-500 hover:underline flex items-center gap-1">
                <Globe className="w-3.5 h-3.5" />
                <span>Global / Offshore</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {FEATURED_CITIES.map((city) => (
              <Link
                key={city.slug}
                href={`/locations/${city.slug}`}
                className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#070e22] border border-slate-200 dark:border-slate-800 hover:border-amber-500/60 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-amber-500 transition-all"
              >
                Website Developer in {city.name} ({city.state})
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
