/* ============================================================
   NONDA — CATÁLOGO EDITABLE
   Edita aquí nombres, precios, imágenes, tallas y descripciones.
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
  }
];
