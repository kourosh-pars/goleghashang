"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { CartLine } from "@/lib/types";

/* ------------------------------------------------------------------ */
/*  Cart                                                               */
/* ------------------------------------------------------------------ */

export function lineKey(line: Pick<CartLine, "productId" | "options">): string {
  const sorted = Object.entries(line.options)
    .sort(([a], [b]) => a.localeCompare(b, "fa"))
    .map(([k, v]) => `${k}:${v}`)
    .join("|");
  return `${line.productId}::${sorted}`;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addLine: (line: Omit<CartLine, "lineTotal">) => void;
  updateQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clear: () => void;
  toast: (message: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <Providers>");
  return ctx;
}

function loadCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem("goleghashang.cart");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/* ------------------------------------------------------------------ */
/*  Wishlist                                                           */
/* ------------------------------------------------------------------ */

interface WishlistContextValue {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside <Providers>");
  return ctx;
}

/* ------------------------------------------------------------------ */
/*  Toasts                                                             */
/* ------------------------------------------------------------------ */

interface ToastItem {
  id: number;
  message: string;
}

export function Toasts() {
  const [items, setItems] = useState<ToastItem[]>([]);
  const counter = useRef(0);

  const push = useCallback((message: string) => {
    const id = ++counter.current;
    setItems((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setItems((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  useEffect(() => {
    (
      window as unknown as { __goleghashangToast?: (m: string) => void }
    ).__goleghashangToast = push;
    return () => {
      delete (
        window as unknown as { __goleghashangToast?: (m: string) => void }
      ).__goleghashangToast;
    };
  }, [push]);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-24 left-1/2 z-[90] flex -translate-x-1/2 flex-col items-center gap-2"
    >
      {items.map((t) => (
        <div
          key={t.id}
          className="animate-fade-up rounded-full border border-rose/50 bg-plum px-5 py-2.5 text-sm font-medium text-ivory shadow-lift"
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}

export function toast(message: string) {
  (
    window as unknown as { __goleghashangToast?: (m: string) => void }
  ).__goleghashangToast?.(message);
}

/* ------------------------------------------------------------------ */
/*  Provider root                                                      */
/* ------------------------------------------------------------------ */

export function Providers({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const hydrated = useRef(false);

  useEffect(() => {
    // Hydrate from localStorage shortly after mount (outside the sync effect body).
    const t = window.setTimeout(() => {
      setLines(loadCart());
      try {
        const raw = window.localStorage.getItem("goleghashang.wishlist");
        if (raw) setWishlist(JSON.parse(raw));
      } catch {
        /* ignore */
      }
      hydrated.current = true;
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    window.localStorage.setItem("goleghashang.cart", JSON.stringify(lines));
  }, [lines]);

  useEffect(() => {
    if (!hydrated.current) return;
    window.localStorage.setItem(
      "goleghashang.wishlist",
      JSON.stringify(wishlist),
    );
  }, [wishlist]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const addLine = useCallback((line: Omit<CartLine, "lineTotal">) => {
    const key = lineKey(line);
    setLines((prev) => {
      const existing = prev.find((l) => lineKey(l) === key);
      if (existing) {
        return prev.map((l) =>
          lineKey(l) === key
            ? {
                ...l,
                quantity: l.quantity + line.quantity,
                lineTotal: (l.quantity + line.quantity) * l.price,
              }
            : l,
        );
      }
      return [...prev, { ...line, lineTotal: line.price * line.quantity }];
    });
  }, []);

  const updateQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      prev
        .map((l) => {
          if (lineKey(l) !== key) return l;
          const quantity = Math.max(0, qty);
          return { ...l, quantity, lineTotal: quantity * l.price };
        })
        .filter((l) => l.quantity > 0),
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => lineKey(l) !== key));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const count = useMemo(
    () => lines.reduce((n, l) => n + l.quantity, 0),
    [lines],
  );
  const subtotal = useMemo(
    () => lines.reduce((n, l) => n + l.lineTotal, 0),
    [lines],
  );

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }, []);

  const cartValue = useMemo<CartContextValue>(
    () => ({
      lines,
      count,
      subtotal,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addLine,
      updateQty,
      removeLine,
      clear,
      toast: (m) => toast(m),
    }),
    [lines, count, subtotal, isOpen, addLine, updateQty, removeLine, clear],
  );

  const wishlistValue = useMemo<WishlistContextValue>(
    () => ({
      ids: wishlist,
      toggle: toggleWishlist,
      has: (id) => wishlist.includes(id),
    }),
    [wishlist, toggleWishlist],
  );

  return (
    <CartContext.Provider value={cartValue}>
      <WishlistContext.Provider value={wishlistValue}>
        {children}
        <Toasts />
      </WishlistContext.Provider>
    </CartContext.Provider>
  );
}
