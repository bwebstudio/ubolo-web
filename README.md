# Ubolo Chocolate · web

Página y tienda del bolo de chocolate trufado de Teresa Xavier. HTML, CSS y JavaScript sin dependencias ni paso de compilación. Textos en portugués (principal) e inglés.

## Ver en local

```sh
python3 -m http.server 8765
```

Y abrir http://127.0.0.1:8765/. Sirve cualquier servidor estático; GitHub Pages también.

## Estructura

```
index.html      la página completa
css/styles.css  estilos (Noto Serif Display y Figtree, de Google Fonts)
js/app.js       textos PT/EN, configurador, carrito, entrega o recogida, animaciones
data/coleccion.json  las cuatro ilustraciones de caja con su lámina y su faja
img/            fotografías (WebP con JPG de respaldo)
img/caixa/      láminas de las cajas, patrones de faja, máscaras del arco y de las pestañas
video/          clip de la preparación (se reproduce dentro de su marco)
```

## Qué está simulado

- **Pago:** MB WAY, Multibanco y tarjeta se muestran, pero no se cobra nada ni se registra ningún pedido. El diálogo final lo indica.
- **Carrito:** se guarda en el navegador (`localStorage`). Los datos de contacto y la dirección solo viven en memoria mientras la página está abierta.

## Dónde se cambia cada cosa (en `js/app.js`)

| Qué | Dónde |
|---|---|
| Precios y tamaños | `SIZES`, `FILL_PRICE` |
| Ilustraciones de caja | `data/coleccion.json` (y la copia de respaldo `BOXES` en `js/app.js`) |
| Rellenos | `FILLS` (la foto de cada uno es `img/recheio-<id>-*.{webp,jpg}`) |
| Zonas de entrega y precio | `ZONES` |
| Puntos de recogida | `PICKUPS` |
| Días de entrega y antelación | `DAYS`, `LEAD_DAYS` |
| Opiniones de clientes | `REVIEWS` (la sección no aparece mientras esté vacía; solo opiniones reales y con permiso) |
| Textos PT/EN | `I18N` |

## Diseño

El primer tramo (cabecera, hero y selector de caja y tamaño) reproduce la maqueta aprobada de 1024 px: en escritorio se compone en una rejilla proporcional (`--u` = 1/1024 del ancho, con tope de 1,1 px; desde 1200 px de ancho, 1,4 px y el hero se ajusta a la altura de la pantalla con el titular menos comprimido). La tipografía de la maqueta no está identificada; se usa Noto Serif Display en su ancho más estrecho, comprimida en horizontal en el titular. Si existe la fuente de marca, se cambia en `--serif`.

## Pendiente

- Foto real del bolo bajo con una porción retirada para el hero (ahora `img/hero-bolo-*` es la recreación provisional del paquete de recursos).

- Pago real.
- Punto exacto de recogida en Pinhal Novo y días de entrega.
- Diámetro de cada tamaño.
- Lista completa de ingredientes.
- Confirmar qué fotografía corresponde a doce de leite, caramelo salgado y chocolate branco.
- Datos legales: razón social, NIF, política de privacidad y condiciones de venta.

## Créditos

Fotografía: Mário Cerdeira.
