
import { getApps } from "@/lib/data";
import AppsContent from "@/components/AppsContent";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Android Apps",
  description: "Discover useful Android applications on Khabar Store.",
};

export default async function AppsPage() {
  const allApps = await getApps();

  const apps = allApps.filter(
    (app) => app.kind === "app" && app.published
  );

  const featuredApps = apps.filter((app) => app.featured);

  return (
    <AppsContent
      apps={apps}
      featuredApps={featuredApps}
    />
  );
}
