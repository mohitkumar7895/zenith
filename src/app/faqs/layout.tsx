import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Website & App Development FAQs',
  description:
    'Clear answers on custom website estimates, 3-7 day delivery, 100% code ownership, local SEO, and Android app launches. Speak with founders directly on +91 9193648939.',
  keywords: [
    'Web Development FAQs',
    'Website Development Cost India',
    'IT Services Questions',
    'Mobile App Timeline',
    'Code Ownership',
    'Software Pricing & Estimates',
    'Zenith Web Works FAQ',
  ],
  alternates: {
    canonical: '/faqs',
  },
  openGraph: {
    title: 'Website & App Development FAQs | Zenith Web Works',
    description:
      'Clear answers on custom website development, timelines, code ownership, and direct phone consultation.',
    url: '/faqs',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How are website and app development estimates decided at Zenith Web Works?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every project is custom-scoped based on your features—responsive business websites, e-commerce online stores with UPI payment gateways, or custom CRMs and Android apps. Call +91 9193648939 for a free custom quote.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does it take to build and deploy a website or app?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Standard business websites take 3 to 5 working days. Comprehensive e-commerce portals take 5 to 7 days, and custom Android mobile apps take 10 to 20 days. Clients receive staging preview links at each stage.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do we get started or talk to your team directly?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You can directly call or WhatsApp our co-founders Dhani Ram Singh at +91 9193648939 or Mohit Kumar at +91 9193648939. We explain the complete roadmap and share live demo links with zero obligation.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I get complete ownership of the code and website assets?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! You receive 100% intellectual property ownership of your codebase, database, domain credentials, and design assets upon project delivery.',
      },
    },
    {
      '@type': 'Question',
      name: 'Will our website rank on Google Search (SEO)?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, every website comes with On-Page SEO, Google Search Console indexing, local Schema markup, and Google Business Profile optimization to help local customers find and call you.',
      },
    },
  ],
};

export default function FaqsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />
      {children}
    </>
  );
}
