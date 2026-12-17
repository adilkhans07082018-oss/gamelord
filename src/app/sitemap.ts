import { MetadataRoute } from 'next';
import clientPromise from '@/lib/mongodb';

export const dynamic = 'force-dynamic'; // Cached via Edge CDN headers to avoid large ISR Writes

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.gamelord.site';
  const sitemapEntries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
  ];

  try {
    const client = await clientPromise;
    const db = client.db('GameLord');
    const collection = db.collection('games');

    const [games, categories] = await Promise.all([
      collection
        .find({}, { projection: { _id: 1, created_at: 1 } })
        .sort({ _id: -1 })
        .limit(5000)
        .toArray(),
      collection.distinct('categories'),
    ]);

    const categoryEntries: MetadataRoute.Sitemap = categories
      .filter((c): c is string => typeof c === 'string' && c.trim().length > 0)
      .map((c) => ({
        url: `${baseUrl}/browse?category=${encodeURIComponent(c)}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: 0.9,
      }));

    const gameEntries: MetadataRoute.Sitemap = games.map((game) => ({
      url: `${baseUrl}/games/${game._id.toString()}`,
      lastModified: game.created_at ? new Date(game.created_at) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));

    return [...sitemapEntries, ...categoryEntries, ...gameEntries];
  } catch (error) {
    console.error('Failed to generate sitemap:', error);
    return sitemapEntries;
  }
}
