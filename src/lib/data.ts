import { getSupabase, supabaseConfigured } from "./supabase";
import { demoApps, StoreApp } from "./types";

export async function getApps(): Promise<StoreApp[]> {
  if (!supabaseConfigured()) return demoApps;
  try {
    const { data, error } = await getSupabase().from("apps").select("*").eq("published", true).order("created_at", { ascending: false });
    if (error) throw error;
    return (data || []) as StoreApp[];
  } catch { return []; }
}

export async function getAppBySlug(slug: string): Promise<StoreApp | undefined> {
  const apps = await getApps();
  return apps.find((app) => app.slug === slug);
}
