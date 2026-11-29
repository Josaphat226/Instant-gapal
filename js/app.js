/* Instant Gapal — script commun */
const WA = '22673707905', TEL = '+22673707905', TEL2 = '+22605852929';
const fmt = n => n.toLocaleString('fr-FR') + ' FCFA';
const $ = s => document.querySelector(s);

const ITEMS = [
  { id: 'parents', cat: 'menus', title: 'Menu Parents-Enfants', price: 10000, img: 'parents.webp', desc: '4 gros morceaux de poulet pané, 2 gros burgers, 2 pains anglais, 1 bidon de gapal 0,5 L, 2 jus de mangue et une grande portion de frites.' },
  { id: 'king', cat: 'menus', title: 'Menu King', price: 8500, img: 'king.webp', desc: '10 gros et délicieux morceaux de poulet pané.' },
  { id: 'boss', cat: 'menus', title: 'Menu du Boss', price: 3000, img: 'boss.webp', desc: '2 délicieux morceaux de poulet pané, 1 gros burger et une portion de frites.' },
  { id: 'bigchicken', cat: 'burgers', title: 'Big Chicken Burger', price: 2500, img: 'bigchicken.webp', desc: '1 gros cheeseburger au poulet, 1 bidon de gapal 0,5 L et une portion de frites.' },
  { id: 'bigburger', cat: 'burgers', title: 'Big Burger', price: 2000, img: 'burger.webp', desc: '1 gros burger, 1 bidon de gapal 0,5 L et une portion de frites.' },
  { id: 'bigpanini', cat: 'panini', title: 'Big Panini', price: 2000, img: 'panini.webp', desc: '1 gros pain anglais complet, 1 bidon de gapal 0,5 L et une portion de frites.' },
  { id: 'bigshawarma', cat: 'panini', title: 'Big Shawarma', price: 2000, img: 'shawarma.webp', desc: '1 shawarma bourré, 1 bidon de gapal 0,5 L et une portion de frites.' },
  { id: 'poulet', cat: 'poulet', title: 'Poulet pané + frites', price: 2000, from: true, img: 'poulet.webp', desc: 'Poulet pané croustillant servi avec des frites.' },
  { id: 'gapal05', cat: 'gapal', title: 'Gapal 0,5 L', price: 600, img: 'gapal.webp', desc: 'Notre gapal 100 % naturel et énergisant, en bidon de 0,5 L.' },
  { id: 'gapal1', cat: 'gapal', title: 'Gapal 1 L', price: 1200, img: 'gapal.webp', desc: 'Notre gapal 100 % naturel et énergisant, en bouteille de 1 L.' },
  { id: 'gapal15', cat: 'gapal', title: 'Gapal 1,5 L', price: 1800, img: 'gapal.webp', desc: 'Notre gapal 100 % naturel et énergisant, en bouteille de 1,5 L.' }
];
const item = id => ITEMS.find(i => i.id === id);

const SITES = [
  { slug: 'tampouy', name: 'Tampouy', addr: 'Tampouy, Ouagadougou', lat: 12.4015112, lng: -1.5805806, hours: 'Tous les jours 9h – 2h (samedi jusqu\u2019à 3h)' },
  { slug: 'saaba', name: 'Saaba', addr: 'Saaba (9HV5+FHP)', lat: 12.3937143, lng: -1.4410546, hours: 'Tous les jours 9h – 3h' },
  { slug: 'zad', name: 'ZAD', addr: 'Arrondissement 5, secteur 24, rue 30.81 — ZAD, Ouagadougou', q: 'Instant Gapal ZAD Ouagadougou', hours: 'Horaires : nous contacter' },
  { slug: 'gounghin', name: 'Gounghin', addr: 'Gounghin, Ouagadougou', q: 'Instant Gapal Gounghin Ouagadougou', hours: 'Horaires : nous contacter' }
];
const mapSrc = s => s.lat ? `https://www.google.com/maps?q=${s.lat},${s.lng}&z=16&output=embed` : `https://www.google.com/maps?q=${encodeURIComponent(s.q)}&z=15&output=embed`;
const mapLink = s => s.lat ? `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.q)}`;
const waLink = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

/* ---------- Panier (mémorisé dans le navigateur) ---------- */
let cart = {};
try { cart = JSON.parse(localStorage.getItem('ig_cart') || '{}'); } catch (e) {}
const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
const total = () => ITEMS.reduce((s, i) => s + (cart[i.id] || 0) * i.price, 0);
function badge() {
  document.querySelectorAll('.cart-badge').forEach(e => { e.textContent = count(); e.style.display = count() ? 'inline-flex' : 'none'; });
}
function add(id, d = 1) {
  cart[id] = Math.max(0, (cart[id] || 0) + d);
  if (!cart[id]) delete cart[id];
  try { localStorage.setItem('ig_cart', JSON.stringify(cart)); } catch (e) {}
  badge();
}
let tt;
function toast(m) {
  const t = $('#toastBox'); if (!t) return;
  t.textContent = m; t.classList.add('show');
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2800);
}
function addToast(id) { add(id); toast(`« ${item(id).title} » ajouté à votre commande`); }

