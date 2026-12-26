/* Modo pop-up: ativo só quando a página abre no iframe "even-popup" do site. */
(function () {
  if (window.self === window.top || window.name !== 'even-popup') return;
  document.documentElement.classList.add('popup');
  function close() { window.parent.postMessage('even:close', '*'); }
  function ready() {
    var card = document.querySelector('.estimate-card, .thanks');
    // links legais abrem em outra aba, para o pop-up não virar uma página inteira
    document.querySelectorAll('a[href="/sms-terms"], a[href="/privacy-policy"]').forEach(function (a) { a.target = '_blank'; a.rel = 'noopener'; });
    var x = document.createElement('button');
    x.type = 'button'; x.className = 'popup-x'; x.setAttribute('aria-label', 'Close'); x.textContent = '\u00d7';
    x.addEventListener('click', close);
    (card || document.body).appendChild(x);
    if (card) document.addEventListener('click', function (e) { if (!e.target.closest('.estimate-card, .thanks')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.parent.postMessage('even:ready', '*');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
