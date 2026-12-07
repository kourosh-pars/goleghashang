import { NextResponse } from "next/server";
import {
  createClient,
  getSupabaseEnv,
  isAdmin,
} from "@/lib/supabase/server";

const BUCKET = "media";
const MAX_SIZE = 20 * 1024 * 1024; // 20MB

/** Public URL must use the browser-facing host, not the internal Docker one. */
function publicFileUrl(name: string): string {
  const { publicUrl } = getSupabaseEnv();
  return encodeURI(`${publicUrl}/storage/v1/object/public/${BUCKET}/${name}`);
}

/** List files in the media bucket (admin only). */
export async function GET() {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.storage.from(BUCKET).list("", {
      limit: 500,
      sortBy: { column: "created_at", order: "desc" },
    });
    if (error)
      return NextResponse.json({ error: error.message }, { status: 500 });
    const files = (data ?? []).map((f) => {
      const path = `${BUCKET}/${f.name}`;
      return { name: f.name, path, url: publicFileUrl(f.name) };
    });
    return NextResponse.json({ files });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}

/** Upload a file into the media bucket (admin only). */
export async function POST(request: Request) {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });

  const formData = await request.formData();
  const file = formData.get("file");
  if (!(file instanceof File))
    return NextResponse.json({ error: "NO_FILE" }, { status: 400 });
  if (file.size > MAX_SIZE)
    return NextResponse.json({ error: "TOO_LARGE" }, { status: 400 });
  if (!file.type.startsWith("image/"))
    return NextResponse.json({ error: "NOT_IMAGE" }, { status: 400 });

  const safeName = `${Date.now()}-${file.name.replace(/[^\w.\-]/g, "-")}`;
  try {
    const supabase = await createClient();
    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(safeName, Buffer.from(await file.arrayBuffer()), {
        contentType: file.type,
        cacheControl: "31536000",
      });
    if (error)
      return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({
      name: safeName,
      path: `${BUCKET}/${safeName}`,
      url: publicFileUrl(safeName),
    });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}

/** Delete a file from the media bucket (admin only). */
export async function DELETE(request: Request) {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const { searchParams } = new URL(request.url);
  const name = searchParams.get("name");
  if (!name || name.includes("/") || name.includes("..")) {
    return NextResponse.json({ error: "INVALID_NAME" }, { status: 400 });
  }
  try {
    const supabase = await createClient();
    const { error } = await supabase.storage.from(BUCKET).remove([name]);
    if (error)
      return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
