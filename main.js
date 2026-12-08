/* =========================================================
   CERTIFICACIONES — edita solo esta lista.
   1) Copia la imagen de tu certificado en assets/certs/
   2) Agrega un objeto con el nombre de archivo en "img".
   Si la imagen no existe, se muestra un recuadro con las iniciales.
   ========================================================= */
const CERTS = [
  { name: "eJPT", issuer: "INE Security", date: "2024", id: "ID-0001", img: "assets/certs/ejpt.jpg" },
  { name: "Security+", issuer: "CompTIA", date: "2024", id: "ID-0002", img: "assets/certs/security-plus.jpg" },
  { name: "CPTS", issuer: "Hack The Box", date: "2025", id: "ID-0003", img: "assets/certs/cpts.jpg" },
  { name: "Certificación 4", issuer: "Entidad emisora", date: "2025", id: "", img: "assets/certs/cert4.jpg" },
  { name: "Certificación 5", issuer: "Entidad emisora", date: "2025", id: "", img: "assets/certs/cert5.jpg" },
  { name: "Certificación 6", issuer: "Entidad emisora", date: "2026", id: "", img: "assets/certs/cert6.jpg" }
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Render de certificaciones ---------- */
const grid = $("#certGrid");
CERTS.forEach((c, i) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "cert reveal";
  card.style.transitionDelay = `${(i % 3) * 90}ms`;
  card.innerHTML = `
    <div class="cert-img">
      <img src="${c.img}" alt="Certificado ${c.name}" loading="lazy">
    </div>
    <div class="cert-body">
      <h3>${c.name}</h3>
      <p>${c.issuer}</p>
      <small>${c.date}${c.id ? " · " + c.id : ""}</small>
    </div>`;
  const img = $("img", card);
  img.addEventListener("error", () => {
    const initials = c.name.split(/\s+/).map(w => w[0]).join("").slice(0, 3).toUpperCase();
    img.parentElement.innerHTML = `<span class="ph">${initials}</span>`;
    card.dataset.noimg = "1";
  });
  card.addEventListener("click", () => openViewer(c, card));
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
  grid.appendChild(card);
});

/* ---------- Visor ---------- */
const box = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
function openViewer(c, card) {
  if (card.dataset.noimg) return;
  lbImg.src = c.img;
  lbImg.alt = `Certificado ${c.name}`;
  lbCap.textContent = `${c.name} · ${c.issuer} · ${c.date}`;
  box.showModal();
}
$("#lbClose").addEventListener("click", () => box.close());
box.addEventListener("click", e => { if (e.target === box) box.close(); });

/* ---------- Aparición al hacer scroll ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    if (en.target.matches(".stats")) $$("[data-count]", en.target).forEach(countUp);
    io.unobserve(en.target);
  });
}, { threshold: .18 });
$$(".reveal").forEach(el => io.observe(el));

/* ---------- Contadores ---------- */
function countUp(el) {
  const end = +el.dataset.count, plus = "plus" in el.dataset, t0 = performance.now(), dur = 1600;
  (function tick(t) {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))) + (p === 1 && plus ? "+" : "");
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

/* ---------- Navegación y parallax del panel principal ---------- */
const nav = $("#nav"), hero = $("#heroContent"), video = $(".hero-video");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let ticking = false;
addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = scrollY, h = innerHeight;
    nav.classList.toggle("scrolled", y > 40);
    if (!reduce && y < h) {
      hero.style.transform = `translateY(${y * .22}px)`;
      hero.style.opacity = 1 - y / (h * .8);
    }
    ticking = false;
  });
}, { passive: true });

/* ---------- Video: respeta "reducir movimiento" ---------- */
if (reduce && video) video.removeAttribute("autoplay"), video.pause();
