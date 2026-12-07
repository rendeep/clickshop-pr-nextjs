"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { Provider } from "react-redux";
import { makeStore, type AppStore } from "@/lib/store";
import { setCart } from "@/features/cart/cartSlice";
import type { CartItem } from "@/types/product";
function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<CartItem>;
  return (
    typeof item.id === "number" &&
    typeof item.title === "string" &&
    typeof item.price === "number" &&
    typeof item.thumbnail === "string" &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  );
}
export default function StoreProvider({ children }: { children: ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) storeRef.current = makeStore();
  useEffect(() => {
    const key = "click-shop-cart-v2";
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed))
          storeRef.current?.dispatch(setCart(parsed.filter(isCartItem)));
        else localStorage.removeItem(key);
      }
    } catch {
      localStorage.removeItem(key);
    }
    const unsubscribe = storeRef.current!.subscribe(() =>
      localStorage.setItem(
        key,
        JSON.stringify(storeRef.current!.getState().cart.items),
      ),
    );
    return unsubscribe;
  }, []);
  return <Provider store={storeRef.current}>{children}</Provider>;
}
