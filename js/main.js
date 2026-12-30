/* AZHA — interactions du site One Page */
(function () {
  'use strict';

  var header = document.getElementById('header');
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  var flottant = document.getElementById('contact-flottant');

  /* --- Ombre du header au défilement --- */
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 8);
    if (flottant) {
      var contact = document.getElementById('contact').getBoundingClientRect();
      var cacher = window.scrollY < 400 || contact.top < window.innerHeight;
      flottant.style.opacity = cacher ? '0' : '1';
      flottant.style.pointerEvents = cacher ? 'none' : 'auto';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- Menu mobile --- */
  function fermerMenu() {
    nav.classList.remove('ouvert');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Ouvrir le menu');
  }
  burger.addEventListener('click', function () {
    var ouvert = nav.classList.toggle('ouvert');
    burger.setAttribute('aria-expanded', String(ouvert));
    burger.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', fermerMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fermerMenu(); });

  /* --- Lien actif dans le menu --- */
  var liens = Array.prototype.slice.call(document.querySelectorAll('.nav-principale a[href^="#"]'));
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          liens.forEach(function (l) { l.classList.toggle('actif', l.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });

    /* --- Apparition douce --- */
    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); rev.unobserve(en.target); }
      });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(function (el) { rev.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
  }

  /* --- Pré-remplir l'objet du formulaire depuis un bouton --- */
  var selectObjet = document.getElementById('objet');
  document.querySelectorAll('[data-objet]').forEach(function (a) {
    a.addEventListener('click', function () { selectObjet.value = a.dataset.objet; });
  });

  /* --- Formulaire de contact --- */
  var form = document.getElementById('form-contact');
  var statut = document.getElementById('form-statut');
  var btnEnvoyer = document.getElementById('btn-envoyer');
  document.getElementById('ts').value = Date.now();

  function erreur(champ, msg) {
    var bloc = champ.closest('.champ');
    if (!bloc) return;
    bloc.classList.toggle('invalide', !!msg);
    bloc.querySelector('.erreur').textContent = msg || '';
    champ.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function valider() {
    var ok = true, premier = null;
    var regles = [
      ['nom', function (v) { return v.trim().length >= 2 ? '' : 'Merci d\'indiquer votre nom et prénom.'; }],
      ['email', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Merci d\'indiquer une adresse e-mail valide.'; }],
      ['telephone', function (v) { return !v.trim() || /^[0-9 +().-]{6,30}$/.test(v.trim()) ? '' : 'Ce numéro ne semble pas valide.'; }],
      ['objet', function (v) { return v ? '' : 'Merci de choisir l\'objet de votre demande.'; }],
      ['message', function (v) { return v.trim().length >= 10 ? '' : 'Votre message est un peu court.'; }]
    ];
    regles.forEach(function (r) {
      var el = document.getElementById(r[0]);
      var msg = r[1](el.value);
      erreur(el, msg);
      if (msg) { ok = false; premier = premier || el; }
    });
    var cb = document.getElementById('consentement');
    if (!cb.checked) {
      ok = false; premier = premier || cb;
      statut.className = 'form-statut ko';
      statut.textContent = 'Merci d\'accepter l\'utilisation de vos données pour que nous puissions vous répondre.';
    }
    if (premier) premier.focus();
    return ok;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    statut.className = 'form-statut'; statut.textContent = '';
    if (!valider()) return;

    btnEnvoyer.disabled = true;
    btnEnvoyer.textContent = 'Envoi en cours…';

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (res) {
        if (res.ok) {
          statut.className = 'form-statut ok';
          statut.textContent = 'Merci pour votre message. Cabinet de style AZHA vous répondra dans les meilleurs délais.';
          form.reset();
          document.getElementById('ts').value = Date.now();
        } else {
          throw new Error(res.message || 'erreur');
        }
      })
      .catch(function (err) {
        statut.className = 'form-statut ko';
        statut.textContent = (err && err.message && err.message !== 'erreur' && err.message !== 'Failed to fetch')
          ? err.message
          : 'L\'envoi n\'a pas pu aboutir. Vous pouvez joindre AZHA au 06 29 46 32 89.';
      })
      .finally(function () {
        btnEnvoyer.disabled = false;
        btnEnvoyer.textContent = 'Envoyer ma demande';
      });
  });

  ['nom', 'email', 'telephone', 'objet', 'message'].forEach(function (id) {
    var el = document.getElementById(id);
    el.addEventListener('input', function () { if (el.closest('.champ').classList.contains('invalide')) erreur(el, ''); });
  });

  var annee = document.getElementById('annee');
  if (annee) annee.textContent = new Date().getFullYear();
})();
