import { createContext, useContext, useState, ReactNode, useMemo } from "react";
import type { Product } from "@/data/products";

export interface CartItem extends Product { qty: number; }
interface CartCtx {
  items: CartItem[];
  add: (p: Product) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
}

const Ctx = createContext<CartCtx | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  const add = (p: Product) => setItems(prev => {
    const existing = prev.find(i => i.id === p.id);
    if (existing) return prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i);
    return [...prev, { ...p, qty: 1 }];
  });
  const remove = (id: string) => setItems(prev => prev.filter(i => i.id !== id));
  const setQty = (id: string, qty: number) => setItems(prev => qty <= 0 ? prev.filter(i => i.id !== id) : prev.map(i => i.id === id ? { ...i, qty } : i));
  const clear = () => setItems([]);

  const { count, total } = useMemo(() => ({
    count: items.reduce((a, i) => a + i.qty, 0),
    total: items.reduce((a, i) => a + i.qty * i.price, 0),
  }), [items]);

  return <Ctx.Provider value={{ items, add, remove, setQty, clear, count, total, open, setOpen }}>{children}</Ctx.Provider>;
};

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
};
