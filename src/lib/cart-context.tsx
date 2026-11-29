"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type CartItem = {
  slug: string;
  name: string;
  price: number; // cents
  image: string;
  qty: number;
  material?: string;
  finish?: string;
  dimensions?: string;
  customization?: string;
};

type CartContextType = {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (item: CartItem) => void;
  removeItem: (slug: string) => void;
  updateQty: (slug: string, qty: number) => void;
  clearCart: () => void;
  count: number;
  subtotal: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("ayena_cart");
    if (saved) {
      try { setItems(JSON.parse(saved)); } catch {}
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem("ayena_cart", JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = (item: CartItem) => {
    setItems(prev => {
      const existing = prev.find(p => p.slug === item.slug && p.customization === item.customization);
      if (existing) {
        return prev.map(p => p.slug === item.slug && p.customization === item.customization ? { ...p, qty: p.qty + item.qty } : p);
      }
      return [...prev, item];
    });
    setIsOpen(true);
  };

  const removeItem = (slug: string) => setItems(prev => prev.filter(p => p.slug !== slug));
  const updateQty = (slug: string, qty: number) => {
    if (qty <= 0) return removeItem(slug);
    setItems(prev => prev.map(p => p.slug === slug ? { ...p, qty } : p));
  };
  const clearCart = () => setItems([]);

  const count = items.reduce((a, b) => a + b.qty, 0);
  const subtotal = items.reduce((a, b) => a + b.price * b.qty, 0);

  return (
    <CartContext.Provider value={{ items, isOpen, openCart: () => setIsOpen(true), closeCart: () => setIsOpen(false), toggleCart: () => setIsOpen(v => !v), addItem, removeItem, updateQty, clearCart, count, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
