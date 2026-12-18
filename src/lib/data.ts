
import { unstable_noStore as noStore } from "next/cache";
import { getSupabase, supabaseConfigured } from "./supabase";
import type { StoreApp } from "./types";

export async function getApps(): Promise<StoreApp[]> {
  noStore();

  if (!supabaseConfigured()) {
    console.error("Supabase environment variables are missing.");
    return [];
  }

  try {
    const { data, error } = await getSupabase()
      .from("apps")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching apps from Supabase:", error);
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
