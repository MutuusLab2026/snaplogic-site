/* Shared page behaviour (navigation, forms, gallery, lightbox ...). Runs after i18n.js. */
/* =============================================================
   MODEL — Application Data
   ============================================================= */
const Model = {
  gallery: [],   // filled from the resources page's cards (initGalleryEvents)
};

/* =============================================================
   CONTROLLER — Application Logic
   ============================================================= */
const FORM_ENDPOINT = 'https://formspree.io/f/xbggekne';

/* Section id from an address's #part. A malformed one (e.g. "#%" from a cut-off link) gives '' instead of throwing. */
function hashId(hash) {
  try { return decodeURIComponent((hash || '').slice(1)); } catch (err) { return ''; }
}

/* Saved language, or the browser's on a first visit (head.js siteLang); storage can be blocked (private mode, strict settings), which must not stop a form send. */
function savedLang() {
  return window.siteLang();
}

/* Value of the hidden spam-trap field (see .hp-field). Formspree discards a send whose _gotcha is filled. */
const honeypot = (form) => (form.elements._gotcha && form.elements._gotcha.value) || '';

/* Address shown when a send fails. Same address as contact.html; switch both to a role address (contact@…) once the domain's mail is set up. */
const FORM_TO = 'tobiaskim@mutuus-lab.com';

/* A failed send also offers the address, so a message is never lost when the form service is down. */
function showFormFailure(el, text) {
  const lang = document.documentElement.lang;
  const tail = (i18n[lang] && i18n[lang].form_fallback) || i18n.ko.form_fallback;
  el.textContent = text + ' ' + tail + ' ';
  const a = document.createElement('a');
  a.href = 'mailto:' + FORM_TO;
  a.textContent = FORM_TO;
  a.style.textDecoration = 'underline';
  el.appendChild(a);
  el.classList.remove('hidden');
  el.style.display = 'block';
}

/* One sender for every form. Checks the fields (required, email format) and that the address is a business one,
   shows "Sending..." on the button, posts the form's fields plus the honeypot to Formspree, then either runs done()
   and shows the thank-you line, or restores the button and shows the failure note with the fallback email.
   A form with a consent box (input[name="consent"]) cannot be sent unticked.
   opts: success, error (elements), errorKey (i18n key of the failure text), payload(form.elements) → object, done() */
function wireForm(form, opts) {
  const button = form.querySelector('button[type="submit"]');
  const label = button.innerHTML;
  const text = (key, fallback) => { const t = i18n[savedLang()] || i18n.ko; return t[key] || fallback; };
  /* The consent box (name="consent"): its own message when unticked, and the tick is sent along with the time, so a
     message arrives with the record that the sender agreed. */
  const consent = form.querySelector('input[name="consent"]');
  if (consent) consent.addEventListener('change', () => consent.setCustomValidity(''));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (consent) consent.setCustomValidity(consent.checked ? '' : text('consent_required', 'Please agree to the collection and use of your personal information.'));
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (!isBusinessEmail(form.elements.email.value)) {
      opts.error.textContent = text('cta_business_only', 'Please enter a business email.');
      opts.error.classList.remove('hidden');
      opts.error.style.display = 'block';
      return;
    }
    button.disabled = true;
    button.textContent = text('cta_sending', 'Sending...');
    opts.error.classList.add('hidden');
    fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(Object.assign(opts.payload(form.elements), { _gotcha: honeypot(form) }, consent ? { consent: 'agreed', consent_at: new Date().toISOString() } : {})),
    }).then(r => r.json().then(body => r.ok && body.ok !== false)).then((ok) => {
      if (!ok) throw new Error();
      opts.done();
      opts.success.classList.remove('hidden');
      opts.success.style.display = 'block';
    }).catch(() => {
      button.disabled = false;
      button.innerHTML = label;
      showFormFailure(opts.error, text(opts.errorKey, 'Failed to send.'));
    });
  });
}

const FREE_EMAIL_DOMAINS = ['gmail.com','yahoo.com','yahoo.co.kr','hotmail.com','outlook.com','live.com','aol.com','icloud.com','me.com','mac.com','mail.com','protonmail.com','zoho.com','yandex.com','gmx.com','naver.com','daum.net','hanmail.net','nate.com','kakao.com','qq.com','163.com','126.com','sina.com','yeah.net'];

function isBusinessEmail(email) {
  const domain = (email.split('@')[1] || '').toLowerCase();
  return domain && !FREE_EMAIL_DOMAINS.includes(domain);
}

