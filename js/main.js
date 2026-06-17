/* ==========================================================================
   PROCEPT EYE CLINIC — DEMO SITE JS  (vanilla, no dependencies)
   - mobile drawer, sticky-nav shadow, scroll reveal, accordion, counters
   - WhatsApp booking composer (turns the form into a pre-filled chat)
   ========================================================================== */
(function () {
  'use strict';

  /* ---- EDIT ME: clinic contact details --------------------------------- */
  var WHATSAPP = '2348103033210';                 // digits only, intl format
  /* ---------------------------------------------------------------------- */

  /* 1. Sticky nav shadow */
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('nav--scrolled', window.scrollY > 12); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 2. Mobile drawer */
  var drawer = document.getElementById('drawer');
  var openBtn = document.getElementById('burger');
  var closeBtn = document.getElementById('drawer-close');
  function openDrawer()  { if (drawer) { drawer.classList.add('drawer--open');  document.body.style.overflow = 'hidden'; } }
  function closeDrawer() { if (drawer) { drawer.classList.remove('drawer--open'); document.body.style.overflow = ''; } }
  if (openBtn)  openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (drawer)   drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeDrawer); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });

  /* 3. Smooth-scroll for in-page anchors (with sticky-nav offset) */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (!href || href.length < 2) return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var offset = (nav ? nav.offsetHeight : 0) + 10;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* 4. Reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* 5. Accordion (FAQ) */
  document.querySelectorAll('.acc__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.acc');
      var panel = item.querySelector('.acc__panel');
      var open = item.classList.contains('acc--open');
      document.querySelectorAll('.acc').forEach(function (i) {
        i.classList.remove('acc--open');
        var p = i.querySelector('.acc__panel'); if (p) p.style.maxHeight = '0';
      });
      if (!open) { item.classList.add('acc--open'); if (panel) panel.style.maxHeight = panel.scrollHeight + 'px'; }
    });
  });

  /* 6. Animated counters */
  function countUp(el, target) {
    var start = null, suffix = el.dataset.suffix || '';
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / 1600, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(target * eased).toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var nums = document.querySelectorAll('[data-count]');
  if (nums.length && 'IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { countUp(en.target, parseInt(en.target.dataset.count, 10)); so.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    nums.forEach(function (el) { so.observe(el); });
  }

  /* 7. Toast */
  function toast(msg) {
    var t = document.querySelector('.toast');
    if (t) t.remove();
    t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('toast--show'); });
    setTimeout(function () { t.classList.remove('toast--show'); setTimeout(function () { t.remove(); }, 300); }, 3800);
  }

  /* 8. Booking form -> WhatsApp composer */
  var form = document.getElementById('booking-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = {
        name:    (form.name && form.name.value || '').trim(),
        phone:   (form.phone && form.phone.value || '').trim(),
        service: form.service ? form.service.value : '',
        date:    form.date ? form.date.value : '',
        time:    form.time ? form.time.value : '',
        hmo:     form.hmo ? form.hmo.value : '',
        notes:   (form.notes && form.notes.value || '').trim()
      };
      if (!data.name || !data.phone) { toast('Please add your name and phone number.'); return; }

      var lines = [
        'Hello Procept Eye Clinic, I would like to book an eye appointment.',
        '',
        'Name: ' + data.name,
        'Phone: ' + data.phone,
        'Service: ' + (data.service || 'Comprehensive eye test'),
        'Preferred date: ' + (data.date || 'Anytime soon'),
        'Preferred time: ' + (data.time || 'Anytime'),
        'HMO / Insurance: ' + (data.hmo || 'Not specified')
      ];
      if (data.notes) lines.push('Notes: ' + data.notes);
      lines.push('', 'Sent from the Procept website.');

      var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n'));
      toast('Opening WhatsApp with your booking details…');
      window.open(url, '_blank', 'noopener');
    });

    /* Set the date picker's minimum to today */
    var dateInput = form.querySelector('input[type="date"]');
    if (dateInput) {
      var d = new Date();
      var iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      dateInput.min = iso;
    }
  }

  /* 9. Demo ribbon dismiss */
  var ribbon = document.getElementById('demo-ribbon');
  var ribbonClose = document.getElementById('demo-ribbon-close');
  if (ribbonClose) ribbonClose.addEventListener('click', function () { if (ribbon) ribbon.style.display = 'none'; });

  /* 10. Footer year */
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
