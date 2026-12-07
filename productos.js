// =====================================================================
//  PRODUCTOS DEL CATÁLOGO · Accesorios Cielo & Sol
//  Este es el único archivo que necesitas editar para agregar, quitar
//  o cambiar productos. Cada producto es una línea entre { }.
//
//  n      = nombre que se muestra
//  p      = precio en pesos (sin puntos)      antes = precio anterior (activa "Oferta")
//  m      = "d" marco delgado  /  "g" marco grueso
//  c      = 1 si es lente de color            nuevo = 1 para la etiqueta "Nuevo"
//  d      = descripción corta (opcional)      f = características
//  t      = "Disponible también en…" (opcional)
//  img    = nombre de la foto dentro de la carpeta img/
//  beacons= foto de respaldo en Beacons (se usa solo si falta la de img/)
//  agotado= 1 para mostrarlo como "Agotado temporalmente"
// =====================================================================

// ✏️ Para pedidos por WhatsApp escribe el número aquí (ej. "573001234567"). Vacío = pedidos por Instagram.
const WHATSAPP = "";
const CDN = "https://cdn.beacons.ai/user_content/ktJp14XTmAdpHGMjZVRcOm4EcEQ2/referenced_images/";
const UV = "Lentes con protección UV";
// m: "d" = marco delgado, "g" = marco grueso · c: 1 = lente de color · nuevo: 1 · antes: precio anterior (oferta)
const P = [
 {n:"REF THUNDER | L. NEGRO",p:40000,m:"g",nuevo:1,f:[UV,"Color de lente negro","Marco negro"],t:"lente borgoña",img:"thunder-negro.webp",beacons:"61740677-7b1c-47ad-9fe3-ebf7d1f72b7e__store__product-image__8d2487d2-8adb-4d84-b65a-31517c3cdfbf__42cae6d3-36b9-4410-8c23-f599a9c64743.webp"},
 {n:"REF THUNDER | L. BORGOÑA",p:40000,m:"g",c:1,nuevo:1,f:[UV,"Color de lente borgoña","Marco negro"],t:"lente negro",img:"thunder-borgona.webp",beacons:"8bea9925-73d0-4775-820d-7188fd8e5eab__store__product-image__e6008629-6212-44e1-a310-f4af13bf50a4__ad30d286-4fca-4201-99b6-74d3d3b4c750.webp"},
 {n:"REF TRUENO",p:40000,m:"g",c:1,f:[UV,"Color de lente azul","Marco negro"],img:"trueno.webp",beacons:"5c51675e-fc12-48a7-96a4-2e393b1d4844__store__product-image__e010aafa-49f8-4098-a9e5-a2c25ce36af3__b2ac677d-0c44-40b1-9a61-34639cd418c8.webp"},
 {n:"REF MIU MIU DELUXE",p:45000,m:"d",d:"Referencia de moda inspirada en los famosos lentes de sol de la marca MIU MIU.",f:[UV,"Color de lente transparente","Marco delgado"],img:"miu-miu-deluxe.webp",beacons:"47c7d7a1-3971-4f27-b1ad-d55b5cec7dcc__store__product-image__fca135ab-65a9-4d52-b72d-d26bc094a90f__1966f80d-c851-42ec-98f2-242e5f3f64f6.webp"},
 {n:"REF MIU MIU EN ANIMAL PRINT",p:40000,m:"g",d:"Referencia de moda inspirada en los famosos lentes de sol de la marca MIU MIU.",f:[UV,"Color de lente café"],img:"miu-miu-animal-print.webp",beacons:"a3d729b2-9493-4afe-89e6-089101378f50__store__product-image__11f4bcaf-5bd3-4f84-978a-40d27de98642__a7932071-9c31-40dc-bf6e-11be4a1a2268.webp"},
 {n:"REF MIU MIU EN NEGRO",p:40000,m:"g",d:"Referencia de moda inspirada en los famosos lentes de sol de la marca MIU MIU.",f:[UV,"Color de lente oscuro"],img:"miu-miu-negro.webp",beacons:"5a12b7c7-352a-4384-82a5-ee680dd03464__store__product-image__feb82f42-18b5-4b88-9bbc-138674117daf__c59262bb-2acf-41b3-82a9-410c68d3f064.webp"},
 {n:"REF OLA | L. NEGRO",p:40000,m:"d",d:"Referencia con estilo ojo de gato.",f:[UV,"Color de lente negro","Marco dorado"],t:"lentes de color negro y café",img:"ola-negro.webp",beacons:"780d4d18-b4bc-495a-b552-d7fd188f4bac__store__product-image__9429eb3a-7978-4492-b5ae-1fcfb5ae8254__2c9d9f91-054c-4054-921d-b9debe3d2b02.webp"},
 {n:"REF ARENA | L. NEGRO",p:40000,m:"d",d:"Referencia con estilo ojo de gato.",f:[UV,"Color de lente negro","Marco dorado"],t:"lente café",img:"arena-negro.webp",beacons:"f644f641-c3fb-4ed2-81a5-a9513b780523__store__product-image__35e2b806-1c85-4e59-8705-a13745323d05__12588be7-792b-415b-9d8d-c040beb2f99b.webp"},
 {n:"REF ARENA | L. CAFÉ",p:40000,m:"d",d:"Referencia con estilo ojo de gato.",f:[UV,"Color de lente café","Marco dorado"],t:"lente negro",img:"arena-cafe.webp",beacons:"e5490bef-1b2a-4a1c-81f4-cdaaa6be8022__store__product-image__6df1178d-6d66-4378-a5f5-0453f00928ff__91d78318-4320-47c7-b1ba-18a3926fc7eb.webp"},
 {n:"REF RIRI | L. CAFÉ",p:40000,m:"d",f:[UV,"Color de lente café","Marco dorado"],t:"lente negro",img:"riri-cafe.webp",beacons:"b37a942a-77c2-4dbe-864a-f029bf7ba267__store__product-image__61e8a157-f819-4799-8078-c5c20e896538__f893c61a-fd33-4b3b-8f17-419a09cbf1e1.webp"},
 {n:"REF RIRI | L. NEGRO",p:40000,m:"d",f:[UV,"Color de lente negro","Marco dorado","Diseño unisex"],t:"lente café",img:"riri-negro.webp",beacons:"92b20fa6-d9b4-4fa6-9cc3-1ed6b33ef0ca__store__product-image__3a336e85-dd14-4d7f-a60b-81c6ad6bb095__16f82505-dde6-4064-a025-f87bd2f8026d.webp"},
 {n:"REF OPAL | NEGRO DEGRADÉ",p:45000,m:"d",f:[UV,"Color de lente negro con degradado","Marco dorado"],t:"lente café degradé",img:"opal-negro-degrade.webp",beacons:"b3eeeba8-68af-41d4-995a-d0617c9b9348__store__product-image__6f0d41de-c3a2-45f4-9fbf-d74f1799e6a4__68d621ee-3082-4942-9baf-dc83c335db34.webp"},
 {n:"REF AVIADOR",p:40000,m:"d",c:1,d:"Referencia estilo aviador de líneas doradas y silueta atemporal.",f:[UV,"Color de lente verde claro","Diseño unisex"],img:"aviador.webp",beacons:"3ca327de-d93d-422e-95ff-2487547ac8e8__store__product-image__956221b3-98ca-4572-a452-44e0ac3dec56__aa2b1fcf-b970-488b-8a95-3417c09123e2.webp"},
 {n:"REF LEMON | MARCO DORADO",p:40000,m:"d",f:[UV,"Color de lente negro","Marco dorado"],t:"marco plateado",img:"lemon-dorado.webp",beacons:"355b0b93-bb96-42b9-9857-22073c46c7ee__store__product-image__0829e135-649d-4b87-b67f-bad72de04b9f__9f27063d-b7e5-4436-bc74-ecd97132a04c.webp"},
 {n:"REF OVAL | MARCO DORADO",p:40000,m:"d",f:[UV,"Color de lente café","Marco dorado","Diseño unisex"],t:"marco plateado",img:"oval-dorado.webp",beacons:"72b6d235-a5e9-4bbf-b160-35e9ea04e7b7__store__product-image__b040a2fc-f15d-43f6-8c53-65536a7bb100__6c2cc842-7ddf-457b-9bce-8d6d4901c1d8.webp"},
 {n:"REF OVAL | MARCO PLATEADO",p:40000,m:"d",f:[UV,"Color de lente café","Marco plateado","Diseño unisex"],t:"marco dorado",img:"oval-plateado.webp",beacons:"3a603081-d5ed-4760-96b3-4e5aef1e9e89__store__product-image__c9a0677e-f8fd-45a4-9274-e2ff38b00a91__45c5c3ba-01bc-435e-8cc9-bc0b3dacaeb4.webp"}
];

// =====================================================================
//  BANNERS (carrusel de arriba). Las fotos van en la carpeta banners/
//  antetitulo = texto pequeño · titulo = texto grande · boton = texto del botón
//  filtro = qué muestra el botón: "Todos", "Nuevos", "Marcos delgados",
//           "Marcos gruesos", "Lente de color" u "Ofertas"
// =====================================================================
const BANNERS = [
 {img:"nuevas-referencias.webp", antetitulo:"Cielo & Sol · Diciembre 2026", titulo:"Nuevas referencias", boton:"Ver más", filtro:"Nuevos"},
 {img:"descuentos-del-mes.webp", antetitulo:"Solo por este mes", titulo:"Descuentos del mes", boton:"Ver ofertas", filtro:"Ofertas"},
 {img:"coleccion.webp", antetitulo:"Sin género ni etiqueta", titulo:"Toda la colección", boton:"Ver catálogo", filtro:"Todos"}
];