const Controller = {
  currentLightboxIndex: -1,
  previousFocus: null,

  /* Each step runs on its own: one that throws (a missing element, blocked storage, a malformed address) is
     logged and skipped, and the rest still run, so the forms always get their handlers. */
  init() {
    [
      'initScrollReveal',
      'initNavScroll',
      'initMobileMenu',
      'initGalleryEvents',
      'initGalleryRows',
      'initLightbox',
      'initShotZoom',
      'initCtaForm',
      'initScrollToTop',
      'initSideNav',
      'initHeroNav',
      'initLanguage',
      'initNavActiveState',
      'initCounters',
      'initImpactSlots',
      'initCtaSwitch',
      'initChatAnimation',
      'initContactForm',
      'initHeroSlideshow',
      'initAiTabs',
      'initAgentAnimation',
      'initAnchorSettle',
      'initContactPage',
      'initContactFlow',
      'initCopyButtons',
      'initLogicTour',
    ].forEach((step) => {
      try { this[step](); } catch (err) { console.error('VegaFencer: ' + step + ' failed', err); }
    });
  },

  /* Pages with the navy page hero (product, plans, resources): the header stays dark while the navy hero is under it and turns light once it has scrolled away (the home
     page does the same in hero.js). header.js starts it dark. */
  initHeroNav() {
    const hero = document.getElementById('hero'), nav = document.getElementById('nav');
    if (!hero || !hero.classList.contains('phero') || !nav) return;
    let watch = null;
    const start = () => {
      if (watch) watch.disconnect();
      watch = new IntersectionObserver((es) => nav.classList.toggle('engineering-nav-dark', es[0].isIntersecting),
        { rootMargin: '-' + (nav.offsetHeight - 1) + 'px 0px 0px 0px' });
      watch.observe(hero);
    };
    start();
    window.matchMedia('(max-width: 767px)').addEventListener('change', start);   // the header is taller on phones
  },

  /* Product page: floating section menu on the left (CSS "Floating section menu"). Built from productNav (header.js), the
     same list as the product tab's card. It appears once the page has passed Core Modules and goes away at Plans; the
     link of the section in view is marked (aria-current). */
  initSideNav() {
    if (document.body.getAttribute('data-page') !== 'product' || !window.productNav) return;
    const t = i18n[savedLang()] || i18n.ko;
    const items = productNav.filter((it) => it.float && document.getElementById(it.id));
    const nav = document.createElement('nav');
    nav.className = 'sidenav';
    nav.setAttribute('data-i18n-aria', 'sidenav_label');
    nav.setAttribute('aria-label', t.sidenav_label || i18n.ko.sidenav_label);
    let last = null;   // a wider gap where the group changes
    nav.innerHTML = '<ol>' + items.map((it) => {
      const gap = last !== null && it.grp !== last ? ' class="gap"' : '';
      last = it.grp;
      return '<li' + gap + '><a href="#' + it.id + '"' + (it.grp ? ' data-grp="' + it.grp + '"' : '') + '><i aria-hidden="true"></i><span' +
        (it.key ? ' data-i18n="' + it.key + '">' + (t[it.key] || it.label) : ' translate="no">' + it.label) + '</span></a></li>';
    }).join('') + '</ol>';
    document.body.appendChild(nav);
    const links = [...nav.querySelectorAll('a')];
    const list = nav.querySelector('ol'), rows = [...list.children];
    // Choosing a section folds the card back into the dots, even with the pointer still on it; it opens again once the
    // pointer has left and come back (or when the keyboard moves into it).
    nav.addEventListener('click', (e) => {
      if (!e.target.closest('a')) return;
      nav.classList.add('is-closed');
      document.activeElement.blur();
    });
    nav.addEventListener('mouseleave', () => nav.classList.remove('is-closed'));
    nav.addEventListener('focusin', () => nav.classList.remove('is-closed'));
    const sections = items.map((it) => document.getElementById(it.id));
    const plans = document.getElementById('plans');
    let queued = false;
    const update = () => {
      queued = false;
      const vh = window.innerHeight;
      let cur = -1;
      sections.forEach((s, k) => { if (s.getBoundingClientRect().top <= vh * 0.4) cur = k; });
      links.forEach((a, k) => {
        a.classList.toggle('is-current', k === cur);
        a.classList.toggle('is-done', k < cur);
        if (k === cur) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
      // the rail's coloured part: from the first ring to the one in view, and on towards the next in step with the scroll
      const mid = (k) => rows[k].offsetTop + rows[k].offsetHeight / 2;
      let end = mid(Math.max(cur, 0));
      if (cur >= 0 && cur < sections.length - 1) {
        const t0 = sections[cur].getBoundingClientRect().top, t1 = sections[cur + 1].getBoundingClientRect().top;
        end += Math.min(1, Math.max(0, (vh * 0.4 - t0) / (t1 - t0))) * (mid(cur + 1) - mid(cur));
      }
      list.style.setProperty('--fill', Math.max(0, end - mid(0)) + 'px');
      const show = sections[0].getBoundingClientRect().top < vh * 0.6 && !(plans && plans.getBoundingClientRect().top < vh * 0.6);
      nav.classList.toggle('is-shown', show);
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    update();
  },

  /* Product page. Interface tour: hovering an area of the screenshot, or hovering/focusing its item in the list,
     lights that area up (the rest dims); a tap keeps it lit until tapped again. */
  initLogicTour() {
    const tour = document.getElementById('logicTour');
    if (!tour) return;
    const items = document.querySelectorAll('.lg-legend button');
    let pinned = null;
    const light = (id) => {
      if (id) tour.dataset.active = id; else delete tour.dataset.active;
      items.forEach((b) => b.classList.toggle('on', b.dataset.area === id));
    };
    items.forEach((b) => {
      b.addEventListener('mouseenter', () => light(b.dataset.area));
      b.addEventListener('mouseleave', () => light(pinned));
      b.addEventListener('focus', () => light(b.dataset.area));
      b.addEventListener('blur', () => light(pinned));
      b.addEventListener('click', () => { pinned = pinned === b.dataset.area ? null : b.dataset.area; light(pinned); });
    });
    // The screenshot itself: the area under the pointer lights up; a tap pins it like the list does.
    tour.querySelectorAll('.lg-area').forEach((area) => {
      area.addEventListener('mouseenter', () => light(area.dataset.area));
      area.addEventListener('click', () => { pinned = pinned === area.dataset.area ? null : area.dataset.area; light(pinned); });
    });
    tour.addEventListener('mouseleave', () => light(pinned));
  },

  /* In-page links: images further down load while the page scrolls and push the target lower, so once the
     scroll ends, check where the section really is and finish the trip (at most three corrections). */
  initAnchorSettle() {
    // Arriving from another page with #section: once everything has loaded (and pushed things down), go there again.
    const targetId = hashId(location.hash);
    const target = targetId && document.getElementById(targetId);
    // Jump (no smooth animation: the page is still growing, which would end a slow trip short), then re-check twice.
    // Once the reader scrolls on their own (wheel, touch, keys), stop: re-checking then would pull the page back up.
    let readerMoved = false;
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((ev) => addEventListener(ev, () => { readerMoved = true; }, { once: true, passive: true }));
    if (target) addEventListener('load', () => {
      const go = () => {
        if (readerMoved) return;
        const want = (parseFloat(getComputedStyle(target).scrollMarginTop) || 0) * (target.currentCSSZoom || 1);   // the home page zooms on wide screens
        if (Math.abs(target.getBoundingClientRect().top - want) > 2) target.scrollIntoView({ behavior: 'instant' });
      };
      [50, 400, 1200].forEach((ms) => setTimeout(go, ms));
    }, { once: true });
    if (!('onscrollend' in window)) return;
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href*="#"]');
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname) return;   // another page: handled there on arrival
      const id = hashId(url.hash);
      const el = id && document.getElementById(id);
      if (!el) return;
      let tries = 0;
      const settle = () => {
        const want = (parseFloat(getComputedStyle(el).scrollMarginTop) || 0) * (el.currentCSSZoom || 1);
        const atEnd = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
        if (++tries > 3 || atEnd || Math.abs(el.getBoundingClientRect().top - want) <= 2) return;
        el.scrollIntoView({ behavior: 'smooth' });
        addEventListener('scrollend', settle, { once: true });
      };
      addEventListener('scrollend', settle, { once: true });
    });
  },

  /* Language — the saved choice, or the browser's language, or Korean (head.js siteLang) */
  initLanguage() {
    var lang = savedLang();
    if (!Object.prototype.hasOwnProperty.call(i18n, lang)) lang = 'ko';   // also rejects '__proto__' and the like
    switchLanguage(lang);

    // Attach click handlers to all lang-btn elements
    document.querySelectorAll('.lang-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var lang = btn.getAttribute('data-lang');
        switchLanguage(lang);
      });
    });
  },

  /* Scroll Reveal — IntersectionObserver for .reveal elements */
  initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    // Starts once the element is a little way up the screen (not while only its top edge peeks in at the
    // bottom), so the fade-in happens where the reader is looking.
    }, { threshold: 0.1, rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    // Focus reaching a block that has not faded in yet (keyboard Tab) reveals it for good.
    document.addEventListener('focusin', (e) => {
      const block = e.target.closest('.reveal') || e.target.closest('.reveal-follow')?.previousElementSibling;
      if (block && block.classList.contains('reveal')) block.classList.add('visible');
    });
  },

  /* Nav — add shadow class on scroll */
  initNavScroll() {
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        nav.classList.add('nav--scrolled');
      } else {
        nav.classList.remove('nav--scrolled');
      }
    }, { passive: true });
  },

  /* Mobile Menu — toggle navLinks visibility + hamburger animation */
  initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !isOpen);

      if (!isOpen) {
        links.classList.add('nav-open');
        toggle.classList.add('hamburger-open');
      } else {
        links.classList.remove('nav-open');
        toggle.classList.remove('hamburger-open');
      }
    });

    const close = () => {
      toggle.setAttribute('aria-expanded', 'false');
      links.classList.remove('nav-open');
      toggle.classList.remove('hamburger-open');
    };
    // Close on link click
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    // Keyboard: Tab moving on past the header closes the open menu, so focus never lands on the page hidden
    // behind it. Only when focus goes to another element (a tap on the menu's empty space keeps it open).
    const header = document.getElementById('nav');
    header.addEventListener('focusout', (e) => {
      if (toggle.getAttribute('aria-expanded') === 'true' && e.relatedTarget && !header.contains(e.relatedTarget)) close();
    });
  },

  /* Contact page: the "after your inquiry" steps draw themselves once when the card comes into view (line down, dots lit in
     turn, 3.4s, CSS .ct-steps .is-on). With reduced motion, or without IntersectionObserver, nothing is hidden first. */
  initContactFlow() {
    const card = document.querySelector('.ct-steps');
    if (!card || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    card.classList.add('is-pre');
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      card.classList.remove('is-pre');
      card.classList.add('is-on');
    }, { threshold: 0.6 });
    io.observe(card);
  },

  /* Copy buttons (data-copy="text", contact page): copies the text, shows a check on the button and "Copied" beside it for
     about 2s (the line is a live region, so screen readers say it too). Falls back to a hidden textarea where the
     clipboard API is missing or refused. */
  initCopyButtons() {
    const t = () => i18n[savedLang()] || i18n.ko;
    const legacy = (text) => {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      ta.remove();
      return ok;
    };
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      const note = btn.parentElement.querySelector('[data-i18n-copied]');
      let timer = null;
      btn.addEventListener('click', () => {
        const text = btn.dataset.copy;
        const done = (ok) => {
          if (!ok) return;
          btn.classList.add('is-copied');
          if (note) note.textContent = t().ct_copied || i18n.ko.ct_copied;
          clearTimeout(timer);
          timer = setTimeout(() => { btn.classList.remove('is-copied'); if (note) note.textContent = ''; }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => done(true), () => done(legacy(text)));
        } else {
          done(legacy(text));
        }
      });
    });
  },

  /* Gallery (resources page) — the lightbox list is the cards that have a picture (data-gallery-img), in page order; the
     caption is the card's own name and line, so it follows the language. Event delegation for click + keyboard (Enter/Space) */
  initGalleryEvents() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;
    Model.gallery = Array.from(grid.querySelectorAll('[data-gallery-img]')).map((el, i) => {
      el.dataset.galleryIndex = i;
      return {
        img: el.dataset.galleryImg,
        get caption() { return el.querySelector('.rg-cap strong').textContent + ' — ' + el.querySelector('.rg-cap span').textContent; },
      };
    });
    grid.addEventListener('click', (e) => {
      const item = e.target.closest('[data-gallery-index]');
      if (item) openLightbox(parseInt(item.dataset.galleryIndex));
    });
    grid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const item = e.target.closest('[data-gallery-index]');
        if (item) {
          e.preventDefault();
          openLightbox(parseInt(item.dataset.galleryIndex));
        }
      }
    });
  },

  /* Gallery rows (resources page): each group is a row that scrolls sideways. The row runs on to both screen edges so the
     neighbouring card shows there: --rg-l / --rg-r are the room (in the row's own units, which the page's zoom changes)
     between the page's column and the screen's edge. A card that sticks out of the column is blurred by how far it sticks out;
     the arrows appear only on a row that overflows and step one card; a card focused by keyboard is scrolled into the column. */
  initGalleryRows() {
    const rows = document.querySelectorAll('.rg-group');
    if (!rows.length) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rows.forEach((g) => {
      const tr = g.querySelector('.rg-track'), ar = g.querySelector('.rg-arrows');
      const cards = Array.from(tr.querySelectorAll('.rg-card'));
      const [prev, next] = ar.querySelectorAll('.rg-ar');
      /* The blur follows how far a card sticks out of the page's column, every frame: a card sliding into place loses its
         blur as it moves and is sharp the moment it sits in the column (no transition to wait for). */
      const maxBlur = window.matchMedia('(min-width: 1100px)');
      let queued = false;
      const update = () => {
        queued = false;
        const r = g.getBoundingClientRect(), max = tr.scrollWidth - tr.clientWidth, top = maxBlur.matches ? 8 : 5;
        cards.forEach((c) => {
          const b = c.getBoundingClientRect();
          const out = Math.max(0, r.left - b.left, b.right - r.right);   // px outside the column
          const px = out <= 3 ? 0 : Math.min(1, out / b.width) * top;
          c.style.filter = px > 0.2 ? 'blur(' + px.toFixed(1) + 'px)' : '';
        });
        ar.hidden = max <= 2;
        prev.disabled = tr.scrollLeft <= 2;
        next.disabled = tr.scrollLeft >= max - 2;
      };
      const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
      const measure = () => {
        const r = g.getBoundingClientRect(), k = (g.offsetWidth && r.width / g.offsetWidth) || 1;
        tr.style.setProperty('--rg-l', Math.max(0, r.left / k) + 'px');
        tr.style.setProperty('--rg-r', Math.max(0, (document.documentElement.clientWidth - r.right) / k) + 'px');
        update();
      };
      ar.addEventListener('click', (e) => {
        const b = e.target.closest('.rg-ar');
        if (!b) return;
        const gap = parseFloat(getComputedStyle(tr).columnGap) || 0;
        tr.scrollBy({ left: Number(b.dataset.dir) * (cards[0].offsetWidth + gap), behavior: calm ? 'auto' : 'smooth' });
      });
      tr.addEventListener('focusin', (e) => {
        const c = e.target.closest('.rg-card');
        if (!c) return;
        const r = g.getBoundingClientRect(), b = c.getBoundingClientRect();
        const d = b.right > r.right ? b.right - r.right : (b.left < r.left ? b.left - r.left : 0);
        if (d) tr.scrollBy({ left: d, behavior: calm ? 'auto' : 'smooth' });
      });
      tr.addEventListener('scroll', queue, { passive: true });
      window.addEventListener('resize', measure);
      window.addEventListener('load', measure);
      if (window.ResizeObserver) new ResizeObserver(measure).observe(g);   // the layout settles after fonts and images
      measure();
    });
  },

  /* Module screens (Logic … 3D CAD Bridge, also the key features on the home page): the screen becomes a button that
     opens it large in the lightbox, one image with no previous / next. On portrait phones it opens at the screen's height
     and pans sideways (2026-11-27). AI opens its "real screen" tab picture. A frame with no picture yet is skipped. */
  initShotZoom() {
    const keys = { logic: 'zoom_logic', integrator: 'zoom_int', harness: 'zoom_hd', drc: 'zoom_drc', power: 'zoom_power',
      variant: 'zoom_variant', library: 'zoom_library', ai: 'zoom_ai', multiuser: 'zoom_multi', bridge: 'zoom_bridge' };
    const t = i18n[savedLang()] || i18n.ko;
    Object.keys(keys).forEach((id) => {
      const sec = document.getElementById(id);
      const img = sec && sec.querySelector('.ga-frame img, .ai-pane-shot img');
      if (!img) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'shot-zoom';
      btn.setAttribute('data-i18n-aria', keys[id]);
      btn.setAttribute('aria-label', t[keys[id]] || i18n.ko[keys[id]]);
      img.replaceWith(btn);
      btn.appendChild(img);
      btn.addEventListener('click', () => openLightboxSrc(img.currentSrc || img.src, btn.getAttribute('aria-label')));
    });
  },

  /* Lightbox — overlay click to close, keyboard, touch swipe */
  initLightbox() {
    const lb = document.getElementById('lightbox');
    lb.addEventListener('click', (e) => {
      if (e.target === lb) return closeLightbox();
      // Close / previous / next buttons (data-lightbox="close" | "-1" | "1"), wired here instead of inline onclick
      const btn = e.target.closest('[data-lightbox]');
      if (!btn) return;
      if (btn.dataset.lightbox === 'close') closeLightbox();
      else navigateLightbox(Number(btn.dataset.lightbox));
    });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
      if (e.key === 'ArrowRight') navigateLightbox(1);
      // Focus trap
      if (e.key === 'Tab') {
        const focusable = lb.querySelectorAll('button');
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
    // Touch swipe for mobile
    let touchStartX = 0;
    let touchStartY = 0;
    lb.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      const dy = e.changedTouches[0].screenY - touchStartY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
        if (dx > 0) navigateLightbox(-1);
        else navigateLightbox(1);
      }
    }, { passive: true });
  },

  /* CTA email form (home, product, pricing, resources): a product inquiry with the email only */
  initCtaForm() {
    const form = document.getElementById('ctaForm');
    if (!form) return;
    wireForm(form, {
      success: document.getElementById('ctaSuccess'),
      error: document.getElementById('ctaError'),
      errorKey: 'cta_error',
      payload: (f) => ({
        email: f.email.value,
        _subject: 'VegaFencer Product Inquiry from ' + f.email.value,
        message: 'New product inquiry from: ' + f.email.value,
      }),
      done: () => { form.style.display = 'none'; const next = document.getElementById('ctaNext'); if (next) next.style.display = 'none'; },
    });
  },

  /* Scroll To Top — show/hide on scroll */
  initScrollToTop() {
    const btn = document.getElementById('scrollTopBtn');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 600) {
        btn.style.opacity = '1';
        btn.style.transform = 'translateY(0)';
      } else {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(20px)';
      }
    }, { passive: true });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  },

  /* Nav Active State — highlight current section link */
  initNavActiveState() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('#navLinks a[href^="#"]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('nav-active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach(s => observer.observe(s));
  },

  /* Animated Counters — count from 0 to target on scroll */
  initCounters() {
    const counters = document.querySelectorAll('[data-count-to]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.countTo);
          const suffix = el.dataset.countSuffix || '';
          const textVal = el.dataset.countText;
          observer.unobserve(el);
          if (textVal && target === 0) { el.textContent = textVal; return; }
          let current = 0;
          const step = Math.max(1, Math.floor(target / 60));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = current + suffix;
          }, 20);
        }
      });
    }, { threshold: 0.3 });
    counters.forEach(el => observer.observe(el));
  },

  /* The Impact (#stats): once the block has risen into view, each figure spins like a slot machine and stops on its
     value; the digits reel through 0-9, and "Zero" counts down Ten, Nine ... One before stopping (2026-11-23).
     The reel takes the final character's width, so the layout (and the equal gaps) never moves; wider characters
     passing through may overhang the sides. Screen readers get the plain value; reduced motion skips the spin. */
  initImpactSlots() {
    const block = document.querySelector('#stats .kf');
    if (!block || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const words = ['Ten', 'Nine', 'Eight', 'Seven', 'Six', 'Five', 'Four', 'Three', 'Two', 'One', 'Zero'];
    const reels = [];
    const makeReel = (finalText, items) => {
      const reel = document.createElement('span');
      reel.className = 'kf-reel';
      reel.setAttribute('aria-hidden', 'true');
      const sizer = document.createElement('span');
      sizer.className = 'kf-reel-size';
      sizer.textContent = finalText;
      const strip = document.createElement('span');
      strip.className = 'kf-strip';
      items.forEach((t) => { const i = document.createElement('span'); i.textContent = t; strip.appendChild(i); });
      reel.append(sizer, strip);
      reels.push({ strip, steps: items.length - 1 });
      return reel;
    };
    block.querySelectorAll('.kf-n').forEach((fig) => {
      const plain = fig.textContent.trim();
      const sr = document.createElement('span');
      sr.className = 'sr-only';
      sr.textContent = plain;
      if (fig.classList.contains('kf-word')) {
        fig.textContent = '';
        fig.append(sr, makeReel('Zero', words));
        return;
      }
      // digits only: the minus sign and the small % stay as they are
      const walker = document.createTreeWalker(fig, NodeFilter.SHOW_TEXT);
      const texts = [];
      while (walker.nextNode()) if (/\d/.test(walker.currentNode.nodeValue) && !walker.currentNode.parentElement.closest('small')) texts.push(walker.currentNode);
      texts.forEach((node) => {
        const frag = document.createDocumentFragment();
        const chars = [...node.nodeValue];
        chars.forEach((ch, idx) => {
          if (!/\d/.test(ch)) { frag.append(ch); return; }
          const d = +ch, items = [];
          // 100: the hundreds place stays empty while the two digits spin, and the 1 drops in as they stop
          if (chars.length === 3 && idx === 0) { for (let k = 0; k < 20 + d; k++) items.push('\u00a0'); items.push(ch); }
          else for (let k = 0; k <= 20 + d; k++) items.push(String(k % 10));   // two full turns, then the digit
          frag.append(makeReel(ch, items));
        });
        node.replaceWith(frag);
      });
      [...fig.childNodes].forEach((n) => { if (n !== sr && n.nodeType === 1 && !n.classList.contains('kf-reel')) n.setAttribute('aria-hidden', 'true'); });
      fig.querySelectorAll('.kf-minus, small').forEach((n) => n.setAttribute('aria-hidden', 'true'));
      fig.prepend(sr);
    });
    let started = false;
    const spin = () => {
      if (started) return;
      started = true;
      // all reels start together, as the block starts to rise; they stop a little apart (left to right)
      requestAnimationFrame(() => {
        reels.forEach((r, i) => {
          r.strip.style.transitionDuration = (1.5 + i * 0.12).toFixed(2) + 's';
          r.strip.style.transform = 'translateY(' + (-r.steps * 0.9) + 'em)';
        });
      });
    };
    if (block.classList.contains('visible')) spin();
    else new MutationObserver((list, mo) => { if (block.classList.contains('visible')) { mo.disconnect(); spin(); } })
      .observe(block, { attributes: true, attributeFilter: ['class'] });
  },

  /* CTA 1 switch (#cta-ask): flips on once, the first time the card comes into view, and then stays as it is
     (pressing it turns it off and on, just for fun). Reduced motion: stays on. */
  initCtaSwitch() {
    const sw = document.querySelector('#cta-ask .hcta-switch');
    if (!sw) return;
    const set = (on) => sw.classList.toggle('is-on', on);
    sw.addEventListener('click', () => set(!sw.classList.contains('is-on')));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    set(false);
    // On when half the card is in view. The card is still fading in then (.reveal, 0.7s), so the flip waits until
    // it is mostly visible.
    const card = sw.closest('.hcta-band');
    let timer = 0, shownAt = 0, done = false;
    new MutationObserver(() => { if (card.classList.contains('visible') && !shownAt) shownAt = performance.now(); })
      .observe(card, { attributes: true, attributeFilter: ['class'] });
    sw.addEventListener('click', () => { done = true; clearTimeout(timer); });   // the reader got there first
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        clearTimeout(timer);
        if (done || e.intersectionRatio < 0.5) return;
        const wait = shownAt ? Math.max(0, 450 - (performance.now() - shownAt)) : 450;
        timer = setTimeout(() => { done = true; io.disconnect(); set(true); }, wait);
      });
    }, { threshold: [0, 0.5] });
    io.observe(card);
  },

  /* Chat Sequential Animation — reveal messages one by one */
  initChatAnimation() {
    const container = document.getElementById('chatMessages');
    if (!container) return;
    const messages = Array.from(container.querySelectorAll(':scope > div'));
    // Home window: the chat pane scrolls like a messenger. Each new message appears under the last one and the
    // pane follows it, so the earliest messages slide up out of view (the scrollbar brings them back).
    // The top edge fades only while something is scrolled above it.
    const pane = container.closest('.ai-pane-chat');
    const follow = () => {
      if (pane) pane.scrollTo({ top: pane.scrollHeight, behavior: 'smooth' });
    };
    if (pane) {
      const edge = () => pane.classList.toggle('ai-scrolled', pane.scrollTop > 2);
      pane.addEventListener('scroll', edge, { passive: true });
      edge();
    }
    const delays = pane ? [400, 1400, 3200, 4200] : [0, 800, 1800, 2600];   // home: Q1 rises in a moment after the window shows; a little longer to read Q1/A1
    let timers = [];
    const play = () => {
      // the pane scrolls only itself until the last answer has typed in and risen (600 typing + 400 rise)
      if (pane) {
        pane.classList.add('ai-playing');
        timers.push(setTimeout(() => pane.classList.remove('ai-playing'), delays[delays.length - 1] + 1100));
      }
      messages.forEach((msg, i) => {
        timers.push(setTimeout(() => {
          if (i === 1 || i === 3) {
            const dot = document.createElement('div');
            dot.className = 'flex justify-start chat-visible chat-typing';
            dot.innerHTML = '<div class="bg-surface-container-high/60 px-4 py-3 rounded-2xl rounded-bl-sm"><div class="typing-indicator"><span></span><span></span><span></span></div></div>';
            container.insertBefore(dot, msg);
            follow();
            timers.push(setTimeout(() => { dot.remove(); msg.classList.add('chat-visible'); follow(); }, 600));
          } else {
            msg.classList.add('chat-visible');
            follow();
          }
        }, delays[i]));
      });
    };
    // Home: the conversation starts over each time the window comes back into view (like At a Glance and
    // Brand Story), on the Chat tab. Elsewhere it plays once.
    const reset = () => {
      timers.forEach(clearTimeout);
      timers = [];
      container.querySelectorAll('.chat-typing').forEach((d) => d.remove());
      messages.forEach((m) => m.classList.remove('chat-visible'));
      pane.classList.remove('ai-playing');
      pane.scrollTop = 0;
    };
    const win = pane && pane.closest('#aiWindow');
    // Phones (2026-11-27): no playback. The whole conversation is there from the start, scrolled to the latest
    // message, so a reader only scrolls up to see the earlier ones.
    if (win && window.matchMedia('(max-width: 767px)').matches) {
      container.classList.add('chat-static');
      messages.forEach((m) => m.classList.add('chat-visible'));
      const toEnd = () => requestAnimationFrame(() => { pane.scrollTop = pane.scrollHeight; });
      toEnd();
      window.addEventListener('load', toEnd, { once: true });
      const chatTab = win.querySelector('[data-ai-tab="chat"]');
      if (chatTab) chatTab.addEventListener('click', toEnd);   // the pane loses its scroll position while hidden
      new IntersectionObserver((entries) => { if (entries[0].isIntersecting) toEnd(); }, { threshold: 0 }).observe(win);
      return;
    }
    if (win) {
      let inView = false;
      new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !inView) {
            inView = true;
            reset();
            const chatTab = win.querySelector('[data-ai-tab="chat"]');
            if (chatTab && !chatTab.classList.contains('ai-tab-active')) chatTab.click();
            play();
          } else if (!entry.isIntersecting) {
            inView = false;
          }
        });
      }, { threshold: 0.2 }).observe(win);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          play();
        }
      });
    }, { threshold: 0.2 });
    observer.observe(container);
  },

  /* Product screens — run only while visible and motion is enabled. */
  initHeroSlideshow() {
    const container = document.getElementById('heroSlideshow');
    if (!container) return;
    const slides = Array.from(container.querySelectorAll('img'));
    const dots = Array.from(document.querySelectorAll('.hero-dot'));
    const title = document.getElementById('heroWindowTitle');
    const titles = ['VegaFencer — Logic Editor', 'VegaFencer — Integrator', 'VegaFencer — Harness', 'VegaFencer — Variant Config', 'VegaFencer — AI Assistant'];
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let current = 0;
    let interval;
    let inViewport = false;
    const goTo = (index) => {
      current = (index + slides.length) % slides.length;
      container.style.transform = 'translateX(-' + (current * 100 / slides.length) + '%)';
      dots.forEach((dot, i) => {
        dot.classList.toggle('hero-dot-active', i === current);
        dot.classList.toggle('bg-primary-container', i === current);
        dot.classList.toggle('bg-outline-variant/40', i !== current);
        dot.setAttribute('aria-pressed', String(i === current));
      });
      title.textContent = titles[current];
    };
    const updatePlayback = () => {
      clearInterval(interval);
      if (inViewport && !document.hidden && !preference.matches && !document.body.classList.contains('engineering-motion-paused')) {
        interval = setInterval(() => goTo(current + 1), 5000);
      }
    };
    dots.forEach((dot, index) => dot.addEventListener('click', () => {
      goTo(index);
      updatePlayback();
    }));
    new IntersectionObserver(([entry]) => {
      inViewport = entry.isIntersecting;
      updatePlayback();
    }).observe(container);
    preference.addEventListener('change', updatePlayback);
    document.addEventListener('visibilitychange', updatePlayback);
    document.addEventListener('engineering-motion-change', updatePlayback);
  },

  /* Contact Form — Footer inquiry form */
  /* Home AI window, Agent tab: the request is shown, then each step runs ("… 중" with turning arrows and darkening
     dots) and turns into a checked result. Starts over every time the Agent tab is opened. */
  initAgentAnimation() {
    const pane = document.getElementById('aiPanelAgent');
    const steps = pane && pane.querySelectorAll('.ag-step');
    if (!steps || !steps.length || !pane.classList.contains('ai-pane-agent')) return;
    const tab = document.querySelector('#aiWindow [data-ai-tab="agent"]');
    const runFor = [1600, 1500, 1400, 1700];   // how long each step "works" before it is done
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timers = [];
    const follow = () => pane.scrollTo({ top: pane.scrollHeight, behavior: still.matches ? 'auto' : 'smooth' });
    const edge = () => pane.classList.toggle('ai-scrolled', pane.scrollTop > 2);
    pane.addEventListener('scroll', edge, { passive: true });
    const play = () => {
      timers.forEach(clearTimeout);
      timers = [];
      const ask = pane.querySelector('.ag-q');
      steps.forEach((st) => st.classList.remove('run', 'done'));
      ask.classList.remove('on');
      pane.scrollTop = 0;
      edge();
      pane.classList.remove('ai-playing');
      if (still.matches) { ask.classList.add('on'); steps.forEach((st) => st.classList.add('done')); return; }
      pane.classList.add('ai-playing');   // the pane scrolls only itself until the last step is done
      timers.push(setTimeout(() => ask.classList.add('on'), 300));   // the request rises in first, like a sent message
      let t = 1100;
      steps.forEach((st, i) => {
        timers.push(setTimeout(() => { st.classList.add('run'); follow(); }, t));
        t += runFor[i];
        timers.push(setTimeout(() => { st.classList.remove('run'); st.classList.add('done'); follow(); }, t));
        t += 200 + st.querySelectorAll('.ag-sub > span').length * 140 + 250;
      });
      timers.push(setTimeout(() => pane.classList.remove('ai-playing'), t));
    };
    if (tab) tab.addEventListener('click', play);
  },

  /* AI Chat / Agent tabs */
  initAiTabs() {
    const tabs = document.querySelectorAll('[data-ai-tab]');
    if (!tabs.length) return;
    const panels = {
      chat: document.getElementById('aiPanelChat'),
      agent: document.getElementById('aiPanelAgent'),
      shot: document.getElementById('aiPanelShot'),
    };
    const win = document.getElementById('aiWindow');   // home: one window with a sliding switch in its title bar
    const thumb = win && win.querySelector('.ai-seg-thumb');
    const moveThumb = () => {
      const active = thumb && win.querySelector('.ai-seg .ai-tab-active');
      if (!active) return;
      thumb.style.left = active.offsetLeft + 'px';
      thumb.style.width = active.offsetWidth + 'px';
    };
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const name = tab.dataset.aiTab;
        Object.keys(panels).forEach((key) => {
          if (panels[key]) panels[key].classList.toggle('hidden', key !== name);
        });
        tabs.forEach((t) => {
          const on = t.dataset.aiTab === name;
          t.classList.toggle('ai-tab-active', on);
          if (t.getAttribute('role') === 'tab') { t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; }
        });
        if (win) win.querySelectorAll('.ai-win-title').forEach((t) => { t.hidden = t.dataset.for !== name; });
        moveThumb();
      });
    });
    // Tab pattern keys: arrows move between tabs (and open them, as clicking does), Home/End jump to the ends.
    document.querySelectorAll('[role="tablist"]').forEach((list) => {
      list.addEventListener('keydown', (e) => {
        const own = Array.from(list.querySelectorAll('[role="tab"]'));
        const i = own.indexOf(document.activeElement);
        if (i < 0) return;
        const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: own.length - 1 }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        const t = own[(next + own.length) % own.length];
        t.focus();
        t.click();
      });
    });
    if (!win) return;
    // Wide screens: the window is 70px taller than the text beside it; narrower, it keeps its CSS height.
    const text = document.getElementById('aiText');
    const wide = window.matchMedia('(min-width: 1024px)');
    const size = () => {
      win.style.height = wide.matches && text ? (text.offsetHeight + 70) + 'px' : '';
      moveThumb();
    };
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(size);
      if (text) ro.observe(text);
      ro.observe(win.querySelector('.ai-seg'));   // labels change width when the language changes
    }
    wide.addEventListener('change', size);
    size();
    requestAnimationFrame(() => win.querySelector('.ai-seg').classList.add('ready'));   // no slide on first placement
  },

  /* Contact page — inquiry form with a type (purchase / support / partnership / other), in three steps: type -> contact ->
     message. Only the current step shows (CSS .ctf-step.is-current); "Next" checks that step's own fields first (and, on the
     contact step, that the address is a business one), because wireForm checks the whole form only at the end and could not
     point at a field in a hidden step. The step names at the top are buttons too: going back is free, going forward checks
     every step in between. Enter on an earlier step means "Next", never "Send". */
  initContactPage() {
    const form = document.getElementById('contactPageForm');
    if (!form) return;
    const steps = Array.from(form.querySelectorAll('.ctf-step'));
    if (steps.length) {
      const prog = Array.from(form.querySelectorAll('.ctf-prog li'));
      const stepError = document.getElementById('contactStepError');
      const emailHint = document.getElementById('ctfEmailHint');
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const text = (key, fallback) => { const t = i18n[savedLang()] || i18n.ko; return t[key] || fallback; };
      let cur = 0;
      const show = (n, moveFocus) => {
        cur = n;
        steps.forEach((s, k) => {
          const on = k === n;
          s.classList.toggle('is-current', on);
          s.inert = !on;
          s.setAttribute('aria-hidden', on ? 'false' : 'true');
        });
        prog.forEach((p, k) => {
          p.classList.toggle('is-done', k < n);
          p.classList.toggle('is-on', k === n);
          if (k === n) p.setAttribute('aria-current', 'step'); else p.removeAttribute('aria-current');
        });
        if (moveFocus) steps[n].querySelector('h3').focus({ preventScroll: calm });
      };
      const stepOk = (n) => {
        if (stepError) { stepError.classList.add('hidden'); stepError.style.display = ''; }
        if (emailHint) emailHint.classList.remove('hidden');
        for (const el of steps[n].querySelectorAll('input, select, textarea')) {
          if (!el.checkValidity()) { el.reportValidity(); return false; }
        }
        if (n === 1 && stepError && !isBusinessEmail(form.elements.email.value)) {
          stepError.textContent = text('cta_business_only', 'Please enter a business email.');
          stepError.classList.remove('hidden');
          stepError.style.display = 'block';
          if (emailHint) emailHint.classList.add('hidden');   // the red error says the same, in this place
          form.elements.email.focus();
          return false;
        }
        return true;
      };
      // Going back is always allowed. Going forward (Next, or a step name) checks each step on the way, the same way Next
      // does: a step with a missing or wrong required field stops the trip there, with its warning, and nothing after it is shown.
      const goTo = (n) => {
        if (n < 0 || n >= steps.length || n === cur) return;
        if (n < cur) { show(n, true); return; }
        while (cur < n) {
          if (!stepOk(cur)) return;
          show(cur + 1, true);
        }
      };
      const next = () => goTo(cur + 1);
      const prev = () => goTo(cur - 1);
      form.addEventListener('click', (e) => {
        const g = e.target.closest('[data-goto]');
        if (g) { goTo(Number(g.dataset.goto)); return; }
        const b = e.target.closest('[data-ctf]');
        if (!b) return;
        if (b.dataset.ctf === 'next') next(); else prev();
      });
      form.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' || cur >= steps.length - 1) return;
        const t = e.target;
        if (t.tagName === 'TEXTAREA' || t.tagName === 'BUTTON' || t.tagName === 'A') return;
        e.preventDefault();
        next();
      });
      // registered before wireForm's own submit handler: a submit that is not on the last step only moves on
      form.addEventListener('submit', (e) => {
        if (cur < steps.length - 1) { e.preventDefault(); e.stopImmediatePropagation(); next(); }
      });
      show(0, false);
    }
    wireForm(form, {
      success: document.getElementById('contactPageSuccess'),
      error: document.getElementById('contactPageError'),
      errorKey: 'contact_error',
      payload: (f) => {
        const chip = form.querySelector('input[name="type"]:checked');   // f is form.elements, which has no querySelector
        const label = chip && chip.closest('label') && chip.closest('label').querySelector('strong');
        const type = (label && label.textContent) || (chip && chip.value) || '-';
        return {
          type: type,
          name: f.name.value,
          company: f.company.value || '-',
          email: f.email.value,
          phone: f.phone.value || '-',
          message: f.message.value,
          _subject: 'VegaFencer Contact [' + type + '] from ' + f.name.value,
        };
      },
      done: () => { form.style.display = 'none'; const next = document.getElementById('ctaNext'); if (next) next.style.display = 'none'; },
    });
  },

  /* Footer contact form (every page except the contact page) */
  initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    const success = document.getElementById('contactSuccess');
    wireForm(form, {
      success: success,
      error: document.getElementById('contactError'),
      errorKey: 'contact_error',
      payload: (f) => ({
        name: f.name.value,
        company: f.company.value || '-',
        email: f.email.value,
        message: f.message.value,
        _subject: 'VegaFencer Contact from ' + f.name.value,
      }),
      // the thank-you line sits inside this form, so hide the fields rather than the whole form
      done: () => { Array.from(form.children).forEach((el) => { if (el !== success) el.style.display = 'none'; }); },
    });
  },
};

