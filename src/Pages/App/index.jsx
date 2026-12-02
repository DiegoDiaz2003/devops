import { useState } from 'react';
import Cart from '../../Components/Cart/index.jsx';
import ProductDetail from '../../Components/ProductDetail/index.jsx';
import { ShoppingCartProvider, useShoppingCart } from '../../Context/index.jsx';
import { findProduct } from '../../catalog.js';
import Home from '../Home/index.jsx';

function Storefront() {
  const { count } = useShoppingCart();
  const [panel, setPanel] = useState(null);
  const product = findProduct(panel);
  const close = () => setPanel(null);

  return (
    <>
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <header className="site-header" id="inicio">
        <div className="shell header-inner">
          <a href="#inicio" className="brand"><span className="brand-mark" aria-hidden="true" />Trazoluma</a>
          <nav aria-label="Navegación principal">
            <a className="nav-link" href="#catalogo">Catálogo</a>
            <button
              className="button cart-trigger"
              type="button"
              aria-label={'Abrir carrito, ' + count + (count === 1 ? ' artículo' : ' artículos')}
              onClick={() => setPanel('cart')}
            >
              Carrito <span className="cart-count" aria-hidden="true">{count}</span>
            </button>
          </nav>
          <span className="visually-hidden" role="status">Carrito con {count} {count === 1 ? 'artículo' : 'artículos'}</span>
        </div>
      </header>
      <Home onSelectProduct={setPanel} />
      <footer className="site-footer">
        <div className="shell footer-inner">
          <span className="brand">Trazoluma</span>
          <p>Tienda ficticia para una prueba de concepto. Los pedidos son simulados.</p>
        </div>
      </footer>
      {product && <ProductDetail product={product} onDismiss={close} />}
      {panel === 'cart' && <Cart onDismiss={close} />}
    </>
  );
}

export default function App() {
  return <ShoppingCartProvider><Storefront /></ShoppingCartProvider>;
}
