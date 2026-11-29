// Lọc theo khu vực (trang danh sách) và form demo (không gửi đi đâu)
(function () {
  var chips = document.querySelectorAll('.chip[data-f]');
  if (chips.length) {
    var cards = document.querySelectorAll('#list .card');
    var empty = document.querySelector('.empty');
    var apply = function (f) {
      var n = 0;
      chips.forEach(function (c) { c.classList.toggle('on', c.dataset.f === f); });
      cards.forEach(function (c) { var show = !f || c.dataset.area === f; c.hidden = !show; if (show) n++; });
      if (empty) empty.hidden = n > 0;
    };
    chips.forEach(function (c) { c.addEventListener('click', function () { apply(c.dataset.f); }); });
    var kv = new URLSearchParams(location.search).get('kv');
    if (kv) apply(kv);
  }
  document.querySelectorAll('.lead-form').forEach(function (f) {
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ok = true;
      f.querySelectorAll('[required]').forEach(function (i) {
        var bad = i.type === 'checkbox' ? !i.checked : !i.value.trim() || (i.pattern && !new RegExp('^' + i.pattern + '$').test(i.value.trim()));
        i.classList.toggle('bad', bad); if (bad) ok = false;
      });
      var msg = f.querySelector('.form-msg');
      msg.textContent = ok ? 'Bản demo: form chưa nối với hệ thống. Bản thật sẽ gửi về Đông Dương (Zalo/CRM).' : 'Vui lòng điền họ tên, số điện thoại hợp lệ và đánh dấu đồng ý.';
      msg.style.color = ok ? '#1a7f37' : '#C8102E';
    });
  });
})();
