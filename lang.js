/* INYU public pages - one language at a time (owner, 2026-12-01).
   English by default; Hebrew when the browser prefers Hebrew; a choice made with the English | עברית switch is kept
   (localStorage) across pages and visits. A ?lang=en|he link sets the choice. Pages that exist as a pair
   (privacy-en/he, terms-en/he) move to the file in the chosen language; one-file pages show the chosen section. */
(function () {
  var KEY = 'inyu-lang';
  var root = document.documentElement;
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(l) { try { localStorage.setItem(KEY, l); } catch (e) {} }
  function fromBrowser() {
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var c = String(list[i]).toLowerCase();
      if (c.indexOf('he') === 0 || c.indexOf('iw') === 0) return 'he';
      if (c.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }
  var asked = (location.search.match(/[?&]lang=(en|he)(?:&|$)/) || [])[1];
  if (asked) save(asked);
  var s = saved();
  var want = asked || (s === 'en' || s === 'he' ? s : fromBrowser());
  var pair = root.getAttribute('data-pair');
  if (pair) {
    if (want !== root.getAttribute('lang')) { location.replace(pair + '-' + want + '.html' + location.hash); return; }
  } else {
    root.setAttribute('lang', want);
    root.setAttribute('dir', want === 'he' ? 'rtl' : 'ltr');
    var t = root.getAttribute('data-title-' + want);
    if (t) document.title = t;
  }
  document.addEventListener('DOMContentLoaded', function () {
    var cur = root.getAttribute('lang');
    var links = document.querySelectorAll('.lang-switch a[data-set]');
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute('data-set') === cur) links[i].setAttribute('aria-current', 'true');
      else links[i].removeAttribute('aria-current');
    }
  });
})();
