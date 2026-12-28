(function () {
  var root = document.documentElement, UI = window.TESL_UI, LIMIT = 40, loading = {}, ready = {};

  function norm(s) { return s.toLowerCase().replace(/ё/g, 'е').replace(/[’‘`]/g, "'"); }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function block(lang) { return document.querySelector('.lang-block[data-lang=' + lang + ']'); }

  var TITLE0 = document.title, ED_RE = /· ([0-9.]+)$/;  // the edition number comes from the page's own <title>
  function setLang(lang, keepQuery) {
    var prev = root.lang;
    root.lang = lang;
    try { localStorage.setItem('tesl_lang', lang); } catch (e) {}
    try { history.replaceState(null, '', location.pathname + '?lang=' + lang); } catch (e) {}
    var ed = (ED_RE.exec(TITLE0) || ['', ''])[1];
    document.title = 'The Elder Scrolls: Legends · ' + (lang === 'ru' ? 'Правила игры' : 'Game Rules') + ' · ' + ed;
    if (keepQuery && prev !== lang) {
      var q = document.getElementById('q-' + prev).value;
      document.getElementById('q-' + lang).value = q;
      search(lang);
    }
    openChapters();
  }

  function load(lang, cb) {
    if (ready[lang]) return cb();
    if (loading[lang]) { loading[lang].push(cb); return; }
    loading[lang] = [cb];
    var s = document.createElement('script');
    s.src = 'assets/search-' + lang + '.js';
    s.onload = function () {
      ready[lang] = window.TESL_INDEX[lang].map(function (e) {
        return { e: e, label: norm(e[1]), title: norm(e[2]), all: norm(e[1] + ' ' + e[2] + ' ' + e[3]) };
      });
      loading[lang].forEach(function (f) { f(); });
    };
    document.head.appendChild(s);
  }

  var WEIGHT = { r: 5, s: 6, t: 7, o: 4, a: 2, b: 2 };

  function snippet(text, words) {
    if (!text) return '';
    var low = norm(text), at = -1;
    words.forEach(function (w) { var i = low.indexOf(w); if (i >= 0 && (at < 0 || i < at)) at = i; });
    var from = at > 70 ? at - 60 : 0, to = Math.min(text.length, from + 230);
    if (from) { var sp = text.indexOf(' ', from); if (sp > 0 && sp < at) from = sp + 1; }
    var cut = text.slice(from, to), lowCut = norm(cut), marks = [];
    words.forEach(function (w) {
      var i = 0;
      while ((i = lowCut.indexOf(w, i)) >= 0) { marks.push([i, i + w.length]); i += w.length; }
    });
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var out = '', pos = 0;
    marks.forEach(function (m) {
      if (m[0] < pos) return;
      out += esc(cut.slice(pos, m[0])) + '<mark>' + esc(cut.slice(m[0], m[1])) + '</mark>';
      pos = m[1];
    });
    out += esc(cut.slice(pos));
    return (from ? '… ' : '') + out + (to < text.length ? ' …' : '');
  }

  function search(lang) {
    var b = block(lang), box = b.querySelector('.results'), raw = document.getElementById('q-' + lang).value.trim();
    var query = norm(raw).replace(/^§\s*/, ''), ui = UI[lang];
    b.classList.toggle('searching', !!query);
    box.hidden = !query;
    if (!query) return;
    var count = box.querySelector('.rcount'), list = box.querySelector('ol'), more = box.querySelector('.rmore');
    if (!ready[lang]) { count.textContent = ui.loading; list.innerHTML = ''; more.textContent = ''; }
    load(lang, function () {
      if (norm(document.getElementById('q-' + lang).value.trim()).replace(/^§\s*/, '') !== query) return;
      var words = query.split(/\s+/), hits = [];
      ready[lang].forEach(function (it) {
        for (var i = 0; i < words.length; i++) if (it.all.indexOf(words[i]) < 0) return;
        var score = WEIGHT[it.e[0]] || 0;
        if (it.label === query) score += 100;
        else if (it.label.indexOf(query) === 0) score += 50 - Math.min(20, it.label.length - query.length);
        else if (it.label.indexOf(query) >= 0) score += 25;
        if (it.title && words.every(function (w) { return it.title.indexOf(w) >= 0; })) score += 20;
        hits.push([score, it.e]);
      });
      hits.sort(function (a, b) { return b[0] - a[0]; });
      count.textContent = hits.length ? ui.results_count.replace('{total}', hits.length) : ui.results_none;
      list.innerHTML = hits.slice(0, LIMIT).map(function (h) {
        var e = h[1];
        return '<li><a href="' + lang + '/' + esc(e[4]) + '"><span class=k>' + ui.kinds[e[0]] + '</span><span class=n>' +
          esc(e[1]) + '</span>' + (e[2] ? '<span class=t>' + esc(e[2]) + '</span>' : '') +
          '<span class=x>' + snippet(e[3], words) + '</span></a></li>';
      }).join('');
      more.textContent = hits.length > LIMIT ? ui.results_more.replace('{n}', LIMIT).replace('{total}', hits.length) : '';
    });
  }

  function openChapters() {
    var wide = window.matchMedia('(min-width: 671px)').matches;
    document.querySelectorAll('.chapter').forEach(function (d) { if (wide) d.open = true; });
  }

  ['ru', 'en'].forEach(function (lang) {
    var input = document.getElementById('q-' + lang), timer;
    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { search(lang); }, 120); });
    input.addEventListener('focus', function () { load(lang, function () {}); });
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { input.value = ''; search(lang); }
      if (ev.key === 'Enter') {
        var first = block(lang).querySelector('.results li a');
        if (first && !block(lang).querySelector('.results').hidden) location.href = first.href;
      }
    });
    var sw = block(lang).querySelector('.switch');
    if (sw) sw.addEventListener('click', function () { setLang(this.dataset.set, true); });
    block(lang).querySelectorAll('.tosearch').forEach(function (a) {
      a.addEventListener('click', function (ev) { ev.preventDefault(); window.scrollTo(0, 0); input.focus(); });
    });
  });
  setLang(root.lang === 'ru' ? 'ru' : 'en', false);
})();
