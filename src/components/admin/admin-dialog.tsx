"use client";

import { useState } from "react";

/**
 * Small modal wrapper for admin create/edit forms.
 * Server actions are serializable, so server pages can pass them in directly.
 */
export function AdminDialog({
  trigger,
  triggerClassName,
  title,
  action,
  submitLabel = "ذخیره",
  children,
}: {
  trigger: string;
  triggerClassName?: string;
  title: string;
  action: (formData: FormData) => void | Promise<void>;
  submitLabel?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          triggerClassName ??
          "rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold text-plum transition-colors hover:bg-rose-soft"
        }
      >
        {trigger}
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-plum-deep/50 p-4"
          onClick={() => setOpen(false)}
          role="presentation"
        >
          <form
            action={action}
            onClick={(e) => e.stopPropagation()}
            className="my-8 w-full max-w-lg rounded-2xl bg-ivory p-6 shadow-lift"
          >
            <h3 className="mb-4 text-sm font-black text-plum">{title}</h3>
            <div className="space-y-3">{children}</div>
            <div className="mt-5 flex gap-2">
              <button
                type="submit"
                className="inline-flex h-10 items-center rounded-full bg-plum px-5 text-xs font-bold text-ivory transition-colors hover:bg-wine"
              >
                {submitLabel}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 items-center rounded-full border border-line px-5 text-xs font-bold text-plum transition-colors hover:border-plum"
              >
                بستن
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </>
  );
}
