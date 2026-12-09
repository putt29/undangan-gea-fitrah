import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
// Kunci baru Supabase bernama "publishable key" (sb_publishable_...). Nama lama NEXT_PUBLIC_SUPABASE_ANON_KEY tetap dibaca.
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** null bila env belum diisi: formulir ucapan menampilkan pesan, bukan error. */
export const supabase = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