/* ---------- Menu ---------- */
function renderMenu() {
  const g = $('#menuGrid'); if (!g) return;
  const f = (location.hash || '#tous').slice(1);
  document.querySelectorAll('.filters button').forEach(b => b.classList.toggle('on', b.dataset.f === f));
  g.innerHTML = ITEMS.filter(i => f === 'tous' || i.cat === f).map(i => `
    <article class="menu-card">
      <img src="images/${i.img}" alt="${i.title}" loading="lazy">
      <div class="menu-card-body">
        <h3>${i.title}</h3><p>${i.desc}</p>
        <div class="menu-card-foot"><span class="price">${i.from ? 'dès ' : ''}${fmt(i.price)}</span>
        <button class="btn-small-red" onclick="addToast('${i.id}')">Ajouter</button></div>
      </div></article>`).join('');
}

/* ---------- Commande → WhatsApp ---------- */
function renderCart() {
  const l = $('#cartList'); if (!l) return;
  const rows = ITEMS.filter(i => cart[i.id]);
  l.innerHTML = rows.length ? rows.map(i => `
    <div class="menu-select-item">
      <div class="menu-select-info"><h4>${i.title}</h4><span>${fmt(i.price)}</span></div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="chg('${i.id}',-1)" aria-label="Retirer un ${i.title}">−</button>
        <strong>${cart[i.id]}</strong>
        <button class="qty-btn" onclick="chg('${i.id}',1)" aria-label="Ajouter un ${i.title}">+</button>
      </div></div>`).join('') : '<p class="empty">Votre panier est vide. <a class="link" href="menu.html">Voir le menu</a></p>';
  $('#cartTotal').textContent = fmt(total());
}
function chg(id, d) { add(id, d); renderCart(); }
function toggleMode() {
  const livr = $('#mode').value === 'livraison';
  $('#fieldSite').hidden = livr; $('#fieldAdresse').hidden = !livr;
  $('#adresse').required = livr;
}
function sendOrder(e) {
  e.preventDefault();
  if (!count()) return toast('Votre panier est vide.');
  const f = e.target.elements, v = n => f[n].value.trim(), livr = v('mode') === 'livraison';
  const lines = ITEMS.filter(i => cart[i.id]).map(i => `• ${cart[i.id]} x ${i.title} (${fmt(i.price * cart[i.id])})`);
  const msg = ['Bonjour Instant Gapal 👋', 'Je souhaite passer commande :', ...lines, `Total : ${fmt(total())}`,
    livr ? `Livraison à : ${v('adresse')}` : `Retrait sur place : ${v('site')}`,
    `Nom : ${v('nom')}`, `Téléphone : ${v('tel')}`, v('note') ? `Note : ${v('note')}` : ''].filter(Boolean).join('\n');
  location.href = waLink(msg);
}
function sendContact(e) {
  e.preventDefault();
  const f = e.target.elements;
  location.href = waLink(`Bonjour Instant Gapal,\n${f.message.value.trim()}\n\n— ${f.nom.value.trim()}`);
}

/* ---------- Sites + cartes Google Maps ---------- */
function renderSites() {
  const g = $('#sitesGrid');
  if (g) g.innerHTML = SITES.map(s => `
    <article class="site-card" id="${s.slug}">
      <h3 class="location-name">Instant Gapal — ${s.name}</h3>
      <p class="site-line">📍 ${s.addr}</p><p class="site-line">🕒 ${s.hours}</p>
      <iframe class="map-frame" src="${mapSrc(s)}" title="Carte ${s.name}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      <div class="site-actions">
        <a class="btn-primary" href="${mapLink(s)}" target="_blank" rel="noopener">Itinéraire</a>
        <a class="btn-outline" href="tel:${TEL}">Appeler</a>
        <a class="btn-outline" href="${waLink('Bonjour Instant Gapal ' + s.name)}" target="_blank" rel="noopener">WhatsApp</a>
      </div></article>`).join('');
  const sel = $('#site');
  if (sel) sel.innerHTML = SITES.map(s => `<option>${s.name}</option>`).join('');
}

/* ---------- Carrousel (accueil) ---------- */
const DISHES = ['bigshawarma', 'bigpanini', 'bigburger', 'boss', 'parents'].map(item);
let cur = 0;
function updateCarousel() {
  const n = DISHES.length, d = DISHES[cur];
  const set = (id, x) => { const e = $(id); e.src = 'images/' + x.img; e.alt = x.title; };
  set('#activeDishImg', d); set('#prevDishImg', DISHES[(cur - 1 + n) % n]); set('#nextDishImg', DISHES[(cur + 1) % n]);
  $('#activeDishTitle').textContent = d.title; $('#activeDishDesc').textContent = d.desc + ' — ' + fmt(d.price);
  document.querySelectorAll('#carouselDots .dot').forEach((x, i) => x.classList.toggle('active', i === cur));
}
function changeDish(k) { cur = (cur + k + DISHES.length) % DISHES.length; updateCarousel(); }
function goToDish(i) { cur = i; updateCarousel(); }
function orderCurrentDish() { addToast(DISHES[cur].id); }

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  badge(); renderMenu(); renderCart(); renderSites();
  if ($('#mode')) toggleMode();
  if ($('#activeDishImg')) updateCarousel();
  const tg = $('.nav-toggle');
  if (tg) {
    tg.addEventListener('click', () => tg.setAttribute('aria-expanded', document.body.classList.toggle('nav-open')));
    document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('nav-open')));
  }
  document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => { location.hash = b.dataset.f; }));
});
window.addEventListener('hashchange', renderMenu);
