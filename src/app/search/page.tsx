
import { getApps } from "@/lib/data";
import SearchContent from "@/components/SearchContent";

type SearchPageProps = {
  searchParams: {
    q?: string;
    type?: string;
  };
};

export default async function SearchPage({
  searchParams,
}: SearchPageProps) {
  const q = (searchParams.q || "").trim();
  const type = searchParams.type || "all";

  const apps = await getApps();

  const searchable = (app: (typeof apps)[number]) =>
    [
      app.name,
      app.category,
      app.description,
      app.developer,
      app.kind,
    ]
      .join(" ")
      .toLowerCase();

  const query = q.toLowerCase();

  const matchingApps = apps.filter(
    (app) => !query || searchable(app).includes(query)
  );

  const results = matchingApps.filter(
    (app) => (type === "all" || app.kind === type) && app.published
  );

  return (
    <SearchContent
      q={q}
      type={type}
      results={results}
      allCount={matchingApps.length}
      gamesCount={matchingApps.filter((app) => app.kind === "game").length}
      appsCount={matchingApps.filter((app) => app.kind === "app").length}
    />
  );
}
