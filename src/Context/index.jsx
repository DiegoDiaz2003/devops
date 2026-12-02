import { createContext, useContext, useEffect, useState } from 'react';
import { changeQuantity, getCartLines, readCart, saveCart } from '../cart.js';
import { totalPrice } from '../utils/index.js';

const ShoppingCartContext = createContext(null);

export function ShoppingCartProvider({ children }) {
  const [cart, setCart] = useState(readCart);
  const [receipt, setReceipt] = useState(null);
  useEffect(() => saveCart(cart), [cart]);

  const lines = getCartLines(cart);
  const total = totalPrice(lines);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  function addItem(id) {
    setReceipt(null);
    setCart((current) => changeQuantity(current, id, 1));
  }

  function updateItem(id, change) {
    setCart((current) => changeQuantity(current, id, change));
  }

  function removeItem(id) {
    setCart((current) => changeQuantity(current, id, -(current[id] ?? 0)));
  }

  function simulateOrder() {
    if (count === 0) return;
    const reference = 'TL-' + Date.now().toString(36).toUpperCase();
    setReceipt({ reference, count, total });
    setCart({});
  }

  return (
    <ShoppingCartContext.Provider value={{
      cart, lines, count, total, receipt, addItem, updateItem, removeItem, simulateOrder,
    }}>
      {children}
    </ShoppingCartContext.Provider>
  );
}

export function useShoppingCart() {
  const value = useContext(ShoppingCartContext);
  if (!value) throw new Error('ShoppingCartProvider is required');
  return value;
}