/* =============================================================
   Lightbox Functions
   ============================================================= */
function openLightbox(index) {
  Controller.previousFocus = document.activeElement;
  Controller.currentLightboxIndex = index;
  const lb = document.getElementById('lightbox');
  document.getElementById('lightboxImg').src = Model.gallery[index].img;
  document.getElementById('lightboxImg').alt = Model.gallery[index].caption;
  lb.style.display = 'flex';
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
  lb.querySelectorAll('button')[0].focus();
}

/* One image, no previous / next (key feature screens). Portrait phones: the image fills the height and the overlay
   scrolls sideways, starting from the middle. */
function openLightboxSrc(src, alt) {
  Controller.previousFocus = document.activeElement;
  const lb = document.getElementById('lightbox');
  const im = document.getElementById('lightboxImg');
  lb.classList.add('lb-single');
  im.src = src;
  im.alt = alt || '';
  lb.style.display = 'flex';
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
  const centre = () => { lb.scrollLeft = (lb.scrollWidth - lb.clientWidth) / 2; };
  if (im.complete) requestAnimationFrame(centre); else im.addEventListener('load', centre, { once: true });
  lb.querySelector('[data-lightbox="close"]').focus();
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  lb.classList.remove('active');
  setTimeout(() => { lb.style.display = 'none'; lb.classList.remove('lb-single'); lb.scrollLeft = 0; }, 300);
  document.body.style.overflow = '';
  if (Controller.previousFocus) Controller.previousFocus.focus();
}

function navigateLightbox(dir) {
  if (document.getElementById('lightbox').classList.contains('lb-single')) return;   // one image only
  const len = Model.gallery.length;
  Controller.currentLightboxIndex = (Controller.currentLightboxIndex + dir + len) % len;
  const item = Model.gallery[Controller.currentLightboxIndex];
  document.getElementById('lightboxImg').src = item.img;
  document.getElementById('lightboxImg').alt = item.caption;
}

/* =============================================================
   BOOTSTRAP
   ============================================================= */
document.addEventListener('DOMContentLoaded', () => Controller.init());
