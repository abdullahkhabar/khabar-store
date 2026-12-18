
export const dynamic = "force-dynamic";

import { getApps } from "@/lib/data";
import HomeContent from "@/components/HomeContent";

export default async function Home() {
  const apps = await getApps();

  const featured = apps.filter((app) => app.featured).slice(0, 4);
  const latest = apps.slice(0, 4);

  return (
    <HomeContent
      featured={featured}
      latest={latest}
      hasApps={apps.length > 0}
    />
  );
}
