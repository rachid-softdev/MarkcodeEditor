import type { MetadataRoute } from 'next';

const BASE_URL =
  process.env["NEXT_PUBLIC_APP_URL"] ??
  process.env["NEXT_PUBLIC_BASE_URL"] ??
  "https://markflow.dev";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/dashboard/', '/settings/', '/billing/', '/admin/', '/auth/'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
