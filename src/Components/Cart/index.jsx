import { useEffect, useRef } from 'react';
import { useShoppingCart } from '../../Context/index.jsx';
import { formatPrice } from '../../utils/index.js';
import Dialog from '../Dialog/index.jsx';

export default function Cart({ onDismiss }) {
  const { lines, total, receipt, updateItem, removeItem, simulateOrder } = useShoppingCart();
  const receiptTitle = useRef(null);

  useEffect(() => {
    if (receipt) receiptTitle.current?.focus();
  }, [receipt]);

  return (
    <Dialog className="cart-dialog" labelledBy="cart-title" onDismiss={onDismiss}>
      <header className="cart-header">
        <h2 id="cart-title">Carrito</h2>
        <button className="button button-quiet" type="button" onClick={onDismiss}>Cerrar</button>
      </header>
      {receipt ? (
        <section className="cart-empty">
          <h3 ref={receiptTitle} tabIndex={-1}>Pedido simulado</h3>
          <p>Referencia {receipt.reference}</p>
          <p>{receipt.count} {receipt.count === 1 ? 'artículo' : 'artículos'} · {formatPrice(receipt.total)}</p>
          <button className="button button-primary" type="button" onClick={onDismiss}>Volver al catálogo</button>
        </section>
      ) : lines.length === 0 ? (
        <section className="cart-empty">
          <p>El carrito está vacío.</p>
          <button className="button button-primary" type="button" onClick={onDismiss}>Ver catálogo</button>
        </section>
      ) : (
        <>
          <ul className="cart-list" aria-label="Productos del carrito">
            {lines.map((line) => (
              <li className="cart-line" key={line.id}>
                <img src={line.image} alt="" width="70" height="70" />
                <div className="cart-line-content">
                  <h3>{line.name}</h3>
                  <p>{formatPrice(line.price * line.quantity)}</p>
                  <div className="quantity">
                    <button type="button" aria-label={'Quitar una unidad de ' + line.name} onClick={() => updateItem(line.id, -1)}>−</button>
                    <span aria-label={'Cantidad de ' + line.name}>{line.quantity}</span>
                    <button
                      type="button"
                      aria-label={'Añadir una unidad de ' + line.name}
                      disabled={line.quantity >= line.stock}
                      onClick={() => updateItem(line.id, 1)}
                    >+</button>
                  </div>
                </div>
                <button className="remove-item" type="button" aria-label={'Eliminar ' + line.name} onClick={() => removeItem(line.id)}>Eliminar</button>
              </li>
            ))}
          </ul>
          <div className="cart-summary">
            <p className="cart-total"><span>Total simulado</span><strong>{formatPrice(total)}</strong></p>
            <p className="muted">El pedido se simula en este navegador.</p>
            <button className="button button-primary" type="button" onClick={simulateOrder}>Simular pedido</button>
          </div>
        </>
      )}
    </Dialog>
  );
}
