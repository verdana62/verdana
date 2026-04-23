import HomePageContent from "@/components/home-page-content";
import { getCities, getTrees, getCleanups } from "@/lib/data";

export default async function HomePage() {
  const [cities, trees, cleanups] = await Promise.all([
    getCities(),
    getTrees(),
    getCleanups(),
  ]);

  return <HomePageContent cities={cities} trees={trees} cleanups={cleanups} />;
}
