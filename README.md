# Catálogo web · Accesorios Cielo & Sol

Lentes de sol y fiesta, sin género ni etiqueta.

## Qué hay en esta carpeta

| Archivo / carpeta | Para qué sirve |
|---|---|
| `index.html` | La página. No necesitas tocarla. |
| `productos.js` | **Aquí están los productos y los banners.** Es el único archivo que vas a editar. |
| `logo.webp` | El logo. |
| `banners/` | Las fotos grandes del carrusel de arriba. |
| `img/` | Las fotos de cada producto (al principio puede estar vacía). |

## Cómo funcionan las fotos de los productos

Cada producto en `productos.js` tiene dos datos de foto:

- `img:"trueno.webp"` → la página busca primero `img/trueno.webp` en tu repositorio.
- `beacons:"…"` → si esa foto **no existe todavía**, usa la de Beacons como respaldo.

Por eso puedes subir el código primero y agregar las fotos después: la página se ve completa desde el primer día, y cada foto que subas a `img/` reemplaza sola a la de Beacons.

## Subirlo a GitHub (primera vez)

1. Entra a github.com con tu cuenta y pulsa **New repository**.
2. Nómbralo, por ejemplo, `cieloysol`. Déjalo **Public** y pulsa **Create repository**.
3. En la página del repositorio pulsa **uploading an existing file**.
4. Arrastra **todo el contenido** de esta carpeta (no la carpeta, sino lo que hay dentro: `index.html`, `productos.js`, `logo.webp`, `banners/`, `img/`, este `README.md`).
5. Abajo escribe un mensaje como "Primera versión del catálogo" y pulsa **Commit changes**.
6. Ve a **Settings → Pages**. En *Branch* elige `main` y carpeta `/ (root)`, y pulsa **Save**.
7. Espera 1–2 minutos y recarga esa página: aparecerá tu enlace, por ejemplo
   `https://verobg.github.io/cieloysol/`

## Agregar las fotos de los productos (cuando quieras)

1. Ten la foto en tu computador con **el nombre exacto** de la tabla de abajo (minúsculas, sin tildes ni espacios).
2. En GitHub abre la carpeta `img/` → **Add file → Upload files** → arrastra las fotos → **Commit changes**.
3. En 1–2 minutos ya se ven en la página.

Puedes subirlas todas de una vez o de a poquitos. Si tu foto es `.jpg` o `.png` en vez de `.webp`, cambia la extensión de esa línea en `productos.js` (por ejemplo `img:"trueno.jpg"`).

Consejo: fotos cuadradas, con fondo blanco y de unos 1000 × 1000 px se ven mejor.

### Nombres de las fotos actuales

