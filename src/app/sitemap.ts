import type { MetadataRoute } from 'next';
import { SERVICES_DATA } from '@/lib/data';
import { UP_DISTRICTS } from '@/lib/upDistricts';
import { BIHAR_DISTRICTS } from '@/lib/biharDistricts';
import { INDIA_DISTRICTS } from '@/lib/indiaDistricts';
import { BLOG_ARTICLES } from '@/lib/blogArticles';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://zenithwebworks.in';
  const lastModified = new Date();

  // Core static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/global`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/careers`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faqs`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/sitemap`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/locations`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/bihar`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Dynamic Service Keyword Landing Pages (High Commercial Priority)
  const servicePages: MetadataRoute.Sitemap = SERVICES_DATA.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.95,
  }));

  // Dynamic District Landing Pages for all 75 Districts of Uttar Pradesh
  const upDistrictPages: MetadataRoute.Sitemap = UP_DISTRICTS.map((district) => ({
    url: `${baseUrl}/locations/${district.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: district.slug === 'etawah' || district.slug === 'lucknow' || district.slug === 'kanpur-nagar' || district.slug === 'gautam-buddha-nagar' ? 0.85 : 0.7,
  }));

  // Dynamic District Landing Pages for all 38 Districts of Bihar
  const biharDistrictPages: MetadataRoute.Sitemap = BIHAR_DISTRICTS.map((district) => ({
    url: `${baseUrl}/locations/${district.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: district.slug === 'patna' ? 0.8 : 0.7,
  }));

  // Dynamic District Landing Pages for all 76 Districts across 9 other Indian States
  const indiaDistrictPages: MetadataRoute.Sitemap = INDIA_DISTRICTS.map((district) => ({
    url: `${baseUrl}/locations/${district.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: district.slug === 'new-delhi' || district.slug === 'jaipur' || district.slug === 'mumbai' ? 0.8 : 0.7,
  }));

  // Dynamic High-Intent Commercial Blog Guides (Cost, Features, Tech)
  const blogPages: MetadataRoute.Sitemap = BLOG_ARTICLES.map((article) => ({
    url: `${baseUrl}/blogs/${article.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [
    ...staticPages,
    ...servicePages,
    ...upDistrictPages,
    ...biharDistrictPages,
    ...indiaDistrictPages,
    ...blogPages,
  ];
}

