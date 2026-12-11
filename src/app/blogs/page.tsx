'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { BookOpen, Calendar, Clock, ArrowRight, Sparkles, Tag, PlayCircle } from 'lucide-react';
import PageHeaderBanner from '@/components/PageHeaderBanner';
import VideoPlayerModal from '@/components/VideoPlayerModal';

interface Article {
  id: string | number;
  slug?: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  videoUrl?: string;
  summary: string;
  tags: string[];
}

const DEFAULT_ARTICLES: Article[] = [
  {
    id: 'website-banwane-ka-kharcha-guide',
    title: 'Website Banwane Ka Kharcha Kitna Hota Hai? Complete 2026 Price & Timeline Guide',
    category: 'Client Pricing Guide',
    date: 'November 2026',
    readTime: '4 min read',
    image: '/services/web-dev.jpg',
    summary: 'Small business, shopkeeper, school, doctor ya startup ke liye website banwane me kitna kharcha aata hai? Hosting, domain, SSL aur development ka transparent breakdown. Call Dhani Ram (+91 7895094129) for free quote.',
    tags: ['Website Price Guide', 'Low Cost Website', 'Small Business', 'Call 7895094129'],
  },
  {
    id: 'school-coaching-website-app-guide',
    title: 'School & Coaching Institute Ke Liye Website Aur Android Mobile App Kaise Banwaye?',
    category: 'Education Solutions',
    date: 'November 2026',
    readTime: '5 min read',
    image: '/services/android-app.jpg',
    summary: 'Student admission portal, online fees collection, attendance aur study material mobile application. 3 se 7 din me live deployment full source code ke saath.',
    tags: ['School Website', 'Coaching App', 'Fees Management', 'Android App'],
  },
  {
    id: 'ecommerce-online-dukan-store-setup',
    title: 'Apni Dukan Ko Online Kaise Le Jayein: E-Commerce Store & UPI Payment Gateway Setup',
    category: 'Retail & E-Commerce',
    date: 'October 2026',
    readTime: '6 min read',
    image: '/services/web-dev.jpg',
    summary: 'Retail stores, clothing brands aur wholesalers ke liye mobile-friendly shopping cart, PhonePe/Paytm/Razorpay UPI payment gateway aur customer order tracking setup.',
    tags: ['Online Dukan', 'E-Commerce Website', 'Payment Gateway', 'UPI Payments'],
  },
  {
    id: 'doctor-clinic-hospital-website-booking',
    title: 'Doctor, Clinic Aur Hospital Ke Liye Online Appointment Booking Website Ke Fayde',
    category: 'Healthcare Solutions',
    date: 'October 2026',
    readTime: '4 min read',
    image: '/services/seo.jpg',
    summary: 'Patient appointment scheduling, doctor profile, OPD timings aur Google Maps location setup. Mareezon ko seedha call aur WhatsApp booking ki suvidha.',
    tags: ['Hospital Website', 'Doctor Appointment', 'Clinic Portal', 'Local SEO'],
  },
  {
    id: 'local-business-google-ranking-near-me',
    title: 'Local Business Ko Google Maps Aur Search Par #1 Kaise Rank Karein (Near Me SEO)',
    category: 'Local SEO & Growth',
    date: 'September 2026',
    readTime: '5 min read',
    image: '/services/seo.jpg',
    summary: 'Google Business Profile, customer reviews, local citations aur speed optimization se dukan ya service par daily 10 se 20 customer calls pane ka proven formula.',
    tags: ['Google Maps Ranking', 'Local SEO', 'Near Me Searches', 'More Calls'],
  },
  {
    id: 'custom-crm-billing-software-development',
    title: 'Custom Billing & CRM Software: Excel Sheets Ke Jhanjhat Se Chutkara Payein',
    category: 'Business Automation',
    date: 'September 2026',
    readTime: '5 min read',
    image: '/services/hosting.jpg',
    summary: 'GST invoice generation, customer ledger, inventory management aur automatic WhatsApp notification software. Zero monthly recurring fee.',
    tags: ['Billing Software', 'Custom CRM', 'GST Invoice', 'Business Automation'],
  },
];

