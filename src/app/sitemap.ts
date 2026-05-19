import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://bus-ebus.ua';
  const routes = [
    '',
    '/about',
    '/routes',
    '/fleet',
    '/corporate',
    '/rentals',
    '/faq',
    '/contacts',
    '/booking'
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));
}
