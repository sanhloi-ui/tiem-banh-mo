/* Tra cứu đơn */
(function () {
  var S = MO.store, esc = MO.esc;
  function row(o) {
    return '<li><a href="#/don-hang/' + o.code + '"><span><b>' + o.code + '</b><small>Đặt ngày ' + MO.dmy(o.createdAt) + ', ' + o.lines.length + ' món</small></span><span>' + esc(o.lines[0].name) + (o.lines.length > 1 ? ' và món khác' : '') + '</span><b class="price">' + MO.money(o.sums.total) + '</b><span class="tag ' + (o.cancelled ? 'out' : 'ok') + '">' + MO.statusText(o) + '</span></a></li>';
  }
  MO.views.lookup = function () {
    var mine = S.orders();
    return {
      title: 'Tra cứu đơn',
      html: '<section class="wrap page narrow"><h1 class="huge">Đơn của bạn tới đâu rồi?</h1><form class="look" novalidate><label for="lk">Mã đơn hoặc số điện thoại</label><div><input id="lk" autocomplete="off" placeholder="MO-DEMO-0001"><button class="btn">Tra cứu</button></div><p class="err" role="alert"></p></form><p class="tiny">Thử ngay với đơn mẫu <button type="button" class="link" data-demo>MO-DEMO-0001</button>. Đơn bạn đặt chỉ xem được trên máy này.</p><div data-res aria-live="polite">' + (mine.length ? '<h2>Đơn đã đặt trên máy này</h2><ul class="orders">' + mine.map(row).join('') + '</ul>' : '') + '</div></section>',
      init: function (root) {
        var f = MO.$('form', root), i = MO.$('#lk', root);
        function run() {
          var v = i.value.trim(), ph = v.replace(/[\s.-]/g, ''), e = MO.$('.err', f), all = [DEMO_ORDER].concat(S.orders());
          if (!v) { e.textContent = 'Bạn nhập mã đơn hoặc số điện thoại nhé'; return; }
          var r = all.filter(function (o) { return o.code === v.toUpperCase() || (/^0\d{9}$/.test(ph) && (o.buyer.phone === ph || (o.receiver && o.receiver.phone === ph))); });
          e.textContent = '';
          MO.$('[data-res]', root).innerHTML = r.length ? '<h2>Tìm thấy ' + r.length + ' đơn</h2><ul class="orders">' + r.map(row).join('') + '</ul>' : '<div class="empty"><p>Không có đơn nào khớp “' + esc(v) + '” trên máy này. Bạn kiểm tra lại mã, hoặc gọi ' + SHOP.hotline + ' để Mơ tìm giúp.</p></div>';
        }
        f.onsubmit = function (e) { e.preventDefault(); run(); };
        MO.$('[data-demo]', root).onclick = function () { i.value = 'MO-DEMO-0001'; run(); };
      }
    };
  };
})();
