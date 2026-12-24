/* Christmas edition — added on top of the default design, never in place of it.
   Hanging glass baubles + a gift tag in the hero, a holly sprig by the bow, soft snow on the dark sections. */
(function () {
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';
  var uid = 0;

  /* ---------- a vintage glass bauble ---------- */
  var FINISH = {
    pearl:     { stops: ['#FFFDF8', '#F1EADF', '#D6CBBB', '#9F9383'], band: '#141011', rim: 'rgba(255,255,255,.55)' },
    onyx:      { stops: ['#5A4F50', '#2A2223', '#141011', '#050404'], band: '#F3ECE0', rim: 'rgba(243,236,224,.28)' },
    champagne: { stops: ['#F6EEDF', '#DCCDB2', '#B3A285', '#6F634F'], band: '#141011', rim: 'rgba(255,250,240,.5)' }
  };
  function bauble(kind) {
    var f = FINISH[kind], id = 'xm' + (++uid);
    // the lace band follows the curve of the glass: two arcs, scallops and pearls along the lower one
    var q = function (t, y0, y1) { var x = (1 - t) * (1 - t) * 4 + 2 * (1 - t) * t * 60 + t * t * 116; var y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * y1 + t * t * y0; return [x, y]; };
    var scallops = '', pearls = '';
    for (var i = 0; i <= 14; i++) {
      var p = q(i / 14, 97, 113);
      scallops += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4.3"/>';
      if (i < 14) { var p2 = q((i + 0.5) / 14, 104, 120); pearls += '<circle cx="' + p2[0].toFixed(1) + '" cy="' + p2[1].toFixed(1) + '" r="1.25"/>'; }
    }
    var net = '';
    for (var k = -6; k < 30; k++) net += 'M' + (k * 5) + ' 70L' + (k * 5 + 60) + ' 130M' + (k * 5 + 60) + ' 70L' + (k * 5) + ' 130';
    return '' +
      '<svg class="xm-ball" viewBox="0 0 120 150" aria-hidden="true">' +
      '<defs>' +
        '<radialGradient id="' + id + 'g" cx=".36" cy=".3" r=".78">' +
          '<stop offset="0" stop-color="' + f.stops[0] + '"/><stop offset=".35" stop-color="' + f.stops[1] + '"/>' +
          '<stop offset=".78" stop-color="' + f.stops[2] + '"/><stop offset="1" stop-color="' + f.stops[3] + '"/></radialGradient>' +
        '<linearGradient id="' + id + 'c" x1="0" x2="1"><stop offset="0" stop-color="#8D8172"/><stop offset=".3" stop-color="#EDE5D6"/>' +
          '<stop offset=".55" stop-color="#B9AD9A"/><stop offset=".8" stop-color="#E3DACB"/><stop offset="1" stop-color="#7E7364"/></linearGradient>' +
        '<radialGradient id="' + id + 'h" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
        '<clipPath id="' + id + 'k"><circle cx="60" cy="92" r="55"/></clipPath>' +
        '<clipPath id="' + id + 'n"><path d="M4 97Q60 113 116 97V112Q60 128 4 112Z"/></clipPath>' +
      '</defs>' +
      '<circle cx="60" cy="9" r="5.2" fill="none" stroke="#CFC3B0" stroke-width="1.8"/>' +
      '<circle cx="60" cy="92" r="55" fill="url(#' + id + 'g)"/>' +
      '<g clip-path="url(#' + id + 'k)">' +
        '<path d="M4 82Q60 98 116 82V97Q60 113 4 97Z" fill="' + f.band + '" opacity=".9"/>' +
        '<path d="' + net + '" stroke="' + f.band + '" stroke-width=".5" opacity=".45" clip-path="url(#' + id + 'n)" fill="none"/>' +
        '<g fill="' + f.band + '" opacity=".9">' + scallops + '</g>' +
        '<g fill="' + f.band + '" opacity=".85">' + pearls + '</g>' +
        '<path d="M4 82Q60 98 116 82" fill="none" stroke="' + f.band + '" stroke-width="1" opacity=".6"/>' +
        '<ellipse cx="60" cy="152" rx="46" ry="16" fill="#000" opacity=".22"/>' +
      '</g>' +
      '<circle cx="60" cy="92" r="54.4" fill="none" stroke="' + f.rim + '" stroke-width="1.1"/>' +
      '<ellipse cx="40" cy="64" rx="17" ry="10" transform="rotate(-32 40 64)" fill="url(#' + id + 'h)" opacity=".75"/>' +
      '<circle cx="35.5" cy="58.5" r="2.4" fill="#fff" opacity=".9"/>' +
      '<path d="M84 128Q98 118 104 101" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".18"/>' +
      '<rect x="47" y="13" width="26" height="15" rx="2.5" fill="url(#' + id + 'c)"/>' +
      '<path d="M51 14.5V26.5M55 14.5V26.5M59 14.5V26.5M63 14.5V26.5M67 14.5V26.5" stroke="#6F6557" stroke-width=".6" opacity=".55"/>' +
      '<rect x="45.5" y="26" width="29" height="3.2" rx="1.6" fill="#A99D8A"/>' +
      '</svg>';
  }

  /* ---------- the gift tag ---------- */
  function tag() {
    return '' +
      '<svg class="xm-tagcard" viewBox="0 0 96 150" aria-hidden="true">' +
      '<path d="M20 2H76L94 20V146Q94 148 92 148H4Q2 148 2 146V20Z" fill="#FAF6EE" stroke="#CEC5BA" stroke-width="1"/>' +
      '<path d="M22 9H74L87 22V140H9V22Z" fill="none" stroke="#141011" stroke-width=".6" stroke-dasharray="2 2.4" opacity=".45"/>' +
      '<circle cx="48" cy="20" r="5" fill="#141011" opacity=".9"/><circle cx="48" cy="20" r="6.6" fill="none" stroke="#CFC3B0" stroke-width="1.4"/>' +
      '<text x="48" y="74" text-anchor="middle" class="xm-tagtext">merry</text>' +
      '<text x="48" y="104" text-anchor="middle" class="xm-tagtext">christmas</text>' +
      '<path d="M30 120H66" stroke="#141011" stroke-width=".6" opacity=".4"/>' +
      '<text x="48" y="134" text-anchor="middle" class="xm-tagfrom">love, celine</text>' +
      '</svg>';
  }

  /* ---------- a holly sprig: two leaves and three berries ---------- */
  function leaf(len, wid) {
    // a holly leaf: spines alternate along both edges
    var n = 4, top = [], bot = [];
    for (var i = 0; i <= n; i++) {
      var t = i / n, x = t * len, w = Math.sin(Math.PI * t) * wid;
      top.push([x, -w]); bot.push([x, w]);
    }
    var dpath = 'M0 0';
    for (var a = 1; a <= n; a++) {
      var p0 = top[a - 1], p1 = top[a];
      dpath += 'Q' + ((p0[0] + p1[0]) / 2).toFixed(1) + ' ' + ((p0[1] + p1[1]) / 2 + wid * 0.32).toFixed(1) + ' ' + p1[0].toFixed(1) + ' ' + (p1[1] - (a < n ? wid * 0.14 : 0)).toFixed(1);
    }
    for (var b = n - 1; b >= 0; b--) {
      var r0 = bot[b + 1], r1 = bot[b];
      dpath += 'Q' + ((r0[0] + r1[0]) / 2).toFixed(1) + ' ' + ((r0[1] + r1[1]) / 2 - wid * 0.32).toFixed(1) + ' ' + r1[0].toFixed(1) + ' ' + (r1[1] + (b > 0 ? wid * 0.14 : 0)).toFixed(1);
    }
    return dpath + 'Z';
  }
  function holly() {
    var id = 'xmh' + (++uid), L = leaf(78, 17);
    return '' +
      '<svg class="xm-holly" viewBox="0 0 170 110" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F5240"/><stop offset="1" stop-color="#14281D"/></linearGradient>' +
      '<radialGradient id="' + id + 'b" cx=".35" cy=".32" r=".7"><stop offset="0" stop-color="#C2414A"/><stop offset=".6" stop-color="#8A1C25"/><stop offset="1" stop-color="#4E0E14"/></radialGradient></defs>' +
      '<g transform="translate(84 58) rotate(-158)"><path d="' + L + '" fill="url(#' + id + 'l)"/><path d="M4 0H74" stroke="#5E8670" stroke-width="1.2" opacity=".7"/></g>' +
      '<g transform="translate(86 58) rotate(-18)"><path d="' + L + '" fill="url(#' + id + 'l)"/><path d="M4 0H74" stroke="#5E8670" stroke-width="1.2" opacity=".7"/></g>' +
      '<g><circle cx="78" cy="62" r="9.5" fill="url(#' + id + 'b)"/><circle cx="95" cy="60" r="9" fill="url(#' + id + 'b)"/><circle cx="87" cy="75" r="9.5" fill="url(#' + id + 'b)"/>' +
      '<g fill="#fff" opacity=".7"><circle cx="75" cy="58.5" r="2"/><circle cx="92" cy="56.5" r="1.9"/><circle cx="84" cy="71.5" r="2"/></g></g>' +
      '</svg>';
  }

  /* ---------- the hanging layer in the hero ---------- */
  var HANG = [
    { kind: 'pearl',     x: 7,  len: 150, size: 92, dur: 7.2, delay: -1.4 },
    { kind: 'onyx',      x: 15, len: 250, size: 64, dur: 6.1, delay: -3.1 },
    { kind: 'champagne', x: 86, len: 200, size: 78, dur: 6.8, delay: -2.2 },
    { kind: 'tag',       x: 94, len: 110, size: 58, dur: 5.6, delay: -0.6 }
  ];
  var hangs = [];
  function build() {
    var hero = d.querySelector('.hero');
    if (!hero) return;
    var layer = d.createElement('div');
    layer.className = 'xm-layer';
    HANG.forEach(function (h, i) {
      var el = d.createElement('div');
      el.className = 'xm-hang xm-hang--' + h.kind + ' xm-hang--' + (i + 1);
      el.style.cssText = '--x:' + h.x + '%;--len:' + h.len + 'px;--size:' + h.size + 'px;--dur:' + h.dur + 's;--delay:' + h.delay + 's';
      el.innerHTML = '<div class="xm-sway"><div class="xm-swing">' +
        '<span class="xm-ribbon"></span>' +
        (h.kind === 'tag' ? tag() : bauble(h.kind)) +
        '<img class="xm-bow" src="assets/bow.png" alt="" width="700" height="700">' +
        '</div></div>';
      layer.appendChild(el);
      hangs.push(el);
    });
    hero.insertBefore(layer, hero.firstChild);

    // a small sprig of holly tucked under the bow
    var lockup = d.querySelector('.hero__lockup');
    if (lockup) { var hs = d.createElement('span'); hs.className = 'xm-hollywrap'; hs.innerHTML = holly(); lockup.appendChild(hs); }

    // touch or brush past a bauble and it swings, then settles back
    hangs.forEach(function (el) {
      var sw = el.querySelector('.xm-swing'), lastX = null, busy = null;
      function swing(dir) {
        if (reduce) return;
        if (busy) busy.cancel();
        var a = 13 * dir;
        busy = sw.animate([
          { transform: 'rotate(0deg)' }, { transform: 'rotate(' + a + 'deg)', offset: 0.18 },
          { transform: 'rotate(' + (-a * 0.62) + 'deg)', offset: 0.42 }, { transform: 'rotate(' + (a * 0.34) + 'deg)', offset: 0.64 },
          { transform: 'rotate(' + (-a * 0.14) + 'deg)', offset: 0.83 }, { transform: 'rotate(0deg)' }
        ], { duration: 2200, easing: 'cubic-bezier(.33,.0,.3,1)' });
      }
      var hit = el.querySelector('.xm-ball, .xm-tagcard');
      hit.addEventListener('pointermove', function (e) { lastX = e.clientX; });
      hit.addEventListener('pointerenter', function (e) {
        var r = hit.getBoundingClientRect();
        swing(e.clientX < r.left + r.width / 2 ? 1 : -1);
      });
      hit.addEventListener('click', function (e) {
        var r = hit.getBoundingClientRect();
        swing(e.clientX < r.left + r.width / 2 ? 1 : -1);
      });
    });
  }

  /* ---------- the decorations arrive once the intro has handed over ---------- */
  function arrive() {
    if (root.classList.contains('xm-on')) return;
    root.classList.add('xm-on');
    if (reduce) return;
    hangs.forEach(function (el, i) {
      el.animate([{ transform: 'translate(-50%, -105%)' }, { transform: 'translate(-50%, 0)' }],
        { duration: 1500, delay: 500 + i * 160, easing: 'cubic-bezier(.2,.9,.25,1.12)', fill: 'backwards' });
    });
  }
  function waitForIntro() {
    if (!d.getElementById('intro') && !root.classList.contains('intro-lock')) { setTimeout(arrive, 300); return; }
    var mo = new MutationObserver(function () {
      if (!root.classList.contains('intro-lock') || !d.getElementById('intro')) { mo.disconnect(); arrive(); }
    });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
    mo.observe(d.body, { childList: true });
    setTimeout(function () { mo.disconnect(); arrive(); }, 15000);   // never leave them hidden
  }

  /* ---------- soft snow on the dark sections ---------- */
  function snow(host, density) {
    if (reduce || !host) return;
    var cv = d.createElement('canvas');
    cv.className = 'xm-snow';
    host.insertBefore(cv, host.firstChild);
    var ctx = cv.getContext('2d'), flakes = [], W = 0, H = 0, dpr = 1, on = false, raf = 0, last = 0;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = host.clientWidth; H = host.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      var n = Math.round(Math.min(110, W * H / density));
      while (flakes.length < n) flakes.push(make(true));
      flakes.length = n;
    }
    function make(anyY) {
      var depth = Math.random();
      return { x: Math.random() * W, y: anyY ? Math.random() * H : -8, r: 0.7 + depth * 2.1, vy: 14 + depth * 32, a: 0.25 + depth * 0.5, ph: Math.random() * 6.28, sw: 6 + Math.random() * 16 };
    }
    function tick(t) {
      raf = 0;
      if (!on) return;
      var dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.vy * dt; f.ph += dt * 0.9;
        if (f.y > H + 6) { flakes[i] = make(false); continue; }
        ctx.globalAlpha = f.a;
        ctx.fillStyle = '#F3ECE0';
        ctx.beginPath(); ctx.arc(f.x + Math.sin(f.ph) * f.sw, f.y, f.r, 0, 6.2832); ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }
    function set(v) { on = v && !d.hidden; if (on && !raf) { last = 0; raf = requestAnimationFrame(tick); } }
    size();
    window.addEventListener('resize', function () { size(); });
    var vis = false;
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; set(vis); }).observe(host);
    d.addEventListener('visibilitychange', function () { set(vis); });
  }

  function start() {
    build();
    waitForIntro();
    snow(d.querySelector('.hero'), 9000);
    snow(d.querySelector('.footer'), 7000);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
})();
