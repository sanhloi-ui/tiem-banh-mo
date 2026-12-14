/* Tuyết rơi nhẹ: dừng khi ẩn tab, tắt khi máy bật giảm chuyển động */
MO.snow = (function () {
  var cv, cx, fl = [], raf = 0, on = false, W, H;
  function size() {
    var r = Math.min(2, window.devicePixelRatio || 1);
    W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; cx.setTransform(r, 0, 0, r, 0, 0);
    var n = W < 700 ? 30 : 60;
    while (fl.length < n) fl.push({ x: Math.random() * W, y: Math.random() * H, r: 1.6 + Math.random() * 3, v: 0.25 + Math.random() * 0.55, p: Math.random() * 6, a: 0.45 + Math.random() * 0.45 });
    fl.length = n;
  }
  function draw() {
    cx.clearRect(0, 0, W, H);
    cx.fillStyle = '#fff'; cx.strokeStyle = '#F4BFCF'; cx.lineWidth = 0.7;
    fl.forEach(function (f) {
      f.y += f.v; f.p += 0.012;
      if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
      cx.globalAlpha = f.a; cx.beginPath(); cx.arc(f.x + Math.sin(f.p) * 14, f.y, f.r, 0, 7); cx.fill(); cx.stroke();
    });
    raf = requestAnimationFrame(draw);
  }
  function sync() {
    cancelAnimationFrame(raf);
    if (on && !document.hidden) raf = requestAnimationFrame(draw);
    else if (!on) cx.clearRect(0, 0, W, H);
  }
  return {
    init: function () {
      cv = MO.$('#snow'); cx = cv.getContext('2d'); size();
      addEventListener('resize', size); document.addEventListener('visibilitychange', sync);
      on = FESTIVE && !MO.reduced && MO.store.get('snow', true); sync();
    },
    toggle: function () { on = !on; MO.store.set('snow', on); sync(); return on; },
    isOn: function () { return on; }
  };
})();
