// src/lib/supabase.js
import { createClient } from "@supabase/supabase-js";

// Make sure these environment variables are correctly set in your .env file
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);
