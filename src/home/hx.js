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
