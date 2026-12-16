/**
 * Client-side helpers for the admin media library.
 *
 * Uploads go through `/api/admin/media`; every response is JSON, but a reverse
 * proxy (e.g. Nginx `client_max_body_size`) can still answer with an HTML error
 * page. These helpers parse safely so the UI can show a helpful message
 * instead of a raw `JSON.parse` error.
 */

export interface UploadedMedia {
  name: string;
  path: string;
  url: string;
}

const MAX_DIMENSION = 1920;
const JPEG_QUALITY = 0.85;

/** Shrink/resize large photos in the browser so uploads stay fast and small. */
export async function prepareImageForUpload(file: File): Promise<File> {
  if (
    typeof document === "undefined" ||
    typeof createImageBitmap !== "function" ||
    !file.type.startsWith("image/") ||
    file.type === "image/gif" ||
    file.type === "image/svg+xml" ||
    file.type === "image/avif"
  ) {
    return file;
  }

  try {
    const bitmap = await createImageBitmap(file);
    try {
      const scale = Math.min(
        1,
        MAX_DIMENSION / Math.max(bitmap.width, bitmap.height),
      );
      if (scale === 1 && file.size <= 350 * 1024) return file;

      const width = Math.max(1, Math.round(bitmap.width * scale));
      const height = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return file;

      // JPEG has no alpha channel — paint a white backdrop for PNGs.
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(bitmap, 0, 0, width, height);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", JPEG_QUALITY),
      );
      if (!blob || blob.size >= file.size) return file;

      const baseName = file.name.replace(/\.[^.]+$/, "") || "image";
      return new File([blob], `${baseName}.jpg`, {
        type: "image/jpeg",
        lastModified: Date.now(),
      });
    } finally {
      bitmap.close();
    }
  } catch {
    return file;
  }
}

const ERROR_MESSAGES: Record<string, string> = {
  UNAUTHORIZED: "نشست شما منقضی شده است؛ دوباره وارد حساب شوید.",
  NO_FILE: "فایلی انتخاب نشده است.",
  TOO_LARGE: "حجم تصویر بیشتر از ۲۰ مگابایت است؛ تصویر کوچک‌تری انتخاب کنید.",
  NOT_IMAGE: "فقط فایل تصویری قابل آپلود است.",
  BAD_REQUEST: "درخواست آپلود نامعتبر بود؛ دوباره تلاش کنید.",
  INVALID_NAME: "نام فایل نامعتبر است.",
};

function toFriendlyError(codeOrMessage: string | undefined, fallback: string) {
  if (!codeOrMessage) return fallback;
  return ERROR_MESSAGES[codeOrMessage] ?? codeOrMessage;
}

async function readJson(response: Response): Promise<Record<string, unknown>> {
  const text = await response.text();
  try {
    const data: unknown = JSON.parse(text);
    if (data && typeof data === "object") {
      return data as Record<string, unknown>;
    }
  } catch {
    // Non-JSON response — usually an HTML error page from a reverse proxy.
  }
  if (response.status === 413) {
    throw new Error(
      "حجم تصویر از حد مجاز سرور بیشتر است. تصویر کوچک‌تری انتخاب کنید.",
    );
  }
  throw new Error(
    `پاسخ نامعتبر از سرور دریافت شد (کد ${response.status}). لطفاً دوباره تلاش کنید.`,
  );
}

export async function uploadMediaFile(file: File): Promise<UploadedMedia> {
  const prepared = await prepareImageForUpload(file);
  const body = new FormData();
  body.append("file", prepared);

  const response = await fetch("/api/admin/media", { method: "POST", body });
  const data = await readJson(response);
  if (!response.ok || typeof data.path !== "string") {
    throw new Error(
      toFriendlyError(
        typeof data.error === "string" ? data.error : undefined,
        "بارگذاری تصویر ناموفق بود.",
      ),
    );
  }
  return {
    name: typeof data.name === "string" ? data.name : "",
    path: data.path,
    url: typeof data.url === "string" ? data.url : "",
  };
}

export async function fetchMediaList(): Promise<UploadedMedia[]> {
  const response = await fetch("/api/admin/media");
  const data = await readJson(response);
  if (!response.ok) {
    throw new Error(
      toFriendlyError(
        typeof data.error === "string" ? data.error : undefined,
        "بارگذاری رسانه‌ها ناموفق بود.",
      ),
    );
  }
  return Array.isArray(data.files) ? (data.files as UploadedMedia[]) : [];
}
