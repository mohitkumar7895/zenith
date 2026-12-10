import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  Phone,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  ChevronRight,
  UserCheck,
  Building2,
} from 'lucide-react';
import { getBlogBySlug, getAllBlogSlugs, BLOG_ARTICLES } from '@/lib/blogArticles';
import HomeLeadCapture from '@/components/HomeLeadCapture';

interface BlogPostProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogBySlug(slug);

  if (!article) {
    return {
      title: 'Article Not Found | Zenith Web Works',
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://zenithwebworks.in';

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    keywords: article.keywords,
    alternates: {
      canonical: `${siteUrl}/blogs/${article.slug}`,
    },
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      url: `${siteUrl}/blogs/${article.slug}`,
      siteName: 'Zenith Web Works',
      locale: 'en_IN',
      type: 'article',
      publishedTime: '2026-11-01T00:00:00.000Z',
      authors: ['Dhani Ram Singh', 'Mohit Kumar'],
      images: [
        {
          url: `${siteUrl}${article.image}`,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.metaTitle,
      description: article.metaDescription,
      images: [`${siteUrl}${article.image}`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
      },
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostProps) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);

  if (!article) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://zenithwebworks.in';
  const otherArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  // Schema.org Article & FAQPage JSON-LD
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.metaDescription,
    image: `${siteUrl}${article.image}`,
    author: [
      {
        '@type': 'Person',
        name: 'Dhani Ram Singh',
        jobTitle: 'Co-Founder & Tech Lead',
        telephone: '+917895094129',
      },
      {
        '@type': 'Person',
        name: 'Mohit Kumar',
        jobTitle: 'Co-Founder & Full-Stack Architect',
        telephone: '+919193648939',
      },
    ],
    publisher: {
      '@type': 'Organization',
      name: 'Zenith Web Works',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
      },
    },
    datePublished: '2026-11-01T00:00:00.000Z',
    dateModified: '2026-12-09T00:00:00.000Z',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/blogs/${article.slug}`,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blogs & Guides',
        item: `${siteUrl}/blogs`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: `${siteUrl}/blogs/${article.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#060d1f] transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-slate-100 dark:bg-[#071126] border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-amber-500 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link href="/blogs" className="hover:text-amber-500 transition-colors">
            Blogs &amp; Guides
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-slate-800 dark:text-slate-200 font-medium truncate max-w-xs sm:max-w-md">
            {article.title}
          </span>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
        {/* Header Section */}
        <header className="space-y-4 mb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20 uppercase tracking-wider">
              {article.category}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Calendar className="w-3.5 h-3.5" />
              {article.date}
            </span>
            <span className="text-slate-400">•</span>
            <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            {article.summary}
          </p>

          {/* Author Byline & Direct Phone CTA */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0b152d] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-orange-500/20">
                ZW
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>By Dhani Ram Singh &amp; Mohit Kumar</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Co-Founders &amp; Senior Web Architects, Zenith Web Works
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="tel:+917895094129"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call: 7895094129</span>
              </a>
              <a
                href="https://wa.me/917895094129?text=Namaste%20Dhani%20Ram%20ji,%20maine%20aapka%20article%20padha%20hai%20aur%20mujhe%20website/app%20ke%20bare%20me%20baat%20karni%20hai."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs shadow-md shadow-emerald-500/20 transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="relative w-full h-64 sm:h-96 rounded-3xl overflow-hidden mb-10 shadow-lg border border-slate-200 dark:border-slate-800">
          <Image src={article.image} alt={article.title} fill className="object-cover" priority />
        </div>

        {/* Article Body Content */}
        <div
          className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-black prose-headings:tracking-tight prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-3 prose-p:leading-relaxed prose-p:text-slate-700 dark:prose-p:text-slate-300 prose-li:text-slate-700 dark:prose-li:text-slate-300 prose-strong:text-slate-900 dark:prose-strong:text-white"
          dangerouslySetInnerHTML={{ __html: article.contentHtml }}
        />

        {/* High-Converting Call-Out Box */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-amber-500/10 via-orange-500/10 to-amber-600/10 border-2 border-amber-500/30 text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-500 border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ready To Launch Your Website Or App?</span>
          </span>

          <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            Apne Business Ko Naye Shikhar Par Le Jayein
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
            Direct hamare technical founders se phone ya WhatsApp par baat karein. Free consultation, complete live demo aur guaranteed 3-7 day delivery.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="tel:+917895094129"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs sm:text-sm shadow-lg shadow-orange-500/25 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call Dhani Ram: +91 7895094129</span>
            </a>
            <a
              href="tel:+919193648939"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white font-black text-xs sm:text-sm transition-all"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Call Mohit: +91 9193648939</span>
            </a>
            <a
              href="https://wa.me/917895094129?text=Namaste%20Zenith%20team,%20mujhe%20website/app%20ke%20bare%20me%20quotation%20chahiye."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs sm:text-sm shadow-lg shadow-emerald-500/25 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>

        {/* FAQs Section */}
        {article.faqs && article.faqs.length > 0 && (
          <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-500" />
              <span>Frequently Asked Questions</span>
            </h3>

            <div className="space-y-4">
              {article.faqs.map((faq, fIdx) => (
                <div
                  key={fIdx}
                  className="p-5 rounded-2xl bg-white dark:bg-[#0b152d] border border-slate-200 dark:border-slate-800 shadow-sm"
                >
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-2">
                    {faq.q}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        <div className="mt-8 flex flex-wrap gap-2 pt-6 border-t border-slate-200 dark:border-slate-800">
          {article.tags.map((tag, tIdx) => (
            <span
              key={tIdx}
              className="px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Other Guides Carousel / Grid */}
        <div className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mb-6">
            Recommended Commercial Guides
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherArticles.map((other) => (
              <Link
                key={other.slug}
                href={`/blogs/${other.slug}`}
                className="group rounded-2xl overflow-hidden bg-white dark:bg-[#0b152d] border border-slate-200 dark:border-slate-800 p-4 hover:border-amber-500 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-32 rounded-xl overflow-hidden mb-3">
                    <Image src={other.image} alt={other.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider">
                    {other.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white line-clamp-2 mt-1 group-hover:text-amber-500 transition-colors">
                    {other.title}
                  </h4>
                </div>
                <div className="mt-3 flex items-center gap-1 text-[11px] font-bold text-amber-500">
                  <span>Read Guide</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>

      {/* Embedded Lead Capture Section */}
      <HomeLeadCapture />
    </div>
  );
}
