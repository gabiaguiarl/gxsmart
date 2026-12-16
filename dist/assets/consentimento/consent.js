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
  function fechar() { if (el) { el.classList.remove('is-on'); setTimeout(function () { if (el) { el.remove(); el = null; } }, 300); } }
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
      '<p class="gxc-t" id="gxc-t">Sua privacidade</p>' +
      '<p class="gxc-p">Usamos cookies e tecnologias semelhantes essenciais para o site funcionar e lembrar a sua escolha. Cookies de análise e marketing só são usados com a sua permissão. Saiba mais na <a href="/politica-de-privacidade/#cookies">Política de privacidade</a>.</p>' +
      '<div class="gxc-prefs" hidden>' +
      '<label class="gxc-opt"><span><strong>Essenciais</strong><em>Necessários para o site funcionar. Sempre ativos.</em></span><input type="checkbox" checked disabled></label>' +
      '<label class="gxc-opt"><span><strong>Análise</strong><em>Medem visitas para melhorarmos o site.</em></span><input type="checkbox" name="analise"' + (c.analise ? ' checked' : '') + '></label>' +
      '<label class="gxc-opt"><span><strong>Marketing</strong><em>Ajudam a mostrar anúncios mais relevantes.</em></span><input type="checkbox" name="marketing"' + (c.marketing ? ' checked' : '') + '></label>' +
      '</div>' +
      '<div class="gxc-btns">' +
      '<button type="button" class="gxc-b gxc-ghost" data-a="prefs">Preferências</button>' +
      '<button type="button" class="gxc-b gxc-ghost" data-a="recusar">Recusar opcionais</button>' +
      '<button type="button" class="gxc-b gxc-main" data-a="aceitar">Aceitar todos</button>' +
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
    b.textContent = 'Salvar escolhas';
    b.setAttribute('data-a', 'salvar');
    var x = el.querySelector('[name=analise]');
    if (x) x.focus();
  }

  function iniciar() {
    document.addEventListener('click', function (e) {
      var l = e.target.closest('[data-cookies]');
      if (l) { e.preventDefault(); montar(true); }
    });
    if (!ler()) montar(false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
