import clientPromise from '@/lib/mongodb';
import { unstable_cache } from 'next/cache';
import { getOptimizedImageUrl } from '@/lib/image';

const featuredTitles = [
  'Grand Theft Auto V / GTA 5 Free',
  'Red Dead Redemption 2 Free',
  'God Of War Free Download (2022)',
  'Death Stranding 2 On The Beach',
  'Far Cry 6 Ultimate Edition'
];

const adultKeywords = ['adult', 'nud', 'nak', 'nsfw', '18+', 'hentai', 'sexual', 'erot', 'porn'];

function formatGame(game: any, isCategoryAdult: boolean) {
  let title = (game.game_title || '').replace(/ free download/i, '').trim();
  title = title
    .replace(/&#038;/g, '&')
    .replace(/&amp;/g, '&')
    .replace(/&#8211;/g, '-')
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"');

  const categories = game.categories || [];
  const tLower = title.toLowerCase();
  const cLower = categories.join(' ').toLowerCase();

  const isAdult = isCategoryAdult
    ? false
    : adultKeywords.some((k) => tLower.includes(k) || cLower.includes(k));

  let displaySize = game.game_size;
  if (!displaySize || displaySize.toLowerCase() === 'not found' || displaySize === 'Unknown Size') {
    const sysReq = game.system_requirements || '';
    const storageMatch = sysReq.match(/(?:Storage|Hard Drive|Space).*?(\d+(?:\.\d+)?\s*(?:MB|GB|TB|KB))/i);
    displaySize = storageMatch && storageMatch[1] ? `~${storageMatch[1]}` : 'Unknown';
  }

  let rawPoster = game.poster_image || null;
  if (rawPoster) {
    rawPoster = rawPoster.replace(/-\d{2,4}x\d{2,4}(\.[a-zA-Z]+)$/, '$1');
  }
  const highResPoster = rawPoster ? getOptimizedImageUrl(rawPoster, 320) : null;
  const firstScreenshot = game.screenshots?.[0] ? getOptimizedImageUrl(game.screenshots[0], 320) : null;

  return {
    id: game._id.toString(),
    title,
    size: displaySize,
    website: game.website_name,
    poster_image: highResPoster,
    categories,
    isAdult,
    screenshots: firstScreenshot ? [firstScreenshot] : [],
  };
}

export const getCachedHeroGames = unstable_cache(
  async () => {
    try {
      const client = await clientPromise;
      const db = client.db('GameLord');
      const heroQuery = {
        $or: featuredTitles.map((t) => ({
          game_title: { $regex: t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' },
        })),
      };
      const rawHeroGames = await db
        .collection('games')
        .find(heroQuery, {
          projection: {
            game_title: 1,
            game_size: 1,
            website_name: 1,
            poster_image: 1,
            categories: 1,
            system_requirements: 1,
            screenshots: { $slice: 1 },
          },
        })
        .limit(10)
        .toArray();

      return rawHeroGames
        .map((g) => {
          const formatted = formatGame(g, false);
          return {
            ...formatted,
            poster_image: g.poster_image ? getOptimizedImageUrl(g.poster_image, 1400) : formatted.poster_image,
          };
        })
        .sort((a, b) => {
          const aIdx = featuredTitles.findIndex((t) => new RegExp(t.split(' ')[0], 'i').test(a.title));
          const bIdx = featuredTitles.findIndex((t) => new RegExp(t.split(' ')[0], 'i').test(b.title));
          return (aIdx === -1 ? 99 : aIdx) - (bIdx === -1 ? 99 : bIdx);
        })
        .slice(0, 5);
    } catch {
      return [];
    }
  },
  ['homepage-hero-games-v2'],
  { revalidate: 86400 }
);

async function fetchGamesFromDb(page: number, limit: number, categoryKey: string, searchKey: string) {
  const client = await clientPromise;
  const db = client.db('GameLord');
  const skip = (page - 1) * limit;
  const collection = db.collection('games');

  const query: Record<string, any> = {};
  if (categoryKey) {
    query.categories = categoryKey;
  }
  if (searchKey) {
    query.$text = { $search: searchKey };
  }

  const hasFilter = Boolean(categoryKey || searchKey);

  const [games, totalGames] = await Promise.all([
    collection
      .find(query, {
        projection: {
          game_title: 1,
          game_size: 1,
          website_name: 1,
          poster_image: 1,
          categories: 1,
          system_requirements: 1,
          screenshots: { $slice: 1 },
        },
      })
      .sort({ _id: -1 })
      .skip(skip)
      .limit(limit)
      .toArray(),
    hasFilter ? collection.countDocuments(query) : collection.estimatedDocumentCount(),
  ]);

  const isCategoryAdult = categoryKey
    ? adultKeywords.some((k) => categoryKey.toLowerCase().includes(k))
    : false;

  return {
    games: games.map((g) => formatGame(g, isCategoryAdult)),
    totalPages: Math.ceil(totalGames / limit),
  };
}

const getCachedGamesQuery = unstable_cache(
  async (page: number, limit: number, categoryKey: string) =>
    fetchGamesFromDb(page, limit, categoryKey, ''),
  ['games-grid-v3'],
  { revalidate: 43200 }
);

export async function getGamesData(page: number, limit: number = 40, category?: string, searchQuery?: string) {
  const categoryKey = category || '';
  const searchKey = searchQuery || '';
  const needHero = !categoryKey && !searchKey;

  const [gridData, heroGames] = await Promise.all([
    searchKey
      ? fetchGamesFromDb(page, limit, categoryKey, searchKey)
      : getCachedGamesQuery(page, limit, categoryKey),
    needHero ? getCachedHeroGames() : Promise.resolve([]),
  ]);

  return {
    games: gridData.games,
    totalPages: gridData.totalPages,
    heroGames,
  };
}

const getCachedRelatedByCategory = unstable_cache(
  async (categoryKey: string) => {
    try {
      const client = await clientPromise;
      const db = client.db('GameLord');
      const collection = db.collection('games');

      const query: Record<string, any> = categoryKey !== 'all' ? { categories: categoryKey } : {};
      const docs = await collection
        .find(query, {
          projection: {
            game_title: 1,
            game_size: 1,
            website_name: 1,
            poster_image: 1,
            categories: 1,
            system_requirements: 1,
            screenshots: { $slice: 1 },
          },
        })
        .sort({ _id: -1 })
        .limit(9)
        .toArray();

      return docs.map((d) => formatGame(d, false));
    } catch {
      return [];
    }
  },
  ['related-games-cat-v1'],
  { revalidate: 43200 }
);

export async function getRelatedGames(excludeId: string, category?: string) {
  const cached = await getCachedRelatedByCategory(category || 'all');
  return cached.filter((g) => g.id !== excludeId).slice(0, 6);
}
