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
img/            fotografías (WebP con JPG de respaldo)
video/          clip de la preparación (se reproduce dentro de su marco)
```

## Qué está simulado

- **Pago:** MB WAY, Multibanco y tarjeta se muestran, pero no se cobra nada ni se registra ningún pedido. El diálogo final lo indica.
- **Carrito:** se guarda en el navegador (`localStorage`). Los datos de contacto y la dirección solo viven en memoria mientras la página está abierta.

## Dónde se cambia cada cosa (en `js/app.js`)

| Qué | Dónde |
|---|---|
| Precios y tamaños | `SIZES`, `FILL_PRICE` |
| Rellenos | `FILLS` (la foto de cada uno es `img/recheio-<id>-*.{webp,jpg}`) |
| Zonas de entrega y precio | `ZONES` |
| Puntos de recogida | `PICKUPS` |
| Días de entrega y antelación | `DAYS`, `LEAD_DAYS` |
| Opiniones de clientes | `REVIEWS` (la sección no aparece mientras esté vacía; solo opiniones reales y con permiso) |
| Textos PT/EN | `I18N` |

## Pendiente

- Pago real.
- Punto exacto de recogida en Pinhal Novo y días de entrega.
- Diámetro de cada tamaño y fotografías propias de cada uno (ahora es una composición ilustrativa a la misma escala).
- Lista completa de ingredientes.
- Confirmar qué fotografía corresponde a doce de leite, caramelo salgado y chocolate branco.
- Datos legales: razón social, NIF, política de privacidad y condiciones de venta.

## Créditos

Fotografía: Mário Cerdeira.
