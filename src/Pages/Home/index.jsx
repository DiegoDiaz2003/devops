import { useState } from 'react';
import Card from '../../Components/Card/index.jsx';
import { categories, filterProducts } from '../../catalog.js';

export default function Home({ onSelectProduct }) {
  const [category, setCategory] = useState('Todas');
  const [search, setSearch] = useState('');
  const matching = filterProducts(search, category);
  const count = matching.length;

  return (
    <main id="contenido" className="shell">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <h1 id="hero-title">Papelería<br />y escritorio</h1>
          <p>Cuadernos, escritura y accesorios para organizar tu espacio.</p>
          <a className="button button-primary" href="#catalogo">Ver catálogo <span aria-hidden="true">↓</span></a>
        </div>
        <img
          className="hero-photo"
          src="/images/escritorio.webp"
          alt="Cuadernos, lápices y bandeja sobre una mesa verde"
          width="1320"
          height="880"
          fetchPriority="high"
        />
      </section>

      <section className="catalog" id="catalogo" aria-labelledby="catalog-title">
        <div className="catalog-heading">
          <div>
            <h2 id="catalog-title">Catálogo</h2>
            <p className="muted" role="status">{count} {count === 1 ? 'producto' : 'productos'}</p>
          </div>
          <label className="search">
            <span>Buscar productos</span>
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Nombre o descripción" />
          </label>
        </div>
        <div className="filters" role="group" aria-label="Categorías">
          {['Todas', ...categories].map((entry) => (
            <button key={entry} type="button" aria-pressed={category === entry} onClick={() => setCategory(entry)}>
              {entry}
            </button>
          ))}
        </div>
        {count > 0 ? (
          <ul className="product-grid" aria-label="Productos">
            {matching.map((product) => <li key={product.id}><Card product={product} onSelect={onSelectProduct} /></li>)}
          </ul>
        ) : (
          <div className="no-results">
            <p>No hay productos para esta búsqueda.</p>
            <button
              className="button button-quiet"
              type="button"
              onClick={() => { setSearch(''); setCategory('Todas'); }}
            >Limpiar filtros</button>
          </div>
        )}
      </section>
    </main>
  );
}
