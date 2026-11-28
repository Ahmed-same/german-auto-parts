const $ = s => document.querySelector(s);
const egp = n => n.toLocaleString("en-EG") + " EGP";
const IMG_RULES = [
  [/turbo/i,"engine-turbo"],[/sensor|serpentine/i,"engine-sensor"],
  [/caliper/i,"brakes-caliper"],[/fluid/i,"brakes-fluid"],[/parking brake cable/i,"brakes-cable"],
  [/ball joint|sway/i,"suspension-ball"],[/cabin/i,"filters-cabin"],[/starter/i,"electrical-starter"],
  [/gearbox oil/i,"transmission-oil"],[/shifter cable/i,"transmission-cable"],
  [/coolant \(|g13/i,"cooling-coolant"],[/fan/i,"cooling-fan"],[/tail/i,"body-tail"],
  [/spark|ignition/i,"engine-b"],[/oil pump|timing/i,"engine-a"],
  [/brake pad|wear sensor/i,"brakes-b"],[/disc|caliper/i,"brakes-a"],
  [/shock|strut|coil spring|compressor/i,"suspension-a"],[/arm|joint|sway/i,"suspension-b"],
  [/oil filter/i,"filters-b"],[/filter/i,"filters-a"],
  [/battery/i,"electrical-b"],[/alternator|starter|motor/i,"electrical-a"],
  [/clutch/i,"transmission-a"],[/flywheel|cv joint|gear|differential/i,"transmission-b"],
  [/radiator|fan|tank/i,"cooling-a"],[/water pump|thermostat|coolant/i,"cooling-b"],
  [/headlight|fog|tail/i,"body-a"],[/mirror|bumper|grille|handle/i,"body-b"]
];
const seen = {};
PRODUCTS.forEach(p => {
  seen[p.cat] = (seen[p.cat] || 0) + 1;
  const hit = IMG_RULES.find(([re, f]) => f.startsWith(p.cat) && re.test(p.name));
  p.img = `img/${hit ? hit[1] : p.cat + (seen[p.cat] % 2 ? "-a" : "-b")}.jpg`;
});
const LS_KEY = "bavaria_cart";
const SHIP_FREE_OVER = 2000, SHIP_COST = 120;

const state = { q:"", brand:"All", cat:"all", sort:"featured" };

// ---------- cart ----------
function loadCart(){ try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch { return {}; } }
function saveCart(c){ localStorage.setItem(LS_KEY, JSON.stringify(c)); }
function cartCount(){ return Object.values(loadCart()).reduce((a,b)=>a+b,0); }
function cartTotal(){
  const c = loadCart();
  return PRODUCTS.reduce((sum,p)=> sum + (c[p.part]||0) * p.price, 0);
}
function renderCartBadge(){
  const n = cartCount();
  const el = $("#cartCount");
  el.hidden = n === 0; el.textContent = n;
}
function addToCart(part){
  const p = PRODUCTS.find(x => x.part === part);
  const c = loadCart();
  const cur = c[part] || 0;
  if (cur >= p.stock) { toast("No more stock for this part."); return; }
  c[part] = cur + 1;
  saveCart(c); renderCartBadge();
  toast(`${p.name} added to cart.`);
}

// ---------- filtering ----------
function visible(){
  const q = state.q.trim().toLowerCase();
  let list = PRODUCTS.filter(p =>
    (state.brand === "All" || p.brand === state.brand) &&
    (state.cat === "all" || p.cat === state.cat) &&
    (!q || (p.name + " " + p.brand + " " + p.part + " " + p.oem).toLowerCase().includes(q))
  );
  if (state.sort === "price-asc") list.sort((a,b)=>a.price-b.price);
  else if (state.sort === "price-desc") list.sort((a,b)=>b.price-a.price);
  else if (state.sort === "name") list.sort((a,b)=>a.name.localeCompare(b.name));
  return list;
}

function stockLabel(p){
  if (p.stock === 0) return `<span class="stock out">Out of stock</span>`;
  if (p.stock <= 4) return `<span class="stock low">Only ${p.stock} left</span>`;
  return `<span class="stock in">In stock</span>`;
}

function render(){
  const list = visible();
  $("#countLabel").textContent = `${list.length} part${list.length === 1 ? "" : "s"}`;
  $("#emptyState").hidden = list.length > 0;
  $("#grid").innerHTML = list.map(p => `
    <article class="card rev in">
      <div class="ic"><img src="${p.img}" alt="${p.name}" width="360" height="360" loading="lazy"></div>
      <span class="brand-tag">${p.brand}</span>
      <h3>${p.name}</h3>
      <div class="meta">${p.part}<span class="oem">${p.oem}</span></div>
      <div class="row"><span class="price">${egp(p.price)}</span>${stockLabel(p)}</div>
      <button class="add-btn" data-part="${p.part}" ${p.stock === 0 ? "disabled" : ""}>${p.stock === 0 ? "Out of stock" : "Add to cart"}</button>
    </article>`).join("");
}

// ---------- filters UI ----------
$("#brandPills").innerHTML = ["All", ...BRANDS].map(b =>
  `<button class="pill${b === "All" ? " active" : ""}" data-b="${b}">${b}</button>`).join("");
$("#brandPills").addEventListener("click", e => {
  const b = e.target.closest(".pill"); if (!b) return;
  state.brand = b.dataset.b;
  document.querySelectorAll("#brandPills .pill").forEach(x => x.classList.toggle("active", x === b));
  render();
});

function catCounts(){
  const m = { all: PRODUCTS.length };
  CATEGORIES.forEach(c => m[c.id] = PRODUCTS.filter(p => p.cat === c.id).length);
  return m;
}
const counts = catCounts();
$("#catSidebar").innerHTML =
  `<button class="cat-btn active" data-c="all">All parts<span class="n">${counts.all}</span></button>` +
  CATEGORIES.map(c =>
    `<button class="cat-btn" data-c="${c.id}"><img src="img/${c.id}-a.jpg" alt="">${c.name}<span class="n">${counts[c.id]}</span></button>`).join("");
$("#catSidebar").addEventListener("click", e => {
  const b = e.target.closest(".cat-btn"); if (!b) return;
  state.cat = b.dataset.c;
  document.querySelectorAll("#catSidebar .cat-btn").forEach(x => x.classList.toggle("active", x === b));
  render();
});

let searchTimer;
$("#searchInput").addEventListener("input", e => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { state.q = e.target.value; render(); }, 120);
});
$("#sortSel").addEventListener("change", e => { state.sort = e.target.value; render(); });
$("#grid").addEventListener("click", e => {
  const b = e.target.closest(".add-btn"); if (b) addToCart(b.dataset.part);
});

