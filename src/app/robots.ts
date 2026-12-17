import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://www.gamelord.site';
  
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/download/', '/*?q='],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
