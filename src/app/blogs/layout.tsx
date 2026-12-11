import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Website & App Development Guides | Pricing & SEO Insights',
  description:
    'Read actionable guides on website development cost in India, school & coaching management apps, online store setup, and local SEO ranking. Call Founder Dhani Ram Singh at +91 9193648939.',
  keywords: [
    'Website Banwane Ka Kharcha',
    'Website Kaise Banwaye',
    'School Coaching Website Developer',
    'Online Dukan Store Setup',
    'Doctor Clinic Appointment Website',
    'Best Web Developers UP Bihar Delhi',
    'Zenith Web Works Blog',
  ],
  alternates: {
    canonical: '/blogs',
  },
  openGraph: {
    title: 'Website & App Development Guides | Zenith Web Works',
    description:
      'Commercial guides on website planning, school & coaching apps, online store creation, and Google ranking strategies.',
    url: '/blogs',
  },
};

export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
