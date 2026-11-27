import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Website & App Development Guides | Website Banwane Ka Kharcha | Zenith Web Works',
  description:
    'Read actionable guides on website development cost in India, school & coaching management apps, online store setup, and local SEO ranking. Call Founder Dhani Ram Singh at +91 7895094129.',
  keywords: [
    'Website Banwane Ka Kharcha',
    'Website Kaise Banwaye',
    'School Coaching Website Developer',
    'Online Dukan Store Setup',
    'Doctor Clinic Appointment Website',
    'Website Banane Wale Ka Number',
    'Call 7895094129',
    'Call 9193648939',
    'Best Web Developers UP Bihar Delhi',
    'Zenith Web Works Blog',
  ],
  alternates: {
    canonical: '/blogs',
  },
  openGraph: {
    title: 'Website & App Development Guides | Call +91 7895094129 | Zenith Web Works',
    description:
      'Commercial guides on website pricing, school & coaching apps, online store creation, and Google ranking strategies.',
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
