/* BOLIS DE NEYLA – lógica principal */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  /* ---------- WhatsApp ---------- */
  const numero = () => String(CONFIG.whatsapp || "").replace(/\D/g, "");
  const waUrl = (msg) => `https://wa.me/${numero()}?text=${encodeURIComponent(msg)}`;

  function toast(texto) {
    const t = $("#toast");
    t.textContent = texto;
    t.classList.add("show");
    clearTimeout(toast.id);
    toast.id = setTimeout(() => t.classList.remove("show"), 3500);
  }

  // Un solo manejador para todos los botones con data-wa
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-wa]");
    if (!el) return;
    e.preventDefault();
    if (!numero()) return toast("Falta configurar el número en js/config.js");
    const tipo = el.dataset.wa;
    let msg = CONFIG.mensajes.general;
    if (tipo === "pedido") msg = CONFIG.mensajes.pedido;
    if (tipo === "producto") msg = CONFIG.mensajes.producto(el.dataset.sabor);
    window.open(waUrl(msg), "_blank", "noopener");
  });

  /* ---------- Catálogo ---------- */
  const estado = (d) => (d === true ? "disponible" : d === false ? "agotado" : "consultar");
  const etiqueta = { disponible: "Disponible", agotado: "Agotado", consultar: "Consultar disponibilidad" };
  const precioTxt = (p) => {
    // Prioridad: precio propio del producto > precio según tipo > consultar
    const valor = typeof p.precio === "number" ? p.precio : CONFIG.precios[p.tipo];
    return typeof valor === "number" ? `$${valor.toLocaleString("es-CO")} ${CONFIG.moneda}` : "Consultar precio";
  };
  const tipoTxt = { agua: "Boli en agua", leche: "Boli en leche" };

  function tarjeta(p) {
    const est = estado(p.disponible);
    const agotado = est === "agotado";
    // Los productos con tipo "otro" (patacones, etc.) no se llaman "boli" en el mensaje
    const consulta = p.tipo === "otro" ? p.nombre : `el boli de ${p.nombre}`;
    return `
      <article class="card ${agotado ? "is-agotado" : ""}" data-estado="${est}">
        <div class="card-img">
          <img src="${esc(p.imagen)}" alt="${esc(p.nombre)}" loading="lazy" width="400" height="400" data-fallback="🍦">
          <span class="badge badge-${est}">${etiqueta[est]}</span>
        </div>
        <div class="card-body">
          <h3>${esc(p.nombre)}</h3>
          ${tipoTxt[p.tipo] ? `<span class="tipo-tag tipo-${p.tipo}">${tipoTxt[p.tipo]}</span>` : ""}
          <p class="desc">${esc(p.descripcion)}</p>
          <p class="precio">${precioTxt(p)}</p>
          <a href="#" class="btn btn-wa btn-sm" data-wa="producto" data-sabor="${esc(consulta)}">
            ${agotado ? "Preguntar cuándo habrá" : "Consultar por WhatsApp"}
          </a>
        </div>
      </article>`;
  }

  function pintarCatalogo(filtro = "todos") {
    const lista = PRODUCTOS.filter((p) => filtro === "todos" || estado(p.disponible) === filtro);
    $("#catalogo").innerHTML = lista.length
      ? lista.map(tarjeta).join("")
      : '<p class="vacio">No hay productos en esta categoría.</p>';
  }

  $$(".chip").forEach((c) =>
    c.addEventListener("click", () => {
      $$(".chip").forEach((x) => x.classList.remove("activo"));
      c.classList.add("activo");
      pintarCatalogo(c.dataset.filtro);
    })
  );

  /* ---------- Imágenes sin foto: mostrar espacio preparado ---------- */
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img.tagName !== "IMG" || !img.dataset.fallback) return;
    const ph = document.createElement("div");
    ph.className = "placeholder";
    ph.setAttribute("role", "img");
    ph.setAttribute("aria-label", img.alt);
    ph.innerHTML = `<span>${img.dataset.fallback}</span><small>${esc(img.getAttribute("src").split("/").pop())}</small>`;
    img.replaceWith(ph);
  }, true);

  /* ---------- Videos: se crean desde CONFIG.videos ---------- */
  $("#videosGrid").innerHTML = CONFIG.videos.map((src, i) => `
    <figure class="video-card">
      <video controls preload="metadata" playsinline src="${esc(src)}"></video>
      <figcaption>Video ${i + 1}</figcaption>
    </figure>`).join("");

  const videos = $$("video");
  videos.forEach((v) => {
    // Solo un video reproduciéndose a la vez
    v.addEventListener("play", () => videos.forEach((o) => o !== v && o.pause()));
    // Si el archivo no existe o el formato no es compatible, avisar con claridad
    v.addEventListener("error", () => {
      const aviso = document.createElement("div");
      aviso.className = "placeholder video-ph";
      aviso.innerHTML = `<span>🎬</span><small>${esc(v.getAttribute("src"))}</small>
        <small>No se encontró el archivo o no es MP4 H.264</small>`;
      v.replaceWith(aviso);
    });
  });

  /* ---------- Footer, redes ---------- */
  $("#footWa").textContent = numero() ? `WhatsApp: +${numero()}` : "WhatsApp: (configura tu número)";
  const nombresRedes = { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok" };
  $("#redes").innerHTML = Object.entries(CONFIG.redes)
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${nombresRedes[k] || k}</a>`)
    .join("");
  $("#anio").textContent = new Date().getFullYear();

  /* ---------- Menú móvil y botón subir ---------- */
  const nav = $("#nav"), menuBtn = $("#menuBtn");
  menuBtn.addEventListener("click", () => {
    const abierto = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", abierto);
  });
  nav.addEventListener("click", (e) => e.target.tagName === "A" && nav.classList.remove("open"));
  const toTop = $("#toTop");
  addEventListener("scroll", () => toTop.classList.toggle("show", scrollY > 500), { passive: true });

  pintarCatalogo();
})();