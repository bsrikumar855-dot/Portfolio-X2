/* Portfolio behaviour: smooth scroll, scroll-driven page colour + nav theme,
   hero sequence, highlight-wipe text reveals, horizontal gallery, marquees, social cards, menu. */
(function () {
  'use strict';

  var doc = document, root = doc.documentElement, body = doc.body;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desk = window.matchMedia('(min-width: 992px)');

  if (!window.gsap || !window.ScrollTrigger) { body.classList.add('is-ready'); return; }
  gsap.registerPlugin(ScrollTrigger);

  var remPx = function () { return parseFloat(getComputedStyle(root).fontSize) || 16; };

  /* ------------------------------------------------------------------ viewport unit */
  var lastW = 0;
  function setVh() {
    root.style.setProperty('--vh', (window.innerHeight / 100) + 'px');
  }
  setVh();

  /* ------------------------------------------------------------------ smooth scroll */
  var lenis = null;
  var scrollVel = 0;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', function (e) { scrollVel = e.velocity || 0; ScrollTrigger.update(); onScroll(); });
  } else {
    window.addEventListener('scroll', function () { onScroll(); }, { passive: true });
  }
  function scrollToY(y, immediate) {
    if (lenis) lenis.scrollTo(y, { immediate: !!immediate, duration: 1.4 });
    else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
  }
  // in-page anchors: close the menu if it is open, then glide to the section
  $$('a[href^="#"]').forEach(function (a) {
    var href = a.getAttribute('href');
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (href === '#') return;
      var target = href === '#top' ? null : doc.getElementById(href.slice(1));
      closeMenu();
      scrollToY(target ? docTop(target) : 0);
    });
  });

  /* ------------------------------------------------------------------ page colour + nav theme */
  var DARK = [40, 44, 32], WHITE = [244, 244, 237];
  var bgEl = $('[data-bg]');
  var nav = $('[data-nav-wrap]');
  var heroTrack = $('.sticky-track.home-hero');
  var hSection = $('[data-horizontal-section]');
  var stops = [];
  var curLum = 0;
  var themeZones = [];
  var menuOpen = false;

  function docTop(el) { return el.getBoundingClientRect().top + window.pageYOffset; }

  function buildStops() {
    var vh = window.innerHeight;
    var hs = docTop(hSection), he = hs + hSection.offsetHeight;
    if (desk.matches) {
      stops = [[0, DARK], [hs, DARK], [he, WHITE]];
    } else {
      var ht = docTop(heroTrack);
      stops = [[0, WHITE], [ht + vh * 0.2, WHITE], [ht + vh * 0.85, DARK], [hs, DARK], [hs + (he - hs) * 0.7, DARK], [he, WHITE]];
    }
    themeZones = [
      [$('.is-otot-end'), 'light'],
      [$('.s-group.bg-black'), 'light'],
      [$('.s.is-resume-section'), 'dark'],
      [$('.s.is-home-collabs'), 'dark'],
      [$('.s.is-callout-socials'), 'dark'],
      [$('.s.is-footer'), 'dark'],
      [$('.footer-layout-clip'), 'light']
    ].filter(function (z) { return z[0]; });
  }

  function bgAt(y) {
    var c = WHITE;
    if (!stops.length) return c;
    if (y <= stops[0][0]) c = stops[0][1];
    else if (y >= stops[stops.length - 1][0]) c = stops[stops.length - 1][1];
    else {
      for (var i = 0; i < stops.length - 1; i++) {
        var a = stops[i], b = stops[i + 1];
        if (y >= a[0] && y <= b[0]) {
          var t = b[0] === a[0] ? 1 : (y - a[0]) / (b[0] - a[0]);
          c = [lerp(a[1][0], b[1][0], t), lerp(a[1][1], b[1][1], t), lerp(a[1][2], b[1][2], t)];
          break;
        }
      }
    }
    return c;
  }

  var lastTheme = '';
  function updateTheme(y) {
    var theme = curLum > 0.52 ? 'dark' : 'light';
    var probe = y + 40;
    for (var i = 0; i < themeZones.length; i++) {
      var r = themeZones[i][0].getBoundingClientRect();
      var top = r.top + window.pageYOffset;
      if (probe >= top && probe <= top + r.height) theme = themeZones[i][1];
    }
    if (menuOpen) theme = 'light';
    if (theme !== lastTheme) { lastTheme = theme; nav.setAttribute('data-nav-theme', theme); }
  }

  var lastTop = null;
  function onScroll() {
    if (!stops.length) return;
    checkReveals(); checkHL(); checkOnce();
    var y = lenis ? lenis.scroll : window.pageYOffset;
    var c = bgAt(y);
    var rgb = 'rgb(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ')';
    bgEl.style.backgroundColor = rgb;
    document.documentElement.style.setProperty('--bg-now', rgb);
    curLum = (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
    document.documentElement.style.setProperty('--bg-lum', curLum.toFixed(3));
    updateTheme(y);
    var atTop = y < 4;
    if (atTop !== lastTop) { lastTop = atTop; root.classList.toggle('lenis-top', atTop); }
    parallax();
  }

  /* ------------------------------------------------------------------ highlight wipe reveals */
  function splitWords(el) {
    var words = [];
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = doc.createDocumentFragment();
          n.nodeValue.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(doc.createTextNode(p)); return; }
            var s = doc.createElement('span'); s.className = 'w'; s.textContent = p;
            frag.appendChild(s); words.push(s);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR' && n.tagName !== 'SVG' && !n.classList.contains('w')) {
          walk(n);
        }
      });
    })(el);
    return words;
  }

  function splitChars(el) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          if (!n.nodeValue.trim() && !(n.parentNode.classList && n.parentNode.classList.contains('w'))) return;
          var frag = doc.createDocumentFragment();
          Array.from(n.nodeValue).forEach(function (ch) {
            var s = doc.createElement('span'); s.className = 'char'; s.style.setProperty('--i', i++);
            s.textContent = ch; frag.appendChild(s);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && !n.classList.contains('char') && n.tagName !== 'svg') {
          walk(n);
        }
      });
    })(el);
  }

  function parseHL(el) {
    var parts = (el.getAttribute('data-anim-high') || '').split(',').map(function (s) { return s.trim(); });
    return { dir: parts[0] === 'left' ? 'left' : 'right', color: parts[1] || 'lime', delay: parseFloat(parts[2] || 0) / 1000 };
  }

  var hlEls = $$('[data-anim-high]');
  hlEls.forEach(function (el) {
    el._words = splitWords(el);
    if (!reduce) { el.classList.add('hl-on'); }
    if (el.closest('[data-anim="text-hover"]') && /chars/.test(el.getAttribute('split-text') || '')) splitChars(el);
  });
  $$('[data-anim="text-hover"] [split-text*="chars"]').forEach(function (el) {
    if (!el._words) splitChars(el);
  });

  function lineBoxes(words) {
    var lines = [];
    words.forEach(function (w) {
      var r = w.getBoundingClientRect();
      if (!r.width) return;
      var cs = getComputedStyle(w);
      var lh = parseFloat(cs.lineHeight);
      if (!lh || isNaN(lh)) lh = parseFloat(cs.fontSize) * 1.15;
      var cy = (r.top + r.bottom) / 2;
      var L = null;
      for (var i = 0; i < lines.length; i++) if (Math.abs(lines[i].cy - cy) < Math.max(4, lines[i].h * 0.45)) { L = lines[i]; break; }
      if (!L) { L = { words: [], l: r.left, r: r.right, t: cy - lh / 2, b: cy + lh / 2, cy: cy, h: lh }; lines.push(L); }
      else { L.l = Math.min(L.l, r.left); L.r = Math.max(L.r, r.right); L.t = Math.min(L.t, cy - lh / 2); L.b = Math.max(L.b, cy + lh / 2); L.cy = (L.t + L.b) / 2; L.h = L.b - L.t; }
      L.words.push(w);
    });
    return lines;
  }

  function playHL(el) {
    if (el._played) return; el._played = true;
    var words = el._words;
    if (reduce || !words.length) { gsap.set(words, { opacity: 1 }); return; }
    var cfg = parseHL(el), base = el.getBoundingClientRect();
    if (!base.width) { gsap.set(words, { opacity: 1 }); return; }
    var lines = lineBoxes(words);
    var color = 'var(--color--' + cfg.color + ')';
    var tl = gsap.timeline({ delay: cfg.delay, onComplete: function () { bars.forEach(function (b) { b.remove(); }); el.classList.remove('hl-on'); } });
    var bars = [];
    var dur = 0.46, step = 0.1;
    var inOrigin = cfg.dir === 'right' ? '0% 50%' : '100% 50%';
    var outOrigin = cfg.dir === 'right' ? '100% 50%' : '0% 50%';
    lines.forEach(function (L, i) {
      var bar = doc.createElement('i'); bar.className = 'hl-bar';
      bar.style.left = (L.l - base.left) + 'px'; bar.style.top = (L.t - base.top) + 'px';
      bar.style.width = (L.r - L.l) + 'px'; bar.style.height = (L.b - L.t) + 'px';
      bar.style.backgroundColor = color; bar.style.transformOrigin = inOrigin;
      el.appendChild(bar); bars.push(bar);
      var at = i * step;
      tl.to(bar, { scaleX: 1, duration: dur, ease: 'power3.inOut' }, at)
        .set(L.words, { opacity: 1 }, at + dur)
        .set(bar, { transformOrigin: outOrigin }, at + dur)
        .to(bar, { scaleX: 0, duration: dur, ease: 'power3.inOut' }, at + dur);
    });
    if (!lines.length) gsap.set(words, { opacity: 1 });
  }

  // Position-based (not "enter" events): an element at or above the lower part of the screen plays its reveal;
  // one that was jumped clean past is simply shown. Nothing can stay hidden.
  var hlPending = [];
  function checkHL() {
    if (!hlPending.length) return;
    var vh = window.innerHeight;
    hlPending = hlPending.filter(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < 0 && (r.width || r.height)) { el._played = true; gsap.set(el._words, { opacity: 1 }); el.classList.remove('hl-on'); return false; }
      if (r.top < vh * 0.92) { playHL(el); return false; }
      return true;
    });
  }
  function initHighlights() { hlPending = hlEls.slice(); checkHL(); }

  // one-off animations (signatures etc.), same position-based rule; `instant` is true when the element was jumped past
  var oncePending = [];
  function onceInView(el, frac, fn) { if (el) oncePending.push({ el: el, frac: frac, fn: fn }); }
  function checkOnce() {
    if (!oncePending.length) return;
    var vh = window.innerHeight;
    oncePending = oncePending.filter(function (o) {
      var r = o.el.getBoundingClientRect();
      if (r.bottom < 0) { o.fn(true); return false; }
      if (r.top < vh * o.frac) { o.fn(false); return false; }
      return true;
    });
  }

  /* ------------------------------------------------------------------ signature (pen strokes + pen tip) */
  function makeSigDrawer(svg) {
    if (!svg) return null;
    var strokes = $$('.sig-brush', svg), pen = $('.sig-pen', svg), cum = [], total = 0;
    var lens = strokes.map(function (p) { var l = p.getTotalLength(); cum.push(total); total += l; return l; });
    strokes.forEach(function (p, i) { p.style.strokeDasharray = lens[i] + ' ' + (lens[i] + 4); p.style.strokeDashoffset = lens[i]; });
    return {
      set: function (t) {
        t = clamp(t, 0, 1);
        var d = t * total, tip = null;
        strokes.forEach(function (p, i) {
          var vis = clamp(d - cum[i], 0, lens[i]);
          p.style.strokeDashoffset = lens[i] - vis;
          if (vis > 0 && vis < lens[i]) tip = p.getPointAtLength(vis);
        });
        if (pen) {
          if (tip && t < 1) { pen.setAttribute('cx', tip.x); pen.setAttribute('cy', tip.y); pen.style.opacity = 1; }
          else pen.style.opacity = 0;
        }
      }
    };
  }

  /* ------------------------------------------------------------------ hero */
  function initHero() {
    if (!heroTrack) return;
    var sigDraw = makeSigDrawer($('.marquee-gl-rive-w .sig-svg', heroTrack));
    var top = $('.marquee-adv-top-w', heroTrack);
    var title = $$('.hero-title-w, .home-hero-tablet-hero-text', heroTrack);
    gsap.set(top, { opacity: 0, y: 24 });
    if (reduce) { if (sigDraw) sigDraw.set(1); gsap.set(top, { opacity: 1, y: 0 }); gsap.set(title, { opacity: 0 }); return; }
    var state = { p: 0 };
    var tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: heroTrack, start: 'top top', end: 'bottom bottom', scrub: 0.5 }
    });
    tl.to(title, { opacity: 0, y: -50, duration: 0.2 }, 0.02)
      .to(state, { p: 1, duration: 0.66, ease: 'power1.inOut', onUpdate: function () { if (sigDraw) sigDraw.set(state.p); } }, 0.12)
      .to(top, { opacity: 1, y: 0, duration: 0.2 }, 0.66);
  }

  function intro() {
    body.classList.add('is-ready');
    var wm = $('.hero-wordmark'), eb = $('.hero-title-eyebrow');
    if (!reduce) {
      if (wm) gsap.from(wm, { yPercent: 40, opacity: 0, duration: 1.3, ease: 'expo.out', delay: 0.15 });
      if (eb) gsap.from(eb, { opacity: 0, y: 14, duration: 1, ease: 'power3.out', delay: 0.5 });
      var mob = $$('.home-hero-tablet-hero-text > *');
      if (mob.length) gsap.from(mob, { opacity: 0, y: 24, duration: 1.1, ease: 'expo.out', delay: 0.2, stagger: 0.12 });
    }
    var nr = $('.home-hero-next-race-w');
    if (nr) setTimeout(function () { nr.classList.remove('hidden'); }, reduce ? 0 : 650);
  }

  /* ------------------------------------------------------------------ horizontal gallery */
  var hTrack = hSection && $('.horizontal-track', hSection);
  var hSpacer = hSection && $('.horizontal-pin-spacer', hSection);
  var hImgs = hSection ? $$('.image.is-horizontal-scroll', hSection) : [];
  var hTween = null;

  function hDist() { return Math.max(0, hTrack.scrollWidth - window.innerWidth); }
  function sizeHorizontal() {
    if (!hSpacer) return;
    hSpacer.style.height = desk.matches ? hDist() + 'px' : '';
  }
  function initHorizontal() {
    if (!hSection) return;
    ScrollTrigger.matchMedia({
      '(min-width: 992px)': function () {
        sizeHorizontal();
        hTween = gsap.to(hTrack, {
          x: function () { return -hDist(); }, ease: 'none',
          scrollTrigger: {
            trigger: hSpacer, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true,
            onRefreshInit: sizeHorizontal
          }
        });
        return function () { gsap.set(hTrack, { clearProps: 'transform' }); hSpacer.style.height = ''; };
      }
    });
  }

  /* ------------------------------------------------------------------ parallax helpers */
  var exeImgs = $$('.image.is-exe-scroll');
  var ototImg = $('.image.is-otot-home-end');
  var ototWrap = ototImg && ototImg.parentElement;
  function parallax() {
    var vw = window.innerWidth, vh = window.innerHeight, rem = remPx();
    if (desk.matches && hSection) {
      var hr = hSection.getBoundingClientRect();
      if (hr.top < vh && hr.bottom > 0) {
        hImgs.forEach(function (img) {
          var r = img.parentElement.getBoundingClientRect();
          if (r.right < -80 || r.left > vw + 80) return;
          var p = clamp((vw - r.left) / (vw + r.width), 0, 1);
          img.style.transform = 'translate3d(' + (rem * 4 * p).toFixed(1) + 'px,0,0)';
        });
      }
    }
    exeImgs.forEach(function (img) {
      var r = img.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      var p = clamp((vh - r.top) / (vh + r.height), 0, 1);
      img.style.transform = 'translate3d(0,' + (-rem * 4 * p).toFixed(1) + 'px,0)';
    });
    if (ototWrap) {
      var o = ototWrap.getBoundingClientRect();
      if (o.top < vh && o.bottom > 0) {
        var q = clamp((vh - o.top) / (vh + o.height) * 1.25, 0, 1);
        ototImg.style.transform = 'translate3d(0,' + (-(ototImg.offsetHeight - o.height) * q).toFixed(1) + 'px,0)';
      }
    }
  }


  /* ------------------------------------------------------------------ jump-safe reveals */
  // JS hides these elements and reveals each one as soon as its top edge is at or above the lower part of the
  // screen. Checking position on every scroll (instead of "entering" events) means a jump that skips straight
  // past a section still reveals it.
  var rvPending = [];
  function checkReveals() {
    if (!rvPending.length) return;
    var limit = window.innerHeight * 0.94;
    rvPending = rvPending.filter(function (el) {
      if (el.getBoundingClientRect().top < limit) {
        el.classList.add('in');
        setTimeout(function () { el.style.setProperty('--d', '0s'); }, 1700);
        return false;
      }
      return true;
    });
  }
  function revealOnView(els, step, cols) {
    if (reduce || !els.length) return;
    els.forEach(function (el, i) {
      el.classList.add('rv');
      el.style.setProperty('--d', ((cols ? i % cols : 0) * step).toFixed(2) + 's');
      rvPending.push(el);
    });
    checkReveals();
  }

  function initProof() {
    if (!$('.proof')) return;
    revealOnView($$('.proof-card'), 0.12, 4);
    revealOnView($$('.proof-col, .skill-group, .proof-foot, .proof-note'), 0, 0);
  }


  /* ------------------------------------------------------------------ helmets grid */
  function initHelmets() {
    var grid = $('[data-helmet-grid]');
    if (!grid || reduce) return;
    var outer = Array.prototype.slice.call(grid.children);
    revealOnView(outer.map(function (o) { return o.querySelector('.helmet-grid-item-w'); }).filter(Boolean), 0.08, 4);
    ScrollTrigger.matchMedia({
      '(min-width: 992px)': function () {
        var even = outer.filter(function (_, i) { return i % 4 === 1 || i % 4 === 3; });
        gsap.fromTo(even, { y: function () { return remPx() * 20; } }, {
          y: 0, ease: 'none',
          scrollTrigger: { trigger: grid, start: 'top bottom', end: 'bottom 15%', scrub: true, invalidateOnRefresh: true }
        });
        return function () { gsap.set(even, { clearProps: 'transform' }); };
      }
    });
  }

  /* ------------------------------------------------------------------ signature + collabs script */
  function initScripts() {
    var footDraw = makeSigDrawer($('.footer-rive-w .sig-svg'));
    var collab = $('.home-collab-rive .collabs-svg');
    if (reduce) { if (collab) gsap.set(collab, { '--p': 1 }); if (footDraw) footDraw.set(1); return; }
    onceInView(collab, 0.8, function (instant) {
      if (instant) gsap.set(collab, { '--p': 1 });
      else gsap.to(collab, { '--p': 1, duration: 2.2, ease: 'power2.inOut' });
    });
    if (footDraw) {
      var fs = { p: 0 };
      onceInView($('.footer-statement-w'), 0.85, function (instant) {
        if (instant) { footDraw.set(1); return; }
        gsap.to(fs, { p: 1, duration: 3.2, ease: 'power1.inOut', delay: 0.2, onUpdate: function () { footDraw.set(fs.p); } });
      });
    }
  }

  /* ------------------------------------------------------------------ social cards */
  function initCards() {
    var wrap = $('.callout-socials-card-layout');
    if (!wrap) return;
    var cards = $$('.callout-socials-card-w', wrap);
    var n = cards.length, mid = (n - 1) / 2;
    cards.forEach(function (c, i) { c.style.zIndex = String(n - Math.round(Math.abs(i - mid)) + (i === mid ? 1 : 0)); });
    if (reduce) return;
    function target(i) {
      var rem = remPx(), cw = cards[0].offsetWidth / rem;
      var step = Math.min(11.1, ((window.innerWidth / rem) - cw) / (n - 1) * 0.95);
      var d = i - mid;
      return { x: d * step * rem, y: d * d * 1.07 * rem, rotation: d * 7.3, scale: 1 };
    }
    cards.forEach(function (c, i) {
      gsap.fromTo(c,
        { x: 0, y: remPx() * 3, rotation: 0, scale: 0.86, opacity: 0.0 },
        { x: function () { return target(i).x; }, y: function () { return target(i).y; }, rotation: function () { return target(i).rotation; },
          scale: 1, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: wrap, start: 'top 88%', end: 'top 38%', scrub: 0.6, invalidateOnRefresh: true } });
    });
    // gentle hover lift
    cards.forEach(function (c, i) {
      c.addEventListener('mouseenter', function () { gsap.to(c, { yPercent: -3, duration: 0.5, ease: 'power3.out', overwrite: 'auto' }); });
      c.addEventListener('mouseleave', function () { gsap.to(c, { yPercent: 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' }); });
    });
  }

  /* ------------------------------------------------------------------ marquees */
  var marquees = [];
  function initMarquees() {
    $$('[data-marquee-scroll-target]').forEach(function (scroll) {
      var host = scroll.parentElement;
      var coll = scroll.querySelector('[data-marquee-collection-target]');
      if (!coll) return;
      var m = {
        host: host, scroll: scroll, coll: coll,
        dir: host.getAttribute('data-marquee-direction') === 'right' ? 1 : -1,
        cycle: parseFloat(host.getAttribute('data-marquee-speed')) || 30,
        boost: parseFloat(host.getAttribute('data-marquee-scroll-speed')) || 5,
        x: 0, w: 0, clones: []
      };
      marquees.push(m);
    });
    sizeMarquees();
  }
  function sizeMarquees() {
    marquees.forEach(function (m) {
      m.clones.forEach(function (c) { c.remove(); }); m.clones = [];
      m.w = m.coll.getBoundingClientRect().width;
      if (!m.w) return;
      var need = Math.ceil((window.innerWidth * 1.2) / m.w) + 1;
      for (var i = 0; i < need; i++) {
        var c = m.coll.cloneNode(true); c.setAttribute('aria-hidden', 'true');
        m.scroll.appendChild(c); m.clones.push(c);
      }
    });
  }
  var lastT = 0;
  function tickMarquees(time) {
    var dt = Math.min(0.05, (time - lastT) || 0.016); lastT = time;
    marquees.forEach(function (m) {
      if (!m.w) return;
      var r = m.host.getBoundingClientRect();
      if (r.bottom < -50 || r.top > window.innerHeight + 50) return;
      var v = m.w / m.cycle;
      var boost = 1 + Math.min(Math.abs(scrollVel), 40) * 0.03 * m.boost / 5;
      m.x += m.dir * v * dt * boost * (reduce ? 0.35 : 1);
      var wrap = ((m.x % m.w) + m.w) % m.w;
      var tx = m.dir === 1 ? wrap - m.w : -wrap;
      m.scroll.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,0,0)';
    });
  }

  /* ------------------------------------------------------------------ menu */
  var menu = $('[data-nav-m]');
  var ham = $('[data-nav-ham]');
  var menuTl = null;
  function openMenu() {
    if (menuOpen || !menu) return;
    menuOpen = true;
    menu.classList.add('is-open'); menu.setAttribute('aria-hidden', 'false');
    ham.setAttribute('aria-expanded', 'true'); ham.setAttribute('aria-label', 'Close menu');
    body.classList.add('menu-open');
    if (lenis) lenis.stop();
    updateTheme(lenis ? lenis.scroll : window.pageYOffset);
    if (menuTl) menuTl.kill();
    var links = $$('.nav-menu-link-w', menu), imgs = $$('.nav-menu-img-w', menu), side = $$('.nav-helmet-rive-w, .nav-menu-social-w > *', menu);
    menuTl = gsap.timeline();
    menuTl.fromTo(menu, { clipPath: 'ellipse(120% 0% at 50% 20%)' }, { clipPath: 'ellipse(120% 100% at 50% 20%)', duration: reduce ? 0.01 : 0.9, ease: 'power3.inOut' }, 0);
    if (!reduce) {
      menuTl.from(links, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.07 }, 0.35)
        .from(imgs, { yPercent: 18, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }, 0.3)
        .from(side, { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out', stagger: 0.06 }, 0.6);
    }
  }
  function closeMenu() {
    if (!menuOpen || !menu) return;
    menuOpen = false;
    ham.setAttribute('aria-expanded', 'false'); ham.setAttribute('aria-label', 'Open menu');
    body.classList.remove('menu-open');
    if (menuTl) menuTl.kill();
    menuTl = gsap.to(menu, {
      clipPath: 'ellipse(120% 0% at 50% 20%)', duration: reduce ? 0.01 : 0.7, ease: 'power3.inOut',
      onComplete: function () { menu.classList.remove('is-open'); menu.setAttribute('aria-hidden', 'true'); gsap.set($$('.nav-menu-link-w, .nav-menu-img-w, .nav-helmet-rive-w, .nav-menu-social-w > *', menu), { clearProps: 'all' }); }
    });
    if (lenis) lenis.start();
    updateTheme(lenis ? lenis.scroll : window.pageYOffset);
  }
  if (ham) ham.addEventListener('click', function () { menuOpen ? closeMenu() : openMenu(); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  $$('.nav-menu-link-w', menu || doc).forEach(function (a, i) {
    var img = $$('.nav-menu-img-w', menu)[i % Math.max(1, $$('.nav-menu-img-w', menu).length)];
    a.addEventListener('mouseenter', function () { if (img) img.classList.add('is-hot'); });
    a.addEventListener('mouseleave', function () { if (img) img.classList.remove('is-hot'); });
    a.addEventListener('click', function () { if (a.getAttribute('href') === '#top') closeMenu(); });
  });

  /* ------------------------------------------------------------------ boot */
  function refreshAll() {
    sizeHorizontal(); buildStops(); sizeMarquees();
    ScrollTrigger.refresh(); onScroll();
  }

  var resizeT;
  window.addEventListener('resize', function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () {
      if (window.innerWidth !== lastW) { lastW = window.innerWidth; setVh(); refreshAll(); }
      else setVh();
    }, 180);
  });

  /* masked name: the photo inside the letters follows the pointer (desktop) */
  function initMaskedName() {
    var targets = $$('.hero-wordmark, .wm-dark');
    if (!targets.length || reduce) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    function frame() {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      targets.forEach(function (t) { t.style.setProperty('--mx', cx.toFixed(2)); t.style.setProperty('--my', cy.toFixed(2)); });
      raf = (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.02) ? requestAnimationFrame(frame) : 0;
    }
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      tx = (e.clientX / window.innerWidth - 0.5) * 36; ty = (e.clientY / window.innerHeight - 0.5) * 26;
      if (!raf) raf = requestAnimationFrame(frame);
    }, { passive: true });
  }

  function boot() {
    lastW = window.innerWidth;
    initMaskedName();
    initHero(); initHorizontal(); initProof(); initHelmets(); initScripts(); initCards(); initMarquees(); initHighlights();
    gsap.ticker.add(function (t) { tickMarquees(t); });
    buildStops(); onScroll();
    setInterval(function () { checkReveals(); checkHL(); checkOnce(); }, 600);
    ScrollTrigger.addEventListener('refresh', function () { buildStops(); onScroll(); });
    ScrollTrigger.refresh();
    intro();
    // late layout shifts (images, fonts)
    window.addEventListener('load', function () { setTimeout(refreshAll, 120); });
  }

  var fontsReady = (doc.fonts && doc.fonts.ready) ? doc.fonts.ready : Promise.resolve();
  var started = false;
  function go() { if (started) return; started = true; boot(); }
  fontsReady.then(go);
  setTimeout(go, 1500);
})();
