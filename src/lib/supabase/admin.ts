import "server-only";
import {
  createClient as createSupabaseClient,
  type SupabaseClient,
} from "@supabase/supabase-js";
import { getSupabaseEnv } from "./server";

/**
 * Service-role client — SERVER ONLY. Never import this in client components
 * or route it to the browser. Used for admin CRUD, media uploads and seeds.
 */
export function createAdminClient(): SupabaseClient {
  const { url } = getSupabaseEnv();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY تنظیم نشده است. این کلید فقط در سمت سرور استفاده می‌شود.",
    );
  }
  return createSupabaseClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