export default function BlogsPage() {
  const { openConsultationModal } = useApp();
  const [articles, setArticles] = React.useState<Article[]>(DEFAULT_ARTICLES);
  const [loading, setLoading] = React.useState(true);
  const [activeVideo, setActiveVideo] = React.useState<{
    title: string;
    subtitle?: string;
    videoUrl: string;
  } | null>(null);

  React.useEffect(() => {
    fetch('/api/blogs')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.blogs) && data.blogs.length > 0) {
          setArticles(data.blogs);
        }
      })
      .catch((err) => console.warn('Could not load dynamic blogs:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#060d1f] transition-colors duration-300">
      {/* Background Image Banner with Page Title */}
      <PageHeaderBanner title="Our Blogs" bgImage="/services/seo.jpg" />

      <div className="max-w-6xl mx-auto py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        {/* Featured Article */}
        <div className="mb-16 rounded-3xl overflow-hidden bg-white dark:bg-[#0b152d] border border-slate-200 dark:border-slate-800 shadow-xl grid grid-cols-1 lg:grid-cols-2">
          <Link href={`/blogs/${articles[0].slug}`} className="relative min-h-[300px] lg:min-h-full block group overflow-hidden">
            <Image
              src={articles[0].image}
              alt={articles[0].title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-amber-500 text-white text-xs font-bold uppercase tracking-wider">
              Featured Guide
            </span>
          </Link>

          <div className="p-8 sm:p-12 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="text-amber-500 font-bold">{articles[0].category}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{articles[0].date}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{articles[0].readTime}</span>
              </div>

              <Link href={`/blogs/${articles[0].slug}`}>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white hover:text-amber-500 transition-colors">
                  {articles[0].title}
                </h2>
              </Link>

              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {articles[0].summary}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {articles[0].tags.map((tag, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center gap-4">
              <Link
                href={`/blogs/${articles[0].slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-amber-500 hover:bg-amber-600 text-white shadow-md shadow-amber-500/20 transition-all cursor-pointer"
              >
                <span>Read Full Guide & Pricing Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={() => openConsultationModal(`Blog Inquiry: ${articles[0].title}`)}
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-amber-500 transition-colors cursor-pointer"
              >
                <span>Request Custom Quote</span>
              </button>
            </div>
          </div>
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.slice(1).map((art) => (
            <div
              key={art.id}
              className="rounded-2xl overflow-hidden bg-white dark:bg-[#0b152d] border border-slate-200 dark:border-slate-800 hover:border-amber-500/60 shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Link href={`/blogs/${art.slug}`} className="relative w-full h-48 block group overflow-hidden">
                  <Image src={art.image} alt={art.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-amber-400 text-[11px] font-bold">
                    {art.category}
                  </span>
                </Link>

                <div className="p-6">
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 mb-2">
                    <span>{art.date}</span>
                    <span>•</span>
                    <span>{art.readTime}</span>
                  </div>

                  <Link href={`/blogs/${art.slug}`}>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white hover:text-amber-500 transition-colors leading-snug">
                      {art.title}
                    </h3>
                  </Link>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {art.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {art.tags.slice(0, 3).map((tag, tIdx) => (
                      <span key={tIdx} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

                <div className="p-6 pt-0 flex gap-2">
                  <Link
                    href={`/blogs/${art.slug || art.id}`}
                    className="flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-white bg-slate-100 dark:bg-slate-900 hover:bg-amber-500 transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  {art.videoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveVideo({
                          title: art.title,
                          subtitle: art.category,
                          videoUrl: art.videoUrl!,
                        })
                      }
                      className="px-3 py-2.5 rounded-xl text-xs font-bold text-white bg-rose-500 hover:bg-rose-600 transition-all flex items-center gap-1 cursor-pointer"
                      title="Watch Video"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      <span>Video</span>
                    </button>
                  )}
                  <button
                    onClick={() => openConsultationModal(`Blog Discuss: ${art.title}`)}
                    className="px-3 py-2.5 rounded-xl text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-500 hover:text-white transition-all cursor-pointer"
                    title="Ask a Question"
                  >
                    Ask
                  </button>
                </div>
            </div>
          ))}
        </div>
      </div>

      {activeVideo && (
        <VideoPlayerModal
          isOpen={!!activeVideo}
          onClose={() => setActiveVideo(null)}
          title={activeVideo.title}
          subtitle={activeVideo.subtitle}
          videoUrl={activeVideo.videoUrl}
        />
      )}
    </div>
  );
}
