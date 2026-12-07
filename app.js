const R = window.RESTAURANT;
const cart = JSON.parse(localStorage.getItem('qm-cart') || '{}');
let cat = 'All';
const inr = v => '₹' + v.toLocaleString('en-IN');
const $ = id => document.getElementById(id);

$('rname').textContent = R.name;
$('rmeta').textContent = R.meta;
document.title = R.name + ' · Menu';

function save() { try { localStorage.setItem('qm-cart', JSON.stringify(cart)); } catch (e) {} }

function renderCats() {
  const cats = ['All', ...new Set(R.menu.map(i => i.cat))];
  $('cats').innerHTML = cats.map(c => `<button class="cat ${c === cat ? 'on' : ''}" data-c="${c}">${c}</button>`).join('');
  $('cats').querySelectorAll('.cat').forEach(b => b.onclick = () => { cat = b.dataset.c; renderCats(); renderMenu(); });
}

function renderMenu() {
  const q = $('q').value.trim().toLowerCase();
  const items = R.menu.map((it, i) => ({ ...it, i })).filter(it => (cat === 'All' || it.cat === cat) && (!q || (it.name + ' ' + it.desc).toLowerCase().includes(q)));
  const groups = [...new Set(items.map(i => i.cat))];
  $('menu').innerHTML = groups.length ? groups.map(g => `<h2>${g}</h2>` + items.filter(i => i.cat === g).map(it => {
    const n = cart[it.i] || 0;
    return `<div class="item"><div class="emoji">${it.e}</div><div class="info">
      <div class="name"><span class="veg ${it.veg ? '' : 'n'}" title="${it.veg ? 'Veg' : 'Non-veg'}"></span>${it.name}</div>
      ${it.desc ? `<div class="desc">${it.desc}</div>` : ''}<div class="price">${inr(it.price)}</div></div>
      <div class="qty">${n ? `<button data-m="${it.i}">−</button><b>${n}</b><button data-p="${it.i}">+</button>` : `<button class="add" data-p="${it.i}">ADD</button>`}</div></div>`;
  }).join('')).join('') : '<div class="empty">No dishes match your search.</div>';
  $('menu').querySelectorAll('[data-p]').forEach(b => b.onclick = () => { cart[b.dataset.p] = (cart[b.dataset.p] || 0) + 1; update(); });
  $('menu').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const k = b.dataset.m; cart[k]--; if (cart[k] <= 0) delete cart[k]; update(); });
}

function totals() {
  const lines = Object.entries(cart).map(([i, n]) => ({ ...R.menu[i], n, sum: R.menu[i].price * n }));
  const sub = lines.reduce((a, l) => a + l.sum, 0);
  const tax = Math.round(sub * R.gst) / 100;
  return { lines, sub, tax, total: sub + tax, count: lines.reduce((a, l) => a + l.n, 0) };
}

function update() {
  save(); renderMenu();
  const t = totals();
  $('cart').classList.toggle('show', t.count > 0);
  $('cartInfo').innerHTML = `<b>${t.count} item${t.count > 1 ? 's' : ''}</b> · ${inr(t.total)}`;
}

$('checkout').onclick = () => {
  const t = totals();
  $('lines').innerHTML = t.lines.map(l => `<div><span>${l.n} × ${l.name}</span><span>${inr(l.sum)}</span></div>`).join('') +
    `<div><span>GST ${R.gst}%</span><span>${inr(t.tax)}</span></div><div class="tot"><span>Total</span><span>${inr(t.total)}</span></div>`;
  $('dlg').showModal();
};
$('close').onclick = () => $('dlg').close();
$('send').onclick = () => {
  const t = totals();
  const msg = [`*New order – ${R.name}*`, `For: ${$('who').value || 'Walk-in'}`, '', ...t.lines.map(l => `${l.n} x ${l.name} = ${inr(l.sum)}`),
    '', `GST: ${inr(t.tax)}`, `*Total: ${inr(t.total)}*`, $('note').value ? `Note: ${$('note').value}` : ''].filter(x => x !== undefined).join('\n');
  window.open(`https://wa.me/${R.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
};
$('q').oninput = renderMenu;
renderCats(); update();
