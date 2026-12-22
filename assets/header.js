/* Ortak üst menü: aşağı kaydırınca gizlenir, yukarı kaydırınca gelir; telefonda menü açılır. */
(function () {
  var m = document.querySelector('.ust-m'); if (!m) return;
  var b = m.querySelector('.ust-ac'), kok = document.documentElement, yap = m.classList.contains('yap'), son = scrollY;
  function ac(on) { m.classList.toggle('acik', on); b.setAttribute('aria-expanded', String(on)); }
  b.addEventListener('click', function () { ac(!m.classList.contains('acik')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.classList.contains('acik')) { ac(false); b.focus(); } });
  document.addEventListener('click', function (e) { if (!m.contains(e.target)) ac(false); });
  if (!yap) return;
  function kay() {
    var y = Math.max(0, scrollY), d = y - son; if (Math.abs(d) < 6 && y > 8) return;
    var g = d > 0 && y > 140 && !m.classList.contains('acik'); son = y;
    m.classList.toggle('gizli', g); m.classList.toggle('kay', y > 8); kok.style.setProperty('--ust', g ? '0px' : '72px');
  }
  addEventListener('scroll', kay, { passive: true }); kay();
})();
