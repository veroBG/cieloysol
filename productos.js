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
 {n:"REF THUNDER | L. BORGOÑA",p:32000,antes:40000,m:"g",c:1,nuevo:1,f:[UV,"Color de lente borgoña","Marco negro"],t:"lente negro",img:"trueno.png",mas:["trueno-1.jpeg"]},
 {n:"REF THUNDER | L. NEGRO",p:40000,m:"g",nuevo:1,agotado:1,f:[UV,"Color de lente negro","Marco negro"],t:"lente borgoña",img:"trueno-2.png"},
 {n:"REF TRUENO | MARCO NEGRO",p:32000,antes:40000,m:"g",nuevo:1,c:1,f:[UV,"Color de lente azul","Marco negro"],img:"thunder.png",mas:["trueno-azul.jpeg"]},
 {n:"REF OPAL | NEGRO DEGRADÉ",p:36000,antes:45000,m:"d",nuevo:1,f:[UV,"Color de lente negro con degradado","Marco dorado"],t:"lente café degradé",img:"opal-negro-degrade.webp",beacons:"b3eeeba8-68af-41d4-995a-d0617c9b9348__store__product-image__6f0d41de-c3a2-45f4-9fbf-d74f1799e6a4__68d621ee-3082-4942-9baf-dc83c335db34.webp"},
 {n:"REF MIU MIU DELUXE",p:38000,antes:45000,m:"d",nuevo:1,d:"Referencia de moda inspirada en los famosos lentes de sol de la marca MIU MIU.",f:[UV,"Color de lente transparente","Marco delgado"],img:"miu-miu-deluxe.png",mas:["miu-miu-deluxe-1.png"]},
 {n:"REF JUICY | MARCO NEGRO",p:32000,antes:40000,m:"g",nuevo:1,f:[UV,"Color de lente negro","Marco negro"],t:"marco animal print",img:"juicy-1.png",mas:["juicy.jpeg"]},
 {n:"REF JUICY | ANIMAL PRINT",p:40000,m:"g",nuevo:1,agotado:1,f:[UV,"Color de lente negro","Marco animal print"],t:"marco negro",img:"juicy-2.png"},
 {n:"REF LUNA | L. NEGRO",p:38000,m:"g",agotado:1,d:"Vuelve pronto ♡",f:[UV,"Color de lente negro","Marco negro"],t:"lente naranja y lente vinotinto",img:"luna-negro.png",mas:["luna-negro-2.png"]},
 {n:"REF LUNA | L. NARANJA",p:38000,m:"g",c:1,agotado:1,d:"Vuelve pronto ♡",f:[UV,"Color de lente naranja","Marco negro"],t:"lente negro y lente vinotinto",img:"luna-naranja.png",mas:["luna-naranja-2.png"]},
 {n:"REF LUNA | MARCO BORGOÑA",p:38000,m:"g",c:1,agotado:1,d:"Vuelve pronto ♡",f:[UV,"Color de lente vinotinto","Marco borgoña"],t:"lente negro y lente naranja",img:"luna-borgona.png",mas:["luna-borgona-1.jpeg","luna-borgona-2.jpeg"]},
 {n:"REF MIU MIU | MARCO ANIMAL PRINT",p:32000,antes:40000,m:"g",d:"Referencia de moda inspirada en los famosos lentes de sol de la marca MIU MIU.",f:[UV,"Color de lente café"],img:"miu-miu-animal-2.png",mas:["miu-miu-animal-1.png"]},
 {n:"REF MIU MIU | MARCO NEGRO",p:32000,antes:40000,m:"g",d:"Referencia de moda inspirada en los famosos lentes de sol de la marca MIU MIU.",f:[UV,"Color de lente oscuro"],img:"miu-miu-negro.png"},
 {n:"REF MIU MIU | L. TRANSPARENTE",p:40000,m:"g",agotado:1,d:"Vuelve pronto ♡",f:[UV,"Color de lente transparente","Marco animal print"],t:"lente oscuro y marco negro",img:"miu-miu-transparente.png",mas:["miu-miu-transparente-1.jpeg"]},
 {n:"REF OLA | L. NEGRO",p:32000,antes:40000,m:"d",d:"Referencia con estilo ojo de gato.",f:[UV,"Color de lente negro","Marco dorado"],t:"lentes de color café",img:"ola.png",mas:["ola-1.png"]},
 {n:"REF OLA | L. CAFÉ",p:40000,m:"d",agotado:1,d:"Vuelve pronto ♡",f:[UV,"Color de lente café","Marco dorado"],t:"lentes de color negro",img:"ola-3.png",mas:["ola-2.jpeg"]},
 {n:"REF ARENA | L. NEGRO",p:32000,antes:40000,m:"d",d:"Referencia con estilo ojo de gato.",f:[UV,"Color de lente negro","Marco dorado"],t:"lente café",img:"arena-negro.webp",beacons:"f644f641-c3fb-4ed2-81a5-a9513b780523__store__product-image__35e2b806-1c85-4e59-8705-a13745323d05__12588be7-792b-415b-9d8d-c040beb2f99b.webp"},
 {n:"REF ARENA | L. CAFÉ",p:32000,antes:40000,m:"d",d:"Referencia con estilo ojo de gato.",f:[UV,"Color de lente café","Marco dorado"],t:"lente negro",img:"arena-cafe.webp",beacons:"e5490bef-1b2a-4a1c-81f4-cdaaa6be8022__store__product-image__6df1178d-6d66-4378-a5f5-0453f00928ff__91d78318-4320-47c7-b1ba-18a3926fc7eb.webp"},
 {n:"REF RIRI | L. CAFÉ",p:32000,antes:40000,m:"d",f:[UV,"Color de lente café","Marco dorado"],t:"lente negro",img:"riri-cafe.webp",mas:["riri-1.jpeg"],beacons:"b37a942a-77c2-4dbe-864a-f029bf7ba267__store__product-image__61e8a157-f819-4799-8078-c5c20e896538__f893c61a-fd33-4b3b-8f17-419a09cbf1e1.webp"},
 {n:"REF RIRI | L. NEGRO",p:32000,antes:40000,m:"d",f:[UV,"Color de lente negro","Marco dorado","Diseño unisex"],t:"lente café",img:"riri-negro.webp",mas:["riri-1.jpeg"],beacons:"92b20fa6-d9b4-4fa6-9cc3-1ed6b33ef0ca__store__product-image__3a336e85-dd14-4d7f-a60b-81c6ad6bb095__16f82505-dde6-4064-a025-f87bd2f8026d.webp"},
 {n:"REF LEMON | MARCO DORADO",p:32000,antes:40000,m:"d",f:[UV,"Color de lente negro","Marco dorado"],t:"marco plateado",img:"lemon-dorado.webp",mas:["lemon-2.jpeg"],beacons:"355b0b93-bb96-42b9-9857-22073c46c7ee__store__product-image__0829e135-649d-4b87-b67f-bad72de04b9f__9f27063d-b7e5-4436-bc74-ecd97132a04c.webp"},
 {n:"REF CORAL | VERDE OLIVA",p:32000,antes:40000,m:"g",c:1,f:[UV,"Color de lente verde oscuro","Marco verde oliva"],t:"lente azul y negro",img:"coral-2.png",mas:["coral-1.png"]},
 {n:"REF CORAL | ANIMAL PRINT",p:40000,m:"g",agotado:1,c:1,d:"Vuelve pronto ♡",f:[UV,"Color de lente azul","Marco animal print"],t:"lente negro y verde oscuro",img:"coral-3.png",mas:["coral-4.png","coral-6.jpeg"]},
 {n:"REF CORAL | NEGRA",p:32000,antes:40000,m:"g",f:[UV,"Color de lente negro","Marco negro"],t:"lente azul y verde oliva",img:"coral-5.png",mas:["coral-7.jpeg"]},
 {n:"REF PALMA | L. AMARILLO",p:32000,antes:40000,m:"g",c:1,f:[UV,"Color de lente amarillo","Marco negro"],img:"palma-1.png",mas:["palma-2.png","palma-3.png"]},
 {n:"REF OVAL | MARCO DORADO",p:30000,antes:40000,m:"d",f:[UV,"Color de lente café","Marco dorado","Diseño unisex"],t:"marco plateado",img:"oval-dorado.webp",beacons:"72b6d235-a5e9-4bbf-b160-35e9ea04e7b7__store__product-image__b040a2fc-f15d-43f6-8c53-65536a7bb100__6c2cc842-7ddf-457b-9bce-8d6d4901c1d8.webp"},
 {n:"REF OVAL | MARCO PLATEADO",p:30000,antes:40000,m:"d",f:[UV,"Color de lente café","Marco plateado","Diseño unisex"],t:"marco dorado",img:"oval-plateado.webp",beacons:"3a603081-d5ed-4760-96b3-4e5aef1e9e89__store__product-image__c9a0677e-f8fd-45a4-9274-e2ff38b00a91__45c5c3ba-01bc-435e-8cc9-bc0b3dacaeb4.webp"},
 {n:"REF COCO | MARCO NEGRO",p:30000,antes:40000,m:"g",f:[UV,"Color de lente oscuro","Marco negro","Diseño unisex"],t:"marco gris",img:"coco-negro.png",mas:["coco-negro.jpeg"]},
 {n:"REF COCO | MARCO GRIS",p:30000,antes:40000,m:"g",f:[UV,"Color de lente oscuro","Marco gris","Diseño unisex"],t:"marco negro",img:"coco-gris.png"},
 {n:"REF STORM | L. AMARILLO",p:32000,antes:40000,m:"g",c:1,f:[UV,"Color de lente amarillo","Marco negro"],img:"storm-amarillo.png"},
 {n:"REF DIAMANTE | MARCO BLANCO",p:25000,antes:40000,m:"g",f:[UV,"Color de lente negro","Marco blanco","Diseño unisex"],img:"diamante-1.png",mas:["diamante-2.jpeg"]},
 {n:"REF BAHIA | MARCO BLANCO",p:25000,antes:40000,m:"g",f:[UV,"Color de lente negro","Marco blanco","Diseño unisex"],img:"bahia-1.png",mas:["bahia-2.jpeg"]},
 {n:"REF PEACH | MARCO NEGRO",p:25000,antes:40000,m:"g",f:[UV,"Color de lente negro","Marco negro","Diseño unisex"],img:"peach-2.png",mas:["peach-1.jpeg"]},
 {n:"REF JUICY | MARCO BLANCO",p:20000,antes:30000,m:"g",f:[UV,"Color de lente negro","Marco blanco","Diseño unisex"],img:"juicy-regular-1.png",mas:["juicy-regular-2.png"]},
 {n:"REF HEXA | MARCO DORADO",p:20000,antes:40000,m:"d",f:[UV,"Color de lente negro","Marco dorado"],img:"hexa-1.png"},
 {n:"REF MALIBU | MARCO BLANCO",p:25000,antes:40000,m:"g",f:[UV,"Color de lente negro","Marco blanco","Diseño unisex"],t:"marco negro",img:"malibu-blanco.png",mas:["malibu-negro.png","malibu-2.jpeg"]}];

