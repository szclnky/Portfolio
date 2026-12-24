/* Seasonal editions.
   The default design is never changed: on an event's dates a themed layer is added on top of it,
   and on every other date the site is exactly the default.
   Preview an edition any day with ?event=christmas, or force the default with ?event=none */
(function () {
  var EVENTS = [
    { name: 'christmas', from: [12, 1], to: [1, 6] }   // Dec 1 to Jan 6 (Three Kings)
  ];
  var now = new Date();
  var md = (now.getMonth() + 1) * 100 + now.getDate();
  function inRange(e) {
    var a = e.from[0] * 100 + e.from[1], b = e.to[0] * 100 + e.to[1];
    return a <= b ? (md >= a && md <= b) : (md >= a || md <= b);   // ranges may wrap past New Year
  }
  function byName(n) { for (var i = 0; i < EVENTS.length; i++) if (EVENTS[i].name === n) return EVENTS[i]; return null; }
  var q = /[?&]event=([a-z-]+)/.exec(location.search);
  var pick = null;
  if (q) pick = q[1] === 'none' ? null : byName(q[1]);
  else for (var i = 0; i < EVENTS.length; i++) if (inRange(EVENTS[i])) { pick = EVENTS[i]; break; }
  if (!pick) return;
  document.documentElement.setAttribute('data-event', pick.name);
  var css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = 'css/events/' + pick.name + '.css';
  document.head.appendChild(css);
  var js = document.createElement('script');
  js.src = 'js/events/' + pick.name + '.js'; js.async = true;
  document.head.appendChild(js);
})();
