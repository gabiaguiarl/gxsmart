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
