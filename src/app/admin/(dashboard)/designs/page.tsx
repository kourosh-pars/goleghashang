import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  AdminLinkButton,
  PageHeader,
} from "@/components/admin/admin-ui";
import { AdminStatusSelect } from "@/components/admin/status-select";
import {
  ORDER_STATUSES,
  orderStatusColor,
  orderStatusLabel,
} from "@/lib/constants";
import { faNum, formatJalaliShort, formatToman } from "@/lib/utils";
import type { OrderItemRow, OrderWithItems } from "@/lib/types";

export const metadata = {
  title: "طراحی‌های کاربران | گل قشنگ",
  robots: { index: false, follow: false },
};

interface DesignDetails {
  kind: string | null;
  stems: string | null;
  style: string | null;
  palette: string | null;
  flowers: { name: string; quantity: string }[];
}

/**
 * `create_custom_order` stores the design inside `selected_options` with
 * Persian keys. Keys are matched by prefix so ZWNJ differences never break it.
 */
function parseDesign(options: Record<string, string> | null): DesignDetails {
  const details: DesignDetails = {
    kind: null,
    stems: null,
    style: null,
    palette: null,
    flowers: [],
  };
  for (const [key, value] of Object.entries(options ?? {})) {
    if (key.startsWith("سفارشی")) continue;
    if (key.startsWith("نوع")) details.kind = value;
    else if (key.includes("تعداد")) details.stems = value;
    else if (key.startsWith("طرح")) details.style = value;
    else if (key.startsWith("رنگ")) details.palette = value;
    else details.flowers.push({ name: key, quantity: value });
  }
  return details;
}

