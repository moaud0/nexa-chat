import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://ryqizrieomgtxyhxtlpo.supabase.co";

const SUPABASE_KEY = "sb_publishable_UZfXkmdJ5NV2yhFI9z8NKw_Nosu-ExV";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);

export async function registerUser(email, password) {
  return await supabase.auth.signUp({
    email,
    password
  });
}

export async function loginUser(email, password) {
  return await supabase.auth.signInWithPassword({
    email,
    password
  });
}

export async function logoutUser() {
  return await supabase.auth.signOut();
}

export async function getCurrentUser() {
  const { data, error } = await supabase.auth.getUser();

  if (error) throw error;

  return data.user;
}
