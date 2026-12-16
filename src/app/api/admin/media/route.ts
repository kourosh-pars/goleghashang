import { NextResponse } from "next/server";
import { createClient, getSupabaseEnv, isAdmin } from "@/lib/supabase/server";

const BUCKET = "media";
const MAX_SIZE = 20 * 1024 * 1024; // 20MB
// Storage uploads can take much longer than regular DB queries.
const UPLOAD_TIMEOUT_MS = 120_000;

/** Public URL must use the browser-facing host, not the internal Docker one. */
function publicFileUrl(name: string): string {
  const { publicUrl } = getSupabaseEnv();
  return encodeURI(`${publicUrl}/storage/v1/object/public/${BUCKET}/${name}`);
}

/** Every response from this endpoint must be JSON, so the client can parse it. */
function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

/** List files in the media bucket (admin only). */
export async function GET() {
  try {
    if (!(await isAdmin())) return jsonError("UNAUTHORIZED", 401);
    const supabase = await createClient();
    const { data, error } = await supabase.storage.from(BUCKET).list("", {
      limit: 500,
      sortBy: { column: "created_at", order: "desc" },
    });
    if (error) return jsonError(error.message, 500);
    const files = (data ?? []).map((f) => {
      const path = `${BUCKET}/${f.name}`;
      return { name: f.name, path, url: publicFileUrl(f.name) };
    });
    return NextResponse.json({ files });
  } catch (e) {
    return jsonError(String(e), 500);
  }
}

/** Upload a file into the media bucket (admin only). */
export async function POST(request: Request) {
  try {
    if (!(await isAdmin())) return jsonError("UNAUTHORIZED", 401);

    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return jsonError("BAD_REQUEST", 400);
    }

    const file = formData.get("file");
    if (!(file instanceof File)) return jsonError("NO_FILE", 400);
    if (file.size === 0) return jsonError("NO_FILE", 400);
    if (file.size > MAX_SIZE) return jsonError("TOO_LARGE", 400);
    if (!file.type.startsWith("image/")) return jsonError("NOT_IMAGE", 400);

    const safeName = `${Date.now()}-${file.name.replace(/[^\w.\-]/g, "-")}`;
    const bytes = Buffer.from(await file.arrayBuffer());
    // Long timeout: uploading a large photo can take far longer than 5s.
    const supabase = await createClient({ timeoutMs: UPLOAD_TIMEOUT_MS });
    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(safeName, bytes, {
        contentType: file.type,
        cacheControl: "31536000",
      });
    if (error) return jsonError(error.message, 500);

    return NextResponse.json({
      name: safeName,
      path: `${BUCKET}/${safeName}`,
      url: publicFileUrl(safeName),
    });
  } catch (e) {
    return jsonError(String(e), 500);
  }
}

/** Delete a file from the media bucket (admin only). */
export async function DELETE(request: Request) {
  try {
    if (!(await isAdmin())) return jsonError("UNAUTHORIZED", 401);
    const { searchParams } = new URL(request.url);
    const name = searchParams.get("name");
    if (!name || name.includes("/") || name.includes("..")) {
      return jsonError("INVALID_NAME", 400);
    }
    const supabase = await createClient();
    const { error } = await supabase.storage.from(BUCKET).remove([name]);
    if (error) return jsonError(error.message, 500);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return jsonError(String(e), 500);
  }
}
