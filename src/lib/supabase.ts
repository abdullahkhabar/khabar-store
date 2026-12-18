
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let supabaseClient: SupabaseClient | null = null;

export function supabaseConfigured() {
  return Boolean(url && anon);
}

export function getSupabase() {
  if (!url || !anon) {
    throw new Error(
      "Supabase is not configured. Add the environment variables from .env.local."
    );
  }

  if (!supabaseClient) {
    supabaseClient = createClient(url, anon, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  }

  return supabaseClient;
}
