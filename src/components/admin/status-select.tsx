"use client";

import { updateOrderStatusAction } from "@/actions/admin";
import { ORDER_STATUSES } from "@/lib/constants";

/** One-change status update used in the admin design/order views. */
export function AdminStatusSelect({
  id,
  status,
}: {
  id: string;
  status: string;
}) {
  return (
    <form action={updateOrderStatusAction} className="flex items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <label htmlFor={`status-${id}`} className="text-[11px] text-muted">
        وضعیت
      </label>
      <select
        id={`status-${id}`}
        name="status"
        defaultValue={status}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="h-9 cursor-pointer rounded-full border border-line bg-white px-3 text-[11px] font-bold text-charcoal focus:border-gold focus:outline-none"
      >
        {ORDER_STATUSES.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
    </form>
  );
}
