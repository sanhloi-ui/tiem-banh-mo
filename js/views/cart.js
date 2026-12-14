/* Trang giỏ hàng */
(function () {
  var esc = MO.esc, ic = MO.icon, S = MO.store, $ = MO.$;
  MO.sumRows = function (s, o) {
    o = o || {};
    return '<dl class="sum"><div><dt>Tạm tính</dt><dd>' + MO.money(s.sub) + '</dd></div>' + (s.discount ? '<div><dt>Giảm giá (' + s.coupon + ')</dt><dd>−' + MO.money(s.discount) + '</dd></div>' : '') +
      '<div><dt>Phí giao hàng</dt><dd>' + (o.noShip ? (s.coupon === 'FREESHIP' ? 'Miễn phí (FREESHIP)' : 'Tính ở bước sau') : s.fee ? MO.money(s.fee) : s.rawFee ? '<s>' + MO.money(s.rawFee) + '</s> 0đ' : '0đ') + '</dd></div>' +
      '<div class="tot"><dt>Tổng</dt><dd>' + MO.money(s.total) + '</dd></div>' + (s.deposit ? '<div class="dep"><dt>Cần đặt cọc</dt><dd>' + MO.money(s.deposit) + '</dd></div>' : '') + '</dl>';
  };
  MO.couponHtml = function () {
    var c = S.coupon();
    return '<form class="coupon" novalidate><label for="cp">Mã giảm giá</label>' + (c ? '<p class="cp-on">' + ic('check') + '<b>' + c + '</b><span>' + COUPONS[c].text + '</span><button type="button" data-cpx>Bỏ mã</button></p>' : '<div><input id="cp" autocomplete="off" autocapitalize="characters" placeholder="Nhập mã"><button class="btn ghost sm">Áp dụng</button></div>') + '<p class="err" role="alert"></p>' + (c ? '' : '<details><summary>Xem mã ưu đãi' + ic('down') + '</summary><ul>' + Object.keys(COUPONS).map(function (k) { return '<li><button type="button" data-cp="' + k + '"><b>' + k + '</b><span>' + COUPONS[k].text + '</span></button></li>'; }).join('') + '</ul></details>') + '</form>';
  };
  MO.couponInit = function (root, lines, redraw) {
    var f = $('.coupon', root); if (!f) return;
    function use(code) {
      code = String(code).trim().toUpperCase(); if (!code) { $('.err', f).textContent = 'Bạn nhập mã trước nhé'; return; }
      var m = S.checkCoupon(code, S.sums(lines()).sub); if (m) { $('.err', f).textContent = m; return; }
      S.set('coupon', code); MO.toast('Đã áp dụng mã ' + code); redraw();
    }
    f.onsubmit = function (e) { e.preventDefault(); var i = $('input', f); if (i) use(i.value); };
    f.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.cp) use(b.dataset.cp); if ('cpx' in b.dataset) { S.set('coupon', ''); redraw(); } };
  };

  function edit(key) {
    var l = S.cart().find(function (x) { return x.key === key; }), p = MO.prod(l.id);
    var d = MO.modal('<h2>Sửa ' + esc(p.name) + '</h2><p class="price big" data-price></p><div data-cfg></div><button type="button" class="btn" data-save>Lưu thay đổi</button>');
    var cfg = MO.configurator($('[data-cfg]', d), p, { line: l, onChange: function (s, u) { $('[data-price]', d).textContent = MO.money(u * s.qty); } });
    $('[data-save]', d).onclick = function () { var n = cfg.take(); if (!n) return; n.accessory = l.accessory; S.replace(key, n); d.close(); MO.toast('Đã lưu thay đổi'); MO.cartPage(); };
  }
  var ACC = ['nen-so-nen-chu', 'mu-chop-sinh-nhat-mu-giay', 'topper-cam-banh-kem'];

  MO.views.cart = function () {
    return {
      title: 'Giỏ hàng', html: '<section class="wrap page"><h1 class="huge">Giỏ hàng <sup data-n></sup></h1><div data-cart></div></section>',
      init: function (root) {
        var box = $('[data-cart]', root);
        var picked = function () { return S.cart().filter(function (l) { return l.sel; }); };
        MO.cartPage = draw; draw();
        function draw() {
          var c = S.cart(), pk = picked(), need = S.get('need', []);
          $('[data-n]', root).textContent = c.length ? S.count() : '';
          if (!c.length) { box.innerHTML = MO.emptyCart(); return; }
          if (S.coupon() && pk.length && S.checkCoupon(S.coupon(), S.sums(pk).sub)) { S.set('coupon', ''); MO.toast('Đơn không còn đủ điều kiện dùng mã giảm giá', { type: 'err' }); }
          var s = S.sums(pk);
          box.innerHTML = '<div class="cart"><div><label class="check all"><input type="checkbox" data-all' + (pk.length === c.length ? ' checked' : '') + '><span>Chọn tất cả</span></label><ul class="lines">' + c.map(function (l) {
            var p = MO.prod(l.id), k = esc(l.key);
            return '<li><input type="checkbox" data-sel="' + k + '"' + (l.sel ? ' checked' : '') + ' aria-label="Chọn ' + esc(p.name) + ' để thanh toán"><a class="sq" href="#/san-pham/' + p.id + '">' + MO.pimg(p, 0, true) + '</a><div class="ln"><a href="#/san-pham/' + p.id + '"><b>' + esc(p.name) + '</b></a><p>' + esc(S.optText(l)) + '</p><p>Nhận ' + MO.dmy(l.date) + ', ' + l.slot + '</p><p>' + MO.money(S.unit(l)) + ' mỗi phần</p><p class="ln-a"><button type="button" data-edit="' + k + '">' + ic('edit') + 'Sửa</button><button type="button" data-act="removeLine" data-key="' + k + '">' + ic('trash') + 'Xóa</button></p></div>' +
              '<div class="ln-r"><div class="qty"><button type="button" data-d="-1" data-k="' + k + '" aria-label="Bớt một ' + esc(p.name) + '"' + (l.qty < 2 ? ' disabled' : '') + '>' + ic('minus') + '</button><output>' + l.qty + '</output><button type="button" data-d="1" data-k="' + k + '" aria-label="Thêm một ' + esc(p.name) + '">' + ic('plus') + '</button></div><b class="price">' + MO.money(S.unit(l) * l.qty) + '</b></div></li>';
          }).join('') + '</ul><section class="acc"><h2>Thêm phụ kiện cho tiệc?</h2><p>Phụ kiện tính giá theo mẫu. Bạn chọn món cần, Mơ báo giá khi gọi xác nhận đơn.</p><div>' + ACC.map(function (id) { var p = MO.prod(id), on = need.indexOf(id) > -1; return '<button type="button" data-acc="' + id + '" aria-pressed="' + on + '"><span class="sq">' + MO.pimg(p, 0, true) + '</span><span><b>' + esc(p.name) + '</b><small>' + p.quoteNote + '</small></span>' + ic(on ? 'check' : 'plus') + '</button>'; }).join('') + '</div></section></div>' +
            '<aside class="box"><h2>Tóm tắt</h2>' + MO.couponHtml() + MO.sumRows(s, { noShip: true }) + (s.deposit ? '<p class="tiny">Bánh làm sau khi đặt cần cọc 50%, phần còn lại trả khi nhận.</p>' : '') + '<button type="button" class="btn" data-pay' + (pk.length ? '' : ' disabled') + '>Tiến hành thanh toán</button>' + (pk.length ? '' : '<p class="tiny">Bạn chọn ít nhất một món để thanh toán.</p>') + '</aside></div>';
          MO.couponInit(box, picked, draw);
        }
        box.addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
          if (d.edit) edit(d.edit);
          if (d.d) {
            var c = S.cart(), l = c.find(function (x) { return x.key === d.k; });
            if (+d.d > 0 && S.inCart(l.id) >= S.left(l.id)) return MO.toast('Món này chỉ còn ' + S.left(l.id), { type: 'err' });
            l.qty = Math.max(1, l.qty + (+d.d)); S.saveCart(c); draw();
          }
          if (d.acc) { var n = S.get('need', []), i = n.indexOf(d.acc); if (i > -1) n.splice(i, 1); else n.push(d.acc); S.set('need', n); MO.toast(i > -1 ? 'Đã bỏ phụ kiện khỏi ghi chú' : 'Đã thêm ghi chú cần phụ kiện vào đơn'); draw(); }
          if ('pay' in d) { MO.startCheckout(); MO.go('#/thanh-toan'); }
        });
        box.addEventListener('change', function (e) {
          var d = e.target.dataset, c = S.cart();
          if ('all' in d) c.forEach(function (l) { l.sel = e.target.checked; }); else if (d.sel) c.find(function (l) { return l.key === d.sel; }).sel = e.target.checked; else return;
          S.saveCart(c); draw();
        });
      }
    };
  };
})();
