import { describe, expect, it } from 'vitest';
import { changeQuantity, getCartLines, normalizeCart, cartStorageKey, readCart } from '../cart.js';
import { findProduct } from '../catalog.js';
import { totalPrice } from '../utils/index.js';

const id = 'cuaderno-brezo';

describe('Carrito', () => {
  it('suma cantidades sin superar el límite del producto', () => {
    const product = findProduct(id);
    expect(changeQuantity({}, id, 1)).toEqual({ [id]: 1 });
    expect(changeQuantity({ [id]: 1 }, id, 100)).toEqual({ [id]: product.stock });
  });

  it('elimina la línea al llegar a cero e ignora productos desconocidos', () => {
    expect(changeQuantity({ [id]: 1 }, id, -1)).toEqual({});
    expect(changeQuantity({}, 'desconocido', 1)).toEqual({});
  });

  it('descarta datos guardados inválidos y respeta el límite actual', () => {
    expect(normalizeCart({ [id]: 10000, desconocido: 3, 'bloc-alba': -1 })).toEqual({ [id]: findProduct(id).stock });
    expect(normalizeCart([{ id, quantity: 1 }])).toEqual({});
    localStorage.setItem(cartStorageKey, '{');
    expect(readCart()).toEqual({});
  });

  it('calcula el total según las cantidades de las líneas', () => {
    const lines = getCartLines({ [id]: 2, 'bloc-alba': 1 });
    expect(totalPrice(lines)).toBe(findProduct(id).price * 2 + findProduct('bloc-alba').price);
    expect(totalPrice([])).toBe(0);
  });
});
