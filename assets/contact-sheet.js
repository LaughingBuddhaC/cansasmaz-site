/* E-posta butonları: tarayıcıda e-posta uygulaması yoksa mailto: hiçbir şey yapmaz.
   Bu yüzden tıklayınca küçük bir pencere açılır: Gmail'de yaz, e-posta uygulamasında aç, adresi kopyala. */
(function () {
  var css = '.cs-sheet{position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.35);opacity:0;transition:opacity .2s}' +
    '.cs-sheet.on{opacity:1}@media(min-width:640px){.cs-sheet{align-items:center}}' +
    '.cs-card{width:min(420px,100%);background:var(--surface,#fff);color:var(--text,#1d1d1f);border-radius:22px 22px 0 0;padding:22px 20px calc(20px + env(safe-area-inset-bottom));box-shadow:0 20px 60px rgba(0,0,0,.25);font:15px/1.45 Inter,system-ui,sans-serif}' +
    '@media(min-width:640px){.cs-card{border-radius:22px}}' +
    '.cs-card h3{margin:0 0 4px;font-size:19px;font-weight:600;letter-spacing:-.01em}.cs-card p{margin:0 0 16px;color:#6e6e73;font-size:14px}' +
    '.cs-card a,.cs-card button{display:flex;align-items:center;justify-content:center;width:100%;box-sizing:border-box;margin:8px 0 0;padding:13px 16px;border-radius:14px;border:0;font:600 15px Inter,system-ui,sans-serif;cursor:pointer;text-decoration:none}' +
    '.cs-card .p{background:#E34520;color:#fff}.cs-card .s{background:#f2f2f4;color:#1d1d1f}.cs-card .x{background:none;color:#6e6e73;font-weight:500}' +
    '.cs-mail{font:500 14px "JetBrains Mono",ui-monospace,monospace;color:#1d1d1f;background:#f5f5f7;border-radius:10px;padding:8px 10px;margin-bottom:6px;word-break:break-all}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var tr = (document.documentElement.lang || 'tr').slice(0, 2) !== 'en';
  var T = tr ? { h: 'Bana yaz', p: 'Mesajın konusu hazır. Hangi yoldan yazmak istersin?', g: 'Gmail’de yaz', m: 'E-posta uygulamasında aç', c: 'Adresi kopyala', ok: 'Kopyalandı', x: 'Kapat', ig: 'Instagram’dan yaz',
                   nh: 'Hazır olunca haber vereyim', np: 'Bültene kaydol; bu ürün ve yeni DIY paketleri hazır olunca ilk sen duy. İstediğin an tek tıkla ayrılabilirsin.', nb: 'Bültene kaydol', no: 'ya da bana doğrudan yaz' }
                 : { h: 'Write to me', p: 'The subject is ready. How would you like to write?', g: 'Write in Gmail', m: 'Open in mail app', c: 'Copy address', ok: 'Copied', x: 'Close', ig: 'Message me on Instagram',
                   nh: 'I’ll let you know', np: 'Join the newsletter and be the first to hear when this and new DIY packs are ready. Unsubscribe anytime in one click.', nb: 'Join the newsletter', no: 'or write to me directly' };
  var NEWS = 'https://cans-newsletter-8cb32c.beehiiv.com/subscribe', IG = 'https://ig.me/m/cansasmaz';
  function open(href) {
    var u = href.replace(/^mailto:/i, ''), q = u.indexOf('?'), to = decodeURIComponent(q < 0 ? u : u.slice(0, q));
    var params = new URLSearchParams(q < 0 ? '' : u.slice(q + 1)), su = params.get('subject') || '', body = params.get('body') || '';
    var gm = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to) + '&su=' + encodeURIComponent(su) + (body ? '&body=' + encodeURIComponent(body) : '');
    var w = document.createElement('div'); w.className = 'cs-sheet'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
    w.innerHTML = '<div class="cs-card"><h3></h3><p></p><div class="cs-mail"></div>' +
      '<a class="p" target="_blank" rel="noopener"></a><a class="s m"></a><a class="s ig" target="_blank" rel="noopener"></a><button class="s c" type="button"></button><button class="x" type="button"></button></div>';
    var c = w.firstChild;
    c.querySelector('h3').textContent = T.h; c.querySelector('p').textContent = T.p; c.querySelector('.cs-mail').textContent = to + (su ? ' · ' + su : '');
    var g = c.querySelector('.p'); g.href = gm; g.textContent = T.g;
    var m = c.querySelector('.m'); m.href = href; m.textContent = T.m;
    var ig = c.querySelector('.ig'); ig.href = IG; ig.textContent = T.ig;
    if (/haber ver|notify|let me know/i.test(su)) {
      c.querySelector('h3').textContent = T.nh; c.querySelector('p').textContent = T.np;
      var nb = document.createElement('a'); nb.className = 'p'; nb.target = '_blank'; nb.rel = 'noopener'; nb.href = NEWS; nb.textContent = T.nb;
      c.insertBefore(nb, c.querySelector('.cs-mail'));
      var sep = document.createElement('p'); sep.textContent = T.no; sep.style.margin = '14px 0 0'; c.insertBefore(sep, c.querySelector('.cs-mail'));
      g.className = 's'; c.querySelector('.cs-mail').style.marginTop = '8px';
    }
    var cp = c.querySelector('.c'); cp.textContent = T.c;
    cp.onclick = function () { (navigator.clipboard ? navigator.clipboard.writeText(to) : Promise.reject()).then(function () { cp.textContent = T.ok; }, function () { cp.textContent = to; }); };
    var x = c.querySelector('.x'); x.textContent = T.x;
    function close() { w.classList.remove('on'); setTimeout(function () { w.remove(); }, 200); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    x.onclick = close; w.onclick = function (e) { if (e.target === w) close(); };
    document.addEventListener('keydown', esc);
    document.body.appendChild(w); requestAnimationFrame(function () { w.classList.add('on'); }); g.focus();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!a || a.closest('.cs-sheet')) return;
    e.preventDefault(); open(a.getAttribute('href'));
  }, true);
})();
