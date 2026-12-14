/* Redesign editorial — motion leve das seções Sobre e Soluções (sem GSAP).
   Revela blocos ao entrar na tela e aplica parallax sutil às imagens das categorias.
   Sem JS ou com prefers-reduced-motion, todo o conteúdo fica visível e parado. */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
root.classList.add('hx-js');
setTimeout(() => root.classList.add('hx-done'), 3000); // garantia: nunca esconder conteúdo

const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('is-in');
  io.unobserve(e.target);
}), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
document.querySelectorAll('.hx-rv').forEach((el) => io.observe(el));

if (!reduced) {
  const media = [...document.querySelectorAll('.hx-cat-media img, .hx-about-media .hx-phone')];
  let tick = 0;
  const upd = () => {
    tick = 0;
    const vh = innerHeight;
    media.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = (r.top + r.height / 2 - vh / 2) / vh; // -1..1 aprox.
      el.style.setProperty('--py', `${(p * -18).toFixed(1)}px`);
    });
  };
  addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(upd); }, { passive: true });
  upd();
}

// Soluções v4 — palco orbital: frentes (abas acessíveis), serviço em destaque e troca da composição 3D.
// Serviços são links: mouse/foco destacam; no toque, o 1º toque destaca e o 2º abre. Sem JS, tudo visível.
const wrap = document.querySelector('.hx-orbit-wrap');
if (wrap) {
  const tabs = [...wrap.querySelectorAll('[role="tab"]')];
  const stages = [...wrap.querySelectorAll('.hx-stage')];
  const touch = matchMedia('(hover: none)');
  stages.forEach((st, k) => { st.hidden = k !== 0; st.removeAttribute('data-hidden'); });
  wrap.classList.add('is-ready');

  const select = (st, orb) => {
    const img = st.querySelector('.hx-core img');
    const box = st.querySelector('.hx-detail');
    st.querySelectorAll('.hx-orb.is-on').forEach((o) => o.classList.remove('is-on'));
    orb.classList.add('is-on');
    st.classList.add('is-swap');
    clearTimeout(st._t);
    st._t = setTimeout(() => {
      if (img.getAttribute('src') !== orb.dataset.art) img.src = orb.dataset.art;
      box.querySelector('.hx-detail-t').textContent = orb.textContent.trim();
      box.querySelector('.hx-detail-d').textContent = orb.dataset.desc;
      const cta = box.querySelector('.hx-detail-cta');
      const arrow = cta.querySelector('svg');
      cta.setAttribute('href', orb.getAttribute('href'));
      if (orb.dataset.service) cta.dataset.service = orb.dataset.service; else delete cta.dataset.service;
      cta.textContent = orb.dataset.acao + ' '; cta.appendChild(arrow);
      cta.classList.toggle('is-quote', !!orb.dataset.service);
      st.classList.remove('is-swap');
    }, reduced ? 0 : 160);
  };

  stages.forEach((st) => {
    const orbs = [...st.querySelectorAll('.hx-orb')];
    orbs[0]?.classList.add('is-on');
    orbs.forEach((orb) => {
      orb.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') select(st, orb); });
      orb.addEventListener('focus', () => select(st, orb));
      orb.addEventListener('click', (e) => { if (touch.matches && !orb.classList.contains('is-on')) { e.preventDefault(); select(st, orb); } });
    });
    // CTA da barra também preenche o formulário quando o serviço não tem página
    st.querySelector('.hx-detail-cta').addEventListener('click', (e) => {
      const name = e.currentTarget.dataset.service, sel = document.querySelector('select[name="service"]');
      if (name && sel) sel.value = name;
    });
  });

  const show = (i, focus) => {
    const cur = (i + tabs.length) % tabs.length;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === cur)); t.tabIndex = k === cur ? 0 : -1; });
    stages.forEach((st, k) => { st.hidden = k !== cur; if (k === cur && !reduced) { st.classList.remove('is-enter'); void st.offsetWidth; st.classList.add('is-enter'); } });
    if (focus) tabs[cur].focus();
  };
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => show(k));
    t.addEventListener('keydown', (e) => {
      const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (e.key in keys) { e.preventDefault(); show(k + keys[e.key], true); }
      else if (e.key === 'Home') { e.preventDefault(); show(0, true); }
      else if (e.key === 'End') { e.preventDefault(); show(tabs.length - 1, true); }
    });
  });

  // Profundidade: a composição 3D e a órbita respondem levemente ao mouse.
  if (!reduced && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    wrap.querySelectorAll('.hx-stage-space').forEach((sp) => {
      sp.addEventListener('pointermove', (e) => {
        const r = sp.getBoundingClientRect();
        sp.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        sp.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
      sp.addEventListener('pointerleave', () => { sp.style.setProperty('--mx', 0); sp.style.setProperty('--my', 0); });
    });
  }
}

// ═══ Portfólio: filtro por categoria e "percorrer a página" (distância real calculada por projeto) ═══
const port = document.querySelector('.hx-portfolio');
if (port) {
  const works = [...port.querySelectorAll('.hx-work')];
  const count = port.querySelector('.hx-port-count b');
  const btns = [...port.querySelectorAll('[data-hx-filter]')];
  btns.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.hxFilter;
    btns.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    let n = 0;
    works.forEach((w) => { const on = f === 'Todos' || w.dataset.cat === f; w.hidden = !on; if (on) { n++; if (!reduced) { w.classList.remove('is-in'); void w.offsetWidth; w.classList.add('is-in'); } } });
    count.textContent = n;
    port.querySelector('.hx-works').dataset.filter = f;
  }));
  const measure = () => works.forEach((w) => {
    const view = w.querySelector('.hx-page-view'), img = view.querySelector('img');
    const travel = Math.max(0, img.getBoundingClientRect().height - view.getBoundingClientRect().height);
    w.style.setProperty('--travel', `${-Math.round(travel)}px`);
    w.style.setProperty('--dur', `${Math.min(6, Math.max(1.2, travel / 260)).toFixed(2)}s`);
  });
  works.forEach((w) => { const img = w.querySelector('.hx-page-view img'); if (!img.complete) img.addEventListener('load', measure, { once: true }); });
  measure();
  addEventListener('resize', measure, { passive: true });
}

// ═══ Diferenciais: o item em leitura acende o nó correspondente da órbita ═══
const diff = document.querySelector('.hx-diff');
if (diff) {
  const items = [...diff.querySelectorAll('.hx-diff-item')];
  const nodes = [...diff.querySelectorAll('.hx-node')];
  const set = (n) => {
    items.forEach((it) => it.classList.toggle('is-on', it.dataset.n === n));
    nodes.forEach((g) => g.classList.toggle('is-on', g.dataset.n === n));
    diff.style.setProperty('--step', n);
  };
  set('0');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) set(e.target.dataset.n); }), { rootMargin: '-45% 0px -45% 0px' });
  items.forEach((it) => { io.observe(it); it.addEventListener('pointerenter', () => set(it.dataset.n)); });
}
