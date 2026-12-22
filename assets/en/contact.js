
(function () {
  var WA = '4553514200';                             // ülke koduyla, yalnız rakam: örn. 4512345678
  var MAIL = 'm.cansasmaz@gmail.com';
  var opt = document.querySelector('input[name="opt"][value="birlikte"]');
  var cta = document.querySelector('.buy-cta'), btn = document.getElementById('buy-btn');
  if (!opt || !cta || !btn) return;
  var urun = (document.querySelector('.cs-localnav-title') || {}).textContent || document.title;
  var f = document.createElement('form'); f.className = 'together'; f.id = 'beraber'; f.hidden = true; f.noValidate = true;
  f.innerHTML = '<div><h3>Let\'s build it together</h3><p>Tell me what you want and add your measurements. The form opens a ready message for WhatsApp or email.</p></div>' +
    '<div class="row2"><label for="bf-ad">Your name<input id="bf-ad" autocomplete="name" required></label>' +
    '<label for="bf-ul">Email or phone<input id="bf-ul" autocomplete="email" required></label></div>' +
    '<label for="bf-ne">What would you like to make?<textarea id="bf-ne" required placeholder="E.g. a 140 cm wide desk with two drawers. Dark grey profile, blue panel."></textarea></label>' +
    '<label for="bf-kod">Configuration code<input id="bf-kod" placeholder="From the Customize tab"></label>' +
    '<p class="err" id="bf-err" role="alert"></p>' +
    '<div class="send">' + (WA ? '<button class="cs-btn cs-btn-primary" type="button" data-to="wa">Send by WhatsApp</button>' : '') +
    '<button class="cs-btn ' + (WA ? 'cs-btn-secondary' : 'cs-btn-primary') + '" type="button" data-to="mail">Send by email</button></div>' +
    '<p>If your email app doesn\'t open, my address is: <span class="mono" style="user-select:all">' + MAIL + '</span></p>';
  cta.parentNode.insertBefore(f, cta.nextSibling);
  function kod() { var c = document.querySelector('.cfg-code'); return c ? c.textContent.trim() : ''; }
  function sync() {
    var on = opt.checked; f.hidden = !on;
    if (on) { btn.textContent = 'Fill in the form'; btn.href = '#beraber'; btn.removeAttribute('target'); if (!document.getElementById('bf-kod').value) document.getElementById('bf-kod').value = kod(); }
  }
  Array.prototype.forEach.call(document.querySelectorAll('input[name="opt"]'), function (r) { r.addEventListener('change', function () { setTimeout(sync, 0); }); });
  btn.addEventListener('click', function (e) { if (opt.checked) { e.preventDefault(); f.hidden = false; document.getElementById('bf-ad').focus(); } });
  f.addEventListener('submit', function (e) { e.preventDefault(); });
  f.addEventListener('click', function (e) {
    var b = e.target.closest('[data-to]'); if (!b) return;
    var v = function (id) { return document.getElementById(id).value.trim(); }, err = document.getElementById('bf-err');
    if (!v('bf-ad') || !v('bf-ul') || !v('bf-ne')) { err.textContent = 'Just enter your name, your contact details and what you want.'; return; }
    err.textContent = '';
    var txt = 'Hi Can, let\'s build a ' + urun.trim() + ' together.\n\n' + v('bf-ne') + '\n\nName: ' + v('bf-ad') + '\nContact: ' + v('bf-ul') + (v('bf-kod') ? '\nCode: ' + v('bf-kod') : '') + '\nPage: ' + location.href.split('#')[0];
    if (b.dataset.to === 'wa') window.location.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(txt);
    else window.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(urun.trim() + ' · let\'s build it together') + '&body=' + encodeURIComponent(txt);
  });
})();
