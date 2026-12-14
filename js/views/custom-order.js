/* Đặt bánh theo yêu cầu + Tư vấn chọn bánh */
(function () {
  var esc = MO.esc, ic = MO.icon, S = MO.store, $ = MO.$, $$ = MO.$$;
  var OCC = ['Sinh nhật', 'Valentine', 'Giáng sinh', 'Tốt nghiệp', 'Kỷ niệm ngày cưới', 'Khai trương', 'Khác'];
  var SIZE = [['Size 12', '2–4 người'], ['Size 14', '4–6 người'], ['Size 16', '6–8 người'], ['Size 18', '8–10 người'], ['Size 20', '10–14 người'], ['Size 22', '14–18 người'], ['Nhiều tầng', 'Trên 18 người']];
  var COLOR = [['Hồng phấn', '#F4BFCF'], ['Trắng kem', '#FFF8EE'], ['Vàng bơ', '#F7DE9B'], ['Xanh mint', '#BFE0D0'], ['Xanh da trời', '#BCD7EE'], ['Tím nhạt', '#D9C7EA'], ['Đỏ dâu', '#C2365F'], ['Nâu socola', '#6B4636']];
  function flavors() { return PRODUCTS.filter(function (p) { return p.category === 'nhan-cot-banh'; }).map(function (p) { return p.name; }).concat(['Vani', 'Matcha', 'Việt quất', 'Chanh dây']); }
  function radios(name, list, cls) { return '<div class="opts" role="radiogroup">' + list.map(function (x) { var v = x[0], t = x[1]; return '<label class="rad ' + (cls || '') + '"><input type="radio" name="' + name + '" value="' + v + '"><span' + (cls === 'sw' ? ' style="--c:' + t + '"' : '') + '><b>' + v + '</b>' + (cls === 'sw' || !t ? '' : '<small>' + t + '</small>') + '</span></label>'; }).join('') + '</div>'; }

  function advise(a) {
    var need = { 2: 'Size 12', 5: 'Size 14', 8: 'Size 16', 12: 'Size 20', 20: 'Size 22' }[a.people];
    var like = { 'Sinh nhật': ['banh-kem-ve-hinh', 'banh-kem-tao-hinh', 'banh-kem-trai-cay-tuoi', 'banh-kem-nhan-mut'], 'Giáng sinh': PRODUCTS.filter(function (p) { return p.noel; }).map(function (p) { return p.id; }), 'Kỷ niệm ngày cưới': ['banh-kem-red-velvet', 'banh-cuoi-dang-dai-no-trang', 'banh-mousse-socola-cao-cap'], 'Valentine': ['banh-kem-red-velvet', 'banh-mousse-socola-cao-cap', 'banh-kem-dau-tuoi'], 'Ăn chơi': ['tiramusu-hop', 'mousse', 'banh-donut', 'cupcake-kem-vani', 'banh-su-dai'] }[a.occ] || [];
    return PRODUCTS.filter(function (p) { return p.saleMode === 'buy' && MO.stockInfo(p).n > 0; }).map(function (p) {
      var v = p.variants.find(function (x) { return x.label === need; }), cake = p.category === 'banh-kem';
      if (cake && !v) return null; // không có size đủ số người
      v = v || p.variants.filter(function (x) { return x.price <= a.budget; }).slice(-1)[0]; if (!v || v.price > a.budget) return null;
      var s = (like.indexOf(p.id) > -1 ? 10 : 0) + (cake ? (a.occ === 'Ăn chơi' ? -4 : 4) : a.people > 5 ? -3 : 0) + (p.images.length ? 2 : 0) + MO.reviews.stat(p.id).avg / 5;
      return { p: p, v: v, s: s };
    }).filter(Boolean).sort(function (x, y) { return y.s - x.s; }).slice(0, 3);
  }

  MO.views.custom = function (_, q) {
    var min = MO.iso(MO.addDays(2));
    var sel = function (n, l, o) { return '<label>' + l + '<select name="' + n + '">' + o.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join('') + '</select></label>'; };
    return {
      title: 'Đặt bánh theo yêu cầu', cls: 'cus',
      html: '<section class="cus-h"><div class="wrap"><h1 class="huge">Đặt bánh theo ý bạn</h1><p class="lead">Kể cho Mơ nghe bạn muốn chiếc bánh thế nào. Giá từ 400.000đ, đặt trước ít nhất 2 ngày.</p></div></section>' +
        '<section class="wrap advise" id="tuvan"><form><h2>Chưa biết chọn bánh nào?</h2><div>' + sel('people', 'Bao nhiêu người ăn?', [[2, '2–4 người'], [5, '4–6 người'], [8, '6–8 người'], [12, '10–14 người'], [20, '14–18 người']]) + sel('occ', 'Dịp gì?', [['Sinh nhật', 'Sinh nhật'], ['Giáng sinh', 'Giáng sinh'], ['Valentine', 'Valentine'], ['Kỷ niệm ngày cưới', 'Kỷ niệm ngày cưới'], ['Ăn chơi', 'Không dịp gì, ăn cho vui']]) + sel('budget', 'Ngân sách?', [[150000, 'Dưới 150.000đ'], [300000, 'Dưới 300.000đ'], [500000, 'Dưới 500.000đ'], [5000000, 'Trên 500.000đ']]) + '<button class="btn">Gợi ý cho tôi</button></div></form><div data-adv aria-live="polite"></div></section>' +
        '<section class="wrap" data-form><form class="form cus-f" novalidate>' +
        '<fieldset data-k="occasion"><legend>Dịp gì?</legend>' + radios('occasion', OCC.map(function (x) { return [x]; })) + '<p class="err" role="alert"></p></fieldset>' +
        '<fieldset data-k="size"><legend>Bao nhiêu người ăn?</legend>' + radios('size', SIZE) + '<p class="err" role="alert"></p></fieldset>' +
        '<fieldset data-k="flavor"><legend>Hương vị</legend>' + radios('flavor', flavors().map(function (x) { return [x]; })) + '<p class="err" role="alert"></p></fieldset>' +
        '<fieldset data-k="color"><legend>Màu chủ đạo</legend>' + radios('color', COLOR, 'sw') + '<p class="err" role="alert"></p></fieldset>' +
        '<fieldset><legend>Chi tiết trang trí</legend>' + MO.field('text', 'Chữ trên bánh (không bắt buộc)', 'maxlength="40" placeholder="Tối đa 40 ký tự"') + '<div class="fld"><label for="pic">Ảnh mẫu tham khảo (không bắt buộc)</label><input id="pic" type="file" accept="image/*"><p class="tiny">Ảnh chỉ xem trước trên máy bạn, không tải lên đâu.</p><p class="err" role="alert" data-pe></p><div data-pv></div></div>' + MO.field('note', 'Mô tả thêm (không bắt buộc)', 'rows="3" maxlength="400"', 'textarea') + '</fieldset>' +
        '<fieldset><legend>Ngân sách và ngày nhận</legend><div class="fld"><label for="bud">Ngân sách: <b data-bud>400.000đ</b></label><input id="bud" name="budget" type="range" min="400000" max="3000000" step="50000" value="400000"></div>' + MO.field('date', 'Ngày nhận', 'type="date" min="' + min + '" value="' + min + '"') + '</fieldset>' +
        '<fieldset><legend>Liên hệ với bạn</legend><div class="row2">' + MO.field('name', 'Họ tên', 'autocomplete="name" maxlength="60"') + MO.field('phone', 'Số điện thoại', 'type="tel" inputmode="tel" autocomplete="tel"') + '</div></fieldset><button class="btn">Gửi yêu cầu</button><p class="tiny">Bản demo: yêu cầu chỉ lưu trên máy của bạn.</p></form></section>',
      init: function (root) {
        var f = $('.cus-f', root), ad = $('.advise form', root), pic = null;
        ad.onsubmit = function (e) {
          e.preventDefault();
          var r = advise({ people: +ad.people.value, occ: ad.occ.value, budget: +ad.budget.value });
          $('[data-adv]', root).innerHTML = r.length ? '<div class="grid three">' + r.map(function (x) { return '<div>' + MO.card(x.p) + '<p class="hint">Gợi ý: ' + esc(x.v.label) + ', ' + MO.money(x.v.price) + '</p></div>'; }).join('') + '</div>' : '<p class="note">Ngân sách này chưa có bánh đủ số người. Bạn thử tăng ngân sách, hoặc gửi yêu cầu bên dưới để Mơ tư vấn.</p>';
        };
        f.budget.oninput = function () { $('[data-bud]', f).textContent = MO.money(+this.value); };
        $('#pic', f).onchange = function () {
          var x = this.files[0], pv = $('[data-pv]', f), pe = $('[data-pe]', f); if (pic) URL.revokeObjectURL(pic); pic = null; pv.innerHTML = ''; pe.textContent = ''; if (!x) return;
          if (!/^image\//.test(x.type)) { pe.textContent = 'File này không phải ảnh. Bạn chọn file JPG hoặc PNG nhé'; this.value = ''; return; }
          pic = URL.createObjectURL(x); pv.innerHTML = '<figure class="pv"><img alt="Ảnh mẫu bạn chọn" src="' + pic + '"><button type="button" class="btn ghost sm">Bỏ ảnh</button></figure>';
          var self = this; $('button', pv).onclick = function () { self.value = ''; self.onchange(); };
        };
        var R = { name: MO.RULE.name, phone: MO.RULE.phone, date: function (v) { return !v ? 'Bạn chọn ngày nhận nhé' : v < min ? 'Ngày sớm nhất có thể nhận là ' + MO.dmy(min) : ''; } };
        MO.blurCheck(f, R);
        f.addEventListener('change', function (e) { if (e.target.type === 'radio') MO.setErr(f, e.target.name, ''); });
        f.onsubmit = function (e) {
          e.preventDefault(); var bad = null;
          [['occasion', 'Bạn chọn dịp nhé'], ['size', 'Bạn chọn kích thước nhé'], ['flavor', 'Bạn chọn hương vị nhé'], ['color', 'Bạn chọn màu nhé']].forEach(function (x) { var m = f.elements[x[0]].value ? '' : x[1]; MO.setErr(f, x[0], m); if (m && !bad) bad = $('[data-k="' + x[0] + '"]', f); });
          var ok = MO.checkForm(f, R); if (bad) { bad.scrollIntoView({ block: 'center', behavior: MO.reduced ? 'auto' : 'smooth' }); return; } if (!ok) return;
          var v = function (n) { return f.elements[n].value.trim(); };
          var r = { code: 'YC-' + (1000 + Math.floor(Math.random() * 9000)), occasion: v('occasion'), size: v('size'), flavor: v('flavor'), color: v('color'), text: v('text'), note: v('note'), budget: +v('budget'), date: v('date'), name: v('name'), phone: v('phone') };
          var a = S.get('requests', []); a.unshift(r); S.set('requests', a);
          $('[data-form]', root).innerHTML = '<div class="done wide-done">' + ic('check', 'bigok') + '<h2>Mơ đã nhận yêu cầu của bạn</h2><p class="code"><span>Mã yêu cầu</span><b>' + r.code + '</b><button type="button" class="iconbtn" data-act="copy" data-text="' + r.code + '" aria-label="Sao chép mã">' + ic('copy') + '</button></p><dl class="who2">' +
            [['Dịp', r.occasion], ['Kích thước', r.size], ['Hương vị', r.flavor], ['Màu chủ đạo', r.color], ['Chữ trên bánh', r.text || 'Không ghi'], ['Ảnh mẫu', pic ? 'Đã chọn trên máy bạn' : 'Không có'], ['Ngân sách', MO.money(r.budget)], ['Ngày nhận', MO.dmy(r.date)], ['Liên hệ', r.name + ', ' + r.phone]].map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') +
            '</dl><p class="price big">Dự kiến từ 400.000đ</p><p>Mơ sẽ liên hệ tư vấn và xác nhận. Sau khi xác nhận, bạn đặt cọc 50% để Mơ bắt đầu làm bánh.</p><a class="btn" href="#/thanh-toan?mode=yeu-cau&ma=' + r.code + '" data-dep>Đặt cọc ngay 200.000đ (demo)</a><a class="btn ghost" href="#/san-pham">Xem thêm bánh</a></div>';
          $('[data-dep]', root).onclick = function () { MO.startCheckout({ name: r.name, phone: r.phone }); };
          $('[data-form]', root).scrollIntoView({ block: 'start' });
        };
        MO.onLeave = function () { if (pic) URL.revokeObjectURL(pic); };
      },
      after: function (root) { if (q.tuvan) $('#tuvan', root).scrollIntoView(); }
    };
  };
})();
