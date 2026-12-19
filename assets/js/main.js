(function () {
  var nav = document.getElementById('nav'), btn = document.getElementById('menuBtn');
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('#menu a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); });
  });

  var shots = Array.prototype.slice.call(document.querySelectorAll('#gallery img'));
  var lb = document.getElementById('lb'), img = document.getElementById('lbImg'), count = document.getElementById('lbCount');
  var cur = 0, opener = null;
  function show(i) {
    cur = (i + shots.length) % shots.length;
    img.src = shots[cur].src; img.alt = shots[cur].alt;
    count.textContent = (cur + 1) + ' / ' + shots.length;
  }
  function open(i, el) { opener = el; show(i); lb.classList.add('open'); document.getElementById('lbX').focus(); }
  function close() { lb.classList.remove('open'); if (opener) opener.focus(); }
  document.querySelectorAll('#gallery button').forEach(function (b) {
    b.addEventListener('click', function () { open(+b.dataset.i, b); });
  });
  document.getElementById('lbX').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', function () { show(cur - 1); });
  document.getElementById('lbNext').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
})();
