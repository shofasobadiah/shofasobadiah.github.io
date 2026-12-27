(function () {
  var P = window.PROJECTS, $ = function (s) { return document.querySelector(s); };
  var home = $('#home-view'), cv = $('#case-view'), links = $('#links'), menu = $('#menu'), BASE = document.title;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('#yr').textContent = new Date().getFullYear();

  // GitHub buttons: each project links to its own repository (p.github). Projects without a URL show an inactive button; set SHOW_PENDING_GITHUB to false to hide those instead.
  var SHOW_PENDING_GITHUB = true;
  var GH_ICON = '<svg class="gh-i" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
  function ghBtn(p) {
    if (p.github) return '<a class="btn ghost gh" href="' + p.github + '" target="_blank" rel="noopener noreferrer" aria-label="View ' + p.title + ' on GitHub (opens in a new tab)">' + GH_ICON + '<span>View on GitHub</span></a>';
    return SHOW_PENDING_GITHUB ? '<span class="btn ghost gh is-off" role="link" aria-disabled="true" title="Repository link coming soon">' + GH_ICON + '<span>View on GitHub</span></span>' : '';
  }
  var EXT = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>';
  function pbiBtn(p, text) {
    return p.powerbi ? '<a class="btn pbi" href="' + p.powerbi + '" target="_blank" rel="noopener noreferrer" aria-label="' + text + ': ' + p.title + ' (opens in a new tab)"><span>' + text + '</span>' + EXT + '</a>' : '';
  }
  $('#grid').innerHTML = P.map(function (p, i) {
    var pdf = (p.links || []).filter(function (l) { return /\.pdf$/.test(l.h); })[0];
    return '<article class="card rv"><a class="thumb" href="#/case/' + p.id + '" tabindex="-1" aria-hidden="true"><div class="win"><div class="dots"><i></i><i></i><i></i></div><img src="' + p.img + '" alt="" width="1600" height="900" loading="lazy"></div></a><div class="body"><p class="num">0' + (i + 1) + '</p><p class="tag">' + p.tag + '</p><h3>' + p.title + '</h3><dl class="pf"><dt>Business problem</dt><dd>' + p.problem + '</dd><dt>Analytical objective</dt><dd>' + p.objective + '</dd><dt>Key contribution</dt><dd>' + p.contribution + '</dd></dl><p class="tools">' + p.tools.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</p><div class="acts">' + pbiBtn(p, 'View Live Power BI Dashboard') + '<a class="btn ghost" href="#/case/' + p.id + '">View Case Study</a>' + ghBtn(p) + (pdf ? '<a class="btn ghost" href="' + pdf.h + '" download>Download Report (PDF)</a>' : '') + '</div></div></article>';
  }).join('');

  // Rotating chart: only verified figures from my case studies. To add a project, add rows to SETS and frames to F.
  var SETS = {
    tn: [['iPhone 17 Pro', 424.5, 91.5, 21.6], ['iPhone 17', 363.5, 80.5, 22.1], ['iPhone 16 Pro', 349.7, 71.9, 20.6], ['Galaxy S24 Ultra', 340.6, 74.3, 21.8], ['MacBook Pro M4', 326.2, 56.7, 17.4, 1], ['iPhone 16', 287.4, 59.8, 20.8], ['Galaxy S24', 251.3, 56.2, 22.4], ['iPhone 15', 241.5, 53.6, 22.2], ['Google Pixel 9', 208.0, 45.1, 21.7], ['MacBook Air M4', 207.4, 36.1, 17.4, 1]],
    sc: [['Internship', 21.6, 1], ['Competition', 84.2], ['Course', 92.3], ['Event', 94.1], ['Engagement', 96.9]],
    sd: [['No start date', 0.0, 1], ['0–30 days', 76.2], ['31–90 days', 59.2], ['91–365 days', 95.5], ['365+ days', 98.0]],
    cd: [['Chocolate', 92.88, 95.06], ['Other', 6.87, 4.69], ['Sugar', 0.25, 0.25]],
    cp: [['Triple Dazzle Caramel', 65.33], ['Scrumdiddlyumptious', 69.44], ['Milk Chocolate', 64.92], ['Fudge Mallows', 66.67], ['Nutty Crunch Surprise', 71.35], ['Lickable Wallpaper', 50.00], ['Kazookles', 7.69], ['Wonka Gum', 52.00], ['Everlasting Gobstopper', 80.00], ['Fizzy Lifting Drinks', 60.00]]
  };
  var HL = { tn: [4, 9], sc: [0], sd: [0], cd: [0], cp: [6] };
  var money = function (v) { return '₦' + v.toFixed(1) + 'M'; }, pct = function (v) { return v.toFixed(1) + '%'; };
  var F = [
    { set: 'tn', p: 'tn', c: 'technova', i: 1, sort: 1, f: money, t: 'TechNova Gadgets: top 10 products', u: 'Ranked by completed revenue · ₦ million', k: 'The biggest revenue products are mostly the biggest profit earners too.' },
    { set: 'tn', p: 'tn', c: 'technova', i: 2, sort: 1, f: money, t: 'TechNova Gadgets: top 10 products', u: 'Re-ranked by completed profit · ₦ million', k: 'Re-sorted by profit, the order barely moves; 9 of the top 10 revenue products stay in the profit top 10.' },
    { set: 'tn', p: 'tn', c: 'technova', i: 3, sort: 1, f: pct, t: 'TechNova Gadgets: top 10 products', u: 'Re-ranked by profit margin', k: 'By margin, the two MacBooks (amber) fall to the bottom: this is why rankings shift.' },
    { set: 'sc', p: 'sp', c: 'student-participation', i: 1, sort: 1, max: 100, f: pct, t: 'Student Participation: by opportunity category', u: 'Share of signups that reached Started or Team Allocated', k: 'Internships are 63% of signups but only 21.6% of them participated.' },
    { set: 'sd', p: 'sp', c: 'student-participation', i: 1, sort: 0, max: 100, f: pct, t: 'Student Participation: by opportunity duration', u: 'Share of signups that participated, by duration', k: 'No start date: 0% participated (3,773 records), which may reflect the outcome, so I flag it as a limitation.' },
    { set: 'cd', p: 'cd', c: 'candy-distributor', i: 1, sort: 1, max: 100, f: pct, t: 'Candy Distributor: sales by product division', u: 'Share of total revenue (US$141,783.63)', k: 'Chocolate, built on five products, generates 92.88% of revenue.' },
    { set: 'cd', p: 'cd', c: 'candy-distributor', i: 2, sort: 1, max: 100, f: pct, t: 'Candy Distributor: sales by product division', u: 'Share of total gross profit (US$93,442.80)', k: 'It also earns 95.06% of gross profit. This is gross profit (revenue minus manufacturing cost), not net profit.' },
    { set: 'cp', p: 'cd', c: 'candy-distributor', i: 1, sort: 1, max: 100, f: pct, t: 'Candy Distributor: gross margin by product', u: 'Top 10 products by revenue', k: 'Kazookles earns only 7.69%: $0.25 of gross profit on a $3.25 unit price.' }
  ];
  var rows = $('#rows'), vt = $('#vt'), vs = $('#vs'), vc = $('#vc'), vl = $('#vl'), pp = $('#pp'), pg = $('#pg'), tabs = document.querySelectorAll('#tabs button'), built = '', H = 29, cur = 0, playing = !reduce, hold = false;
  pg.innerHTML = F.map(function (f, k) { return '<button type="button" aria-label="Show chart ' + (k + 1) + ': ' + f.u + '"></button>'; }).join('');
  function draw(n) {
    cur = n; var f = F[n], S = SETS[f.set], max = f.max || Math.max.apply(null, S.map(function (d) { return d[f.i]; }));
    if (built !== f.set) {
      built = f.set; H = 290 / S.length; rows.classList.add('nt'); rows.style.height = '290px';
      rows.innerHTML = S.map(function (d, k) { return '<div class="r' + (HL[f.set].indexOf(k) > -1 ? ' mb' : '') + '" role="listitem" style="height:' + (H - 8) + 'px;transform:translateY(' + k * H + 'px)"><span class="rk"></span><span class="n">' + d[0] + '</span><span class="b"><i style="width:0"></i></span><span class="v"></span></div>'; }).join('');
      void rows.offsetWidth; rows.classList.remove('nt');
    }
    var ord = S.map(function (d, k) { return k; }); if (f.sort) ord.sort(function (a, b) { return S[b][f.i] - S[a][f.i]; });
    ord.forEach(function (k, pos) { var r = rows.children[k]; r.style.transform = 'translateY(' + pos * H + 'px)'; r.querySelector('i').style.width = (S[k][f.i] / max * 100) + '%'; r.querySelector('.v').textContent = f.f(S[k][f.i]); r.querySelector('.rk').textContent = f.sort ? pos + 1 : ''; });
    [vt, vs, vc].forEach(function (e) { e.style.opacity = 0; });
    setTimeout(function () { vt.textContent = f.t; vs.textContent = f.u; vc.textContent = f.k; [vt, vs, vc].forEach(function (e) { e.style.opacity = 1; }); }, reduce ? 0 : 180);
    vl.href = '#/case/' + f.c;
    tabs.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.p === f.p); });
    pg.querySelectorAll('button').forEach(function (b, k) { b.setAttribute('aria-current', k === n); });
  }
  function setPlay(on) { playing = on; pp.textContent = on ? 'Pause' : 'Play'; }
  tabs.forEach(function (b) { b.addEventListener('click', function () { draw(F.findIndex(function (f) { return f.p === b.dataset.p; })); }); });
  pg.querySelectorAll('button').forEach(function (b, k) { b.addEventListener('click', function () { draw(k); }); });
  pp.addEventListener('click', function () { setPlay(!playing); });
  var v = $('#viz'); ['mouseenter', 'focusin'].forEach(function (ev) { v.addEventListener(ev, function () { hold = true; }); }); ['mouseleave', 'focusout'].forEach(function (ev) { v.addEventListener(ev, function () { hold = false; }); });
  setPlay(playing); draw(0);
  setInterval(function () { if (playing && !hold && !document.hidden) draw((cur + 1) % F.length); }, 4500);

  // Gallery lightbox (screenshots) and project resource links
  var curP = null, opener = null;
  function openLB(list, i) {
    var idx = i, lb = document.createElement('div'); opener = document.activeElement;
    lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = '<button class="lb-x" aria-label="Close">×</button><button class="lb-p" aria-label="Previous">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-n" aria-label="Next">›</button>';
    var im = lb.querySelector('img'), cp = lb.querySelector('figcaption');
    function show() { var s = list[idx]; im.src = s.src; im.alt = s.alt || ''; cp.textContent = (list.length > 1 ? (idx + 1) + ' of ' + list.length + (s.cap ? ': ' : '') : '') + (s.cap || ''); lb.classList.toggle('one', list.length < 2); }
    function go(dv) { idx = (idx + dv + list.length) % list.length; show(); }
    function close() { lb.remove(); document.removeEventListener('keydown', key); if (opener && opener.focus) opener.focus(); }
    function key(e) { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); }
    lb.addEventListener('click', function (e) { var t = e.target; if (t.classList.contains('lb-p')) go(-1); else if (t.classList.contains('lb-n')) go(1); else if (t.tagName !== 'IMG' && t.tagName !== 'FIGCAPTION') close(); });
    document.addEventListener('keydown', key); show(); document.body.appendChild(lb); lb.querySelector('.lb-x').focus();
  }
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var g = t.closest('[data-shot]'); if (g && curP && curP.shots) { e.preventDefault(); openLB(curP.shots, +g.dataset.shot); return; }
    var a = t.closest('a.shot'); if (a && /\.webp$/.test(a.getAttribute('href'))) { e.preventDefault(); var i0 = a.querySelector('img'); openLB([{ src: a.getAttribute('href'), alt: i0 ? i0.alt : '', cap: '' }], 0); }
  });
  function resBar(p) {
    var h = '<div class="res" aria-label="Project resources">';
    h += pbiBtn(p, 'Explore Live Power BI Dashboard');
    if (p.shots && p.shots.length) h += '<button type="button" class="btn ghost" data-shot="0">Dashboard screenshots (' + p.shots.length + ')</button>';
    if (p.github) h += ghBtn(p);
    (p.links || []).forEach(function (l) { h += '<a class="btn ghost" href="' + l.h + '" target="_blank" rel="noopener">' + l.t + '</a>'; });
    return h + '</div>';
  }
  function gallery(p) {
    if (!p.shots || !p.shots.length) return '';
    return '<h3>Dashboard screenshots</h3><div class="gal">' + p.shots.map(function (s, i) { return '<button type="button" class="gt" data-shot="' + i + '"><img src="' + s.src + '" alt="' + s.alt + '" loading="lazy" width="1600" height="900"><span>' + s.cap + '</span></button>'; }).join('') + '</div><p class="cap">Click a screenshot to enlarge it, then use the arrows to move between pages.</p>';
  }

  // Scroll reveal
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { threshold: .02 }) : null;
  function reveal(root) { root.querySelectorAll('section:not(.hero) > .wrap, .rv').forEach(function (el) { el.classList.add('rv'); if (io) io.observe(el); else el.classList.add('in'); }); }
  reveal(document);

  var REN = { 'Data quality challenges': 'Data quality assessment', 'Verified findings': 'Key findings' };
  function dashSection(p) {
    var live = p.powerbi ? '<div class="dcard"><span>Explore the live Power BI report and interact with the available filters, slicers and visualizations.</span>' + pbiBtn(p, 'Explore Live Power BI Dashboard') + '</div>' : '<p>The original Power BI dashboard is shown below.</p>';
    return live + gallery(p);
  }
  function caseSections(p) {
    var out = []; p.case.forEach(function (s) { out.push([REN[s[0]] || s[0], s[1]]); if (s[0] === 'Key performance indicators') out.push(['Dashboard and visualizations', dashSection(p)]); }); return out;
  }
  function route() {
    // Old #/dashboard/<id> bookmarks open the case study instead.
    var h = location.hash, m = h.match(/^#\/(?:case|dashboard)\/([\w-]+)/), p = m && P.find(function (x) { return x.id === m[1]; });
    links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); document.body.classList.toggle('case-page', !!p);
    if (p) {
      home.hidden = true; cv.hidden = false; curP = p;
      cv.innerHTML = '<p><a href="#projects">← Back to projects</a></p><div class="chead"><p class="tag">' + p.tag + '</p><h1 id="ct" tabindex="-1">' + p.title + '</h1><p class="lead">' + p.problem + '</p>' + resBar(p) + '</div><div class="cbody">' + caseSections(p).map(function (s, i) { return '<section><h2>' + (i + 1) + '. ' + s[0] + '</h2>' + s[1] + '</section>'; }).join('') + '</div>';
      document.title = p.title + ' | Case study | Shofas Faith Obadiah';
      window.scrollTo(0, 0); $('#ct').focus({ preventScroll: true });
    } else {
      home.hidden = false; cv.hidden = true; document.title = BASE;
      var e = h.length > 1 && document.getElementById(h.slice(1)); if (e) e.scrollIntoView(); else window.scrollTo(0, 0);
    }
  }
  menu.addEventListener('click', function () { var o = links.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  window.addEventListener('hashchange', route); route();
})();

