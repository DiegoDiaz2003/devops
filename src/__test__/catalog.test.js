import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { filterProducts, products } from '../catalog.js';

describe('Catálogo', () => {
  it('filtra por texto con o sin tilde y por categoría', () => {
    expect(filterProducts('  LAPICES  ', 'Escritura').map(({ id }) => id)).toEqual(['lapices-cobre']);
    expect(filterProducts('lapices', 'Cuadernos')).toEqual([]);
  });

  it('mantiene identificadores únicos y enlaza imágenes locales', () => {
    expect(new Set(products.map(({ id }) => id)).size).toBe(products.length);
    for (const product of products) {
      expect(product.price).toBeGreaterThan(0);
      expect(product.stock).toBeGreaterThan(0);
      expect(product.image).toMatch(/^\/images\/[a-z-]+\.webp$/);
      expect(existsSync(resolve('public', product.image.slice(1)))).toBe(true);
    }
  });
});