export default async function AdminDesignsPage(
  props: PageProps<"/admin/designs">,
) {
  const searchParams = await props.searchParams;
  const status =
    typeof searchParams.status === "string" ? searchParams.status : "";

  const supabase = await createClient();
  const [{ data: orders }, { data: flowers }] = await Promise.all([
    supabase
      .from("orders")
      .select("*, items:order_items(*)")
      .order("created_at", { ascending: false }),
    supabase.from("custom_flowers").select("title, color_hex"),
  ]);

  const colorByTitle = new Map<string, string | null>(
    (flowers ?? []).map((f: { title: string; color_hex: string | null }) => [
      f.title,
      f.color_hex,
    ]),
  );

  const designs = ((orders ?? []) as OrderWithItems[]).filter((order) =>
    order.items.some((item) => item.product_id === null),
  );

  const counts = designs.reduce<Record<string, number>>((acc, order) => {
    acc[order.status] = (acc[order.status] ?? 0) + 1;
    return acc;
  }, {});
  const visible = status
    ? designs.filter((order) => order.status === status)
    : designs;

  return (
    <div>
      <PageHeader
        title="طراحی‌های کاربران"
        description={`${faNum(designs.length)} دسته‌گل/باکس ساخته‌شده در استودیوی اختصاصی`}
        action={
          <AdminLinkButton href="/admin/custom" variant="outline">
            مدیریت گل‌ها و چیدمان‌ها
          </AdminLinkButton>
        }
      />

      <div className="mb-5 flex flex-wrap gap-2">
        <StatusChip
          href="/admin/designs"
          label={`همه (${faNum(designs.length)})`}
          active={status === ""}
        />
        {ORDER_STATUSES.map((s) => (
          <StatusChip
            key={s.value}
            href={`/admin/designs?status=${s.value}`}
            label={`${s.label} (${faNum(counts[s.value] ?? 0)})`}
            active={status === s.value}
          />
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-white/60 px-6 py-16 text-center">
          <span className="text-4xl">💐</span>
          <p className="mt-4 text-sm font-bold text-plum">
            {designs.length === 0
              ? "هنوز کسی گل اختصاصی نساخته است."
              : "طراحی‌ای با این وضعیت وجود ندارد."}
          </p>
          <p className="mt-1.5 text-xs text-muted">
            طراحی‌های ارسال‌شده از صفحه «گل اختصاصی خودت را بساز» اینجا نمایش
            داده می‌شوند.
          </p>
          <Link
            href="/custom"
            target="_blank"
            className="mt-5 inline-flex h-10 items-center rounded-full bg-plum px-6 text-xs font-bold text-ivory hover:bg-wine"
          >
            مشاهده استودیو در سایت ↗
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {visible.map((order) => {
            const item = order.items.find(
              (i: OrderItemRow) => i.product_id === null,
            );
            const design = parseDesign(item?.selected_options ?? null);
            return (
              <article
                key={order.id}
                className="rounded-2xl border border-line bg-white p-5 shadow-card"
              >
                <header className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-gold/20 px-2.5 py-1 text-[10px] font-bold text-gold-deep">
                      طراحی اختصاصی
                    </span>
                    <span
                      className="font-mono text-xs font-bold text-wine"
                      dir="ltr"
                    >
                      {order.order_number}
                    </span>
                    <span className="text-[11px] text-muted">
                      {formatJalaliShort(order.created_at)}
                    </span>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${orderStatusColor(order.status)}`}
                  >
                    {orderStatusLabel(order.status)}
                  </span>
                </header>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {design.kind ? (
                    <MetaChip label="چیدمان" value={design.kind} />
                  ) : null}
                  {design.stems ? (
                    <MetaChip label="شاخه" value={design.stems} />
                  ) : null}
                  {design.style ? (
                    <MetaChip label="طرح" value={design.style} />
                  ) : null}
                  {design.palette ? (
                    <MetaChip label="رنگ‌بندی" value={design.palette} />
                  ) : null}
                </div>

                {design.flowers.length > 0 ? (
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {design.flowers.map((flower) => (
                      <li
                        key={flower.name}
                        className="flex items-center gap-1.5 rounded-full border border-line bg-cream/60 px-2.5 py-1 text-[11px] text-charcoal/85"
                      >
                        {colorByTitle.get(flower.name) ? (
                          <span
                            aria-hidden="true"
                            className="h-2.5 w-2.5 rounded-full"
                            style={{
                              background: colorByTitle.get(flower.name) ?? "",
                            }}
                          />
                        ) : null}
                        {flower.name}
                        <span className="font-bold text-wine">
                          {flower.quantity}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {order.notes ? (
                  <div className="mt-3 rounded-xl border border-gold/25 bg-cream/60 p-3">
                    <p className="text-[10px] font-bold text-gold-deep">
                      توضیحات مشتری
                    </p>
                    <p className="mt-1 whitespace-pre-wrap text-[11px] leading-6 text-charcoal/85">
                      {order.notes}
                    </p>
                  </div>
                ) : null}

                <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-3 text-[11px]">
                  <div>
                    <dt className="text-muted">سفارش‌دهنده</dt>
                    <dd className="mt-0.5 font-bold text-charcoal">
                      {order.customer_name}
                    </dd>
                    <dd className="mt-0.5 text-muted" dir="ltr">
                      {order.customer_phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">گیرنده هدیه</dt>
                    <dd className="mt-0.5 font-bold text-charcoal">
                      {order.recipient_name ?? "—"}
                    </dd>
                    {order.recipient_phone ? (
                      <dd className="mt-0.5 text-muted" dir="ltr">
                        {order.recipient_phone}
                      </dd>
                    ) : null}
                  </div>
                  <div>
                    <dt className="text-muted">تحویل</dt>
                    <dd className="mt-0.5 font-bold text-charcoal">
                      {order.delivery_date
                        ? formatJalaliShort(order.delivery_date)
                        : "در هماهنگی"}
                    </dd>
                    {order.delivery_time ? (
                      <dd className="mt-0.5 text-muted">
                        {order.delivery_time}
                      </dd>
                    ) : null}
                  </div>
                  <div>
                    <dt className="text-muted">مبلغ سفارش</dt>
                    <dd className="mt-0.5 font-bold text-wine">
                      {formatToman(order.total)}
                    </dd>
                    {order.gift_message ? (
                      <dd className="mt-1 line-clamp-1 text-[10px] text-muted">
                        🎁 {order.gift_message}
                      </dd>
                    ) : null}
                  </div>
                </dl>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                  <AdminStatusSelect id={order.id} status={order.status} />
                  <Link
                    href={`/admin/orders/${order.id}`}
                    className="text-xs font-bold text-plum hover:text-wine"
                  >
                    جزئیات کامل سفارش ←
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function StatusChip({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${
        active
          ? "border-plum bg-plum text-ivory"
          : "border-line bg-white text-charcoal hover:border-plum/40"
      }`}
    >
      {label}
    </Link>
  );
}

function MetaChip({ label, value }: { label: string; value: string }) {
  return (
    <span className="rounded-full bg-cream px-2.5 py-1 text-[10px] font-bold text-charcoal/80">
      <span className="text-muted">{label}:</span> {value}
    </span>
  );
}
