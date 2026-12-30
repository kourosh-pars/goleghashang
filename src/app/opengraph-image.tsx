import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "گل قشنگ — گل‌فروشی آنلاین در شیراز";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const fontDir = join(process.cwd(), "src", "app", "fonts");
  const [regular, bold] = await Promise.all([
    readFile(join(fontDir, "Vazirmatn-Regular.ttf")).catch(() => null),
    readFile(join(fontDir, "Vazirmatn-Bold.ttf")).catch(() => null),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#32101f",
        backgroundImage:
          "radial-gradient(circle at 80% 15%, #542342 0%, transparent 55%), radial-gradient(circle at 15% 85%, #542342 0%, transparent 50%)",
        color: "#fff9f4",
        fontFamily: "Vazirmatn",
      }}
    >
      {/* bloom mark */}
      <svg width="150" height="130" viewBox="0 0 100 100">
        <g transform="translate(50,42)">
          <ellipse cx="0" cy="-34" rx="15" ry="27" fill="#d8a6b6" />
          <ellipse
            cx="0"
            cy="-34"
            rx="15"
            ry="27"
            fill="#ebd3da"
            transform="rotate(72)"
          />
          <ellipse
            cx="0"
            cy="-34"
            rx="15"
            ry="27"
            fill="#d8a6b6"
            transform="rotate(144)"
          />
          <ellipse
            cx="0"
            cy="-34"
            rx="15"
            ry="27"
            fill="#ebd3da"
            transform="rotate(216)"
          />
          <ellipse
            cx="0"
            cy="-34"
            rx="15"
            ry="27"
            fill="#d8a6b6"
            transform="rotate(288)"
          />
          <circle cx="0" cy="0" r="13" fill="#c9a45c" />
        </g>
        <path
          d="M50 78c-2.5 6.5-7.5 9.5-14 10 8.5 3.5 11.5 8.5 9.5 16 3.5-5.5 6.5-5.5 10-16-2-7.5 1-10.5 9.5-16-6.5-.5-11-3.5-15-10z"
          fill="#9baa91"
        />
      </svg>

      <div
        style={{
          display: "flex",
          fontSize: 84,
          fontWeight: 800,
          marginTop: 18,
        }}
      >
        گل قشنگ
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 30,
          fontWeight: 400,
          color: "#d8a6b6",
          marginTop: 12,
        }}
      >
        گل‌فروشی آنلاین در شیراز
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 22,
          fontWeight: 400,
          color: "#c9a45c",
          marginTop: 20,
        }}
      >
        گل شیراز | خرید و ارسال گل تازه
      </div>
    </div>,
    {
      ...size,
      fonts: [
        ...(regular
          ? [
              {
                name: "Vazirmatn",
                data: regular.buffer as ArrayBuffer,
                style: "normal" as const,
                weight: 400 as const,
              },
            ]
          : []),
        ...(bold
          ? [
              {
                name: "Vazirmatn",
                data: bold.buffer as ArrayBuffer,
                style: "normal" as const,
                weight: 700 as const,
              },
            ]
          : []),
      ],
    },
  );
}
