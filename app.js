(() => {
  const C = window.NONDA_CONFIG, P = window.NONDA_PRODUCTS;
  const $ = s => document.querySelector(s);
  const fmt = n => n.toFixed(2).replace(".", ",") + " " + C.currency;
  const byId = id => P.find(p => p.id === id);

  $("#announce").textContent = C.announcement;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- GRIDS BY COLLECTION ---------- */
  const cardHtml = p => `
    <article class="card" data-id="${p.id}" tabindex="0">
      <div class="card-img"><img src="${p.image}" alt="${p.line} ${p.name}" loading="lazy"></div>
      <div class="card-info">
        <div class="card-line">${p.line}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-price">${fmt(p.price)}</div>
      </div>
    </article>`;

  const byCat = cat => P.filter(p => !p.categories || p.categories.includes(cat));

  if ($("#grid")) $("#grid").innerHTML = byCat("drop").map(cardHtml).join("");
  if ($("#grid-senderismo")) $("#grid-senderismo").innerHTML = byCat("senderismo").map(cardHtml).join("");

  if ($("#running-content")) {
    const runItems = byCat("running");
    $("#running-content").innerHTML = runItems.length
      ? `<div class="grid">${runItems.map(cardHtml).join("")}</div>`
      : `<div class="coming-soon">
          <div class="cs-tag">NONDA RUN / 002</div>
          <h3>COLECCIÓN RUNNING — PRÓXIMAMENTE</h3>
          <p>Prendas técnicas ultraligeras, transpirables y diseñadas para rendir en cada kilómetro.</p>
          <a href="#footer" class="btn-outline">AVISADME DEL LANZAMIENTO</a>
        </div>`;
  }

  if ($("#adventure-grid") && window.NONDA_ADVENTURES) {
    const A = window.NONDA_ADVENTURES;
    $("#adventure-grid").innerHTML = A.map((a, idx) => `
      <figure class="adv-card" data-adv="${idx}" tabindex="0">
        <div class="adv-img"><img src="${a.image}" alt="${a.title}" loading="lazy"></div>
        <figcaption class="adv-meta">
          <div class="adv-title">${a.title}</div>
          <div class="adv-sub">${a.location} · ${a.author}</div>
        </figcaption>
      </figure>`).join("");

    const openAdv = idx => {
      const a = A[idx], m = $("#modal");
      m.classList.add("lightbox");
      m.innerHTML = `
        <button class="close lb-close" data-close aria-label="Cerrar"><svg><use href="#i-close"/></svg></button>
        <div class="lb-img"><img src="${a.image}" alt="${a.title}"></div>
        <div class="lb-caption">
          <div class="adv-title">${a.title}</div>
          <div class="adv-sub">${a.location} · ${a.author}</div>
        </div>`;
      open(m);
    };

    $("#adventure-grid").addEventListener("click", e => { const c = e.target.closest(".adv-card"); if (c) openAdv(+c.dataset.adv); });
    $("#adventure-grid").addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches(".adv-card")) openAdv(+e.target.dataset.adv); });
  }

  document.addEventListener("click", e => {
    const c = e.target.closest(".grid .card");
    if (c) { $("#modal").classList.remove("lightbox"); openProduct(c.dataset.id); }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.matches(".grid .card") && e.target.dataset.id) {
      $("#modal").classList.remove("lightbox");
      openProduct(e.target.dataset.id);
    }
  });

  /* ---------- PANELS ---------- */
  const overlay = $("#overlay");
  const panels = ["#modal", "#drawer", "#mmenu", "#search"].map($);
  function closeAll() { panels.forEach(p => p.classList.remove("on")); overlay.classList.remove("on"); document.body.style.overflow = ""; }
  function open(el) { closeAll(); el.classList.add("on"); overlay.classList.add("on"); document.body.style.overflow = "hidden"; }
  overlay.onclick = closeAll;
  document.addEventListener("keydown", e => e.key === "Escape" && closeAll());
  document.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeAll(); });
  $("#menuBtn").onclick = () => open($("#mmenu"));
  $("#mmenu").addEventListener("click", e => e.target.tagName === "A" && closeAll());
  $("#cartBtn").onclick = () => { renderCart(); open($("#drawer")); };
  $("#searchBtn").onclick = () => { open($("#search")); $("#searchInput").focus(); };

  /* ---------- PRODUCT MODAL ---------- */
  function openProduct(id) {
    const p = byId(id); let size = p.sizes.length === 1 ? p.sizes[0] : null, qty = 1;
    const m = $("#modal");
    m.classList.remove("lightbox");
    m.innerHTML = `
      <div class="modal-img"><img id="mainImg" src="${p.image}" alt="${p.name}">
        ${p.gallery && p.gallery.length > 1 ? `<div class="thumbs">${p.gallery.map((g, k) => `<button class="${k ? "" : "sel"}" data-g="${g}"><img src="${g}" alt=""></button>`).join("")}</div>` : ""}
      </div>
      <div class="modal-body">
        <button class="close" data-close aria-label="Cerrar"><svg><use href="#i-close"/></svg></button>
        <div class="m-line">${p.line}</div>
        <h2 class="m-name">${p.name}</h2>
        <div class="m-price">${fmt(p.price)}</div>
        <p class="m-desc">${p.description}</p>
        ${p.details ? `<div class="m-label">DETALLES</div><ul class="m-details">${p.details.map(d => `<li>${d}</li>`).join("")}</ul>` : ""}
        <div class="m-label">TALLA</div>
        <div class="sizes">${p.sizes.map(s => `<button class="size ${s === size ? "sel" : ""}" ${p.soldOut.includes(s) ? "disabled" : ""} data-s="${s}">${s}</button>`).join("")}</div>
        <div class="m-label">CANTIDAD</div>
        <div class="qty"><button data-q="-1">−</button><span id="mq">1</span><button data-q="1">+</button></div>
        <div class="err" id="merr"></div>
        <button class="btn" id="addBtn">AÑADIR AL CARRITO</button>
        <p class="m-label">ENVÍO GRATIS A PARTIR DE ${fmt(C.freeShippingFrom)} · DEVOLUCIONES 30 DÍAS</p>
      </div>`;
    m.querySelectorAll(".size").forEach(b => b.onclick = () => {
      size = b.dataset.s; m.querySelectorAll(".size").forEach(x => x.classList.toggle("sel", x === b)); $("#merr").textContent = "";
    });
    m.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { $("#mainImg").src = b.dataset.g; m.querySelectorAll("[data-g]").forEach(x => x.classList.toggle("sel", x === b)); });
    m.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { qty = Math.max(1, qty + +b.dataset.q); $("#mq").textContent = qty; });
    $("#addBtn").onclick = () => {
      if (!size) { $("#merr").textContent = "SELECCIONA UNA TALLA"; return; }
      addToCart(p.id, size, qty); closeAll(); toast("AÑADIDO AL CARRITO"); setTimeout(() => $("#cartBtn").click(), 250);
    };
    open(m);
  }

  /* ---------- CART ---------- */
  let cart = JSON.parse(localStorage.getItem("nonda_cart") || "[]").filter(i => byId(i.id));
  const save = () => { localStorage.setItem("nonda_cart", JSON.stringify(cart)); updateCount(); };
  function updateCount() { const n = cart.reduce((a, i) => a + i.qty, 0); const c = $("#cartCount"); c.textContent = n; n ? c.removeAttribute("data-zero") : c.setAttribute("data-zero", ""); }
  function addToCart(id, size, qty) { const f = cart.find(i => i.id === id && i.size === size); f ? f.qty += qty : cart.push({ id, size, qty }); save(); }
  const totals = () => { const sub = cart.reduce((a, i) => a + byId(i.id).price * i.qty, 0); const ship = sub === 0 || sub >= C.freeShippingFrom ? 0 : C.shippingCost; return { sub, ship, total: sub + ship }; };

  function renderCart() {
    const body = $("#cartItems"), foot = $("#cartFoot");
    if (!cart.length) { body.innerHTML = `<div class="empty">TU CARRITO ESTÁ VACÍO</div>`; foot.innerHTML = `<button class="btn ghost" data-close>SEGUIR COMPRANDO</button>`; return; }
    body.innerHTML = cart.map((i, k) => { const p = byId(i.id); return `
      <div class="ci">
        <img src="${p.image}" alt="">
        <div><div class="t">${p.line} ${p.name}</div><div class="s">TALLA ${i.size}</div>
          <div class="qty"><button data-k="${k}" data-d="-1">−</button><span>${i.qty}</span><button data-k="${k}" data-d="1">+</button></div>
          <button class="rm" data-rm="${k}">ELIMINAR</button></div>
        <div>${fmt(p.price * i.qty)}</div>
      </div>`; }).join("");
    const t = totals();
    const left = C.freeShippingFrom - t.sub;
    foot.innerHTML = `
      ${left > 0 ? `<div class="mute">TE FALTAN ${fmt(left)} PARA ENVÍO GRATIS</div>` : `<div class="mute">ENVÍO GRATIS ✓</div>`}
      <div class="row"><span>SUBTOTAL</span><span>${fmt(t.sub)}</span></div>
      <div class="row"><span>ENVÍO</span><span>${t.ship ? fmt(t.ship) : "GRATIS"}</span></div>
      <div class="row total"><span>TOTAL</span><span>${fmt(t.total)}</span></div>
      <button class="btn" id="checkoutBtn">FINALIZAR COMPRA</button>`;
    body.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { const i = cart[b.dataset.k]; i.qty += +b.dataset.d; if (i.qty < 1) cart.splice(b.dataset.k, 1); save(); renderCart(); });
    body.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => { cart.splice(b.dataset.rm, 1); save(); renderCart(); });
    $("#checkoutBtn").onclick = renderCheckout;
  }

  /* ---------- CHECKOUT (preparado para pasarela) ---------- */
  function renderCheckout() {
    const t = totals();
    $("#cartItems").innerHTML = `
      <form class="checkout" id="coForm">
        <div class="m-label" style="margin-top:12px">CONTACTO</div>
        <input name="email" type="email" placeholder="EMAIL" required>
        <div class="m-label">ENVÍO</div>
        <div class="two"><input name="first" placeholder="NOMBRE" required><input name="last" placeholder="APELLIDOS" required></div>
        <input name="address" placeholder="DIRECCIÓN" required>
        <div class="two"><input name="zip" placeholder="C. POSTAL" required><input name="city" placeholder="CIUDAD" required></div>
        <select name="country"><option>ESPAÑA</option><option>PORTUGAL</option><option>FRANCIA</option><option>ITALIA</option><option>ALEMANIA</option></select>
        <input name="phone" type="tel" placeholder="TELÉFONO">
      </form>`;
    $("#cartFoot").innerHTML = `
      <div class="row total"><span>TOTAL</span><span>${fmt(t.total)}</span></div>
      <button class="btn" id="payBtn">CONTINUAR AL PAGO</button>
      <button class="btn ghost" id="backBtn">VOLVER AL CARRITO</button>`;
    $("#backBtn").onclick = renderCart;
    $("#payBtn").onclick = () => {
      const f = $("#coForm"); if (!f.reportValidity()) return;
      const order = { customer: Object.fromEntries(new FormData(f)), items: cart.map(i => ({ ...i, name: byId(i.id).line + " " + byId(i.id).name, price: byId(i.id).price })), ...t, date: new Date().toISOString() };
      localStorage.setItem("nonda_last_order", JSON.stringify(order));
      document.dispatchEvent(new CustomEvent("nonda:checkout", { detail: order }));
      if (C.checkoutUrl) { location.href = C.checkoutUrl; return; }
      cart = []; save();
      $("#cartItems").innerHTML = `<div class="empty">GRACIAS, ${order.customer.first.toUpperCase()}.<br><br>PEDIDO PREPARADO.<br>CONECTA TU PASARELA DE PAGO EN products.js (checkoutUrl).</div>`;
      $("#cartFoot").innerHTML = `<button class="btn ghost" data-close>CERRAR</button>`;
    };
  }

  /* ---------- SEARCH ---------- */
  $("#searchInput").addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase();
    $("#searchResults").innerHTML = !q ? "" : P.filter(p => (p.line + " " + p.name).toLowerCase().includes(q))
      .map(p => `<div class="r" data-id="${p.id}"><img src="${p.image}" alt="">${p.line} ${p.name} — ${fmt(p.price)}</div>`).join("") || `<span class="mute">SIN RESULTADOS</span>`;
  });
  $("#searchResults").addEventListener("click", e => { const r = e.target.closest(".r"); if (r) openProduct(r.dataset.id); });

  /* ---------- NEWSLETTER ---------- */
  $("#newsForm").onsubmit = e => { e.preventDefault(); $("#newsMsg").textContent = "GRACIAS POR SUSCRIBIRTE."; e.target.reset(); };

  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 1800); }
  updateCount();
})();
