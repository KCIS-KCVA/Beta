/* global window, document */
(function () {
  'use strict';

  var KCVA = (window.KCVA = window.KCVA || {});
  var i18n = KCVA.i18n;
  if (!i18n) return;

  function renderPartners() {
    var grid = document.getElementById('home-partner-logos');
    if (!grid) return;

    fetch('/data/sponsors.json', { cache: 'no-cache', headers: { Accept: 'application/json' } })
      .then(function (response) {
        if (!response.ok) throw new Error('Unable to load partners.');
        return response.json();
      })
      .then(function (partners) {
        if (!Array.isArray(partners) || !partners.length) throw new Error('No partners.');
        grid.innerHTML = partners
          .map(function (partner) {
            var theme = partner.theme === 'dark' ? 'dark' : 'light';
            var name = String(partner.name || '').replace(/[&<>"']/g, function (character) {
              return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;',
              }[character];
            });
            var logo = String(partner.logo || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
            return (
              '<span class="home-partner-logo home-partner-logo--' +
              theme +
              '"><img src="' +
              logo +
              '" alt="' +
              name +
              '" loading="lazy" decoding="async"></span>'
            );
          })
          .join('');
        grid.setAttribute('aria-busy', 'false');
      })
      .catch(function () {
        grid.setAttribute('aria-busy', 'false');
      });
  }

  i18n.ready.then(renderPartners);
})();
