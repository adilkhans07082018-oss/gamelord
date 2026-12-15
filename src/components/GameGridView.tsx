import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import AdBanner from '@/components/AdBanner';
import NativeAdBanner from '@/components/NativeAdBanner';
import FallbackImage from '@/components/FallbackImage';
import { getGamesData } from '@/lib/games';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

const getMockImage = (index: number, type: 'landscape' | 'portrait' = 'portrait') => {
  const landscapes = [
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800',
    'https://images.unsplash.com/photo-1605901309584-818e25960b8f?q=80&w=800',
    'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800',
    'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=800',
    'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?q=80&w=800',
    'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800',
  ];
  const portraits = [
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400&h=600&fit=crop',
    'https://images.unsplash.com/photo-1605901309584-818e25960b8f?q=80&w=400&h=600&fit=crop',
    'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=400&h=600&fit=crop',
    'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=400&h=600&fit=crop',
    'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?q=80&w=400&h=600&fit=crop',
    'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=400&h=600&fit=crop',
  ];
  return type === 'landscape' ? landscapes[index % landscapes.length] : portraits[index % portraits.length];
};

interface GameGridViewProps {
  page?: number;
  category?: string;
  q?: string;
}

export default async function GameGridView({ page = 1, category, q }: GameGridViewProps) {
  const { games, totalPages, heroGames } = await getGamesData(page, 40, category, q);

  if (!games || games.length === 0) {
    const buildPageHref = (targetPage: number) => {
    if (targetPage === 1 && !category && !q) {
      return '/#games-grid';
    }
    const params = new URLSearchParams();
    params.set('page', String(targetPage));
    if (category) params.set('category', category);
    if (q) params.set('q', q);
    return `/browse?${params.toString()}#games-grid`;
  };

  return (
      <div className="min-h-screen flex flex-col items-center justify-center dark:bg-[#0a0a0a] bg-gray-50 text-center p-4">
        <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
          {q ? `No results found for "${q}"` : 'No games found.'}
        </h1>
        <p className="text-gray-500 max-w-md">
          {q
            ? "We couldn't find any games matching your search. Try different keywords or browse the categories."
            : 'Please make sure the scraper has populated the GameLord database.'}
        </p>
        {q && (
          <Link href="/" className="mt-8 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full transition-colors">
            Clear Search
          </Link>
        )}
      </div>
    );
  }

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, page - Math.floor(maxVisiblePages / 2));
    let endPage = startPage + maxVisiblePages - 1;
    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const buildPageHref = (targetPage: number) => {
    if (targetPage === 1 && !category && !q) {
      return '/#games-grid';
    }
    const params = new URLSearchParams();
    params.set('page', String(targetPage));
    if (category) params.set('category', category);
    if (q) params.set('q', q);
    return `/browse?${params.toString()}#games-grid`;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a] font-sans pb-20 transition-colors duration-300">
      <div className="w-full px-4 sm:px-8 lg:px-12 pt-8">
        {!q && !category && heroGames && heroGames.length > 0 && <HeroSlider games={heroGames} />}

        <AdBanner adsterraId="29da248d0d73c1ca465632b43d8e6e90" width={728} height={90} />

        <section id="games-grid" className="mb-16 scroll-mt-24">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white uppercase">
              {category
                ? category.toLowerCase().endsWith('games')
                  ? category
                  : `${category} Games`
                : page === 1
                  ? 'All Games'
                  : `All Games - Page ${page}`}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4 lg:gap-6">
            {games.map((game, i) => (
              <Link
                href={`/games/${game.id}`}
                key={game.id}
                prefetch={i < 12 ? undefined : false}
                className="group flex flex-col relative rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:z-10 shadow-sm hover:shadow-2xl border border-transparent hover:border-blue-500/50 dark:hover:border-blue-400/50"
              >
                <div className="aspect-[3/4] w-full bg-gray-200 dark:bg-zinc-800 relative overflow-hidden">
                  <FallbackImage
                    src={game.poster_image || getMockImage(i, 'portrait')}
                    fallbackSrc={game.screenshots?.[0] || getMockImage(i, 'portrait')}
                    priority={i < 8}
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${game.isAdult ? 'adult-content-image' : ''}`}
                    alt={game.title}
                  />
                  {game.isAdult && (
                    <div className="adult-content-overlay absolute inset-0 flex items-center justify-center opacity-0 z-10 transition-opacity bg-black/40">
                      <span className="bg-red-600/90 text-white font-extrabold px-3 py-1 rounded-lg border border-red-400 backdrop-blur-sm text-sm tracking-widest shadow-lg">
                        18+
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity z-20 pointer-events-none"></div>
                </div>
                <div className="absolute bottom-0 left-0 w-full p-3 flex flex-col z-20">
                  <h3 className="text-white font-bold text-sm leading-tight line-clamp-2 mb-1.5 drop-shadow-md">{game.title}</h3>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-blue-400 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
                      {game.size}
                    </span>
                    {game.categories && game.categories.length > 0 && (
                      <>
                        <span className="text-gray-400 text-[10px]">•</span>
                        <span className="text-purple-400 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider truncate max-w-[80px] sm:max-w-[100px]">
                          {game.categories[0]}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Mainstream Native 4:1 Ad Grid & 300x250 Banner above Pagination */}
        <NativeAdBanner />
        <AdBanner adsterraId="10ca52da0c6b521eecfc32bac678bc5f" width={300} height={250} className="my-8" />

        {/* Pagination Controls */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 my-16">
          <Link
            href={page > 1 ? buildPageHref(1) : '#games-grid'}
            prefetch={false}
            className={`flex items-center gap-1.5 px-4 sm:px-5 py-3 font-bold rounded-xl transition-all text-sm ${
              page > 1
                ? 'bg-white dark:bg-[#1a1a1a] text-gray-900 dark:text-white shadow-sm hover:shadow-md border border-gray-200 dark:border-white/10 hover:border-blue-500'
                : 'bg-gray-50 dark:bg-white/5 text-gray-400 dark:text-gray-600 border border-transparent cursor-not-allowed pointer-events-none'
            }`}
          >
            <ChevronsLeft className="w-4 h-4" />
            <span className="hidden sm:inline">First Page</span>
          </Link>

          <Link
            href={page > 1 ? buildPageHref(page - 1) : '#games-grid'}
            prefetch={false}
            className={`flex items-center gap-2 px-5 py-3 font-bold rounded-xl transition-all text-sm ${
              page > 1
                ? 'bg-white dark:bg-[#1a1a1a] text-gray-900 dark:text-white shadow-sm hover:shadow-md border border-gray-200 dark:border-white/10 hover:border-blue-500'
                : 'bg-gray-50 dark:bg-white/5 text-gray-400 dark:text-gray-600 border border-transparent cursor-not-allowed pointer-events-none'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </Link>

          <div className="flex items-center gap-1.5 mx-2">
            {getPageNumbers().map((num) => (
              <Link
                key={num}
                href={buildPageHref(num)}
                prefetch={false}
                className={`w-10 h-10 flex items-center justify-center font-bold rounded-xl transition-all text-sm ${
                  num === page
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-white dark:bg-[#1a1a1a] text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 border border-gray-200 dark:border-white/10'
                }`}
              >
                {num}
              </Link>
            ))}
          </div>

          <Link
            href={page < totalPages ? buildPageHref(page + 1) : '#games-grid'}
            prefetch={false}
            className={`flex items-center gap-2 px-5 py-3 font-bold rounded-xl transition-all text-sm ${
              page < totalPages
                ? 'bg-white dark:bg-[#1a1a1a] text-gray-900 dark:text-white shadow-sm hover:shadow-md border border-gray-200 dark:border-white/10 hover:border-blue-500'
                : 'bg-gray-50 dark:bg-white/5 text-gray-400 dark:text-gray-600 border border-transparent cursor-not-allowed pointer-events-none'
            }`}
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </Link>

          <Link
            href={page < totalPages ? buildPageHref(totalPages) : '#games-grid'}
            prefetch={false}
            className={`flex items-center gap-1.5 px-4 sm:px-5 py-3 font-bold rounded-xl transition-all text-sm ${
              page < totalPages
                ? 'bg-white dark:bg-[#1a1a1a] text-gray-900 dark:text-white shadow-sm hover:shadow-md border border-gray-200 dark:border-white/10 hover:border-blue-500'
                : 'bg-gray-50 dark:bg-white/5 text-gray-400 dark:text-gray-600 border border-transparent cursor-not-allowed pointer-events-none'
            }`}
          >
            <span className="hidden sm:inline">Last Page ({totalPages})</span>
            <span className="sm:hidden">Last</span>
            <ChevronsRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
