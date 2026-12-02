# Trazoluma

Trazoluma es una tienda ficticia de papelería para una prueba de concepto académica. El catálogo, los precios, las existencias y los pedidos son datos de demostración. El sitio usa imágenes y datos locales y guarda el carrito en el navegador.

## Ejecutar en local

Desde la raíz del repositorio, con Node.js 24 y npm.

~~~bash
npm ci
npm run dev
~~~

El servidor de desarrollo escucha en `http://127.0.0.1:5174`.

## Comprobar y compilar

~~~bash
npm test
npm run test:coverage
npm run build
~~~

Las pruebas cubren búsqueda, categorías, detalle de productos, cantidades, cálculo del total, almacenamiento local y pedido simulado. La cobertura LCOV se escribe en `coverage/lcov.info` y la compilación de producción en `dist/`.

## Ejecutar con Docker

~~~bash
docker compose up --build -d
docker compose ps
~~~

La tienda se abre en `http://127.0.0.1:5174`. El contenedor devuelve un estado JSON en `/health`. Cambia el puerto local con `TRAZOLUMA_PORT` y detén el servicio con `docker compose down`.

## Imágenes

Las imágenes se generaron con la herramienta integrada de generación de imágenes y se guardaron como WebP en `public/images/`. La foto de portada está en `public/images/escritorio.webp` y las seis fichas usan las imágenes correspondientes del mismo directorio.

<details>
<summary>Prompts usados para las imágenes</summary>

**Foto de portada**

Use case: product-mockup. Asset type: wide storefront hero for an original fictional stationery shop. Editorial overhead product photo in landscape 3:2, deep forest-green linen desk, sage hardcover notebook and cream open pages, muted lavender notebook, terracotta pencils and small beige ceramic stationery tray. Arrange objects diagonally with balanced negative space in the center, tidy soft sunny window light from the upper left, warm tactile paper and fabric, real shadows. Keep the objects within the middle 80% so the photo can crop on mobile. No text, labels, people, logos, watermarks, decorative borders, or existing brands.

**Catálogo**

Use case: product-mockup. Asset type: one six-panel catalog contact sheet for a fictional stationery storefront. Landscape 3:2 image divided into exactly three equal columns and two equal rows, six separate square photographic panels with no borders or gaps. Top left: closed sage green linen notebook on ivory. Top middle: closed soft lavender hardcover notebook on a pale clay surface. Top right: one graphite metal click ballpoint pen diagonally on warm cream. Bottom left: two terracotta wooden pencils with visible tips on light dust rose. Bottom middle: creamy checked square memo pad on muted amber. Bottom right: low rounded beige ceramic tray with three plain paper clips on pale sandy gray. Every item centered in its own tile with generous margin, clean shadows and soft diffused studio light, tactile natural materials, consistent overhead framing. No text, brands, logos, watermarks or pictures of people. Each tile must be visually independent for cropping at the exact cell edges.

</details>
