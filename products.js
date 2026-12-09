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
    image: "images/jacket.jpg",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    soldOut: [],
    description: "Chaqueta técnica impermeable con capucha ajustable, cremalleras selladas y bolsillos de pecho. Diseñada para la ciudad y la montaña."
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
    name: "CAP",
    price: 34.99,
    image: "images/cap.jpg",
    sizes: ["ONE SIZE"],
    soldOut: [],
    description: "Gorra de seis paneles en sarga de algodón con logo NONDA bordado en 3D. Cierre ajustable."
  }
];
