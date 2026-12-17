import { ObjectId } from 'mongodb';
import clientPromise from '@/lib/mongodb';
import * as cheerio from 'cheerio';
import MediaGallery from './MediaGallery';
import { getOptimizedImageUrl } from '@/lib/image';

interface DynamicMediaGalleryProps {
  gameId: string;
  gameLink: string;
  poster: string | null;
  initialScreenshots?: string[];
  initialTrailer?: string | null;
}

export default async function DynamicMediaGallery({ gameId, gameLink, poster, initialScreenshots, initialTrailer }: DynamicMediaGalleryProps) {
  let screenshots = initialScreenshots || [];
  let trailer = initialTrailer || null;

  // Only scrape once if screenshots are missing (saved to MongoDB; no Vercel Data Cache write)
  if ((!screenshots || screenshots.length === 0) && gameLink) {
    try {
      const fetchRes = await fetch(gameLink, {
        cache: 'no-store',
        signal: AbortSignal.timeout(3500),
      });
      if (fetchRes.ok) {
        const html = await fetchRes.text();
        const $ = cheerio.load(html);

        const imgs: string[] = [];
        $('.entry-content img, .entry img, .page-content img').each((i: number, el: any) => {
          const src = $(el).attr('data-src') || $(el).attr('data-lazy-src') || $(el).attr('src');
          if (src && !src.includes('avatar') && !src.includes('logo') && !src.includes('icon') && !src.includes('Repack-Games.jpg')) {
            imgs.push(src);
          }
        });
        const uniqImgs = [...new Set(imgs)]
          .filter((s) => s && s.startsWith('http'))
          .map((s) => s.replace(/-\d{2,4}x\d{2,4}(\.[a-zA-Z]+)$/, '$1'));

        if (uniqImgs.length > 0) screenshots = uniqImgs.slice(0, 8);

        $('iframe').each((i: number, el: any) => {
          const src = $(el).attr('data-src') || $(el).attr('src');
          if (src && src.includes('youtube.com')) {
            trailer = src;
          }
        });

        if (screenshots.length > 0 || trailer) {
          const client = await clientPromise;
          const db = client.db('GameLord');
          db.collection('games')
            .updateOne({ _id: new ObjectId(gameId) }, { $set: { screenshots, trailer } })
            .catch(() => {});
        }
      }
    } catch {
      // Non-fatal timeout/fetch error: avoid burning serverless CPU waiting on external host
    }
  }

  const optimizedScreenshots = (screenshots || []).map((s) => getOptimizedImageUrl(s, 1200));

  return (
    <MediaGallery poster={poster} screenshots={optimizedScreenshots} trailer={trailer} />
  );
}
