import GameGridView from '@/components/GameGridView';

export const revalidate = 43200; // Static ISR: regenerate at most every 12 hours (matches 24h scraper)

export default async function Home() {
  return <GameGridView page={1} />;
}
