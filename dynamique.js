/* dynamique.js – Conseil des Imams de l'Isère */
(function () {
  'use strict';
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Menu déroulant « Rubriques » ---- */
  var menus = document.querySelectorAll('.menu-deroulant');
  function fermer(m) {
    m.classList.remove('ouvert');
    m.querySelector('.deroulant-btn').setAttribute('aria-expanded', 'false');
  }
  menus.forEach(function (m) {
    var btn = m.querySelector('.deroulant-btn');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var ouvert = m.classList.toggle('ouvert');
      btn.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function () { menus.forEach(fermer); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      menus.forEach(function (m) {
        if (m.classList.contains('ouvert')) { fermer(m); m.querySelector('.deroulant-btn').focus(); }
      });
    }
  });

  /* ---- Apparitions au défilement ---- */
  var elements = document.querySelectorAll('.revele');
  elements.forEach(function (el) {
    var freres = Array.prototype.filter.call(el.parentElement.children, function (c) {
      return c.classList.contains('revele');
    });
    el.style.setProperty('--i', freres.indexOf(el) % 4);
  });
  if ('IntersectionObserver' in window && !reduit) {
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    elements.forEach(function (el) { obs.observe(el); });
  } else {
    elements.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---- Sommaire : met en avant la rubrique affichée ---- */
  var liensSommaire = document.querySelectorAll('.sommaire a[href^="#"]');
  if ('IntersectionObserver' in window && liensSommaire.length) {
    var spy = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) {
          liensSommaire.forEach(function (a) {
            a.classList.toggle('actif', a.getAttribute('href') === '#' + e.target.id);
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    liensSommaire.forEach(function (a) {
      var cible = document.querySelector(a.getAttribute('href'));
      if (cible) spy.observe(cible);
    });
  }

  /* ---- En-tête compact + parallaxe du bandeau ---- */
  var entete = document.querySelector('header');
  var hero = document.querySelector('.hero');
  var attente = false;
  function maj() {
    var y = window.scrollY;
    if (entete) entete.classList.toggle('scrolle', y > 30);
    if (hero && !reduit) hero.style.setProperty('--py', (y * 0.25).toFixed(1) + 'px');
    attente = false;
  }
  window.addEventListener('scroll', function () {
    if (!attente) { attente = true; requestAnimationFrame(maj); }
  }, { passive: true });
  maj();
})();
