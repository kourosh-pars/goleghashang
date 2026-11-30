"use client";

import { useEffect, useRef } from "react";
import { useCart } from "@/components/providers";

/** Clears the cart exactly once after a successful checkout. */
export function ClearCartOnMount() {
  const { clear } = useCart();
  const done = useRef(false);
  useEffect(() => {
    if (done.current) return;
    done.current = true;
    clear();
  }, [clear]);
  return null;
}