// =====================================================================
//  BANNERS (carrusel de arriba)
//
//  Hay dos tipos:
//  1) tipo:"navidad" → banner dibujado con el estilo de tu tarjeta navideña.
//     No necesita foto. dibujo: "lentes", "regalo" o "etiqueta".
//  2) Con foto (sin tipo) → la foto va en la carpeta banners/
//     texto_lado: "izq", "centro" o "der" (dónde va el texto en computador)
//     posicion: qué parte de la foto se ve, ej "70% 50%" (horizontal vertical)
//     posicionMovil: lo mismo pero en celular (la foto se recorta vertical)
//     imgMovil: (opcional) otra foto, vertical, solo para celular
//
//  antetitulo = texto pequeño · titulo = texto grande · texto = frase corta (opcional)
//  boton = texto del botón · filtro = "Todos", "Nuevos", "Marcos delgados",
//          "Marcos gruesos", "Lente de color" u "Ofertas"
//  {max} se reemplaza solo por el mayor descuento activo (ej. 50)
//
//  Para quitar un banner, bórralo o ponle // al inicio de la línea.
// =====================================================================
const BANNERS = [
 {tipo:"navidad", dibujo:"etiqueta", antetitulo:"Campaña de descuentos navideños", titulo:"Hasta {max}% off", texto:"Descuentos en todo el catálogo y hasta {max}% en referencias seleccionadas", boton:"Ver ofertas", filtro:"Ofertas"},
 {tipo:"navidad", ilustracion:"santa.webp", antetitulo:"Gracias por apoyar a los emprendedores en esta Navidad", titulo:"Feliz Navidad", texto:"y próspero 2027"},
 {tipo:"navidad", dibujo:"regalo", antetitulo:"Regalos que brillan", titulo:"Nuevas referencias", texto:"Llegaron justo a tiempo para Navidad", boton:"Ver lo nuevo", filtro:"Nuevos"},
 // {img:"coleccion.webp", texto_lado:"izq", posicion:"62% 50%", posicionMovil:"58% 50%", antetitulo:"Sin género ni etiqueta", titulo:"Toda la colección", texto:"Lentes de sol y fiesta para cada estilo", boton:"Ver catálogo", filtro:"Todos"},
// {img:"nuevas-referencias.webp", texto_lado:"centro", posicion:"50% 60%", posicionMovil:"40% 50%", antetitulo:"Cielo & Sol", titulo:"Nuevas referencias", boton:"Ver más", filtro:"Nuevos"},
// {img:"descuentos-del-mes.webp", texto_lado:"der", posicion:"30% 50%", posicionMovil:"45% 50%", antetitulo:"Solo por este mes", titulo:"Descuentos del mes", boton:"Ver ofertas", filtro:"Ofertas"},
];
