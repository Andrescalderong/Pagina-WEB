/* ============================================================
   Andrés Calderón — comportamiento del sitio
   Sin dependencias. Todo degrada con elegancia si algo falla.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Menú de navegación en móvil ---------- */
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');

  function closeNav() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute(
        'aria-label',
        isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
      );
    });

    // Al elegir un destino, el menú sobra.
    navMenu.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (!navMenu.classList.contains('is-open')) return;
      if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
        closeNav();
      }
    });
  }

  /* ---------- Cambio de tema ---------- */
  var themeToggle = document.getElementById('themeToggle');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var root = document.documentElement;
      var current = root.getAttribute('data-theme');

      // Sin elección previa, se parte de lo que dicta el sistema.
      if (current !== 'dark' && current !== 'light') {
        current = window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';
      }

      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);

      try {
        localStorage.setItem('theme', next);
      } catch (e) { /* modo privado: el tema dura solo esta sesión */ }
    });
  }

  /* ---------- Aparición progresiva al hacer scroll ---------- */
  var revealables = document.querySelectorAll('.reveal');

  function revealAll() {
    for (var i = 0; i < revealables.length; i++) {
      revealables[i].classList.add('is-visible');
    }
  }

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    revealAll();
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    for (var j = 0; j < revealables.length; j++) {
      observer.observe(revealables[j]);
    }
  }

  /* ---------- Año del pie ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Exportar el CV a PDF ---------- */
  var printCv = document.getElementById('printCv');
  if (printCv) {
    printCv.addEventListener('click', function () {
      // El contenido animado debe estar visible antes de imprimir.
      revealAll();
      window.print();
    });
  }
})();
