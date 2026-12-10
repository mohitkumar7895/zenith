import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Custom Website, Android App & SEO Services',
  description:
    'Full-cycle IT and software development services: custom Next.js websites, Android mobile apps, enterprise CRMs, UI/UX design, and technical SEO with fast 3-7 day delivery. Call +91 7895094129.',
  keywords: [
    'Custom Website Development',
    'Android App Development Services',
    'Web Application Development',
    'Custom CRM Software',
    'Graphic Designing & Branding',
    'SEO & Performance Optimization',
    'Hire Dedicated Developers',
    'IT Outsourcing Services India',
    'Zenith Web Works Services',
  ],
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Website, Android App & SEO Services | Zenith Web Works',
    description:
      'High-impact custom websites, mobile apps, CRM systems, and technical SEO with fast delivery and 100% code ownership. Speak directly with our technical team today.',
    url: '/services',
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
