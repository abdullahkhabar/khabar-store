
import { getApps } from "@/lib/data";
import GamesContent from "@/components/GamesContent";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Android Games",
  description: "Discover and download Android games on Khabar Store.",
};

export default async function GamesPage() {
  const allApps = await getApps();

  const games = allApps.filter(
    (app) => app.kind === "game" && app.published
  );

  const featuredGames = games.filter((game) => game.featured);

  return (
    <GamesContent
      games={games}
      featuredGames={featuredGames}
    />
  );
}
