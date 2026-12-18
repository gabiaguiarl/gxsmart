/* GX Smart — aviso e preferências de cookies (LGPD).
 * Hoje o site usa apenas armazenamento essencial (esta escolha) e fontes do Google Fonts.
 * Categorias opcionais (análise e marketing) ficam desligadas até o visitante aceitar.
 * Para ligar uma ferramenta no futuro: window.gxConsent.onChange(c => { if (c.analise) { ... } }).
 * A escolha fica em localStorage ("gx-consent") por 12 meses; link "Preferências de cookies" reabre o painel.
 */
(function () {
  var KEY = 'gx-consent', VERSAO = 1, VALIDADE = 365 * 24 * 60 * 60 * 1000;
  var ouvintes = [];
  function ler() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!c || c.v !== VERSAO || Date.now() - c.data > VALIDADE) return null;
      return c;
    } catch (e) { return null; }
  }
  function salvar(analise, marketing) {
    var c = { v: VERSAO, data: Date.now(), essenciais: true, analise: !!analise, marketing: !!marketing };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    ouvintes.forEach(function (fn) { try { fn(c); } catch (e) {} });
    return c;
  }
  window.gxConsent = {
    get: ler,
    onChange: function (fn) { ouvintes.push(fn); var c = ler(); if (c) fn(c); },
    abrir: function () { montar(true); },
  };

  var el, painel;
  function fechar() { if (el) { el.classList.remove('is-on'); setTimeout(function () { if (el) { el.remove(); el = null; } mostrarIcone(); }, 300); } }
  function mostrarIcone() {
    if (document.querySelector('.gxc-fab')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'gxc-fab';
    b.setAttribute('aria-label', 'Preferências de cookies');
    b.title = 'Preferências de cookies';
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3.5-3A3 3 0 0 1 14 5.5 3 3 0 0 1 12 3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="8.5" cy="10" r="1.2" fill="currentColor"/><circle cx="9.5" cy="15" r="1.2" fill="currentColor"/><circle cx="14.5" cy="14.5" r="1.2" fill="currentColor"/></svg>';
    b.addEventListener('click', function () { b.remove(); montar(true); });
    document.body.appendChild(b);
  }
  function montar(prefs) {
    if (el) { if (prefs) mostrarPrefs(); return; }
    var c = ler() || { analise: false, marketing: false };
    el = document.createElement('div');
    el.className = 'gxc';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-labelledby', 'gxc-t');
    el.innerHTML =
      '<div class="gxc-box">' +
      '<p class="gxc-t" id="gxc-t">Controle sua privacidade</p>' +
      '<p class="gxc-p">Usamos cookies essenciais para o site funcionar. Análise e marketing só com a sua permissão.</p>' +
      '<div class="gxc-prefs" hidden>' +
      '<label class="gxc-opt"><span><strong>Essenciais</strong><em>Sempre ativos</em></span><input type="checkbox" checked disabled></label>' +
      '<label class="gxc-opt"><span><strong>Análise</strong><em>Medem visitas ao site</em></span><input type="checkbox" name="analise"' + (c.analise ? ' checked' : '') + '></label>' +
      '<label class="gxc-opt"><span><strong>Marketing</strong><em>Anúncios mais relevantes</em></span><input type="checkbox" name="marketing"' + (c.marketing ? ' checked' : '') + '></label>' +
      '</div>' +
      '<p class="gxc-links"><a href="/politica-de-privacidade/">Política de privacidade</a><span aria-hidden="true">·</span><a href="/termos-de-uso/">Termos de uso</a></p>' +
      '<div class="gxc-btns">' +
      '<button type="button" class="gxc-link" data-a="prefs">Customizar</button>' +
      '<button type="button" class="gxc-b gxc-ghost" data-a="recusar">Rejeitar</button>' +
      '<button type="button" class="gxc-b gxc-main" data-a="aceitar">Aceitar</button>' +
      '</div></div>';
    document.body.appendChild(el);
    painel = el.querySelector('.gxc-prefs');
    el.addEventListener('click', function (e) {
      var a = e.target.closest('[data-a]');
      if (!a) return;
      var acao = a.getAttribute('data-a');
      if (acao === 'prefs') { mostrarPrefs(); return; }
      if (acao === 'salvar') salvar(el.querySelector('[name=analise]').checked, el.querySelector('[name=marketing]').checked);
      if (acao === 'recusar') salvar(false, false);
      if (acao === 'aceitar') salvar(true, true);
      fechar();
    });
    requestAnimationFrame(function () { el.classList.add('is-on'); });
    if (prefs) mostrarPrefs();
  }
  function mostrarPrefs() {
    painel.hidden = false;
    var b = el.querySelector('[data-a=prefs]');
    b.textContent = 'Salvar';
    b.setAttribute('data-a', 'salvar');
    var x = el.querySelector('[name=analise]');
    if (x) x.focus();
  }

  function iniciar() {
    document.addEventListener('click', function (e) {
      var l = e.target.closest('[data-cookies]');
      if (l) { e.preventDefault(); var fab = document.querySelector('.gxc-fab'); if (fab) fab.remove(); montar(true); }
    });
    if (!ler()) montar(false); else mostrarIcone();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
