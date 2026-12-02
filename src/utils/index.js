const currency = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

export function formatPrice(price) {
  return currency.format(price);
}

export function totalPrice(products) {
  return products.reduce((total, product) => total + product.price * (product.quantity ?? 1), 0);
}
