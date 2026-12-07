"use client";

import { useActionState } from "react";
import { adminLoginAction, type AdminLoginState } from "@/actions/auth";
import { Input, Label } from "@/components/ui/inputs";
import { Logo } from "@/components/storefront/logo";

const initialState: AdminLoginState = { error: null };

export function LoginForm() {
  const [state, formAction, pending] = useActionState(
    adminLoginAction,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="w-full max-w-sm rounded-3xl border border-line bg-ivory p-8 shadow-lift"
    >
      <div className="flex justify-center">
        <Logo />
      </div>
      <h1 className="mt-6 text-center text-lg font-black text-plum">
        ورود به پنل مدیریت
      </h1>
      <p className="mt-2 text-center text-xs text-muted">
        فقط کاربران دارای دسترسی مدیریت می‌توانند وارد شوند.
      </p>

      {state.error ? (
        <div className="mt-5 rounded-2xl border border-danger/30 bg-danger/10 px-4 py-3 text-xs font-medium text-danger">
          {state.error}
        </div>
      ) : null}

      <div className="mt-6 space-y-4">
        <div>
          <Label htmlFor="email">ایمیل</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            dir="ltr"
            placeholder="admin@goleghashang.ir"
            className="text-left"
          />
        </div>
        <div>
          <Label htmlFor="password">رمز عبور</Label>
          <Input
            id="password"
            name="password"
            type="password"
            required
            dir="ltr"
            placeholder="••••••••"
            className="text-left"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-6 flex h-12 w-full items-center justify-center rounded-full bg-plum text-sm font-bold text-ivory transition-all hover:-translate-y-0.5 hover:bg-wine disabled:opacity-60"
      >
        {pending ? "در حال ورود…" : "ورود"}
      </button>

      {/* <p className="mt-5 rounded-2xl bg-cream p-3 text-center text-[11px] leading-6 text-muted">
        ورود پیش‌فرض:{" "}
        <b dir="ltr" className="font-mono">
          admin@goleghashang.ir
        </b>{" "}
        /{" "}
        <b dir="ltr" className="font-mono">
          Gol1234!
        </b>
        <br />
        پس از اولین ورود، رمز را تغییر دهید.
      </p> */}
    </form>
  );
}
