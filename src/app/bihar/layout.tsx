import type { Metadata } from 'next';
import React from 'react';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://zenithwebworks.in';

export const metadata: Metadata = {
  title: 'Website & Mobile App Development Company in Bihar',
  description:
    'Top software agency in Bihar. Next.js websites, Flutter Android mobile apps, Coaching ERP, Hospital CRM & local SEO. Fast 3-7 day delivery and 100% code ownership across all 38 districts of Bihar. Call +91 7895094129.',
  keywords: [
    'Website Development Company in Bihar',
    'Best App Development Company in Bihar',
    'Software Company in Patna Bihar',
    'Web Design Agency Bihar',
    'Coaching Institute App Developer Bihar',
    'Hospital Management Software Bihar',
    'E-commerce Website Designer Bihar',
    'Custom CRM Developer Bihar',
    'SEO Agency in Bihar',
    'Zenith Web Works Bihar',
    'Muzaffarpur Website Designer',
    'Gaya App Developer',
    'Darbhanga Website Developer',
    'Bhagalpur Silk E-Commerce',
  ],
  alternates: {
    canonical: `${siteUrl}/bihar`,
  },
  openGraph: {
    title: 'Website & Mobile App Development Company in Bihar | Zenith Web Works',
    description:
      'Empowering businesses across all 38 districts of Bihar with fast Next.js websites, mobile apps, and customer-generating SEO.',
    url: `${siteUrl}/bihar`,
    siteName: 'Zenith Web Works',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: `${siteUrl}/icon.png`,
        width: 512,
        height: 512,
        alt: 'Zenith Web Works Bihar - IT & Web Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website & App Development Company in Bihar | Zenith Web Works',
    description:
      'High-performance Next.js websites & mobile apps for Bihar businesses. Call +91 7895094129 for a free consultation.',
    images: [`${siteUrl}/icon.png`],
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

export default function BiharLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Zenith Web Works - Bihar',
    image: `${siteUrl}/icon.png`,
    '@id': `${siteUrl}/bihar#service`,
    url: `${siteUrl}/bihar`,
    telephone: '+91 7895094129',
    priceRange: '₹₹',
    currenciesAccepted: 'INR, USD',
    paymentAccepted: 'UPI, Net Banking, Credit Card',
    openingHours: 'Mo,Tu,We,Th,Fr,Sa 09:30-19:30',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Patna',
      addressRegion: 'Bihar',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '25.5941',
      longitude: '85.1376',
    },
    areaServed: [
      {
        '@type': 'State',
        name: 'Bihar',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Patna',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Muzaffarpur',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Gaya',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Darbhanga',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Bhagalpur',
      },
    ],
    description:
      'Premier website development, Android application engineering, coaching software, and Google SEO company serving businesses across all 38 districts of Bihar.',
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
        name: 'Bihar Locations',
        item: `${siteUrl}/bihar`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
