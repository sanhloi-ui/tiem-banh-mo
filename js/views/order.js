/* Chi tiết đơn + trang đặt hàng thành công */
(function () {
  var esc = MO.esc, ic = MO.icon, S = MO.store, $ = MO.$;
  function names(o) {
    var made = o.lines.some(function (l) { return l.mto; });
    return ['Đã đặt', made && o.pay.paid ? 'Đã xác nhận và nhận cọc' : 'Đã xác nhận', made ? 'Đang làm bánh' : 'Đang chuẩn bị bánh', o.ship.mode === 'delivery' ? 'Đang giao' : 'Sẵn sàng tại tiệm', 'Hoàn thành'];
  }
  MO.statusText = function (o) { return o.cancelled ? 'Đã hủy' : names(o)[S.step(o)]; };
  function confetti() {
    if (MO.reduced) return; var b = document.createElement('div'); b.className = 'confetti'; document.body.appendChild(b);
    var col = ['#E0507A', '#F4BFCF', '#C9A24B', '#2F5D50', '#fff'];
    for (var i = 0; i < 46; i++) {
      var p = document.createElement('i'); p.style.cssText = 'left:' + Math.random() * 100 + '%;background:' + col[i % 5]; b.appendChild(p);
      p.animate([{ transform: 'translateY(-20px) rotate(0)', opacity: 1 }, { transform: 'translate(' + (Math.random() * 120 - 60) + 'px,' + (innerHeight * (0.6 + Math.random() * 0.4)) + 'px) rotate(' + (Math.random() * 900) + 'deg)', opacity: 0 }], { duration: 1600 + Math.random() * 1400, delay: Math.random() * 300, easing: 'cubic-bezier(.2,.6,.4,1)', fill: 'both' });
    }
    setTimeout(function () { b.remove(); }, 3600);
  }
  MO.views.order = function (code, q) {
    var o = S.order(code);
    if (!o) return { title: 'Không tìm thấy đơn', html: '<section class="wrap empty page"><img src="assets/brand/logo-tron.png" alt="" width="150" height="150"><h1>Không tìm thấy đơn ' + esc(code) + '</h1><p>Đơn chỉ được lưu trên máy đã đặt. Bạn kiểm tra lại mã đơn nhé.</p><a class="btn" href="#/tra-cuu">Tra cứu đơn</a></section>' };
    return {
      title: 'Đơn ' + o.code, cls: 'ord', html: '<section class="wrap page" data-o></section>',
      init: function (root) {
        var box = $('[data-o]', root), last = -1, fresh = !o.demo && !o.seen;
        if (fresh) { o.seen = true; S.saveOrder(o); }
        function timeline() {
          var st = S.step(o); if (st === last) return; last = st;
          $('[data-tl]', box).innerHTML = names(o).map(function (n, i) { return '<li class="' + (i < st || (i === st && i === 4) ? 'done' : i === st ? 'now' : '') + '"' + (i === st ? ' aria-current="step"' : '') + '><i>' + (i < st || i === 4 && st === 4 ? ic('check') : '') + '</i><span>' + n + '</span></li>'; }).join('');
          $('[data-tl]', box).classList.toggle('off', !!o.cancelled);
          $('[data-fast]', box).hidden = !!(o.cancelled || o.demo || st >= 4); $('[data-cancel]', box).hidden = !!(o.cancelled || o.demo || st >= 3);
        }
        function draw() {
          last = -1; var s = o.sums, rest = s.total - o.pay.paid;
          box.innerHTML = '<div class="ok-h">' + (o.cancelled ? '<h1 class="huge">Đơn đã hủy</h1><p class="lead">' + esc(o.cancelNote) + '</p>' : fresh ? '<h1 class="huge">Mơ đã nhận đơn của bạn!</h1><p class="lead">Mơ sẽ gọi số ' + esc(o.buyer.phone) + ' để xác nhận.</p>' : '<h1 class="huge">Đơn hàng của bạn</h1>') + (o.demo ? '<p class="lead">Đây là đơn mẫu để xem thử.</p>' : '') +
            '<p class="code"><span>Mã đơn</span><b>' + o.code + '</b><button type="button" class="iconbtn" data-act="copy" data-text="' + o.code + '" data-msg="Đã sao chép mã đơn" aria-label="Sao chép mã đơn">' + ic('copy') + '</button></p></div>' +
            '<ol class="tl" data-tl></ol><p class="tl-a"><button type="button" class="btn ghost sm" data-fast>Xem nhanh tiến trình</button><button type="button" class="btn ghost sm" data-cancel>Hủy đơn</button><button type="button" class="btn ghost sm" data-print>' + ic('print') + 'In hóa đơn</button></p>' +
            '<div class="cart"><div class="inv"><img class="inv-l" src="assets/brand/logo-tron.png" alt="Tiệm bánh Mơ" width="90" height="90"><h2>Chi tiết đơn</h2><ul class="lines">' + o.lines.map(function (l) { return '<li><span class="sq">' + (l.img ? '<img src="' + l.img + '" alt="">' : MO.ph(true)) + '</span><div class="ln"><b>' + esc(l.name) + '</b><p>' + esc(l.opts) + '</p><p>Nhận ' + MO.dmy(l.date) + (l.slot ? ', ' + l.slot : '') + '</p><p>' + MO.money(l.price) + ' x ' + l.qty + '</p></div><div class="ln-r"><b class="price">' + MO.money(l.price * l.qty) + '</b></div></li>'; }).join('') + '</ul>' +
            '<dl class="who2"><div><dt>Người đặt</dt><dd>' + esc(o.buyer.name) + ', ' + esc(o.buyer.phone) + '</dd></div>' + (o.receiver ? '<div><dt>Người nhận</dt><dd>' + esc(o.receiver.name) + ', ' + esc(o.receiver.phone) + '</dd></div>' : '') + (o.card ? '<div><dt>Lời nhắn kèm thiệp</dt><dd>' + esc(o.card) + '</dd></div>' : '') + '<div><dt>' + (o.ship.mode === 'delivery' ? 'Giao tới' : 'Nhận tại tiệm') + '</dt><dd>' + esc(o.ship.mode === 'delivery' ? o.ship.address + ' (' + SHIP_ZONES[o.ship.zone].label + ')' : SHOP.address) + '</dd></div>' + (o.ship.note ? '<div><dt>Ghi chú giao hàng</dt><dd>' + esc(o.ship.note) + '</dd></div>' : '') + (o.need && o.need.length ? '<div><dt>Cần phụ kiện (báo giá sau)</dt><dd>' + o.need.map(esc).join(', ') + '</dd></div>' : '') + (o.invoice ? '<div><dt>Hóa đơn</dt><dd>' + esc(o.invoice.company) + ', MST ' + esc(o.invoice.tax) + '</dd></div>' : '') + '<div><dt>Thanh toán</dt><dd>' + esc(o.pay.method) + '</dd></div></dl></div>' +
            '<aside class="box"><h2>Thanh toán</h2>' + MO.sumRows(Object.assign({}, s, { deposit: 0 })) + '<dl class="sum paid">' + '<div><dt>' + (o.pay.isDeposit ? 'Đã cọc' : 'Đã thanh toán') + '</dt><dd>' + MO.money(o.pay.paid) + '</dd></div>' + (o.cancelled ? '' : '<div class="tot"><dt>Còn phải trả khi nhận</dt><dd>' + MO.money(rest) + '</dd></div>') + '</dl><p class="tiny">DEMO, không có giao dịch thật.</p></aside></div><p class="center np"><a class="btn" href="#/san-pham">Mua thêm bánh</a></p>';
          timeline();
          $('[data-fast]', box).onclick = function () { o.skip = (o.skip || 0) + 1; S.saveOrder(o); timeline(); };
          $('[data-print]', box).onclick = function () { window.print(); };
          $('[data-cancel]', box).onclick = cancel;
        }
        function cancel() {
          var late = S.step(o) >= 2, dep = o.pay.isDeposit, paid = o.pay.paid;
          var made = o.lines.some(function (l) { return l.mto; });
          var msg = late ? (made && paid ? 'Bánh đã được làm, tiền cọc không được hoàn. Bạn vẫn muốn hủy đơn?' : 'Tiệm đã chuẩn bị bánh cho đơn này. Bạn vẫn muốn hủy đơn?') : paid ? 'Tiệm chưa bắt đầu làm bánh. Hủy bây giờ, bạn được hoàn lại ' + (dep ? 'tiền cọc ' : '') + MO.money(paid) + '.' : 'Tiệm chưa bắt đầu chuẩn bị bánh nên bạn hủy được ngay, không mất phí.';
          var d = MO.modal('<h2>Hủy đơn ' + o.code + '?</h2><p>' + msg + '</p><div class="cta"><button type="button" class="btn ghost" data-act="closeModal">Giữ đơn</button><button type="button" class="btn" data-yes>Hủy đơn</button></div>', 'slim');
          $('[data-yes]', d).onclick = function () {
            var now = S.step(o) >= 2; o.cancelStep = S.step(o); o.cancelled = true;
            o.cancelNote = now ? (made && paid ? 'Bánh đã được làm, tiền cọc không được hoàn.' : 'Đơn đã được hủy theo yêu cầu của bạn.') : paid ? 'Hoàn lại ' + (dep ? 'tiền cọc ' : '') + MO.money(paid) + ' (giả lập).' : 'Đơn chưa thanh toán nên không cần hoàn tiền.';
            if (!now) S.sell(o.lines, -1);
            S.saveOrder(o); d.close(); fresh = false; draw(); MO.toast(now ? 'Đã hủy đơn' : paid && dep ? 'Đã hủy đơn. Hoàn lại tiền cọc' : 'Đã hủy đơn');
          };
        }
        draw(); if (fresh) confetti();
        var tm = setInterval(timeline, 1000); MO.onLeave = function () { clearInterval(tm); };
      }
    };
  };
})();
