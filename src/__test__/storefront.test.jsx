import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../Pages/App/index.jsx';
import { cartStorageKey } from '../cart.js';

describe('Tienda', () => {
  it('combina filtros, indica los resultados vacíos y permite restablecerlos', async () => {
    render(<App />);
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Cuadernos' }));
    expect(screen.getAllByRole('article')).toHaveLength(2);

    await user.type(screen.getByRole('searchbox', { name: 'Buscar productos' }), 'arena');
    expect(screen.getByText('No hay productos para esta búsqueda.')).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Limpiar filtros' }));
    expect(screen.getAllByRole('article')).toHaveLength(6);
  });

  it('muestra el detalle de un producto y permite añadirlo desde allí', async () => {
    render(<App />);
    const user = userEvent.setup();
    const trigger = screen.getByRole('button', { name: 'Ver detalle de Cuaderno Brezo' });
    await user.click(trigger);

    const detail = screen.getByRole('dialog', { name: 'Cuaderno Brezo' });
    expect(within(detail).getByText(/96 páginas/)).toBeVisible();
    await user.click(within(detail).getByRole('button', { name: 'Añadir al carrito' }));
    await user.click(within(detail).getByRole('button', { name: 'Cerrar' }));
    expect(trigger).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Abrir carrito, 1 artículo' })).toBeVisible();
  });

  it('actualiza importes y deja un comprobante al simular un pedido', async () => {
    render(<App />);
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Añadir Cuaderno Brezo al carrito' }));
    await user.click(screen.getByRole('button', { name: 'Abrir carrito, 1 artículo' }));
    const cart = screen.getByRole('dialog', { name: 'Carrito' });

    await user.click(within(cart).getByRole('button', { name: 'Añadir una unidad de Cuaderno Brezo' }));
    expect(within(cart).getByLabelText('Cantidad de Cuaderno Brezo')).toHaveTextContent('2');
    expect(within(cart).getByText('Total simulado').parentElement).toHaveTextContent(/69\.800/);
    await user.click(within(cart).getByRole('button', { name: 'Simular pedido' }));

    expect(within(cart).getByRole('heading', { name: 'Pedido simulado' })).toHaveFocus();
    expect(within(cart).getByText(/Referencia TL-/)).toBeVisible();
    expect(JSON.parse(localStorage.getItem(cartStorageKey))).toEqual({});
  });

  it('restaura el carrito y permite dejarlo vacío', async () => {
    localStorage.setItem(cartStorageKey, JSON.stringify({ 'bloc-alba': 2 }));
    render(<App />);
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Abrir carrito, 2 artículos' }));
    const cart = screen.getByRole('dialog', { name: 'Carrito' });
    await user.click(within(cart).getByRole('button', { name: 'Eliminar Bloc Alba' }));
    expect(within(cart).getByText('El carrito está vacío.')).toBeVisible();
  });
});
