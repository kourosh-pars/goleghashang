import { faNum } from "@/lib/utils";

/** Lightweight SVG bar chart (no dependencies) for the sales overview. */
export function SalesChart({
  data,
}: {
  data: { label: string; value: number }[];
}) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const W = 720;
  const H = 220;
  const padX = 10;
  const barW = Math.max(6, (W - padX * 2) / data.length - 12);

  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-black text-plum">فروش ۱۴ روز اخیر</h2>
        <p className="text-[11px] text-muted">
          جمع سفارش‌های پرداخت‌شده (تومان)
        </p>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label="نمودار فروش ۱۴ روز اخیر"
      >
        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={f}
            x1={padX}
            x2={W - padX}
            y1={H * f}
            y2={H * f}
            stroke="#e8ddd2"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
        ))}
        {data.map((d, i) => {
          const h = Math.max(4, (d.value / max) * (H - 46));
          const x =
            padX +
            i * ((W - padX * 2) / data.length) +
            ((W - padX * 2) / data.length - barW) / 2;
          const y = H - 24 - h;
          const highlight = d.value === max;
          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width={barW}
                height={h}
                rx={5}
                fill={highlight ? "#542342" : "#d8a6b6"}
                opacity={highlight ? 1 : 0.85}
              />
              {d.value > 0 ? (
                <text
                  x={x + barW / 2}
                  y={y - 6}
                  textAnchor="middle"
                  fontSize="9"
                  fill="#737d5b"
                  fontWeight="700"
                >
                  {faNum(Math.round(d.value / 1000))}هزار
                </text>
              ) : null}
              <text
                x={x + barW / 2}
                y={H - 8}
                textAnchor="middle"
                fontSize="9"
                fill="#7a6f73"
              >
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
