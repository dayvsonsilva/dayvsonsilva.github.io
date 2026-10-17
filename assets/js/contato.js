/**
 * Monta o e-mail no navegador, para que ele não apareça no HTML
 * (robôs que coletam e-mails costumam ler só o HTML, sem executar scripts).
 */
(function() {
  "use strict";
  const email = 'moc.liamg@ordnaelnosvyad'.split('').reverse().join('');
  document.querySelectorAll('[data-email]').forEach(link => {
    link.href = 'mailto:' + email;
    link.textContent = email;
  });
})();
