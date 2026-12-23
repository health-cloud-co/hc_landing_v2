/* Health Cloud site behaviors: header, hero slider, section nav, tabs, inquiry modal, news, motion. */
(function () {
  'use strict';

  // Pages under en/ set <html lang="en"> and load the *.en.js data files
  var LANG = document.documentElement.lang === 'en' ? 'en' : 'ko';
  var BASE = LANG === 'en' ? '../' : '';

  var I18N = {
    ko: {
      image: function (k) { return k + '번 이미지'; },
      ipSub: function (c) {
        return [['patent', '특허'], ['pending', '출원'], ['trademark', '상표'], ['copyright', '저작권'], ['paper', '논문']]
          .filter(function (k) { return c[k[0]]; }).map(function (k) { return k[1] + ' ' + c[k[0]]; }).join(' · ');
      },
      more: '더보기', less: '접기',
      cats: ['전체', '과제수주', 'IP', '협력', '전시회', '인증', '제품', '언론보도'],
      total: function (n) { return '총 <b>' + n + '</b>건'; },
      empty: '등록된 소식이 없습니다.', prevPage: '이전 페이지', nextPage: '다음 페이지', none: '없음', source: '관련 기사 보기',
      newsTitle: '최신 활동 | Health Cloud',
      required: '필수 항목을 확인해 주세요.',
      sendFail: '전송에 실패했습니다. 잠시 후 다시 시도하거나 이메일로 문의해 주세요.',
      m: {
        title: '문의하기', close: '닫기', intro: '남겨주신 내용을 확인한 뒤 담당자가 연락드립니다.',
        company: '회사명', companyPh: '회사 또는 기관명', name: '담당자', namePh: '이름',
        phone: '연락처', phonePh: '010-0000-0000', email: '이메일',
        message: '문의 내용', messagePh: '도입 목적, 예상 규모, 일정 등을 자유롭게 적어주세요.',
        consent: '개인정보 수집 · 이용에 동의합니다.', privMore: '자세히 보기',
        privItems: '수집 항목', privItemsV: '회사명, 담당자명, 연락처, 이메일, 문의 내용',
        privPurpose: '수집 목적', privPurposeV: '도입 문의 확인 및 상담, 회신',
        privKeep: '보유 기간', privKeepV: '문의 처리 완료 후 1년간 보관 후 파기',
        privNote: '동의를 거부할 수 있으며, 거부 시 문의 접수가 제한됩니다.',
        submit: '문의 보내기', doneTitle: '문의가 접수되었습니다', doneText: '영업일 기준 2일 이내에 입력하신 연락처로 연락드리겠습니다.', ok: '확인'
      }
    },
    en: {
      image: function (k) { return 'Image ' + k; },
      ipSub: function (c) {
        return [['patent', 'patent', 'patents'], ['pending', 'filed', 'filed'], ['trademark', 'trademark', 'trademarks'], ['copyright', 'copyright', 'copyrights'], ['paper', 'paper', 'papers']]
          .filter(function (k) { return c[k[0]]; }).map(function (k) { return c[k[0]] + ' ' + (c[k[0]] === 1 ? k[1] : k[2]); }).join(' · ');
      },
      more: 'Show more', less: 'Show less',
      cats: ['All', 'Grants', 'IP', 'Partnerships', 'Exhibitions', 'Certification', 'Products', 'Press'],
      total: function (n) { return '<b>' + n + '</b> ' + (n === 1 ? 'post' : 'posts'); },
      empty: 'No posts yet.', prevPage: 'Previous page', nextPage: 'Next page', none: 'None', source: 'Read the article',
      newsTitle: 'News | Health Cloud',
      required: 'Please check the required fields.',
      sendFail: 'Sending failed. Please try again later or contact us by email.',
      m: {
        title: 'Contact us', close: 'Close', intro: 'We will review your message and get back to you.',
        company: 'Company', companyPh: 'Company or organization', name: 'Name', namePh: 'Your name',
        phone: 'Phone', phonePh: '+82 10-0000-0000', email: 'Email',
        message: 'Message', messagePh: 'Tell us about your goals, expected scale and timeline.',
        consent: 'I agree to the collection and use of my personal information.', privMore: 'Details',
        privItems: 'Collected', privItemsV: 'Company, name, phone, email and message',
        privPurpose: 'Purpose', privPurposeV: 'To review, consult on and reply to your inquiry',
        privKeep: 'Retention', privKeepV: 'Kept for one year after the inquiry is closed, then deleted',
        privNote: 'You may decline, but we cannot accept the inquiry without consent.',
        submit: 'Send', doneTitle: 'Thank you for your inquiry', doneText: 'We will contact you within two business days.', ok: 'OK'
      }
    }
  };
  var T = I18N[LANG];

  var CONFIG = {
    // Web3Forms 접근 키(https://web3forms.com 에서 발급). 넣으면 폼 내용이 등록한 메일로 전송됩니다.
    web3formsKey: '05bf3675-2a0f-4690-b8cf-8819bf4d9d98',
    // 직접 운영하는 수신 서버가 있을 때만 사용 (JSON POST). web3formsKey가 있으면 그쪽이 우선합니다.
    inquiryEndpoint: '',
    // 둘 다 비어 있으면 메일 클라이언트(mailto)로 대체합니다.
    inquiryEmail: 'teo.lim@h-cloud.co.kr'
  };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ---------- Header ---------- */
  function initHeader() {
    var toggle = $('[data-nav-toggle]');
    var nav = $('[data-nav]');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.classList.toggle('open', open);
      });
      $$('a', nav).forEach(function (a) {
        a.addEventListener('click', function () {
          nav.classList.remove('open');
          toggle.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
    $$('[data-drop]').forEach(function (drop) {
      var btn = $('button', drop);
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = drop.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      drop.addEventListener('mouseleave', function () { if (window.innerWidth > 860) drop.classList.remove('open'); });
    });
    document.addEventListener('click', function (e) {
      $$('[data-drop].open').forEach(function (d) { if (!d.contains(e.target)) d.classList.remove('open'); });
    });
  }

  /* ---------- Home hero: a field of nailfold-capillary loops behind the copy. Blood cells flow through
     every loop; a light band sweeps across, lights the loops it passes and brackets a few as "measured". ---------- */
  (function () {
    var cv = $('[data-hero-canvas]'); if (!cv || !cv.getContext) return;
    var hero = cv.parentNode, ctx = cv.getContext('2d');
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var base = document.createElement('canvas'), bctx = base.getContext('2d');
    var W = 0, H = 0, DPR = 1, loops = [], seed = 1, CYCLE = 9000, BAND = 180;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    // One hairpin loop: arterial limb up, rounded apex, wider venous limb down; gently wavy and tilted.
    function makeLoop(x, y, w, h, tilt) {
      var pts = [], N = 40, ph = rnd() * 6.28, amp = 1 + rnd() * 2.2, cos = Math.cos(tilt), sin = Math.sin(tilt);
      for (var i = 0; i <= N; i++) {
        var s = i / N, px, py;
        if (s < 0.44) { py = -h * (s / 0.44); px = -w * 0.42; }
        else if (s > 0.56) { py = -h * (1 - (s - 0.56) / 0.44); px = w * 0.58; }
        else { var a = Math.PI * (1 - (s - 0.44) / 0.12); px = w * 0.08 + w * 0.5 * Math.cos(a); py = -h - w * 0.5 * Math.sin(a); }
        px += Math.sin(py * 0.06 + ph) * amp;
        pts.push([x + px * cos - py * sin, y + px * sin + py * cos]);
      }
      return { x: x, pts: pts, lw: 1.2 + w * 0.07, ph: rnd(), sp: 0.00005 + rnd() * 0.00006, mark: rnd() < 0.12,
               x0: x - w - h * Math.abs(sin) - 4, x1: x + w + h * Math.abs(sin) + 4, y0: y - h - w * 0.6 - 4, y1: y + 6 };
    }
    function path(c, l) { c.beginPath(); c.moveTo(l.pts[0][0], l.pts[0][1]); for (var i = 1; i < l.pts.length; i++) c.lineTo(l.pts[i][0], l.pts[i][1]); }
    function build() {
      DPR = Math.min(2, window.devicePixelRatio || 1); W = hero.clientWidth; H = hero.clientHeight;
      cv.width = base.width = Math.round(W * DPR); cv.height = base.height = Math.round(H * DPR);
      var small = W < 700, rowGap = small ? 104 : 128, colGap = small ? 24 : 30;
      seed = 7; loops = [];
      for (var y = rowGap * 0.8; y < H + rowGap * 0.6; y += rowGap) {
        for (var x = -colGap + rnd() * colGap; x < W + colGap; x += colGap * (0.7 + rnd() * 0.6)) {
          loops.push(makeLoop(x, y + (rnd() - 0.5) * 18, 10 + rnd() * 9, rowGap * (small ? 0.36 : 0.4) * (0.6 + rnd() * 0.55), (rnd() - 0.5) * 0.4));
        }
      }
      bctx.setTransform(DPR, 0, 0, DPR, 0, 0); bctx.clearRect(0, 0, W, H);
      bctx.lineCap = bctx.lineJoin = 'round'; bctx.strokeStyle = 'rgba(236,118,104,.13)';
      loops.forEach(function (l) { bctx.lineWidth = l.lw; path(bctx, l); bctx.stroke(); });
    }
    function at(l, t) { var f = t * (l.pts.length - 1), i = Math.floor(f), k = f - i, a = l.pts[i], b = l.pts[Math.min(i + 1, l.pts.length - 1)]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
    function draw(now) {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(base, 0, 0);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.lineCap = ctx.lineJoin = 'round';
      var sx = -BAND + ((now % CYCLE) / CYCLE) * (W + BAND * 3);
      // Light band trailing the scan line
      var g = ctx.createLinearGradient(sx - BAND, 0, sx, 0);
      g.addColorStop(0, 'rgba(20,137,203,0)'); g.addColorStop(1, 'rgba(20,137,203,.09)');
      ctx.fillStyle = g; ctx.fillRect(sx - BAND, 0, BAND, H);
      ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(sx - 0.5, 0, 1, H);
      for (var i = 0; i < loops.length; i++) {
        var l = loops[i], d = sx - l.x, lit = d > 0 && d < BAND ? 1 - d / BAND : 0;
        if (lit > 0) { ctx.strokeStyle = 'rgba(64,170,230,' + (0.55 * lit).toFixed(3) + ')'; ctx.lineWidth = l.lw + 0.4; path(ctx, l); ctx.stroke(); }
        // Measured loops: yellow corner brackets that fade as the band moves on
        if (l.mark && d > 0 && d < 520) {
          var a = d < 40 ? d / 40 : 1 - (d - 40) / 480, m = 6;
          ctx.strokeStyle = 'rgba(255,204,4,' + (0.75 * a).toFixed(3) + ')'; ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(l.x0, l.y0 + m); ctx.lineTo(l.x0, l.y0); ctx.lineTo(l.x0 + m, l.y0);
          ctx.moveTo(l.x1 - m, l.y0); ctx.lineTo(l.x1, l.y0); ctx.lineTo(l.x1, l.y0 + m);
          ctx.moveTo(l.x0, l.y1 - m); ctx.lineTo(l.x0, l.y1); ctx.lineTo(l.x0 + m, l.y1);
          ctx.moveTo(l.x1 - m, l.y1); ctx.lineTo(l.x1, l.y1); ctx.lineTo(l.x1, l.y1 - m);
          ctx.stroke();
        }
        // Blood cells: two per loop, up the arterial limb and down the venous one
        ctx.fillStyle = 'rgba(255,96,72,' + (0.5 + 0.45 * lit).toFixed(3) + ')';
        for (var k = 0; k < 2; k++) {
          var p = at(l, (l.ph + k * 0.5 + now * l.sp) % 1);
          ctx.fillRect(p[0] - 1.2, p[1] - 1.2, 2.4, 2.4);
        }
      }
    }
    var raf = 0, visible = true;
    function loop(now) { draw(now); raf = requestAnimationFrame(loop); }
    function play() { if (!raf && !reduced && visible && !document.hidden) raf = requestAnimationFrame(loop); }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    build(); draw(reduced ? CYCLE * 0.45 : 0);
    var lastW = W, rt = 0;
    function onResize() {
      clearTimeout(rt);
      rt = setTimeout(function () {
        // Mobile address bars change the height while scrolling: rebuild only on a real size change
        if (hero.clientWidth === lastW && Math.abs(hero.clientHeight - H) < 120) return;
        lastW = hero.clientWidth; build(); draw(reduced ? CYCLE * 0.45 : performance.now());
      }, 150);
    }
    if ('ResizeObserver' in window) new ResizeObserver(onResize).observe(hero);
    else window.addEventListener('resize', onResize);
    if (reduced) return;
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : play(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; visible ? play() : stop(); }).observe(hero);
    } else play();
  })();

  /* ---------- Footer: back to top ---------- */
  $$('[data-to-top]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var smooth = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    });
  });

  /* ---------- Hero slider ---------- */
  function initSliders() {
    $$('[data-slider]').forEach(function (root) {
      var slides = $$('.slide', root);
      // One ghost frame behind the photo when more slides are waiting; none for a single image
      if (slides.length < 2) {
        // One image: keep the control row for the shared hero rhythm, but the arrows do nothing and look it
        $$('.ghost', root).forEach(function (g) { g.parentNode.removeChild(g); });
        $$('[data-prev], [data-next]', root).forEach(function (b) { b.disabled = true; });
        var one = $('.slider-counter, [data-counter]', root); if (one) one.textContent = '01 / 01';
        return;
      }
      var dotsWrap = $('.slider-dots', root);
      var counter = $('.slider-counter, [data-counter]', root);
      // Product cards (data-slider="manual") only move on click; the hero keeps its 5s auto-advance
      var auto = root.getAttribute('data-slider') !== 'manual';
      var i = 0, timer = null, paused = false;
      var dots = !dotsWrap ? [] : slides.map(function (_, k) {
        var b = document.createElement('button');
        b.type = 'button'; b.setAttribute('aria-label', T.image(k + 1));
        b.addEventListener('click', function () { go(k); });
        dotsWrap.insertBefore(b, counter);
        return b;
      });
      function pad(n) { return String(n).padStart(2, '0'); }
      function go(n) {
        i = (n + slides.length) % slides.length;
        slides.forEach(function (s, k) { s.classList.toggle('active', k === i); });
        dots.forEach(function (d, k) { d.classList.toggle('active', k === i); });
        if (counter) counter.textContent = pad(i + 1) + ' / ' + pad(slides.length);
      }
      function start() { stop(); if (auto) timer = setInterval(function () { if (!paused) go(i + 1); }, 5000); }
      function stop() { if (timer) clearInterval(timer); timer = null; }
      $('[data-prev]', root).addEventListener('click', function () { go(i - 1); start(); });
      $('[data-next]', root).addEventListener('click', function () { go(i + 1); start(); });
      root.addEventListener('mouseenter', function () { paused = true; });
      root.addEventListener('mouseleave', function () { paused = false; });
      go(0); start();
    });
  }

  /* ---------- Section nav (solution pages) ---------- */
  function initSubnav() {
    var nav = $('[data-subnav]');
    if (!nav) return;
    var links = $$('a', nav);
    var ids = links.map(function (a) { return a.getAttribute('href').slice(1); });
    function update() {
      var line = window.innerHeight * 0.35, cur = 0;
      ids.forEach(function (id, k) {
        var el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = k;
      });
      var doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) cur = ids.length - 1;
      links.forEach(function (a, k) { a.classList.toggle('active', k === cur); });
    }
    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        var el = document.getElementById(a.getAttribute('href').slice(1));
        if (!el) return;
        e.preventDefault();
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' });
      });
    });
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------- 3-in-1 modes (beauty) ---------- */
  function initModes() {
    $$('[data-modes]').forEach(initModeRoot);
  }
  function initModeRoot(root) { initModeSlides(root); }

  /* 3-in-1 slides: horizontal snap track, per-slide phone with auto-advancing shots */
  function initModeSlides(root) {
    var btns = $$('.seg-tabs button', root), ind = $('[data-seg-ind]', root);
    var track = $('[data-mode-track]', root), slides = $$('.mode-slide', root);
    var navPrev = $('[data-modes-prev]', root), navNext = $('[data-modes-next]', root), navIdx = $('[data-modes-idx]', root);
    var items = $$('.item-grid .item', root);
    var mq = window.matchMedia('(max-width: 759px)');
    var n = slides.length, tab = 0, prog = 0, hover = false, touching = false;
    var md = null, moved = false, progTimer = null, programmatic = false;
    var S = slides.map(function (sl) {
      var shots = $$('.mode-shot', sl), segs = $('[data-mode-segs]', sl), sb = $('[data-mode-sb]', sl);
      if (segs) { segs.innerHTML = shots.map(function () { return '<button type="button"><span><i></i></span></button>'; }).join(''); segs.hidden = shots.length < 2; }
      return { el: sl, shots: shots, segs: segs ? $$('button', segs) : [], sb: sb, idx: 0 };
    });

    function slideW() { var c = slides[0]; return c ? c.getBoundingClientRect().width + 12 : 0; }
    function setInd(pos, animate) {
      if (!ind || !n) return;
      ind.style.transition = animate ? '' : 'none';
      ind.style.left = 'calc(5px + (100% - 10px) * ' + (Math.max(0, Math.min(n - 1, pos)) / n) + ')';
    }
    function updateSb(k) {
      var st = S[k], sh = st.shots[st.idx]; if (!st.sb || !sh) return;
      var max = sh.scrollHeight - sh.clientHeight;
      if (max <= 1) { st.sb.hidden = true; return; }
      st.sb.hidden = false;
      var trackH = st.sb.clientHeight, thumbH = Math.max(24, Math.round(trackH * sh.clientHeight / sh.scrollHeight));
      var thumb = $('i', st.sb);
      thumb.style.height = thumbH + 'px';
      thumb.style.top = Math.round((trackH - thumbH) * (sh.scrollTop / max)) + 'px';
    }
    function renderShots(k) {
      var st = S[k];
      st.shots.forEach(function (sh, j) { sh.classList.toggle('active', j === st.idx); });
      updateSb(k);
      st.segs.forEach(function (bt, j) {
        var f = j < st.idx ? 1 : (j === st.idx && k === tab ? prog : 0);
        var bar = $('i', bt); bar.classList.toggle('run', f > 0); bar.style.width = (f * 100).toFixed(1) + '%';
      });
    }
    function render() {
      btns.forEach(function (b, k) { b.classList.toggle('active', k === tab); b.setAttribute('aria-selected', k === tab ? 'true' : 'false'); });
      slides.forEach(function (sl, k) { sl.classList.toggle('active', k === tab); });
      if (navPrev) navPrev.disabled = tab <= 0;
      if (navNext) navNext.disabled = tab >= n - 1;
      if (navIdx) navIdx.textContent = '0' + (tab + 1);
      S.forEach(function (_, k) { renderShots(k); });
    }
    function closeItems() { items.forEach(function (it) { it.classList.remove('open'); var em = $('em', it); if (em) em.textContent = '+'; }); }
    function scrollTo(k, smooth) {
      var w = slideW(); if (!track || !w) return;
      programmatic = true;
      if (smooth && track.scrollTo) track.scrollTo({ left: k * w, behavior: 'smooth' }); else track.scrollLeft = k * w;
    }
    function setTab(k, scroll) {
      k = Math.max(0, Math.min(n - 1, k));
      if (k !== tab) { tab = k; prog = 0; closeItems(); }
      if (scroll) scrollTo(k, true); else if (!track) setInd(k, true);
      render();
    }

    btns.forEach(function (b, k) { b.addEventListener('click', function () { setTab(k, true); }); });
    if (navPrev) navPrev.addEventListener('click', function () { setTab(tab - 1, true); });
    if (navNext) navNext.addEventListener('click', function () { setTab(tab + 1, true); });
    $$('[data-mode-goto]', root).forEach(function (b) {
      b.addEventListener('click', function () {
        setTab(+b.getAttribute('data-mode-goto'), true);
        if (track) window.scrollTo({ top: track.getBoundingClientRect().top + window.scrollY - 16, behavior: 'smooth' });
      });
    });

    S.forEach(function (st, k) {
      st.segs.forEach(function (bt, j) { bt.addEventListener('click', function () { st.idx = j; prog = 0; renderShots(k); }); });
      var screen = $('[data-phone]', st.el);
      if (!screen) return;
      screen.addEventListener('mouseenter', function () { hover = true; });
      screen.addEventListener('mouseleave', function () { hover = false; });
      screen.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') touching = true; });
      screen.addEventListener('pointerup', function () { touching = false; });
      screen.addEventListener('pointercancel', function () { touching = false; });
      st.shots.forEach(function (sh) {
        sh.addEventListener('scroll', function () { updateSb(k); }, { passive: true });
        $$('img', sh).forEach(function (im) { im.addEventListener('load', function () { updateSb(k); }); });
      });
    });

    if (track) {
      track.addEventListener('dragstart', function (e) { e.preventDefault(); });
      track.addEventListener('scroll', function () {
        var w = slideW(); if (!w) return;
        setInd(track.scrollLeft / w, false);
        if (programmatic) { clearTimeout(progTimer); progTimer = setTimeout(function () { programmatic = false; }, 150); return; }
        var k = Math.round(track.scrollLeft / w);
        if (k !== tab) { setTab(k, false); }
      }, { passive: true });
      track.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('button')) return;
        var ps = e.target.closest('.mode-shot');
        md = { x: e.clientX, y: e.clientY, sl: track.scrollLeft, ps: ps, st: ps ? ps.scrollTop : 0, axis: null, id: e.pointerId };
        moved = false;
      });
      track.addEventListener('pointermove', function (e) {
        if (!md) return;
        var dx = e.clientX - md.x, dy = e.clientY - md.y;
        if (!md.axis) {
          if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
          var canV = md.ps && md.ps.scrollHeight > md.ps.clientHeight + 1;
          md.axis = canV && Math.abs(dy) > Math.abs(dx) ? 'y' : 'x';
          try { track.setPointerCapture(md.id); } catch (_) {}
          if (md.axis === 'x') track.classList.add('dragging');
        }
        moved = true;
        if (md.axis === 'y') md.ps.scrollTop = md.st - dy; else track.scrollLeft = md.sl - dx;
      });
      var up = function (e) {
        if (!md) return;
        var m = md; md = null;
        setTimeout(function () { moved = false; }, 0);
        if (m.axis !== 'x') return;
        var w = slideW(), dx = e.clientX - m.x, k = tab;
        if (w) { var start = Math.round(m.sl / w); k = dx < -40 ? start + 1 : dx > 40 ? start - 1 : start; }
        k = Math.max(0, Math.min(n - 1, k));
        if (k !== tab) setTab(k, true); else scrollTo(k, true);
        setTimeout(function () { track.classList.remove('dragging'); }, 450);
      };
      track.addEventListener('pointerup', up);
      track.addEventListener('pointercancel', up);
      track.addEventListener('click', function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true);
    }

    setInterval(function () {
      var st = S[tab]; if (!st || st.shots.length < 2) return;
      if (hover || touching || md || document.hidden) return;
      prog += 0.2 / 3;
      if (prog >= 1) { st.idx = (st.idx + 1) % st.shots.length; prog = 0; }
      renderShots(tab);
    }, 200);

    items.forEach(function (it) {
      var head = $('.item-head', it);
      if (!head) return;
      head.addEventListener('click', function () {
        if (!mq.matches) return;
        var open = it.classList.contains('open');
        closeItems();
        if (!open) { it.classList.add('open'); var em = $('em', it); if (em) em.textContent = '−'; }
      });
    });
    var onMq = function () { closeItems(); scrollTo(tab, false); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);
    window.addEventListener('resize', function () { scrollTo(tab, false); S.forEach(function (_, k) { updateSb(k); }); });

    render();
  }

  /* ---------- Inquiry modal ---------- */
  function modalHtml() {
    var m = T.m;
    return '<div class="modal" data-modal role="dialog" aria-modal="true" aria-label="' + m.title + '">' +
    '<div class="modal-box">' +
    '<button type="button" class="modal-close" data-close aria-label="' + m.close + '">×</button>' +
    '<div class="modal-head"><svg class="chips-mark" width="50" height="10" viewBox="0 0 50 10" aria-hidden="true"><rect width="10" height="10" fill="#2E7CC4"/><rect x="14" width="10" height="10" fill="#E8391D"/><rect x="28" width="22" height="10" fill="#FFD400"/></svg>' +
    '<h2>' + m.title + '</h2><p>' + m.intro + '</p></div>' +
    '<form class="inq-form" novalidate>' +
    '<div class="inq-grid">' +
    '<label class="field"><span>' + m.company + '<span class="req">*</span></span><input name="company" type="text" required placeholder="' + m.companyPh + '"></label>' +
    '<label class="field"><span>' + m.name + '<span class="req">*</span></span><input name="name" type="text" required placeholder="' + m.namePh + '"></label>' +
    '<label class="field"><span>' + m.phone + '<span class="req">*</span></span><input name="phone" type="tel" required placeholder="' + m.phonePh + '"></label>' +
    '<label class="field"><span>' + m.email + '<span class="req">*</span></span><input name="email" type="email" required placeholder="name@company.com"></label>' +
    '</div>' +
    '<input type="checkbox" name="botcheck" class="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<label class="field">' + m.message + '<textarea name="message" rows="4" placeholder="' + m.messagePh + '"></textarea></label>' +
    '<div><div class="consent-row">' +
    '<label class="consent"><input type="checkbox" name="consent" required><span>' + m.consent + ' <span class="req">*</span></span></label>' +
    '<button type="button" class="priv-toggle" data-priv aria-expanded="false">' + m.privMore + ' <span>▾</span></button></div>' +
    '<div class="priv-box" data-priv-box>' +
    '<div><b>' + m.privItems + '</b><span>' + m.privItemsV + '</span></div>' +
    '<div><b>' + m.privPurpose + '</b><span>' + m.privPurposeV + '</span></div>' +
    '<div><b>' + m.privKeep + '</b><span>' + m.privKeepV + '</span></div>' +
    '<span class="note">' + m.privNote + '</span></div></div>' +
    '<p class="inq-error" data-error></p>' +
    '<button type="submit" class="inq-submit">' + m.submit + ' <span>→</span></button>' +
    '</form>' +
    '<div class="inq-done"><svg class="chips-mark" width="68" height="14" viewBox="0 0 68 14" aria-hidden="true"><rect width="14" height="14" fill="#2E7CC4"/><rect x="18" width="14" height="14" fill="#E8391D"/><rect x="36" width="32" height="14" fill="#FFD400"/></svg>' +
    '<h2>' + m.doneTitle + '</h2><p>' + m.doneText + '</p>' +
    '<button type="button" class="btn navy sm" data-close>' + m.ok + '</button></div>' +
    '</div></div>';
  }

  function initInquiry() {
    var openers = $$('[data-open-inquiry]');
    if (!openers.length) return;
    var wrap = document.createElement('div');
    wrap.innerHTML = modalHtml();
    var modal = wrap.firstChild;
    document.body.appendChild(modal);
    var box = $('.modal-box', modal);
    var form = $('form', modal);
    var errorEl = $('[data-error]', modal);
    var submitBtn = $('.inq-submit', modal);

    function open() {
      box.classList.remove('sent');
      form.reset();
      errorEl.classList.remove('show');
      modal.classList.add('open');
      document.body.classList.add('no-scroll');
      setTimeout(function () { var f = $('input[name="company"]', form); if (f) f.focus(); }, 50);
    }
    function close() {
      modal.classList.remove('open');
      document.body.classList.remove('no-scroll');
    }
    openers.forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); open(); });
    });
    $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', close); });
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });

    var privBtn = $('[data-priv]', modal), privBox = $('[data-priv-box]', modal);
    privBtn.addEventListener('click', function () {
      var on = privBox.classList.toggle('open');
      privBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
      $('span', privBtn).textContent = on ? '▴' : '▾';
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      errorEl.classList.remove('show');
      if (!form.checkValidity()) {
        errorEl.textContent = T.required;
        errorEl.classList.add('show');
        var bad = $(':invalid', form); if (bad) bad.focus();
        return;
      }
      var data = {
        company: form.company.value.trim(),
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        email: form.email.value.trim(),
        message: form.message.value.trim(),
        page: location.pathname + location.hash,
        sentAt: new Date().toISOString()
      };
      // Staff read inquiries in Korean; English-page inquiries are tagged [EN]
      var subjectLine = '[도입 문의]' + (LANG === 'en' ? '[EN] ' : ' ') + data.company + ' / ' + data.name;
      function post(url, payload, okCheck) {
        submitBtn.disabled = true;
        fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) })
          .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, json: j }; }); })
          .then(function (res) { if (!okCheck(res)) throw new Error('bad status'); box.classList.add('sent'); })
          .catch(function () { errorEl.textContent = T.sendFail; errorEl.classList.add('show'); })
          .then(function () { submitBtn.disabled = false; });
      }
      if (CONFIG.web3formsKey) {
        if (form.botcheck && form.botcheck.checked) { box.classList.add('sent'); return; }
        post('https://api.web3forms.com/submit', {
          access_key: CONFIG.web3formsKey,
          subject: subjectLine,
          from_name: '헬스클라우드 홈페이지 문의',
          replyto: data.email,
          '회사명': data.company,
          '담당자': data.name,
          '연락처': data.phone,
          '이메일': data.email,
          '문의 내용': data.message || '-',
          '접수 페이지': data.page
        }, function (res) { return res.ok && res.json && res.json.success; });
      } else if (CONFIG.inquiryEndpoint) {
        post(CONFIG.inquiryEndpoint, data, function (res) { return res.ok; });
      } else {
        var subject = subjectLine;
        var body = [
          '회사명: ' + data.company,
          '담당자: ' + data.name,
          '연락처: ' + data.phone,
          '이메일: ' + data.email,
          '',
          '문의 내용:',
          data.message || '-'
        ].join('\n');
        window.location.href = 'mailto:' + CONFIG.inquiryEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        box.classList.add('sent');
      }
    });
  }

  /* ---------- Proof band (IP / grants / allies) ---------- */
  function initProof() {
    var root = $('[data-proof]');
    var data = window.HC_PROOF;
    if (!root || !data) return;
    // Grants hang off a vertical rail: the year prints once per group (cont = same year as the row above)
    function row(it, cont) {
      var tl = it.type === 'grant';
      return '<div class="proof-item' + (tl ? ' tl' + (cont ? '' : ' first') : '') + '">' +
        (tl ? '<span class="yr">' + (cont ? '' : esc(it.tag || '')) + '</span>'
            : '<span class="tag ' + esc(it.type || '') + '">' + esc(it.tag || '') + '</span>') +
        '<span class="name">' + esc(it.name || '') + (it.note ? '<span class="note">' + esc(it.note) + '</span>' : '') + '</span>' +
        (it.ref ? '<span class="ref">' + esc(it.ref) + '</span>' : '') + '</div>';
    }
    var cards = $$('[data-proof-card]', root), open = false;
    var toggle = $('[data-proof-toggle]', root), label = $('[data-proof-label]', root), toggleWrap = $('[data-proof-more-wrap]', root);
    cards.forEach(function (card) {
      var items = data[card.getAttribute('data-proof-card')] || [];
      var num = $('[data-proof-num]', card), sub = $('[data-proof-sub]', card);
      if (num) num.textContent = items.length;
      if (sub) {
        var counts = {};
        items.forEach(function (i) { counts[i.type] = (counts[i.type] || 0) + 1; });
        sub.textContent = T.ipSub(counts);
      }
      $('[data-proof-list]', card).innerHTML = items.map(function (it, k) { return row(it, k > 0 && items[k - 1].tag === it.tag); }).join('');
    });
    // Collapsed cards are cut at a fixed height (--proof-h in site.css), not at an item count, so both end on the same line
    function renderAll() {
      var anyMore = false;
      cards.forEach(function (card) {
        var list = $('[data-proof-list]', card);
        var more = list.scrollHeight > parseFloat(getComputedStyle(list).getPropertyValue('--proof-h'));
        if (more) anyMore = true;
        card.classList.toggle('nomore', !more);
        card.classList.toggle('open', open);
        list.style.maxHeight = open ? list.scrollHeight + 'px' : '';
      });
      cards.forEach(function (card) { card.classList.toggle('clickable', anyMore); });
      if (toggleWrap) toggleWrap.hidden = !anyMore;
      if (label) label.textContent = open ? T.less : T.more;
      if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    function flip() { open = !open; renderAll(); }
    renderAll();
    window.addEventListener('resize', renderAll);
    if (toggle) toggle.addEventListener('click', flip);
    cards.forEach(function (card) {
      card.addEventListener('click', function () { if (card.classList.contains('clickable')) flip(); });
    });

    var allies = data.allies || [];
    var wrap = $('[data-ally-scroll]', root), track = $('[data-ally-track]', root), section = $('[data-allies]', root);
    if (!allies.length) { if (section) section.hidden = true; return; }
    var set = [], rep = Math.max(1, Math.ceil(8 / allies.length));
    for (var r = 0; r < rep; r++) set = set.concat(allies);
    track.innerHTML = set.concat(set).map(function (a) {
      var body = a.logo
        ? '<div class="ally-logo" role="img" aria-label="' + esc(a.name) + '" style="background-image:url(&quot;' + esc(a.logo) + '&quot;)"></div>'
        : '<span>' + esc(a.name) + '</span>';
      return '<div class="ally"><div class="ally-card" title="' + esc(a.name) + '">' + body + '</div></div>';
    }).join('');
    var paused = false, drag = false, pos = 0, last = performance.now(), sx = 0, sl = 0, touchTimer = null;
    function tick(t) {
      var dt = Math.min(64, t - last); last = t;
      var half = wrap.scrollWidth / 2;
      if (!paused && !drag) pos += dt * 0.04; else pos = wrap.scrollLeft;
      if (pos >= half) pos -= half; if (pos < 0) pos += half;
      wrap.scrollLeft = pos;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    wrap.addEventListener('mouseenter', function () { paused = true; });
    wrap.addEventListener('mouseleave', function () { paused = false; drag = false; wrap.classList.remove('dragging'); });
    wrap.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; drag = true; sx = e.clientX; sl = wrap.scrollLeft; wrap.classList.add('dragging'); wrap.setPointerCapture(e.pointerId); });
    wrap.addEventListener('pointermove', function (e) { if (drag) wrap.scrollLeft = sl - (e.clientX - sx); });
    function endDrag() { drag = false; wrap.classList.remove('dragging'); }
    wrap.addEventListener('pointerup', endDrag);
    wrap.addEventListener('pointercancel', endDrag);
    wrap.addEventListener('touchstart', function () { paused = true; }, { passive: true });
    wrap.addEventListener('touchend', function () { clearTimeout(touchTimer); touchTimer = setTimeout(function () { paused = false; }, 1500); }, { passive: true });
  }

  /* ---------- News ---------- */
  var NEWS_CATS = T.cats, NEWS_ALL = T.cats[0];

  function newsRow(p) {
    return '<a href="news/' + p.id + '.html" class="news-row">' +
      '<span class="cat">' + esc(p.cat) + '</span>' +
      '<span class="date">' + esc(p.date) + '</span>' +
      '<span class="title">' + esc(p.title) + '</span>' +
      '<span class="go">→</span></a>';
  }

  function initNewsLatest() {
    var el = $('[data-news-latest]');
    if (!el || !window.HC_NEWS) return;
    var n = parseInt(el.getAttribute('data-news-latest'), 10) || 5;
    el.innerHTML = window.HC_NEWS.slice(0, n).map(newsRow).join('');
  }

  function initNewsPage() {
    var root = $('[data-news-page]');
    if (!root || !window.HC_NEWS) return;
    var POSTS = window.HC_NEWS, PER = 10;
    var state = { cat: NEWS_ALL, page: 1 };
    // Each post is its own page (news/<id>.html, generated by tools/build-news.js); old news.html#post-5 links go there
    var old = /^#post-(\d+)$/.exec(location.hash);
    if (old && POSTS.some(function (p) { return p.id === +old[1]; })) { location.replace('news/' + old[1] + '.html'); return; }
    var listSec = $('[data-news-list]');
    var chipsEl = $('[data-news-chips]'), totalEl = $('[data-news-total]'), rowsEl = $('[data-news-rows]'), pagerEl = $('[data-news-pager]');
    var cats = NEWS_CATS.filter(function (c) { return c === NEWS_ALL || POSTS.some(function (p) { return p.cat === c; }); });

    function renderList() {
      var list = state.cat === NEWS_ALL ? POSTS : POSTS.filter(function (p) { return p.cat === state.cat; });
      var pages = Math.max(1, Math.ceil(list.length / PER));
      state.page = Math.min(Math.max(1, state.page), pages);
      chipsEl.innerHTML = cats.map(function (c) {
        return '<button type="button" class="' + (c === state.cat ? 'active' : '') + '" data-cat="' + esc(c) + '" aria-pressed="' + (c === state.cat) + '">' + esc(c) + '</button>';
      }).join('');
      totalEl.innerHTML = T.total(list.length);
      rowsEl.innerHTML = list.slice((state.page - 1) * PER, state.page * PER).map(newsRow).join('') || '<p style="padding:32px 8px;color:#5B6472">' + T.empty + '</p>';
      if (pages > 1) {
        var html = '<button type="button" data-page="' + (state.page - 1) + '" aria-label="' + T.prevPage + '">←</button>';
        for (var k = 1; k <= pages; k++) html += '<button type="button" data-page="' + k + '" class="' + (k === state.page ? 'active' : '') + '">' + k + '</button>';
        html += '<button type="button" data-page="' + (state.page + 1) + '" aria-label="' + T.nextPage + '">→</button>';
        pagerEl.innerHTML = html; pagerEl.hidden = false;
      } else { pagerEl.hidden = true; }
    }

    chipsEl.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-cat]'); if (!b) return;
      state.cat = b.getAttribute('data-cat'); state.page = 1; renderList();
    });
    pagerEl.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-page]'); if (!b) return;
      state.page = parseInt(b.getAttribute('data-page'), 10); renderList();
      window.scrollTo({ top: listSec.getBoundingClientRect().top + window.scrollY - 24, behavior: 'smooth' });
    });
    renderList();
  }

  /* ---------- Hash scroll on load (cross-page anchors) ---------- */
  /* ---------- Careers flash (when navigated to #careers) ---------- */
  function initCareersFlash() {
    var sec = $('[data-careers]');
    if (!sec) return;
    var timer = null;
    function flash() {
      clearTimeout(timer);
      sec.classList.add('flash');
      timer = setTimeout(function () {
        sec.classList.remove('flash');
        // 강조가 끝나면 주소의 #careers를 지워 새로고침 때 다시 깜빡이지 않게 합니다.
        if (location.hash === '#careers' && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
      }, 1600);
    }
    window.addEventListener('hashchange', function () { if (location.hash === '#careers') flash(); });
    $$('a[href$="#careers"]').forEach(function (a) { a.addEventListener('click', function () { flash(); }); });
    if (location.hash === '#careers') setTimeout(flash, 100);
  }

  function initHashScroll() {
    if (!location.hash || /^#post-/.test(location.hash)) return;
    var id = decodeURIComponent(location.hash.slice(1));
    var el = document.getElementById(id);
    if (!el) return;
    setTimeout(function () { window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY }); }, 50);
  }

  /* ---------- Motion: scroll progress, reveal on enter, count-up ---------- */
  function initScrollProgress() {
    var bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<i></i><i></i><i></i>';
    document.body.insertBefore(bar, document.body.firstChild);
    var ticking = false;
    function update() {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // The contact CTA at the foot of every page stays visible: it must never read as missing before a scroll
  var REVEAL_SEL = '.section-head, .sol-card, .product, .proof-card, .allies-head, .news-list, .mode-card, .item-grid, .step, .index-card, .ops-group, .careers-empty';

  function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    // Desktop waits until 10% of a block is 10% up from the bottom edge. A phone fires once 40px of it has entered,
    // whatever its height, so a tall card does not sit empty while a fast scroll waits for its 10%
    var phone = window.matchMedia && window.matchMedia('(max-width: 860px)').matches;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, phone ? { rootMargin: '0px 0px -40px 0px', threshold: 0 } : { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    $$(REVEAL_SEL).forEach(function (el) {
      // Hidden blocks and inactive 3-in-1 slides stay as they are; a block moves as a whole
      if (el.closest('[hidden], .mode-slide:not(.active)') || el.parentElement.closest(REVEAL_SEL)) return;
      var i = 0, s = el;
      while ((s = s.previousElementSibling)) { if (s.matches(REVEAL_SEL)) i++; }
      el.classList.add('reveal');
      if (i) el.classList.add('reveal-d' + Math.min(i, 5));
      io.observe(el);
    });
    document.documentElement.classList.add('js-reveal');
  }

  function initCountUp() {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var el = e.target, to = +el.getAttribute('data-count-to'), t0 = performance.now(), dur = 1600;
        (function step(now) {
          var k = Math.min(1, (now - t0) / dur);
          el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
          if (k < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.4 });
    $$('[data-proof-num]').forEach(function (el) {
      var to = parseInt(el.textContent, 10);
      if (!(to > 0)) return;
      el.setAttribute('data-count-to', to);
      el.setAttribute('aria-label', String(to));
      el.textContent = '0';
      io.observe(el);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initSliders();
    initSubnav();
    initModes();
    initInquiry();
    initProof();
    initNewsLatest();
    initNewsPage();
    initCareersFlash();
    initHashScroll();
    initScrollProgress();
    initCountUp();
    initReveal();
  });
})();
