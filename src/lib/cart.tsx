"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { CartLine } from "@/data/types";
import { shippingFor } from "@/lib/format";

const STORAGE_KEY = "ayena.cart.v2";
const GIFT_KEY = "ayena.giftnote.v2";

type AddOptions = { open?: boolean; qty?: number };

export type CartToast = {
  id: number;
  kind: "add" | "remove" | "qty" | "clear" | "undo";
  title: string;
  detail?: string;
};

type CartContextValue = {
  lines: CartLine[];
  toasts: CartToast[];
  dismissToast: (id: number) => void;
  undo: () => void;
  recentlyRemoved: { line: CartLine; index: number } | null;
  isOpen: boolean;
  hydrated: boolean;
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  lastAdded: string | null;
  giftNote: string;
  setGiftNote: (value: string) => void;
  openCart: () => void;
  closeCart: () => void;
  addLine: (line: Omit<CartLine, "key"> & { key?: string }, options?: AddOptions) => void;
  removeLine: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function lineKey(line: Omit<CartLine, "key">) {
  return [
    line.productId,
    line.sizeLabel ?? "",
    line.finishLabel ?? "",
    line.engraving ?? "",
  ]
    .filter(Boolean)
    .join("::")
    .toLowerCase();
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const [giftNote, setGiftNoteState] = useState("");
  const [toasts, setToasts] = useState<CartToast[]>([]);
  const [recentlyRemoved, setRecentlyRemoved] = useState<{ line: CartLine; index: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastId = useRef(0);

  useEffect(() => {
    let cancelled = false;
    // Deferred one microtask so hydration finishes with server markup intact.
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setLines(
              parsed
                .filter((line) => line && typeof line.productId === "string")
                .map((line) => ({ ...line, quantity: Number(line.quantity) || 1 })),
            );
          }
        }
        setGiftNoteState(window.localStorage.getItem(GIFT_KEY) ?? "");
      } catch {
        /* corrupted storage — start clean */
      }
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* quota or private mode */
    }
  }, [lines, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(GIFT_KEY, giftNote);
    } catch {
      /* ignore */
    }
  }, [giftNote, hydrated]);

  // Lock scroll while the drawer is open.
  useEffect(() => {
    if (!isOpen) return;
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const pushToast = useCallback((toast: Omit<CartToast, "id">) => {
    const id = ++toastId.current;
    setToasts((current) => [...current.slice(-2), { ...toast, id }]);
    setTimeout(() => {
      setToasts((current) => current.filter((entry) => entry.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((entry) => entry.id !== id));
  }, []);

  const openCart = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);

  const addLine = useCallback<CartContextValue["addLine"]>((line, options) => {
    const quantity = Math.max(1, options?.qty ?? line.quantity ?? 1);
    const key = line.key ?? lineKey(line);
    setLines((current) => {
      const existing = current.find((entry) => entry.key === key);
      if (existing) {
        return current.map((entry) =>
          entry.key === key
            ? { ...entry, quantity: Math.min(99, entry.quantity + quantity) }
            : entry,
        );
      }
      return [...current, { ...line, key, quantity }];
    });
    setLastAdded(key);
    setRecentlyRemoved(null);
    pushToast({
      kind: "add",
      title: line.name,
      detail: quantity > 1 ? `${quantity} added to your selection` : "Added to your selection",
    });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setLastAdded(null), 2600);
    if (options?.open !== false) setOpen(true);
  }, [pushToast]);

  const removeLine = useCallback((key: string) => {
    setLines((current) => {
      const index = current.findIndex((line) => line.key === key);
      if (index === -1) return current;
      const [removed] = current.slice(index, index + 1);
      setRecentlyRemoved({ line: removed, index });
      pushToast({ kind: "remove", title: removed.name, detail: "Removed — undo below" });
      return current.filter((line) => line.key !== key);
    });
  }, [pushToast]);

  const undo = useCallback(() => {
    setRecentlyRemoved((entry) => {
      if (!entry) return null;
      setLines((current) => {
        if (current.some((line) => line.key === entry.line.key)) return current;
        const next = [...current];
        next.splice(Math.min(entry.index, next.length), 0, entry.line);
        return next;
      });
      return null;
    });
    setToasts((current) => current.filter((toast) => toast.kind !== "remove"));
  }, []);

  const setQuantity = useCallback((key: string, quantity: number) => {
    setLines((current) =>
      quantity <= 0
        ? current.filter((line) => line.key !== key)
        : current.map((line) =>
            line.key === key
              ? { ...line, quantity: Math.min(99, Math.floor(quantity)) }
              : line,
          ),
    );
  }, []);

  const clearCart = useCallback(() => {
    setLines([]);
    setRecentlyRemoved(null);
    setToasts([]);
  }, []);
  const setGiftNote = useCallback((value: string) => {
    setGiftNoteState(value.slice(0, 240));
  }, []);

  const { count, subtotal } = useMemo(
    () => ({
      count: lines.reduce((total, line) => total + line.quantity, 0),
      subtotal: lines.reduce((total, line) => total + line.price * line.quantity, 0),
    }),
    [lines],
  );

  const shipping = shippingFor(subtotal);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      toasts,
      dismissToast,
      undo,
      recentlyRemoved,
      isOpen,
      hydrated,
      count,
      subtotal,
      shipping,
      total: subtotal + shipping,
      lastAdded,
      giftNote,
      setGiftNote,
      openCart,
      closeCart,
      addLine,
      removeLine,
      setQuantity,
      clearCart,
    }),
    [
      lines,
      toasts,
      dismissToast,
      undo,
      recentlyRemoved,
      isOpen,
      hydrated,
      count,
      subtotal,
      shipping,
      lastAdded,
      giftNote,
      setGiftNote,
      openCart,
      closeCart,
      addLine,
      removeLine,
      setQuantity,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
