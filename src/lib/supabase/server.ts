import { createClient, SupabaseClient } from '@supabase/supabase-js';

function getSupabaseEnv(): { url: string; anonKey: string } {
  const url =
    process.env.VITE_SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey =
    process.env.VITE_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      'Missing Supabase URL or anon key. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.'
    );
  }

  return { url, anonKey };
}

let client: SupabaseClient | null = null;

export function getSupabaseServerClient(): SupabaseClient {
  if (!client) {
    const { url, anonKey } = getSupabaseEnv();
    client = createClient(url, anonKey);
  }
  return client;
}
