import { createClient, SupabaseClient } from '@supabase/supabase-js';

function getSupabaseEnv(): { url: string; anonKey: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.VITE_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  return { url, anonKey };
}

let client: SupabaseClient | null = null;

export function getSupabaseBrowserClient(): SupabaseClient | null {
  if (!client) {
    const env = getSupabaseEnv();
    if (!env) {
      return null;
    }
    const { url, anonKey } = env;
    client = createClient(url, anonKey);
  }
  return client;
}
