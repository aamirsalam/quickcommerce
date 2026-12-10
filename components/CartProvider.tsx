'use client';

import { createContext, useContext, useEffect, useReducer, useRef, type ReactNode } from 'react';
import { cartReducer, parseStoredCart, type CartAction, type CartLine } from '@/lib/cart';

const KEY = 'kora_cart';
const CartContext = createContext<{ lines: CartLine[]; ready: boolean; dispatch: (a: CartAction) => void } | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, []);
  const ready = useRef(false);

  useEffect(() => {
    dispatch({ type: 'replace', lines: parseStoredCart(localStorage.getItem(KEY)) });
    ready.current = true;
  }, []);

  useEffect(() => {
    if (ready.current) localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines]);

  return <CartContext.Provider value={{ lines, ready: ready.current, dispatch }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
