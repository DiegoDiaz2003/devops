import { findProduct } from './catalog.js';

export const cartStorageKey = 'trazoluma.cart.v1';

export function normalizeCart(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return {};

  const cart = {};
  for (const [id, quantity] of Object.entries(value)) {
    const product = findProduct(id);
    if (product && Number.isSafeInteger(quantity) && quantity > 0) {
      cart[id] = Math.min(quantity, product.stock);
    }
  }
  return cart;
}

export function readCart() {
  try {
    const value = globalThis.localStorage.getItem(cartStorageKey);
    return normalizeCart(JSON.parse(value));
  } catch {
    return {};
  }
}

export function saveCart(cart) {
  try {
    globalThis.localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  } catch {
    // The store remains usable when browser storage is restricted.
  }
}

export function changeQuantity(cart, id, change) {
  const product = findProduct(id);
  if (!product || !Number.isSafeInteger(change)) return cart;

  const current = cart[id] ?? 0;
  const quantity = Math.max(0, Math.min(current + change, product.stock));
  if (quantity === current) return cart;

  const next = { ...cart };
  if (quantity === 0) delete next[id];
  else next[id] = quantity;
  return next;
}

export function getCartLines(cart) {
  return Object.entries(cart).flatMap(([id, quantity]) => {
    const product = findProduct(id);
    return product ? [{ ...product, quantity }] : [];
  });
}
