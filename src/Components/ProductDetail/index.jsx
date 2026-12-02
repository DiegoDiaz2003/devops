import { useShoppingCart } from '../../Context/index.jsx';
import { formatPrice } from '../../utils/index.js';
import Dialog from '../Dialog/index.jsx';

export default function ProductDetail({ product, onDismiss }) {
  const { cart, addItem } = useShoppingCart();
  const available = product.stock - (cart[product.id] ?? 0);

  return (
    <Dialog className="product-dialog" labelledBy="product-title" onDismiss={onDismiss}>
      <button className="button button-quiet detail-close" type="button" onClick={onDismiss}>Cerrar</button>
      <img className="detail-image" src={product.image} alt={product.alternate} width="510" height="510" />
      <div className="detail-body">
        <p className="product-category">{product.category}</p>
        <h2 id="product-title">{product.name}</h2>
        <p>{product.description}</p>
        <p className="detail-price">{formatPrice(product.price)}</p>
        <p className="muted">{available} disponibles en la demostración</p>
        <button
          className="button button-primary"
          type="button"
          disabled={available === 0}
          onClick={() => addItem(product.id)}
        >
          {available > 0 ? 'Añadir al carrito' : 'Límite alcanzado'}
        </button>
      </div>
    </Dialog>
  );
}
