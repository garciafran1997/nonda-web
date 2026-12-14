/* ============================================================
   NONDA — CATÁLOGO EDITABLE
   Edita aquí nombres, precios, imágenes, tallas, categorías y descripciones.
   Categorías disponibles: "drop", "senderismo", "running"
   ============================================================ */
window.NONDA_CONFIG = {
  currency: "€",
  announcement: "NONDA 001 — FIRST DROP",
  freeShippingFrom: 100,   // envío gratis a partir de (€)
  shippingCost: 4.95,
  checkoutUrl: ""          // URL de Stripe Checkout / Shopify, etc. (opcional)
};

window.NONDA_PRODUCTS = [
  {
    id: "shell-jacket",
    line: "NONDA 001",
    name: "SHELL JACKET",
    price: 119.99,
    categories: ["drop", "senderismo"],
    image: "images/jacket-1.jpg",
    gallery: ["images/jacket-1.jpg", "images/jacket-2.jpg", "images/jacket-3.jpg", "images/jacket-4.jpg"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    soldOut: [],
    description: "Chaqueta técnica de senderismo impermeable y transpirable. Pensada para rutas de montaña con lluvia y viento, con un diseño limpio que también funciona en la ciudad.",
    details: [
      "Tejido técnico impermeable con tratamiento repelente al agua",
      "Capucha envolvente con visera y ajuste mediante cordones elásticos",
      "Cuello alto protector con cremallera hasta la barbilla",
      "Cremallera frontal impermeable y bolsillos laterales con cremallera",
      "Bolsillo con cremallera en la manga",
      "Zonas perforadas en antebrazos y espalda para ventilar",
      "Puños ajustables con velcro y bajo ajustable con cordón",
      "Parche NONDA en el pecho y logo y \"UNBOUND SPIRIT\" en la espalda",
      "Color: negro"
    ]
  },
  {
    id: "hoodie",
    line: "NONDA 001",
    name: "HOODIE",
    price: 69.99,
    categories: ["drop"],
    image: "images/hoodie.jpg",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    soldOut: [],
    description: "Sudadera oversize de algodón pesado 420 g/m² con logo NONDA bordado y bolsillo canguro."
  },
  {
    id: "cargo-pants",
    line: "NONDA 001",
    name: "CARGO PANTS",
    price: 79.99,
    categories: ["drop"],
    image: "images/cargo.jpg",
    sizes: ["28", "30", "32", "34", "36"],
    soldOut: [],
    description: "Pantalón cargo técnico ripstop con bolsillos con cremallera y bajos ajustables."
  },
  {
    id: "cap",
    line: "NONDA 001",
    name: "TRAIL CAP",
    price: 34.99,
    categories: ["drop", "senderismo"],
    image: "images/cap-1.jpg",
    gallery: ["images/cap-1.jpg", "images/cap-2.jpg", "images/cap-4.jpg", "images/cap-3.jpg"],
    sizes: ["ONE SIZE"],
    soldOut: [],
    description: "Gorra técnica de senderismo con cubrenuca desmontable. Protege del sol en rutas largas sin renunciar a la ventilación.",
    details: [
      "Tejido técnico ligero de secado rápido",
      "Paneles laterales con microperforación láser para máxima transpiración",
      "Cubrenuca largo con perforaciones, protege cuello y orejas del sol",
      "Solapas frontales que se cierran bajo la barbilla con broches NONDA",
      "Ajuste trasero con cordón elástico y tanca",
      "Logo NONDA en relieve tono sobre tono",
      "Talla única ajustable · Color: negro"
    ]
  },
  {
    id: "waterproof-gloves",
    line: "NONDA 001",
    name: "WATERPROOF GLOVES",
    price: 39.99,
    categories: ["senderismo"],
    image: "images/gloves.jpg",
    sizes: ["S", "M", "L", "XL"],
    soldOut: [],
    description: "Guantes técnicos impermeables de corte deportivo y ajuste ceñido. Diseñados para mantener las manos secas y calientes en rutas de montaña, lluvia y viento sin perder tacto.",
    details: [
      "Tejido softshell técnico impermeable y cortaviento con acabado mate",
      "Palma reforzada con agarre antideslizante para bastones y roca",
      "Puño elástico ajustado que sella el frío y la humedad",
      "Puntas compatibles con pantallas táctiles",
      "Diseño ergonómico ligero de estilo deportivo",
      "Logo NONDA tono sobre tono en el dorso",
      "Color: negro"
    ]
  },
  {
    id: "thermal-socks",
    line: "NONDA 001",
    name: "THERMAL HIKING SOCKS",
    price: 19.99,
    categories: ["senderismo"],
    image: "images/socks.jpg",
    sizes: ["36-39", "40-43", "44-47"],
    soldOut: [],
    description: "Calcetines térmicos técnicos de senderismo pensados para largas jornadas en montaña. Retienen el calor corporal mientras evacuan la humedad para evitar rozaduras.",
    details: [
      "Tejido térmico transpirable de secado rápido",
      "Amortiguación reforzada en talón, puntera y planta",
      "Banda de sujeción en el arco plantar para evitar desplazamientos",
      "Caña acanalada ergonómica que mantiene el ajuste en marcha",
      "Costuras planas antifricción en la puntera",
      "Logo NONDA discreto en la parte superior",
      "Color: negro"
    ]
  }
  /* ============================================================
     EJEMPLO PARA AÑADIR PRODUCTOS DE RUNNING:
     Solo descomenta este bloque y cambia los datos e imagen.
     ------------------------------------------------------------
  ,{
    id: "run-tee",
    line: "NONDA RUN",
    name: "TECHNICAL RUN TEE",
    price: 44.99,
    categories: ["running"],
    image: "images/run-tee.jpg",
    sizes: ["XS", "S", "M", "L", "XL"],
    soldOut: [],
    description: "Camiseta técnica ultraligera y transpirable para running.",
    details: [
      "Tejido microperforado de secado ultrarrápido",
      "Costuras termoselladas antirrozaduras",
      "Detalles reflectantes · Color: negro"
    ]
  }
  ============================================================ */
];

/* ============================================================
   NONDA — ADVENTURE WORLD (GALERÍA COMUNIDAD EDITABLE)
   Añade aquí nuevas fotos de aventuras de la comunidad.
   ============================================================ */
window.NONDA_ADVENTURES = [
  {
    image: "images/adventure-1.jpg",
    title: "CUMBRE ENTRE NIEBLA",
    location: "ALTA MONTAÑA",
    author: "@nonda.world"
  },
  {
    image: "images/adventure-2.jpg",
    title: "SALTO AL VACÍO",
    location: "ALPES · WINGSUIT",
    author: "@nonda.world"
  }
];
