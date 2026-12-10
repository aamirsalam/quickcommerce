'use client';

import { createContext, useContext, useEffect, useReducer, useState, type ReactNode } from 'react';
import { cartReducer, parseStoredCart, type CartAction, type CartLine } from '@/lib/cart';

const KEY = 'kora_cart';
const CartContext = createContext<{ lines: CartLine[]; ready: boolean; dispatch: (a: CartAction) => void } | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, []);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    dispatch({ type: 'replace', lines: parseStoredCart(localStorage.getItem(KEY)) });
    setReady(true);
  }, []);

  // Save only after the stored bag has loaded, or the empty initial state would overwrite it.
  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines, ready]);

  return <CartContext.Provider value={{ lines, ready, dispatch }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
