export const products = [
  {
    id: 'cuaderno-brezo',
    name: 'Cuaderno Brezo',
    category: 'Cuadernos',
    price: 34900,
    stock: 8,
    description: 'Cuaderno A5 de tapa dura en tela verde salvia y 96 páginas lisas de papel marfil.',
    image: '/images/cuaderno-brezo.webp',
    alternate: 'Cuaderno de tela verde salvia sobre fondo marfil',
  },
  {
    id: 'cuaderno-marea',
    name: 'Cuaderno Marea',
    category: 'Cuadernos',
    price: 37900,
    stock: 7,
    description: 'Cuaderno de tapa lila con 112 páginas punteadas para apuntes y bocetos.',
    image: '/images/cuaderno-marea.webp',
    alternate: 'Cuaderno lila de tapa dura sobre una superficie rosa pálida',
  },
  {
    id: 'boligrafo-niebla',
    name: 'Bolígrafo Niebla',
    category: 'Escritura',
    price: 18900,
    stock: 10,
    description: 'Bolígrafo de clic con cuerpo metálico gris grafito y tinta negra de punta fina.',
    image: '/images/boligrafo-niebla.webp',
    alternate: 'Bolígrafo metálico gris inclinado sobre fondo crema',
  },
  {
    id: 'lapices-cobre',
    name: 'Dúo de lápices Cobre',
    category: 'Escritura',
    price: 12900,
    stock: 12,
    description: 'Dos lápices de madera en tono terracota, con mina HB para escritura y dibujo.',
    image: '/images/lapices-cobre.webp',
    alternate: 'Dos lápices de madera terracota sobre fondo rosa',
  },
  {
    id: 'bloc-alba',
    name: 'Bloc Alba',
    category: 'Escritorio',
    price: 15900,
    stock: 9,
    description: 'Bloc cuadrado de 80 hojas cuadriculadas, desprendibles y de tono crema.',
    image: '/images/bloc-alba.webp',
    alternate: 'Bloc cuadrado con cuadrícula sobre fondo dorado',
  },
  {
    id: 'bandeja-duna',
    name: 'Bandeja Duna',
    category: 'Escritorio',
    price: 28900,
    stock: 6,
    description: 'Bandeja pequeña de cerámica color arena para clips y otros objetos de escritorio.',
    image: '/images/bandeja-duna.webp',
    alternate: 'Bandeja de cerámica color arena con tres clips',
  },
];

export const categories = [...new Set(products.map((product) => product.category))];
const productsById = new Map(products.map((product) => [product.id, product]));

export function findProduct(id) {
  return productsById.get(id);
}

function normalize(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es-CO').trim();
}

export function filterProducts(search, category) {
  const term = normalize(search);
  return products.filter((product) => {
    const matchesCategory = category === 'Todas' || product.category === category;
    return matchesCategory && normalize(product.name + ' ' + product.description).includes(term);
  });
}
