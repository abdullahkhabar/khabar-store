
import { getApps } from "@/lib/data";
import CategoriesContent from "@/components/CategoriesContent";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Categories",
  description:
    "Explore Android games and applications by category on Khabar Store.",
};

export default async function CategoriesPage() {
  const allApps = await getApps();
  const apps = allApps.filter((app) => app.published);

  const categories = Array.from(
    new Set(
      apps
        .map((app) => app.category?.trim())
        .filter((category): category is string => Boolean(category))
    )
  ).sort((a, b) => a.localeCompare(b));

  const gamesCount = apps.filter((app) => app.kind === "game").length;
  const appsCount = apps.filter((app) => app.kind === "app").length;

  const categoryData = categories.map((category) => {
    const categoryApps = apps.filter(
      (app) => app.category?.trim() === category
    );

    return {
      name: category,
      count: categoryApps.length,
      hasGames: categoryApps.some((app) => app.kind === "game"),
    };
  });

  return (
    <CategoriesContent
      categories={categoryData}
      gamesCount={gamesCount}
      appsCount={appsCount}
    />
  );
}