| Nombre que debe tener | Foto actual en Beacons (clic derecho → Guardar imagen como…) |
|---|---|
| `thunder-negro.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/61740677-7b1c-47ad-9fe3-ebf7d1f72b7e__store__product-image__8d2487d2-8adb-4d84-b65a-31517c3cdfbf__42cae6d3-36b9-4410-8c23-f599a9c64743.webp) |
| `thunder-borgona.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/8bea9925-73d0-4775-820d-7188fd8e5eab__store__product-image__e6008629-6212-44e1-a310-f4af13bf50a4__ad30d286-4fca-4201-99b6-74d3d3b4c750.webp) |
| `trueno.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/5c51675e-fc12-48a7-96a4-2e393b1d4844__store__product-image__e010aafa-49f8-4098-a9e5-a2c25ce36af3__b2ac677d-0c44-40b1-9a61-34639cd418c8.webp) |
| `miu-miu-deluxe.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/47c7d7a1-3971-4f27-b1ad-d55b5cec7dcc__store__product-image__fca135ab-65a9-4d52-b72d-d26bc094a90f__1966f80d-c851-42ec-98f2-242e5f3f64f6.webp) |
| `miu-miu-animal-print.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/a3d729b2-9493-4afe-89e6-089101378f50__store__product-image__11f4bcaf-5bd3-4f84-978a-40d27de98642__a7932071-9c31-40dc-bf6e-11be4a1a2268.webp) |
| `miu-miu-negro.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/5a12b7c7-352a-4384-82a5-ee680dd03464__store__product-image__feb82f42-18b5-4b88-9bbc-138674117daf__c59262bb-2acf-41b3-82a9-410c68d3f064.webp) |
| `ola-negro.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/780d4d18-b4bc-495a-b552-d7fd188f4bac__store__product-image__9429eb3a-7978-4492-b5ae-1fcfb5ae8254__2c9d9f91-054c-4054-921d-b9debe3d2b02.webp) |
| `arena-negro.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/f644f641-c3fb-4ed2-81a5-a9513b780523__store__product-image__35e2b806-1c85-4e59-8705-a13745323d05__12588be7-792b-415b-9d8d-c040beb2f99b.webp) |
| `arena-cafe.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/e5490bef-1b2a-4a1c-81f4-cdaaa6be8022__store__product-image__6df1178d-6d66-4378-a5f5-0453f00928ff__91d78318-4320-47c7-b1ba-18a3926fc7eb.webp) |
| `riri-cafe.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/b37a942a-77c2-4dbe-864a-f029bf7ba267__store__product-image__61e8a157-f819-4799-8078-c5c20e896538__f893c61a-fd33-4b3b-8f17-419a09cbf1e1.webp) |
| `riri-negro.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/92b20fa6-d9b4-4fa6-9cc3-1ed6b33ef0ca__store__product-image__3a336e85-dd14-4d7f-a60b-81c6ad6bb095__16f82505-dde6-4064-a025-f87bd2f8026d.webp) |
| `opal-negro-degrade.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/b3eeeba8-68af-41d4-995a-d0617c9b9348__store__product-image__6f0d41de-c3a2-45f4-9fbf-d74f1799e6a4__68d621ee-3082-4942-9baf-dc83c335db34.webp) |
| `aviador.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/3ca327de-d93d-422e-95ff-2487547ac8e8__store__product-image__956221b3-98ca-4572-a452-44e0ac3dec56__aa2b1fcf-b970-488b-8a95-3417c09123e2.webp) |
| `lemon-dorado.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/355b0b93-bb96-42b9-9857-22073c46c7ee__store__product-image__0829e135-649d-4b87-b67f-bad72de04b9f__9f27063d-b7e5-4436-bc74-ecd97132a04c.webp) |
| `oval-dorado.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/72b6d235-a5e9-4bbf-b160-35e9ea04e7b7__store__product-image__b040a2fc-f15d-43f6-8c53-65536a7bb100__6c2cc842-7ddf-457b-9bce-8d6d4901c1d8.webp) |
| `oval-plateado.webp` | [abrir foto](https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/3a603081-d5ed-4760-96b3-4e5aef1e9e89__store__product-image__c9a0677e-f8fd-45a4-9274-e2ff38b00a91__45c5c3ba-01bc-435e-8cc9-bc0b3dacaeb4.webp) |

## Agregar o cambiar un producto

Abre `productos.js` en GitHub, pulsa el lápiz ✏️ (Edit), copia una línea de un producto parecido, cambia los datos y pulsa **Commit changes**.

```js
{n:"REF CORAL | VERDE OLIVA",p:40000,m:"g",f:[UV,"Color de lente oscuro","Marco verde oliva"],img:"coral-verde-oliva.webp"},
```

- `m:"d"` marco delgado · `m:"g"` marco grueso
- `c:1` lente de color · `nuevo:1` etiqueta Nuevo · `agotado:1` Agotado temporalmente
- `antes:40000` precio anterior → aparece como oferta con el % de descuento
- Cuidado con las comas y comillas: cada producto termina en `},`

## Cambiar los banners

Sube la foto nueva a `banners/` y edita la lista `BANNERS` al final de `productos.js`.

## WhatsApp

Si quieres que "Pedir" abra WhatsApp con el mensaje escrito, pon tu número en la línea
`const WHATSAPP = "";` de `productos.js`, por ejemplo `"573001234567"` (57 + número, sin espacios).
