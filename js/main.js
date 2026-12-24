/* =========================================================
   Portfolio — motion & interactions
   Static-first: everything works without this file.
   ========================================================= */
(() => {
  'use strict';

  const d = document;
  const root = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const reduce = reduceMQ.matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Projects (edit these for the case-study modal) ---------- */
  const PROJECTS = [
    { num: 'Archive (01)', title: 'Project title', problem: '[ The problem this project solves. ]', role: '[ What you did — solo, team lead, front-end… ]', stack: '[ HTML, CSS, JavaScript… ]', challenge: '[ One hard thing and how you solved it. ]', result: '[ The outcome, or what you learned. ]', code: 'https://github.com/szclnky', live: '#' },
    { num: 'Archive (02)', title: 'Project title', problem: '[ The problem this project solves. ]', role: '[ Your role. ]', stack: '[ Tech stack. ]', challenge: '[ Key challenge. ]', result: '[ Result. ]', code: 'https://github.com/szclnky', live: '#' },
    { num: 'Archive (03)', title: 'Project title', problem: '[ The problem this project solves. ]', role: '[ Your role. ]', stack: '[ Tech stack. ]', challenge: '[ Key challenge. ]', result: '[ Result. ]', code: 'https://github.com/szclnky', live: '#' },
    { num: 'Archive (04)', title: 'Project title', problem: '[ The problem this project solves. ]', role: '[ Your role. ]', stack: '[ Tech stack. ]', challenge: '[ Key challenge. ]', result: '[ Result. ]', code: 'https://github.com/szclnky', live: '#' }
  ];

  /* Formspree form ID — leave as is to run the form in demo mode. */
  const FORM_READY = () => !$('.rsvp__form').action.includes('YOUR_FORM_ID');

  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  /* =========================================================
     Smooth scroll (Lenis)
     ========================================================= */
  let lenis = null;
  if (!reduce && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    if (hasGSAP) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  const nav = $('#nav');
  const navH = () => (nav ? nav.offsetHeight : 0);

  function scrollToTarget(target) {
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: target.id === 'top' ? 0 : -navH() + 1, duration: 1.4 });
    else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }

  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      closeMenu();
      scrollToTarget(target);
      history.replaceState(null, '', id);
    });
  });

  /* =========================================================
     Hero entrance — "Port" and "folio" are written in, the bow settles
     ========================================================= */
  let heroStarted = false;
  function heroIn() {
    if (heroStarted || !hasGSAP || reduce) return;
    heroStarted = true;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl
      .fromTo('.hero__word', { clipPath: 'inset(100% -5% -5% -5%)', yPercent: 18 }, { clipPath: 'inset(-5% -5% -5% -5%)', yPercent: 0, duration: 1.4, ease: 'power3.out' }, 0.2)
      .from('.hero__welcome', { autoAlpha: 0, x: -16, duration: 1.2, ease: 'power2.out' }, 1.0)
      .fromTo('.hero__ribbon', { autoAlpha: 0, scale: 2.6, rotation: -14 }, { autoAlpha: 1, scale: 1, rotation: 8, duration: 0.42, ease: 'power4.in' }, 1.2)
      .to('.hero__ribbon', { scaleX: 1.08, scaleY: 0.9, duration: 0.08, yoyo: true, repeat: 1, ease: 'power1.out' }, '>')
      .from('.hero__foot > *', { y: 22, opacity: 0, duration: 1, stagger: 0.12 }, 1.7);
  }

  /* =========================================================
     Intro — she types, clicks, we zoom into the screen,
     the cursor double-clicks the lace folder, the site opens
     ========================================================= */
  function runIntro() {
    const intro = $('#intro');
    if (!intro) { requestAnimationFrame(heroIn); return; }
    if (!hasGSAP || reduce) { intro.remove(); requestAnimationFrame(heroIn); return; }

    root.classList.add('intro-lock');
    if (lenis) lenis.stop();
    window.scrollTo(0, 0);

    const scene = $('.intro__scene', intro);
    const desk = $('.desk', intro);
    const cursor = $('.desk__cursor', intro);
    const label = $('.desk__label', intro);
    const vw = innerWidth, vh = innerHeight;
    const W = 2064, H = 1833;
    const scr = { x: 291, y: 393, w: 1485, h: 819 };
    // the desktop inside is laid out at 292 x 161 and scaled into the screen

    // camera states, as transforms (the camera runs on the compositor for smoothness)
    const cam = (s, fx, fy) => `translate3d(${(vw / 2 - fx * s).toFixed(2)}px, ${(vh / 2 - fy * s).toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
    const s0 = Math.min(vw * 0.9 / W, vh * 0.88 / H);
    const s1 = Math.max(vw / scr.w, vh / scr.h) * 1.02;
    const wide = cam(s0 * 0.94, W / 2, H / 2);
    const near = cam(s0, W / 2, H / 2);
    const screenShot = cam(s1, scr.x + scr.w / 2, scr.y + scr.h / 2);
    // the dark velvet front of the folder, in scene units (desktop scale 5.0856, icon 64px for a 240 viewBox)
    const K = scr.w / 292, face = { x: scr.x + (114 + 80 * 64 / 240) * K, y: scr.y + (50 + 118 * 64 / 240) * K };
    const sEnd = Math.max(vw / (26 * K), vh / (32 * K)) * 1.35;
    const intoFolder = cam(sEnd, face.x, face.y);
    const anims = [];
    const move = (frames, duration, easing) => {
      const an = scene.animate(frames, { duration, easing, fill: 'forwards' });
      anims.push(an);
      return an;
    };
    scene.style.transform = wide;
    let finished = false;

    const click = () => gsap.timeline()
      .to(cursor, { scale: 0.8, duration: 0.07, ease: 'power1.in' })
      .to(cursor, { scale: 1, duration: 0.12, ease: 'power1.out' });

    gsap.set(cursor, { x: 214, y: 124, force3D: true });

    const tl = gsap.timeline({ onComplete: finish, paused: true });
    tl.add(() => move([{ transform: wide }, { transform: near }], 1700, 'cubic-bezier(.25,.1,.25,1)'), 0)
      .to(scene, { opacity: 1, duration: 0.9, ease: 'power2.out' }, 0)
      // the screen wakes and the cursor appears
      .to(desk, { opacity: 1, duration: 0.6, ease: 'power1.out' }, 0.95)
      .to(cursor, { opacity: 1, duration: 0.2 }, 1.45)
      .add(() => move([{ transform: near }, { transform: screenShot }], 1800, 'cubic-bezier(.65,0,.35,1)'), 1.7)
      .to(cursor, { keyframes: { x: [214, 192, 166, 147], y: [124, 104, 88, 78] }, duration: 1.3, ease: 'power2.inOut' }, 3.4)
      .to('.desk__icon', { y: -1.5, duration: 0.25, ease: 'power2.out' }, 4.55)
      .add(click(), 4.85)
      .to('.desk__sel', { opacity: 1, duration: 0.12 }, 4.85)
      .add(() => label.classList.add('is-sel'), 4.85)
      .add(click(), 5.12)
      // double-click lands: the folder gives a little press, then the camera dives into it
      .to('.desk__icon', { scale: 0.95, transformOrigin: '50% 60%', duration: 0.09, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 5.14)
      .to(cursor, { opacity: 0, duration: 0.25 }, 5.3)
      .add(() => move([{ transform: screenShot }, { transform: intoFolder }], 1150, 'cubic-bezier(.64,0,.78,0)'), 5.3)
      // as the velvet fills the view, the hero (same black) takes over underneath
      .add(() => heroIn(), 6.2)
      .add(() => {
        const an = intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
        anims.push(an);
      }, 6.25)
      .to({}, { duration: 0.55 }, 6.25);

    function finish() {
      if (finished) return;
      finished = true;
      tl.kill();
      anims.forEach((an) => an.cancel());
      intro.remove();
      root.classList.remove('intro-lock');
      if (lenis) lenis.start();
      ScrollTrigger.refresh();
      heroIn();
    }
    function skip() {
      if (finished) return;
      tl.pause();
      heroIn();
      const an = intro.animate([{ opacity: getComputedStyle(intro).opacity }, { opacity: 0 }], { duration: 450, easing: 'ease-out', fill: 'forwards' });
      an.onfinish = finish;
    }
    const photo = $('.intro__photo', intro);
    let started = false;
    const start = () => { if (!started && !finished) { started = true; tl.play(); } };
    const ready = () => (photo.decode ? photo.decode().catch(() => {}) : Promise.resolve()).then(start);
    if (photo.complete) ready();
    else { photo.addEventListener('load', ready, { once: true }); photo.addEventListener('error', start, { once: true }); }
    setTimeout(start, 3000);
    $('.intro__skip', intro).addEventListener('click', skip);
    d.addEventListener('keydown', (e) => { if (e.key === 'Escape') skip(); });
  }
  runIntro();

  /* Bow shakes when hovered or tapped */
  const ribbon = $('.hero__ribbon');
  if (ribbon && hasGSAP && !reduce) {
    let shaking = false;
    const shake = () => {
      if (shaking) return;
      shaking = true;
      gsap.to(ribbon, {
        keyframes: { rotation: [8, -8, 16, -4, 12, 8] }, duration: 0.8, ease: 'sine.inOut',
        transformOrigin: '50% 20%', onComplete: () => { shaking = false; }
      });
    };
    ribbon.addEventListener('mouseenter', shake);
    ribbon.addEventListener('click', shake);
  }

  /* =========================================================
     Nav — hide on scroll down, show on scroll up; mobile menu
     ========================================================= */
  const menu = $('#menu');
  const menuBtn = $('.nav__menu');

  function openMenu() {
    menu.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    if (lenis) lenis.stop();
    if (hasGSAP && !reduce) {
      gsap.fromTo(menu, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'power3.inOut' });
      gsap.from('.menu__links li', { y: 30, opacity: 0, duration: 0.7, stagger: 0.06, delay: 0.3, ease: 'power3.out' });
    }
    $('.menu__links a').focus();
  }
  function closeMenu() {
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    if (lenis) lenis.start();
    menuBtn.focus({ preventScroll: true });
  }
  if (menuBtn) menuBtn.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu()));
  $('.menu__close').addEventListener('click', closeMenu);
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  let lastY = scrollY;
  const onScrollNav = () => {
    const y = scrollY;
    const hero = $('.hero');
    const past = hero ? y > hero.offsetTop + hero.offsetHeight * 0.6 : y > 400;
    nav.classList.toggle('is-hidden', past && y > lastY + 2 && !nav.contains(d.activeElement));
    if (y < lastY - 2) nav.classList.remove('is-hidden');
    nav.classList.toggle('is-scrolled', y > 8);
    lastY = y;
  };
  addEventListener('scroll', onScrollNav, { passive: true });

  /* =========================================================
     Section tracking — active nav link + 0X / 08 index
     ========================================================= */
  const navLinks = $$('.nav__links a');
  const sectionNum = $('#section-num');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const s = en.target;
      if (sectionNum) { sectionNum.textContent = s.dataset.section; sectionNum.parentElement.classList.toggle('on-dark', 'dark' in s.dataset); }
      navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + s.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('[data-section]').forEach((s) => io.observe(s));

  /* =========================================================
     Project filters
     ========================================================= */
  const filters = $$('.filter');
  const folders = $$('.folder');
  const countEl = $('#proj-count');
  const pad = (n) => String(n).padStart(2, '0');
  const visibleFolders = () => folders.filter((f) => !f.hidden);
  const setCount = (i) => { if (countEl) countEl.textContent = pad(i) + ' / ' + pad(visibleFolders().length); };

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filters.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      const apply = () => {
        folders.forEach((f) => { f.hidden = !(cat === 'all' || f.dataset.cat === cat); });
        setCount(1);
        if (hasGSAP) ScrollTrigger.refresh();
      };
      if (hasGSAP && !reduce) {
        gsap.to(folders, {
          opacity: 0, y: 12, duration: 0.25, ease: 'power2.in',
          onComplete: () => {
            apply();
            gsap.fromTo(visibleFolders(), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' });
          }
        });
      } else apply();
    });
  });

  /* =========================================================
     Case study modal (native <dialog>: focus trap + Esc)
     ========================================================= */
  const dialog = $('#case');
  let opener = null;
  function openCase(i, btn) {
    const p = PROJECTS[i];
    if (!p || !dialog) return;
    opener = btn;
    $('#case-num').textContent = p.num;
    $('#case-title').textContent = p.title;
    const body = $('#case-body');
    body.replaceChildren();
    [['Problem', p.problem], ['My role', p.role], ['Tech stack', p.stack], ['Key challenge', p.challenge], ['Result', p.result]].forEach(([k, v]) => {
      const wrap = d.createElement('div');
      const dt = d.createElement('dt'); dt.textContent = k;
      const dd = d.createElement('dd'); dd.textContent = v;
      wrap.append(dt, dd); body.append(wrap);
    });
    $('#case-code').href = p.code;
    $('#case-live').href = p.live;
    dialog.showModal();
    if (lenis) lenis.stop();
    if (hasGSAP && !reduce) {
      gsap.fromTo('.case__paper', { y: 40, opacity: 0, rotation: -0.6 }, { y: 0, opacity: 1, rotation: 0, duration: 0.7, ease: 'power3.out' });
    }
  }
  function closeCase() { if (dialog.open) dialog.close(); }
  $$('[data-project]').forEach((b) => b.addEventListener('click', () => openCase(+b.dataset.project, b)));
  if (dialog) {
    $('.case__close').addEventListener('click', closeCase);
    dialog.addEventListener('click', (e) => { if (e.target === dialog) closeCase(); });
    dialog.addEventListener('close', () => {
      if (lenis) lenis.start();
      if (opener) opener.focus({ preventScroll: true });
    });
  }

  /* =========================================================
     Contact form — Formspree, or demo mode until configured
     ========================================================= */
  const form = $('.rsvp__form');
  const thanks = $('.rsvp__thanks');
  const errorEl = $('.rsvp__error');

  function showThanks() {
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus({ preventScroll: true });
    if (hasGSAP && !reduce) {
      gsap.fromTo('.stamp', { scale: 1.7, opacity: 0, rotation: -20 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.7, ease: 'power4.out' });
      gsap.from('.rsvp__thanks > :not(.stamp)', { y: 16, opacity: 0, duration: 0.8, stagger: 0.1, delay: 0.35, ease: 'power3.out' });
      gsap.fromTo('.rsvp', { rotation: 0 }, { rotation: -0.6, duration: 0.15, yoyo: true, repeat: 1, ease: 'power1.inOut' });
    }
    if (hasGSAP) ScrollTrigger.refresh();
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errorEl.hidden = true;
      if (!form.reportValidity()) return;
      if (!FORM_READY()) { form.reset(); showThanks(); return; }
      const btn = $('button[type="submit"]', form);
      btn.disabled = true;
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        showThanks();
      } catch (_) {
        errorEl.hidden = false;
      } finally {
        btn.disabled = false;
      }
    });
    $('.rsvp__again').addEventListener('click', () => {
      thanks.hidden = true; form.hidden = false;
      $('input', form).focus({ preventScroll: true });
      if (hasGSAP) ScrollTrigger.refresh();
    });
  }

  /* =========================================================
     Graduation countdown
     ========================================================= */
  const cd = $('#countdown');
  if (cd) {
    const target = new Date(cd.dataset.date + 'T00:00:00').getTime();
    const cells = { days: $('[data-unit="days"]', cd), hours: $('[data-unit="hours"]', cd), mins: $('[data-unit="mins"]', cd), secs: $('[data-unit="secs"]', cd) };
    const tick = () => {
      let diff = Math.max(0, (isNaN(target) ? 0 : target) - Date.now());
      const v = {};
      v.days = Math.floor(diff / 864e5); diff -= v.days * 864e5;
      v.hours = Math.floor(diff / 36e5); diff -= v.hours * 36e5;
      v.mins = Math.floor(diff / 6e4); diff -= v.mins * 6e4;
      v.secs = Math.floor(diff / 1e3);
      Object.keys(cells).forEach((k) => {
        const txt = k === 'days' ? String(v.days) : pad(v[k]);
        const el = cells[k];
        if (el && el.textContent !== txt) {
          el.textContent = txt;
          if (hasGSAP && !reduceMQ.matches) gsap.fromTo(el, { yPercent: -35, opacity: 0.2 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power3.out' });
        }
      });
    };
    tick();
    setInterval(tick, 1000);
  }

  /* =========================================================
     Magnetic buttons (desktop, subtle)
     ========================================================= */
  if (finePointer && !reduce && hasGSAP) {
    $$('.magnetic').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        xTo(((e.clientX - r.left) / r.width - 0.5) * 12);
        yTo(((e.clientY - r.top) / r.height - 0.5) * 10);
      });
      el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  }

  /* =========================================================
     SCROLL CHOREOGRAPHY
     ========================================================= */
  if (!hasGSAP || reduce) {
    // No motion: light up timeline dots as they enter, nothing else.
    const dotIO = new IntersectionObserver((es) => es.forEach((en) => en.isIntersecting && en.target.classList.add('is-lit')), { rootMargin: '0px 0px -35% 0px' });
    $$('.timeline__item').forEach((li) => dotIO.observe(li));
    return;
  }

  /* progress thread */
  gsap.to('.progress span', { scaleY: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  /* generic reveals — once, never replayed */
  $$('[data-reveal]').forEach((el) => {
    gsap.fromTo(el, { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  /* giant background words drift slower than content */
  $$('[data-drift]').forEach((el) => {
    gsap.fromTo(el, { xPercent: 6 }, { xPercent: -10, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* Hero — scrolling pulls "Port" and "folio" apart and lets the page breathe */
  const heroST = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 };
  gsap.to('.hero__word', { yPercent: 12, letterSpacing: '0.02em', ease: 'none', scrollTrigger: heroST });
  gsap.to('.hero__foot', { y: -40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '60% top', scrub: 0.6 } });

  /* About — the sheets fan out, the clip drops on, the notes are written and the arrows drawn */
  const snapTl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.snap', start: 'top 85%', end: 'center 50%', scrub: 0.7 } });
  snapTl.fromTo('.snap__sheet--back', { rotation: 0, xPercent: 0 }, { rotation: -7, xPercent: -4, duration: 1 }, 0)
    .fromTo('.snap__sheet--mid', { rotation: 0, xPercent: 0 }, { rotation: 4.5, xPercent: 3, duration: 1 }, 0)
    .fromTo('.snap__photo', { y: 40, rotation: 2 }, { y: 0, rotation: -1, duration: 1 }, 0)
    .fromTo('.snap__clip', { y: -60, opacity: 0, rotation: -30 }, { y: 0, opacity: 1, rotation: -12, duration: 0.5 }, 0.45);
  $$('.snap__label').forEach((g, i) => {
    snapTl.fromTo($('text', g), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35 }, 0.7 + i * 0.22)
      .fromTo($('path', g), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4 }, 0.8 + i * 0.22)
      .fromTo($('use', g), { opacity: 0 }, { opacity: 1, duration: 0.1 }, 1.15 + i * 0.22);
  });

  /* Skills — scroll-driven: each row's rule draws, then swatches are laid down one by one */
  $$('.swatch-row').forEach((row) => {
    const items = $$('.swatches li', row);
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: row, start: 'top 92%', end: 'top 52%', scrub: 0.6 }
    });
    tl.fromTo($('.swatch-row__rule', row), { scaleX: 0 }, { scaleX: 1, duration: 0.5 }, 0)
      .fromTo($('.swatch-row__label', row), { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 }, 0)
      .fromTo(items, { y: 46, opacity: 0, rotation: (i) => (i % 2 ? 10 : -10) },
        { y: 0, opacity: 1, rotation: 0, duration: 0.5, stagger: 0.09 }, 0.1);
  });

  /* Projects — pinned horizontal archive on large screens */
  const mm = gsap.matchMedia();
  const archive = $('.archive');
  const track = $('.archive__track');

  mm.add('(min-width: 1024px) and (min-height: 760px)', () => {
    archive.classList.add('is-pinned');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: archive, start: 'center center', end: () => '+=' + dist(),
        pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (self) => {
          const n = visibleFolders().length;
          setCount(Math.min(n, Math.round(self.progress * (n - 1)) + 1));
        }
      }
    });
    return () => archive.classList.remove('is-pinned');
  });

  mm.add('(max-width: 1023.98px), (max-height: 759.98px)', () => {
    gsap.fromTo(folders, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out', clearProps: 'opacity,transform', scrollTrigger: { trigger: track, start: 'top 85%', once: true } });
    const vp = $('.archive__viewport');
    const onH = () => {
      const kids = visibleFolders();
      const mid = vp.scrollLeft + vp.clientWidth / 2;
      let best = 0, bestD = Infinity;
      kids.forEach((k, i) => { const c = k.offsetLeft + k.offsetWidth / 2; const dd = Math.abs(c - mid); if (dd < bestD) { bestD = dd; best = i; } });
      setCount(best + 1);
    };
    vp.addEventListener('scroll', onH, { passive: true });
    return () => vp.removeEventListener('scroll', onH);
  });

  /* Journey — the binder closes: rings snap in, the leather page rises under them */
  const binderTl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.binder', start: 'top 80%', end: 'top 25%', scrub: 0.7 } });
  binderTl.fromTo('.binder__page', { y: 40 }, { y: 0, duration: 1 }, 0)
    .fromTo('.binder__rail', { scaleX: 0.2, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.6 }, 0.2)
    .fromTo('.ring', { scaleY: 0.2, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.35, stagger: 0.05 }, 0.45)
    .fromTo('.binder__leather', { y: 90, rotationX: -8, transformPerspective: 1600, transformOrigin: '50% 0%' }, { y: 0, rotationX: 0, duration: 1 }, 0.3)
    .fromTo('.binder__sign', { clipPath: 'inset(-20% 100% -30% -5%)' }, { clipPath: 'inset(-20% -5% -30% -5%)', duration: 0.6 }, 0.9);

  /* Journey — the programme line draws itself; dots light as it passes */
  gsap.fromTo('.timeline__line', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } });
  $$('.timeline__item').forEach((li) => {
    ScrollTrigger.create({ trigger: li, start: 'top 66%', onEnter: () => li.classList.add('is-lit'), onLeaveBack: () => li.classList.remove('is-lit') });
    gsap.fromTo($('div', li), { x: 30, opacity: 0 }, { x: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: li, start: 'top 88%', end: 'top 62%', scrub: 0.6 } });
    gsap.fromTo($('.timeline__date', li), { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: li, start: 'top 88%', end: 'top 62%', scrub: 0.6 } });
  });

  /* Skills note is laid on the desk; résumé note is written and its arrow drawn */

  /* Résumé — the sheet is laid down, clipped, and its lines are written in */
  const cvTl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.cv', start: 'top 85%', end: 'center 45%', scrub: 0.7 } });
  cvTl.fromTo('.cv__under', { rotation: 0 }, { rotation: -5, duration: 1 }, 0)
    .fromTo('.cv__paper', { y: 70, rotation: 4 }, { y: 0, rotation: 1.2, duration: 1 }, 0)
    .fromTo('.cv__clip', { y: -40, opacity: 0, rotation: -30 }, { y: 0, opacity: 1, rotation: -8, duration: 0.35 }, 0.5)
    .fromTo('.cv__head > *', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.08 }, 0.35)
    .fromTo('.cv__block i', { scaleX: 0 }, { scaleX: 1, duration: 0.25, stagger: 0.04 }, 0.55);

  /* Certificates — tickets dealt onto the table */
  gsap.fromTo('.ticket', { y: 70, opacity: 0, rotation: (i) => [-7, 3, 8][i % 3] }, {
    y: 0, opacity: 1, rotation: 0, ease: 'none', stagger: 0.12,
    scrollTrigger: { trigger: '.tickets', start: 'top 92%', end: 'top 50%', scrub: 0.6 }
  });

  /* Contact — the lace slides in, the note is laid down and clipped */
  gsap.fromTo('.contact__title', { clipPath: 'inset(-20% 100% -30% -5%)' }, { clipPath: 'inset(-20% -5% -30% -5%)', ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top 70%', end: 'top 25%', scrub: 0.6 } });
  gsap.fromTo('.rsvp', { y: 80, rotation: 6 }, { y: 0, rotation: 1.2, ease: 'none', scrollTrigger: { trigger: '.rsvp', start: 'top 95%', end: 'top 45%', scrub: 0.7 } });
  gsap.fromTo('.rsvp__clip', { y: -40, opacity: 0, rotation: -30 }, { y: 0, opacity: 1, rotation: -6, ease: 'none', scrollTrigger: { trigger: '.rsvp', start: 'top 90%', end: 'top 55%', scrub: 0.6 } });
  gsap.from('.field', { y: 20, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.rsvp__form', start: 'top 70%', once: true } });

  /* Footer — the closing line is written as you arrive */
  gsap.from('.footer__bar > *', { y: 16, opacity: 0, duration: 0.8, stagger: 0.06, ease: 'power3.out', scrollTrigger: { trigger: '.footer', start: 'top bottom', once: true } });

  /* fonts change layout → recalc once loaded */
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
