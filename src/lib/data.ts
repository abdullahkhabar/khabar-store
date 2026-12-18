
import { getSupabase, supabaseConfigured } from "./supabase";
import { demoApps, StoreApp } from "./types";

export const revalidate = 0;

export async function getApps(): Promise<StoreApp[]> {
  if (!supabaseConfigured()) return demoApps;

  try {
    const { data, error } = await getSupabase()
      .from("apps")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching apps:", error);
      return [];
    }

    return (data || []) as StoreApp[];
  } catch (error) {
    console.error("Unexpected error fetching apps:", error);
    return [];
  }
}

export async function getAppBySlug(
  slug: string
): Promise<StoreApp | undefined> {
  const apps = await getApps();
  return apps.find((app) => app.slug === slug);
}
