import GameGridView from '@/components/GameGridView';

export const revalidate = 600; // Static ISR: regenerate at most once every 10 minutes

export default async function Home() {
  return <GameGridView page={1} />;
}
