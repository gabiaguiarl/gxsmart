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

// ═══ Metodologia: a linha da trilha se preenche com a rolagem e acende cada etapa alcançada ═══
const track = document.querySelector('.hx-track');
if (track) {
  const steps = [...track.querySelectorAll('.hx-step')];
  let raf = 0;
  const upd = () => {
    raf = 0;
    const r = track.getBoundingClientRect();
    const p = reduced ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.78 - r.top) / (r.height + innerHeight * 0.18)));
    track.style.setProperty('--p', p.toFixed(3));
    steps.forEach((s, k) => s.classList.toggle('is-on', p >= k / (steps.length - 1) - 0.001 || p >= 0.999));
  };
  upd();
  if (!reduced) addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
  addEventListener('resize', upd);
}
// ═══ Rodapé: ano corrente ═══
document.querySelectorAll('.hx-year').forEach((y) => { y.textContent = String(new Date().getFullYear()); });


// ═══ Soluções v7 — vitrine: filtros (Destaques/frentes/Todos) ═══
const vt = document.querySelector('.hx-v7');
if (vt) {
  vt.classList.add('is-filtering');
  const lis = [...vt.querySelectorAll('.hx-card-li')];
  const btns = [...vt.querySelectorAll('[data-f]')];
  const apply = (f, focusFirst) => {
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === f)));
    let n = 0;
    lis.forEach((li) => {
      const on = f === 'all' || (f === 'top' ? li.hasAttribute('data-top') : li.dataset.cat === f);
      li.hidden = !on;
      if (on) { li.style.setProperty('--i', String(n++)); li.classList.remove('is-shown'); void li.offsetWidth; li.classList.add('is-shown'); }
    });
    vt.dataset.f = f;
    if (focusFirst) { const a = lis.find((li) => !li.hidden)?.querySelector('a'); a?.focus({ preventScroll: true }); }
  };
  btns.forEach((b) => b.addEventListener('click', () => apply(b.dataset.f, false)));
  apply('top', false);
}
