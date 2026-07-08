import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { QuoteRequestRecord } from "@/types/lead";

// Public anon key only — never put a service role key in client code.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseAnonKey) return null;
  if (!client) {
    client = createClient(supabaseUrl, supabaseAnonKey);
  }
  return client;
}

/**
 * Stores a quote request. Internal storage detail — never surfaced to the
 * visitor. The table is still named `leads` in the database for now.
 */
export async function submitQuoteRequest(
  record: QuoteRequestRecord
): Promise<{ ok: true } | { ok: false; error: string }> {
  const supabase = getSupabase();

  if (!supabase) {
    // Storage env vars are not configured. Fail loudly in the console so it
    // is obvious during setup, but do not crash the page for the visitor.
    console.warn(
      "[aedifactor] Storage is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY. Quote request was NOT stored:",
      record
    );
    return {
      ok: false,
      error:
        "We could not send your request right now. Please reach out on WhatsApp or email instead.",
    };
  }

  const { error } = await supabase.from("leads").insert([record]);

  if (error) {
    console.error("[aedifactor] Failed to store quote request:", error.message);
    return {
      ok: false,
      error:
        "Something went wrong while sending your request. Please try again in a moment.",
    };
  }

  return { ok: true };
}
