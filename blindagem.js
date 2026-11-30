/* Dificulta copiar o conteúdo: sem seleção, sem menu do botão direito ou do toque longo,
   sem arrastar imagem e sem os atalhos de copiar, salvar, imprimir e ver o código.
   O visual e os links seguem iguais. A parte de seleção e impressão está no estilo.css.
   30/11: campos de digitar ficam livres (a janelinha do WhatsApp que o GTM deles monta pede nome e telefone). */
(function () {
  function campo(e) { var t = e.target; return t && t.closest && t.closest('input, textarea, select, [contenteditable]'); }
  function barra(e) { if (!campo(e)) e.preventDefault(); }
  ['copy', 'cut', 'contextmenu', 'selectstart', 'dragstart'].forEach(function (t) {
    document.addEventListener(t, barra);
  });
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    var cmd = e.ctrlKey || e.metaKey;
    var ferramentas = cmd && (e.shiftKey || e.altKey) && (k === 'i' || k === 'j' || k === 'c' || k === 'u');
    if (k === 'f12' || ferramentas) { e.preventDefault(); return; }
    if (cmd && k.length === 1 && 'acxsup'.indexOf(k) > -1 && !campo(e)) e.preventDefault();
  });
})();