// Theme, menu, active navigation and back-to-top
(function () {
  var d = document.documentElement, btn = document.getElementById('theme'), meta = document.querySelector('meta[name="theme-color"]');
  var links = document.getElementById('links'), menu = document.getElementById('menu'), top = document.getElementById('top');
  function setTheme(t, save) {
    d.setAttribute('data-theme', t);
    var label = 'Switch to ' + (t === 'dark' ? 'light' : 'dark') + ' mode';
    btn.setAttribute('aria-label', label); btn.title = label; meta.content = t === 'dark' ? '#07101f' : '#f5f7fb';
    if (save) try { localStorage.setItem('theme', t); } catch (e) {}
  }
  function saved() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
  setTheme(d.getAttribute('data-theme'));
  btn.addEventListener('click', function () { setTheme(d.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true); });
  if (window.matchMedia) { var mq = matchMedia('(prefers-color-scheme: light)'); if (mq.addEventListener) mq.addEventListener('change', function (e) { if (!saved()) setTheme(e.matches ? 'light' : 'dark'); }); }
  window.addEventListener('storage', function (e) { if (e.key === 'theme' && e.newValue) setTheme(e.newValue); });
  function closeMenu() { links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
  links.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && links.classList.contains('open')) { closeMenu(); menu.focus(); } });
  function onScroll() {
    top.classList.toggle('show', window.scrollY > 400);
    var cur = location.hash.indexOf('#/') === 0 ? 'projects' : 'home';
    if (cur === 'home') document.querySelectorAll('#home-view > section').forEach(function (s) { if (s.getBoundingClientRect().top < 160) cur = s.id; });
    if (location.hash.indexOf('#/') !== 0 && window.scrollY > 400 && innerHeight + scrollY >= d.scrollHeight - 4) cur = 'contact';
    links.querySelectorAll('a').forEach(function (a) { if (a.getAttribute('href') === '#' + cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  top.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    document.querySelector('.brand').focus({ preventScroll: true });
  });
  window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('hashchange', onScroll); onScroll();
})();

// Copy the phone number from the call fallback
(function () {
  var btn = document.getElementById('copyphone'), num = document.getElementById('phone'), msg = document.getElementById('copymsg');
  btn.addEventListener('click', function () {
    function fail() { var r = document.createRange(); r.selectNodeContents(num); var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); msg.textContent = 'Number selected. Copy it manually.'; }
    if (!navigator.clipboard) return fail();
    navigator.clipboard.writeText(num.textContent).then(function () { msg.textContent = 'Copied'; }, fail);
  });
})();
