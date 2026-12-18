/* GX Smart — botão flutuante do WhatsApp (canto inferior direito, computador e celular).
 * Inserido no <body> por script, então continua visível mesmo quando a home redesenha o #app. */
(function () {
  var NUMERO = '5511977085852';
  var TEXTO = 'Olá, GX Smart! Vim pelo site e quero conversar sobre um projeto.';
  function montar() {
    if (document.querySelector('.wa-float')) return;
    var a = document.createElement('a');
    a.className = 'wa-float';
    a.href = 'https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(TEXTO);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', 'Falar com a GX Smart no WhatsApp (abre em nova aba)');
    a.innerHTML =
      '<span class="wa-float-tip" aria-hidden="true">Fale com a gente</span>' +
      '<span class="wa-float-btn" aria-hidden="true"><svg viewBox="0 0 32 32" focusable="false"><path fill="currentColor" d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.96 12.96 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3zm0 23.72c-1.98 0-3.92-.53-5.61-1.53l-.4-.24-3.97 1.04 1.06-3.87-.26-.4A10.7 10.7 0 0 1 5.3 16c0-5.92 4.82-10.73 10.75-10.73 5.92 0 10.72 4.81 10.72 10.73s-4.8 10.72-10.73 10.72zm5.88-8.03c-.32-.16-1.9-.94-2.2-1.04-.29-.11-.5-.16-.72.16-.21.32-.83 1.04-1.01 1.25-.19.21-.37.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.23-.19-.32-.02-.5.14-.66.15-.14.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.25 3.44 5.46 4.82.76.33 1.36.53 1.82.68.77.24 1.46.2 2.01.12.61-.09 1.9-.78 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.14-.29-.22-.61-.38z"/></svg></span>';
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar);
  else montar();
})();
