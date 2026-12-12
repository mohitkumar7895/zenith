import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InquiryModal from '@/components/InquiryModal';
import FloatingActions from '@/components/FloatingActions';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://zenithwebworks.in';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Zenith Web Works | Website & App Development Company India',
    template: '%s | Zenith Web Works',
  },
  description:
    'Custom Next.js websites, Android mobile apps, e-commerce stores & business CRMs delivered in 3-7 days with free 1-year hosting and 100% code ownership. Call +91 9193648939.',
  keywords: [
    'Zenith Web Works',
    'Website Development Company in India',
    'Best Website Development Company',
    'Android App Development Company India',
    'Custom Web App & CRM Solutions',
    'E-Commerce Website Design Company',
    'Next.js Development Agency',
    'Website Designer in Etawah UP',
    'Software Development Company Uttar Pradesh',
    'Affordable Web Design for Small Business',
    'Coaching Institute Website & App Developer',
    'Hospital Clinic Doctor Website Design',
    'Local SEO & Google Maps Ranking India',
    'Hire Dedicated Web Developers India',
  ],
  authors: [{ name: 'Zenith Web Works', url: siteUrl }],
  creator: 'Zenith Web Works',
  publisher: 'Zenith Web Works',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
  alternates: {
    canonical: '/',
  },

  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Zenith Web Works',
    title: 'Zenith Web Works | Website & App Development Company India',
    description:
      'High-speed custom websites, Android applications, and bespoke software systems. Fast 3-7 days delivery with 100% code ownership. Call +91 9193648939 for instant quotation.',
    images: [
      {
        url: '/icon.png',
        width: 512,
        height: 512,
        alt: 'Zenith Web Works - Software & Web Development Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zenith Web Works | Website & App Development Company India',
    description:
      'High-speed websites & Android apps delivered in 3-7 days with 100% code ownership. Call +91 9193648939.',
    images: ['/icon.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
};

const jsonLdSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Zenith Web Works',
      description: 'Best Custom Website & Mobile App Development Company in India',
      publisher: {
        '@id': `${siteUrl}/#organization`,
      },
    },
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Zenith Web Works',
      url: siteUrl,
      logo: `${siteUrl}/icon.png`,
      description:
        'Award-winning IT and software engineering agency delivering custom websites, Android apps, custom CRMs, UI/UX design, and cloud hosting worldwide.',
      email: 'infozenithwebworks@gmail.com',
      telephone: '+919193648939',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+919193648939',
          contactType: 'customer service',
          areaServed: 'IN',
          availableLanguage: ['Hindi', 'English'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+919193648939',
          contactType: 'technical support',
          areaServed: 'IN',
          availableLanguage: ['Hindi', 'English'],
        },
      ],
      sameAs: [
        'https://maps.google.com/?q=Zenith+Web+Works+Bharthana+Etawah',
      ],
    },
    {
      '@type': ['LocalBusiness', 'ProfessionalService'],
      '@id': `${siteUrl}/#service`,
      name: 'Zenith Web Works',
      url: siteUrl,
      logo: `${siteUrl}/icon.png`,
      image: `${siteUrl}/hero-bg.jpg`,
      telephone: '+919193648939',
      hasMap: 'https://maps.google.com/?q=Zenith+Web+Works+Bharthana+Etawah',
      sameAs: [
        'https://maps.google.com/?q=Zenith+Web+Works+Bharthana+Etawah',
      ],
      description:
        'Custom web development, mobile app development, CRM solutions, and digital marketing company with fast 3-7 day delivery and 100% source code ownership. Call +91 9193648939.',
      priceRange: '₹₹',
      currenciesAccepted: 'INR, USD, EUR, GBP',
      paymentAccepted: 'UPI, Net Banking, Credit Card, Wire Transfer',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Bidhuna Road, Bharthana',
        addressLocality: 'Etawah',
        addressRegion: 'Uttar Pradesh',
        postalCode: '206242',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 26.7533,
        longitude: 79.2312,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '08:00',
          closes: '22:00',
        },
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '148',
        bestRating: '5',
        worstRating: '1',
      },
      review: [
        {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Rajesh Verma' },
          reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
          reviewBody:
            'Zenith Web Works built our coaching institute website and student admission portal in just 5 days. We receive consistent inquiries from Google every day.',
        },
        {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Dr. Priya Mishra' },
          reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
          reviewBody:
            'Our clinic website and online appointment system are ultra-fast. Patients find us directly on Google Maps and book visits via call and WhatsApp.',
        },
      ],
      areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'AdministrativeArea', name: 'Uttar Pradesh' },
        { '@type': 'AdministrativeArea', name: 'Bihar' },
        { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Kingdom' },
        { '@type': 'Country', name: 'Canada' },
        { '@type': 'Country', name: 'Australia' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'IT & Software Development Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Custom Website Development',
              description:
                'High-converting, responsive business websites built with Next.js & React with fast delivery.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Android Mobile App Development',
              description:
                'Native Kotlin & Flutter Android apps for business and startups with Play Store deployment.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'E-Commerce Website Development',
              description:
                'Full online store with payment gateway, cart, order tracking, and admin dashboard.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Custom CRM & Web App Development',
              description:
                'Custom business automation, internal workflows, billing portals, and enterprise CRM solutions.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'SEO & Performance Optimization',
              description:
                'Local SEO, Google ranking optimization, Core Web Vitals, and lead generation.',
            },
          },
        ],
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdSchema).replace(/</g, '\\u003c'),
          }}
        />
        <Script
          id="zenith-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const t = localStorage.getItem('zenith_theme');
                if (t === 'dark') {
                  document.documentElement.classList.add('dark');
                  document.documentElement.setAttribute('data-theme', 'dark');
                } else {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.setAttribute('data-theme', 'light');
                }
                const a = localStorage.getItem('zenith_accent');
                if (a === 'amber' || a === 'indigo' || a === 'emerald' || a === 'cyan') {
                  document.documentElement.setAttribute('data-accent', a);
                } else {
                  document.documentElement.setAttribute('data-accent', 'amber');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-amber-500 selection:text-black`}>
        <AppProvider>
          <Navbar />
          <main className="flex-1 pb-16 sm:pb-0">{children}</main>
          <Footer />
          <InquiryModal />
          <FloatingActions />
        </AppProvider>
      </body>
    </html>
  );
}
