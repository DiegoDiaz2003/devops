import { useShoppingCart } from '../../Context/index.jsx';
import { formatPrice } from '../../utils/index.js';

export default function Card({ product, onSelect }) {
  const { cart, addItem } = useShoppingCart();
  const limitReached = (cart[product.id] ?? 0) >= product.stock;

  return (
    <article className="product-card">
      <button
        className="product-image"
        type="button"
        aria-label={'Ver detalle de ' + product.name}
        onClick={() => onSelect(product.id)}
      >
        <img src={product.image} alt={product.alternate} width="510" height="510" loading="lazy" />
      </button>
      <div className="product-content">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <div className="product-actions">
          <span className="product-price">{formatPrice(product.price)}</span>
          <button
            className="button button-small"
            type="button"
            aria-label={'Añadir ' + product.name + ' al carrito'}
            disabled={limitReached}
            onClick={() => addItem(product.id)}
          >
            {limitReached ? 'Límite alcanzado' : 'Añadir'}
          </button>
        </div>
      </div>
    </article>
  );
}
