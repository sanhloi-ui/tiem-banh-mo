/* Trang chi tiết sản phẩm + form báo giá */
(function () {
  var esc = MO.esc, ic = MO.icon, S = MO.store;
  var okPhone = MO.okPhone = function (s) { return /^0\d{9}$/.test(String(s).replace(/[\s.-]/g, '')); };
  MO.field = function (k, label, attrs, tag) {
    return '<div class="fld" data-k="' + k + '"><label for="f-' + k + '">' + label + '</label>' + (tag === 'textarea' ? '<textarea id="f-' + k + '" name="' + k + '" ' + (attrs || '') + '></textarea>' : '<input id="f-' + k + '" name="' + k + '" ' + (attrs || '') + '>') + '<p class="err" role="alert"></p></div>';
  };
  MO.setErr = function (form, k, m) { var f = MO.$('[data-k="' + k + '"]', form); if (!f) return; f.classList.toggle('bad', !!m); MO.$('.err', f).textContent = m || ''; var i = MO.$('input,textarea,select', f); if (i) i.setAttribute('aria-invalid', !!m); };
  MO.checkForm = function (form, rules) {
    var first = null;
    Object.keys(rules).forEach(function (k) { var el = form.elements[k]; if (!el) return; var m = rules[k](el.value.trim()); MO.setErr(form, k, m); if (m && !first) first = el; });
    if (first) first.focus(); return !first;
  };
  MO.blurCheck = function (form, rules) { form.addEventListener('focusout', function (e) { var r = rules[e.target.name]; if (r && e.target.value.trim()) MO.setErr(form, e.target.name, r(e.target.value.trim())); }); };
  MO.RULE = { name: function (v) { return v.length < 2 ? 'Bạn điền họ tên nhé' : ''; }, phone: function (v) { return !v ? 'Bạn điền số điện thoại nhé' : okPhone(v) ? '' : 'Số điện thoại gồm 10 số, bắt đầu bằng 0'; } };

  function quote(p) {
    var R = { name: MO.RULE.name, phone: MO.RULE.phone, date: function (v) { return !v ? 'Bạn chọn ngày cần nhé' : v < MO.iso(MO.addDays(1)) ? 'Ngày cần phải từ ngày mai trở đi' : ''; }, amount: function (v) { return v ? '' : 'Cho Mơ biết số khách hoặc số lượng nhé'; } };
    var d = MO.modal('<h2>Báo giá ' + esc(p.name) + '</h2><p class="muted">' + esc(p.quoteNote) + '</p><form novalidate class="form">' + MO.field('name', 'Họ tên', 'autocomplete="name" maxlength="60"') + MO.field('phone', 'Số điện thoại', 'type="tel" inputmode="tel" autocomplete="tel"') + '<div class="row2">' + MO.field('date', 'Ngày cần', 'type="date" min="' + MO.iso(MO.addDays(1)) + '"') + MO.field('amount', p.category === 'set-tiec' ? 'Số khách hoặc số bánh' : 'Số lượng', 'maxlength="30"') + '</div>' + MO.field('note', 'Ghi chú (không bắt buộc)', 'rows="3" maxlength="300"', 'textarea') + '<button class="btn" type="submit">Gửi yêu cầu báo giá</button><p class="tiny">Bản demo: thông tin chỉ nằm trên máy của bạn, không gửi đi đâu.</p></form>');
    var f = MO.$('form', d); MO.blurCheck(f, R);
    f.onsubmit = function (e) {
      e.preventDefault(); if (!MO.checkForm(f, R)) return;
      var code = 'BG-' + (1000 + Math.floor(Math.random() * 9000));
      MO.$('.dlg-in', d).innerHTML = '<div class="done">' + ic('check', 'bigok') + '<h2>Mơ đã nhận yêu cầu</h2><p>Mã báo giá của bạn là <b>' + code + '</b>.</p><p>Mơ sẽ gọi lại trong 30 phút.</p><a class="btn" href="' + SHOP.zaloUrl + '" target="_blank" rel="noopener">Nhắn Zalo ngay</a><button type="button" class="btn ghost" data-act="closeModal">Đóng</button></div>';
    };
  }

  MO.views.product = function (id) {
    var p = MO.prod(id); if (!p) return null;
    var c = MO.cat(p.category), st = MO.stockInfo(p), q = p.saleMode === 'quote', out = !q && st.n <= 0, fav = S.get('favs', []).indexOf(id) > -1, n = p.images.length;
    var recent = S.get('recent', []).filter(function (x) { return x !== id && MO.prod(x); });
    S.set('recent', [id].concat(recent).slice(0, 9));
    var same = PRODUCTS.filter(function (x) { return x.category === p.category && x.id !== id; }).sort(function (a, b) { return (b.images.length > 0) - (a.images.length > 0); }).slice(0, 4);
    var ship = '<ul class="ticks"><li>Miễn phí giao hàng trong bán kính 3 km, ngoài 3 km tính 5.000đ/km.</li><li>Hoặc nhận tại tiệm: ' + SHOP.address + '.</li>' + (p.coldPack ? '<li>Giao kèm túi giữ nhiệt và đá gel.</li>' : '') + '<li>Tiệm đổi hoặc hoàn tiền khi lỗi thuộc về tiệm: sai mẫu, sai hương vị, bánh hư hỏng hoặc biến dạng khi giao.</li><li>Bạn phản hồi kèm hình ảnh ngay khi nhận bánh.</li></ul><a href="#/chinh-sach">Xem đầy đủ chính sách</a>';
    var keep = p.storage ? '<dl class="keep"><div><dt>Bảo quản</dt><dd>' + p.storage + '</dd></div><div><dt>Hạn dùng</dt><dd>' + p.shelfLife + '</dd></div></dl>' + (p.coldPack ? '<p>Giao kèm túi giữ nhiệt và đá gel.</p>' : '') + '<p class="muted">Hạn dùng tính từ lúc nhận bánh, khi bảo quản đúng cách.</p>' : '<p>Phụ kiện không có hạn dùng. Bạn để nơi khô ráo, tránh lửa và nhiệt cao.</p>';
    var tabs = [['mo-ta', 'Mô tả', p.description.split('\n').map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + (p.priceNote ? '<p class="muted">' + esc(p.priceNote) + '.</p>' : '')], ['bao-quan', 'Bảo quản & hạn dùng', keep], ['giao', 'Giao hàng & đổi trả', ship]];
    return {
      title: p.name, cls: 'pd' + (q ? ' is-quote' : ''),
      html: '<div class="wrap"><nav class="crumb" aria-label="Đường dẫn"><a href="#/">Trang chủ</a>' + ic('right') + '<a href="#/danh-muc/' + c.slug + '">' + c.name + '</a>' + ic('right') + '<span>' + esc(p.name) + '</span></nav>' +
        '<section class="pd-top"><div class="gal' + (out ? ' dim' : '') + '"><button type="button" class="gal-m" aria-label="Xem ảnh toàn màn hình"' + (n ? '' : ' disabled') + '>' + MO.pimg(p, 0) + '</button>' + (n > 1 ? '<button type="button" class="iconbtn arr l" data-g="-1" aria-label="Ảnh trước">' + ic('left') + '</button><button type="button" class="iconbtn arr r" data-g="1" aria-label="Ảnh sau">' + ic('right') + '</button><div class="thumbs">' + p.images.map(function (s, i) { return '<button type="button" data-i="' + i + '" aria-label="Ảnh ' + (i + 1) + '"' + (i ? '' : ' aria-current="true"') + '><img src="' + s + '" alt=""></button>'; }).join('') + '</div>' : '') + '</div>' +
        '<div class="pd-i"><div class="tags">' + (FESTIVE && p.noel ? '<span class="tag pine">' + ic('pine') + 'Noel</span>' : '') + p.badges.map(function (b) { return '<span class="tag hot">' + b + '</span>'; }).join('') + '</div><h1>' + esc(p.name) + '</h1><button type="button" class="rate2" data-act="scrollTo" data-to="#rv" data-rating>' + MO.ratingHtml(p) + '</button>' +
        (q ? '<p class="price big">Liên hệ báo giá</p><p class="lead">' + esc(p.quoteNote) + '</p>' + MO.stockHtml(p) + '<div class="cta"><button type="button" class="btn" data-quote>Liên hệ báo giá</button><a class="btn ghost" href="' + SHOP.zaloUrl + '" target="_blank" rel="noopener">Nhắn Zalo</a></div>' :
          '<p class="price big" data-price aria-live="polite">' + MO.priceLabel(p) + '</p>' + MO.stockHtml(p) +
          (out ? '<form class="notify" novalidate><label for="nt">Báo tôi khi có hàng</label><div><input id="nt" type="email" placeholder="Email của bạn" autocomplete="email"><button class="btn">Báo tôi</button></div><p class="err" role="alert"></p></form><div class="cta"><button class="btn ghost" disabled>Thêm vào giỏ</button><button class="btn" disabled>Mua ngay</button></div>' :
            '<div data-cfg></div><div class="cta" id="cta"><button type="button" class="btn ghost" data-add>Thêm vào giỏ</button><button type="button" class="btn" data-buy>Mua ngay</button></div>' + (p.deposit ? '<p class="note">Đặt cọc 50% khi xác nhận đơn, phần còn lại trả khi nhận bánh.</p>' : '') + (p.nearOnly ? '<p class="note">' + p.priceNote + '.</p>' : ''))) +
        '<p class="perks"><span>' + ic('truck') + 'Freeship bán kính 3 km</span><span>' + ic('store') + 'Nhận tại tiệm 16 Lữ Gia</span></p><p class="acts"><button type="button" data-share>' + ic('share') + 'Chia sẻ</button><button type="button" data-act="fav" data-id="' + id + '" aria-pressed="' + fav + '">' + ic('heart') + 'Yêu thích</button></p></div></section>' +
        '<section class="pd-tabs"><div class="tabs" role="tablist" aria-label="Thông tin sản phẩm">' + tabs.map(function (t, i) { return '<button type="button" role="tab" id="t-' + t[0] + '" aria-controls="p-' + t[0] + '" aria-selected="' + !i + '"' + (i ? ' tabindex="-1"' : '') + '>' + t[1] + '</button>'; }).join('') + '</div>' + tabs.map(function (t, i) { return '<div class="prose" role="tabpanel" id="p-' + t[0] + '" aria-labelledby="t-' + t[0] + '"' + (i ? ' hidden' : '') + '>' + t[2] + '</div>'; }).join('') + '</section><section id="rv" class="reviews"></section>' +
        '<section class="sec"><h2>Cùng danh mục ' + c.name.toLowerCase() + '</h2><div class="grid">' + same.map(MO.card).join('') + '</div></section>' + (recent.length ? '<section class="sec"><h2>Bạn vừa xem</h2><div class="grid">' + recent.slice(0, 4).map(function (x) { return MO.card(MO.prod(x)); }).join('') + '</div></section>' : '') + '</div>' +
        (q || out ? '' : '<div class="buybar"><b class="price" data-price>' + MO.priceLabel(p) + '</b><button type="button" class="btn ghost" data-add>Thêm vào giỏ</button><button type="button" class="btn" data-buy>Mua ngay</button></div>'),
      init: function (root) {
        var g = MO.$('.gal', root), main = MO.$('.gal-m', root), k = 0, cfg;
        function show(i) { k = (i + n) % n; var im = MO.$('img', main); im.classList.remove('ok'); im.src = p.images[k]; im.alt = p.name + ', ảnh ' + (k + 1); MO.$$('.thumbs button', g).forEach(function (b, j) { if (j === k) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); }
        if (n) {
          main.onclick = function () { MO.lightbox(p.images.map(function (s) { return { src: s, alt: p.name }; }), k); };
          main.onmousemove = function (e) { if (!matchMedia('(hover:hover)').matches) return; var r = main.getBoundingClientRect(), im = MO.$('img', main); im.style.transformOrigin = (e.clientX - r.left) / r.width * 100 + '% ' + (e.clientY - r.top) / r.height * 100 + '%'; main.classList.add('zoom'); };
          main.onmouseleave = function () { main.classList.remove('zoom'); };
        }
        if (n > 1) { g.addEventListener('click', function (e) { var b = e.target.closest('[data-g],[data-i]'); if (b) show(b.dataset.g ? k + (+b.dataset.g) : +b.dataset.i); }); MO.swipe(main, function (d) { show(k + d); }); }
        var box = MO.$('[data-cfg]', root);
        if (box) cfg = MO.configurator(box, p, { onChange: function (s, u, ok) { MO.$$('[data-price]', root).forEach(function (x) { x.textContent = ok ? MO.money(u * s.qty) : MO.priceLabel(p); }); } });
        MO.$$('[data-add]', root).forEach(function (b) { b.onclick = function () { var l = cfg.take(); if (l) MO.addToCart(l, MO.$('img', main)); }; });
        MO.$$('[data-buy]', root).forEach(function (b) { b.onclick = function () { var l = cfg.take(true); if (l) { S.set('buynow', l); MO.startCheckout(); MO.go('#/thanh-toan?mode=buynow'); } }; });
        var qb = MO.$('[data-quote]', root); if (qb) qb.onclick = function () { quote(p); };
        MO.$('[data-share]', root).onclick = function () { MO.copy(location.href, 'Đã sao chép link sản phẩm'); };
        var nf = MO.$('.notify', root); if (nf) nf.onsubmit = function (e) { e.preventDefault(); var v = MO.$('input', nf).value.trim(), ok = /^\S+@\S+\.\S+$/.test(v); MO.$('.err', nf).textContent = ok ? '' : 'Email chưa đúng, ví dụ: ten@email.com'; if (ok) { nf.innerHTML = '<p>' + ic('check') + 'Đã ghi nhận. Mơ sẽ báo khi có hàng.</p><p class="tiny">Bản demo: email không được gửi đi đâu.</p>'; } };
        var ts = MO.$$('.pd-tabs [role=tab]', root);
        ts.forEach(function (b, i) {
          b.onclick = function () { ts.forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; MO.$('#' + x.getAttribute('aria-controls')).hidden = !on; }); };
          b.onkeydown = function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { var t = ts[(i + d + ts.length) % ts.length]; t.focus(); t.click(); } };
        });
        MO.reviews.mount(MO.$('#rv', root), p);
      }
    };
  };
})();