// ---------- drawer ----------
function openCart(){
  const c = loadCart();
  const rows = PRODUCTS.filter(p => c[p.part]);
  $("#cartItems").innerHTML = rows.length ? rows.map(p => `
    <div class="cart-row">
      <div class="ci"><img src="${p.img}" alt=""></div>
      <div><div class="cn">${p.name}</div><div class="cp">${p.part} · ${egp(p.price)}</div></div>
      <div class="qty">
        <button data-part="${p.part}" data-d="-1">−</button>
        <span>${c[p.part]}</span>
        <button data-part="${p.part}" data-d="1">+</button>
      </div>
    </div>`).join("") : `<p class="cart-empty">Your cart is empty.<br>Add some parts to get started.</p>`;
  const sub = cartTotal();
  const ship = sub === 0 ? 0 : (sub >= SHIP_FREE_OVER ? 0 : SHIP_COST);
  $("#subTotal").textContent = egp(sub);
  $("#shipLabel").textContent = sub === 0 ? "—" : (ship === 0 ? "Free" : egp(ship));
  $("#grandTotal").textContent = egp(sub + ship);
  $("#checkoutBtn").disabled = sub === 0;
  $("#drawerOverlay").hidden = false;
  $("#cartDrawer").hidden = false;
}
function closeCart(){ $("#drawerOverlay").hidden = true; $("#cartDrawer").hidden = true; }
$("#cartBtn").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#drawerOverlay").addEventListener("click", closeCart);
$("#cartItems").addEventListener("click", e => {
  const b = e.target.closest(".qty button"); if (!b) return;
  const c = loadCart();
  const p = PRODUCTS.find(x => x.part === b.dataset.part);
  let n = (c[p.part] || 0) + (+b.dataset.d);
  if (n > p.stock) n = p.stock;
  if (n <= 0) delete c[p.part]; else c[p.part] = n;
  saveCart(c); renderCartBadge(); openCart();
});

// ---------- checkout ----------
$("#checkoutBtn").addEventListener("click", () => {
  const sub = cartTotal();
  const ship = sub >= SHIP_FREE_OVER ? 0 : SHIP_COST;
  $("#coTotal").textContent = egp(sub + ship);
  $("#coStep").hidden = false; $("#coDone").hidden = true;
  closeCart();
  $("#checkoutModal").hidden = false;
});
$("#coForm").addEventListener("submit", e => {
  e.preventDefault();
  const n = cartCount();
  const ref = "BV-" + Array.from({length:6}, () => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*31)]).join("");
  $("#coDoneSub").textContent = `${n} item${n === 1 ? "" : "s"} for ${$("#coName").value.trim()}, ${$("#coTotal").textContent}, ${document.querySelector('input[name=pay]:checked').value}. Delivery to ${$("#coAddress").value.trim()} within 24 hours (demo).`;
  $("#coRef").textContent = ref;
  $("#coStep").hidden = true; $("#coDone").hidden = false;
  saveCart({}); renderCartBadge();
  $("#coForm").reset();
});
$("#checkoutModal").addEventListener("click", e => {
  if (e.target.closest("[data-close]") || e.target.classList.contains("modal-backdrop")) $("#checkoutModal").hidden = true;
});

// ---------- toast ----------
let toastTimer;
function toast(msg){
  const t = $("#toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.hidden = true, 2400);
}

render();
renderCartBadge();
