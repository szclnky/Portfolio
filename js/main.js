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
    { num: 'Archive (01)', title: 'Project title', problem: '[ The problem this project solves. ]', role: '[ What you did — solo, team lead, front-end… ]', stack: '[ HTML, CSS, JavaScript… ]', challenge: '[ One hard thing and how you solved it. ]', result: '[ The outcome, or what you learned. ]', code: '#', live: '#' },
    { num: 'Archive (02)', title: 'Project title', problem: '[ The problem this project solves. ]', role: '[ Your role. ]', stack: '[ Tech stack. ]', challenge: '[ Key challenge. ]', result: '[ Result. ]', code: '#', live: '#' },
    { num: 'Archive (03)', title: 'Project title', problem: '[ The problem this project solves. ]', role: '[ Your role. ]', stack: '[ Tech stack. ]', challenge: '[ Key challenge. ]', result: '[ Result. ]', code: '#', live: '#' },
    { num: 'Archive (04)', title: 'Project title', problem: '[ The problem this project solves. ]', role: '[ Your role. ]', stack: '[ Tech stack. ]', challenge: '[ Key challenge. ]', result: '[ Result. ]', code: '#', live: '#' }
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
     Intro — break the seal
     ========================================================= */
  const intro = $('#intro');
  let introPlaying = false;

  function endIntro() {
    intro.classList.add('is-done');
    root.classList.remove('intro-lock');
    if (lenis) lenis.start();
    try { sessionStorage.setItem('letter-opened', '1'); } catch (_) {}
    heroIn();
    if (hasGSAP) ScrollTrigger.refresh();
  }

  function openIntro() {
    if (introPlaying) return;
    introPlaying = true;
    if (reduce || !hasGSAP) {
      intro.style.transition = 'opacity .3s';
      intro.style.opacity = '0';
      setTimeout(endIntro, reduce ? 0 : 300);
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' }, onComplete: endIntro });
    tl.to('.seal-btn', { scale: 0.86, duration: 0.18, ease: 'power2.out' })
      .to('.seal-btn', { scale: 0.3, rotation: -25, opacity: 0, duration: 0.45, ease: 'power2.in' })
      .to('.intro__actions, .intro__label', { opacity: 0, duration: 0.4 }, '<')
      .to('.envelope__flap', { rotationX: 180, duration: 0.9, transformPerspective: 1400 }, '-=0.1')
      .set('.envelope__flap', { zIndex: 0 })
      .to('.envelope__letter', { yPercent: -48, duration: 1.0, ease: 'power3.out' }, '-=0.25')
      .to('.curtain--left', { xPercent: -104, duration: 1.7, ease: 'power3.inOut' }, '-=0.35')
      .to('.curtain--right', { xPercent: 104, duration: 1.7, ease: 'power3.inOut' }, '<')
      .to('.curtain', { skewX: (i) => (i ? -1.5 : 1.5), duration: 0.85, yoyo: true, repeat: 1, ease: 'sine.inOut' }, '<')
      .to('.envelope', { y: -30, scale: 0.94, opacity: 0, duration: 0.9, ease: 'power2.in' }, '-=0.6')
      .to(intro, { opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3');
  }

  let seen = false;
  try { seen = sessionStorage.getItem('letter-opened') === '1'; } catch (_) {}

  if (!intro || seen) {
    if (intro) intro.classList.add('is-done');
    requestAnimationFrame(heroIn);
  } else {
    root.classList.add('intro-lock');
    if (lenis) lenis.stop();
    $('.seal-btn', intro).addEventListener('click', openIntro);
    $('.intro__skip', intro).addEventListener('click', endIntro);
    if (hasGSAP && !reduce) {
      gsap.from('.envelope', { y: 40, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.2 });
      gsap.from('.intro__label, .intro__actions', { opacity: 0, duration: 1, delay: 0.7, stagger: 0.15 });
    }
  }

  /* =========================================================
     Hero entrance — the name writes itself
     ========================================================= */
  let heroDone = false;
  function heroIn() {
    if (heroDone || !hasGSAP || reduce) return;
    heroDone = true;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.hero__name', { clipPath: 'inset(-10% 100% -20% 0)' }, { clipPath: 'inset(-10% 0% -20% 0)', duration: 2.4, ease: 'power2.inOut' })
      .from('.hero .eyebrow', { y: 16, opacity: 0, duration: 0.8 }, 0.2)
      .from('.hero__role', { y: 16, opacity: 0, duration: 0.9 }, 1.1)
      .from('.hero__aside > *', { y: 24, opacity: 0, duration: 1, stagger: 0.12 }, 1.3);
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
  $$('.folder__open').forEach((b) => b.addEventListener('click', () => openCase(+b.dataset.project, b)));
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
    gsap.from(el, { y: 32, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  /* giant background words drift slower than content */
  $$('[data-drift]').forEach((el) => {
    gsap.fromTo(el, { xPercent: 6 }, { xPercent: -10, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* hero hand-off: name eases back as About rises over it */
  gsap.to('.hero__grid', { yPercent: 18, opacity: 0.35, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* About — oval frame unmasks the photo; photo parallax inside */
  gsap.fromTo('.portrait', { clipPath: 'ellipse(16% 13% at 50% 50%)' }, {
    clipPath: 'ellipse(72% 72% at 50% 50%)', ease: 'none',
    scrollTrigger: { trigger: '.portrait-wrap', start: 'top 90%', end: 'center 55%', scrub: 0.6 }
  });
  gsap.from('.portrait__lace', { rotation: -6, scale: 0.92, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.portrait-wrap', start: 'top 90%', end: 'center 60%', scrub: 0.6 } });
  const portraitImg = $('.portrait img');
  if (portraitImg) gsap.fromTo(portraitImg, { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.portrait-wrap', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* count-ups (only when the stat holds a real number) */
  $$('[data-count]').forEach((el) => {
    const n = parseFloat(el.textContent.replace(/[^\d.]/g, ''));
    if (!isFinite(n) || /\[/.test(el.textContent)) return;
    const obj = { v: 0 };
    gsap.to(obj, { v: n, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true }, onUpdate: () => { el.textContent = pad(Math.round(obj.v)); } });
  });

  /* Skills — swatches laid down like fabric samples */
  $$('.swatch-row').forEach((row) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 85%', once: true } });
    tl.from(row, { borderTopColor: 'rgba(250,246,238,0)', duration: 0.8 })
      .from($('.swatch-row__label', row), { x: -20, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0)
      .from($$('.swatches li', row), {
        y: 30, opacity: 0, rotation: (i) => (i % 2 ? 7 : -7), duration: 0.9, stagger: 0.07, ease: 'power3.out'
      }, 0.1);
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
        trigger: archive, start: 'top top', end: () => '+=' + dist(),
        pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (self) => {
          const n = visibleFolders().length;
          setCount(Math.min(n, Math.round(self.progress * (n - 1)) + 1));
        }
      }
    });
    // each polaroid slides out a little as its folder reaches centre
    folders.forEach((f) => {
      gsap.fromTo($('.polaroid', f), { y: 0 }, {
        y: -18, ease: 'none',
        scrollTrigger: { trigger: f, containerAnimation: tween, start: 'left 70%', end: 'center 50%', scrub: true }
      });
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

  /* Journey — the programme line draws itself; dots light as it passes */
  gsap.fromTo('.timeline__line', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } });
  $$('.timeline__item').forEach((li) => {
    ScrollTrigger.create({ trigger: li, start: 'top 66%', onEnter: () => li.classList.add('is-lit'), onLeaveBack: () => li.classList.remove('is-lit') });
    gsap.from($('div', li), { x: 30, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 80%', once: true } });
    gsap.from($('.timeline__date', li), { opacity: 0, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: li, start: 'top 80%', once: true } });
  });

  /* Certificates — tickets dealt onto the table */
  gsap.from('.ticket', {
    y: 70, opacity: 0, rotation: (i) => [-7, 3, 8][i % 3], duration: 1.1, stagger: 0.14, ease: 'power3.out',
    scrollTrigger: { trigger: '.tickets', start: 'top 82%', once: true }
  });

  /* Contact — the bow unties as the card arrives */
  const bowTl = gsap.timeline({ scrollTrigger: { trigger: '.rsvp', start: 'top 80%', once: true } });
  bowTl.from('.bow__l', { rotation: 35, transformOrigin: '95% 60%', opacity: 0, duration: 1.1, ease: 'power3.out' })
       .from('.bow__r', { rotation: -35, transformOrigin: '5% 60%', opacity: 0, duration: 1.1, ease: 'power3.out' }, '<0.08');
  gsap.from('.field', { y: 20, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.rsvp__form', start: 'top 70%', once: true } });

  /* Footer — curtains close slowly as you arrive */
  gsap.fromTo('.footer__curtain--l', { xPercent: -100 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.fromTo('.footer__curtain--r', { xPercent: 100 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.from('.footer__seal', { scale: 1.5, opacity: 0, rotation: -15, duration: 0.9, ease: 'power4.out', scrollTrigger: { trigger: '.footer', start: 'top 75%', once: true } });

  /* fonts change layout → recalc once loaded */
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
