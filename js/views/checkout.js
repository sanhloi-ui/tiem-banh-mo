/* Thanh toán 3 bước, TẤT CẢ LÀ GIẢ LẬP: không gọi dịch vụ thanh toán, không lưu và không gửi số thẻ */
(function () {
  var esc = MO.esc, ic = MO.icon, S = MO.store, $ = MO.$, $$ = MO.$$;
  var CO = { step: 1, f: { mode: 'delivery', zone: '0', area: 'qn' } };
  var TEST = '4111111111111111', OTP = '123456', QRLIB = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
  MO.startCheckout = function (pre) { CO.step = 1; CO.agree = false; CO.plan = 'deposit'; CO.method = ''; Object.assign(CO.f, pre || {}); };
  MO.startCheckout();

  function getLines(q) {
    if (q.mode === 'buynow') { var l = S.get('buynow', null), p = l && MO.prod(l.id); return p && p.variants[l.v] && l.qty <= S.left(l.id) ? [l] : []; }
    if (q.mode === 'yeu-cau') {
      var r = S.get('requests', []).find(function (x) { return x.code === q.ma; }); if (!r || r.paid) return [];
      return [{ custom: true, id: r.code, name: 'Bánh kem theo yêu cầu ' + r.code, price: 400000, qty: 1, date: r.date, slot: r.slot || '', opts: [r.size, r.flavor, r.color, r.text && 'chữ “' + r.text + '”'].filter(Boolean).join(', ') }];
    }
    return S.cart().filter(function (x) { return x.sel; });
  }
  var nameOf = function (l) { return l.custom ? l.name : MO.prod(l.id).name; };

  MO.views.checkout = function (_, q) {
    if (!getLines(q).length) return { title: 'Thanh toán', html: '<section class="wrap page"><h1 class="huge">Thanh toán</h1><div class="empty"><img src="assets/brand/logo-tron.png" alt="" width="130" height="130"><p>Chưa có món nào để thanh toán.</p><a class="btn" href="#/gio-hang">Về giỏ hàng</a></div></section>' };
    return {
      title: 'Thanh toán', cls: 'co', html: '<section class="wrap page"><h1 class="huge">Thanh toán</h1><ol class="co-s" data-s></ol><div class="cart"><div data-b></div><aside class="box" data-sum></aside></div></section>',
      init: function (root) {
        var box = $('[data-b]', root), busy = false, timers = [];
        MO.onLeave = function () { timers.forEach(clearInterval); };
        var ship = function () { return { mode: CO.f.mode, zone: +CO.f.zone }; };
        var lines = function () { return getLines(q); };
        var sums = function () { return S.sums(lines(), ship()); };
        var val = function (k) { return esc(CO.f[k] || ''); };

        function side() {
          var l = lines(), s = CO.step === 1 ? S.sums(l) : sums();
          $('[data-sum]', root).innerHTML = '<h2>Đơn của bạn</h2><ul class="mini">' + l.map(function (x) { return '<li><span class="sq">' + (x.custom ? MO.ph(true) : MO.pimg(MO.prod(x.id), 0, true)) + '</span><div><b>' + esc(nameOf(x)) + '</b><small>' + esc(S.optText(x)) + '</small><small>Nhận ' + MO.dmy(x.date) + (x.slot ? ', ' + x.slot : '') + '</small></div><span>x' + x.qty + '<b>' + MO.money(S.unit(x) * x.qty) + '</b></span></li>'; }).join('') + '</ul>' + (q.mode === 'yeu-cau' ? '' : MO.couponHtml()) + MO.sumRows(s, { noShip: CO.step === 1 });
          if (q.mode !== 'yeu-cau') MO.couponInit($('[data-sum]', root), lines, function () { side(); if (CO.step === 3) draw(); });
          $('[data-s]', root).innerHTML = ['Thông tin', 'Giao nhận', 'Thanh toán'].map(function (t, i) { var n = i + 1; return '<li class="' + (n < CO.step ? 'done' : n === CO.step ? 'now' : '') + '"' + (n === CO.step ? ' aria-current="step"' : '') + '>' + (n < CO.step ? '<button type="button" data-go="' + n + '"><i>' + ic('check') + '</i>' + t + '</button>' : '<span><i>' + n + '</i>' + t + '</span>') + '</li>'; }).join('');
        }
        function go(n) { CO.step = n; draw(); side(); scrollTo({ top: 0 }); var h = $('h2', box); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
        $('[data-s]', root).onclick = function (e) { var b = e.target.closest('[data-go]'); if (b && !busy) go(+b.dataset.go); };
        function draw() { timers.forEach(clearInterval); timers = []; [, step1, step2, step3][CO.step](); }
        function keep(f) { f.addEventListener('input', function (e) { var t = e.target; if (t.name && !('nosave' in t.dataset)) CO.f[t.name] = t.type === 'checkbox' ? t.checked : t.value; }); }

        /* ---- Bước 1 ---- */
        function step1() {
          var other = CO.f.other;
          box.innerHTML = '<form class="form" novalidate><h2>Thông tin người đặt</h2><div class="row2">' + MO.field('name', 'Họ tên', 'autocomplete="name" maxlength="60" value="' + val('name') + '"') + MO.field('phone', 'Số điện thoại', 'type="tel" inputmode="tel" autocomplete="tel" value="' + val('phone') + '"') + '</div>' + MO.field('email', 'Email (không bắt buộc)', 'type="email" autocomplete="email" value="' + val('email') + '"') +
            '<label class="check"><input type="checkbox" name="other"' + (other ? ' checked' : '') + '><span>Người nhận khác người đặt</span></label><div data-other' + (other ? '' : ' hidden') + '><div class="row2">' + MO.field('rname', 'Tên người nhận', 'maxlength="60" value="' + val('rname') + '"') + MO.field('rphone', 'Số điện thoại người nhận', 'type="tel" inputmode="tel" value="' + val('rphone') + '"') + '</div>' + MO.field('card', 'Lời nhắn kèm thiệp (không bắt buộc)', 'rows="2" maxlength="150"', 'textarea') + '</div><button class="btn">Tiếp tục</button></form>';
          var f = $('form', box), R = { name: MO.RULE.name, phone: MO.RULE.phone, email: function (v) { return !v || /^\S+@\S+\.\S+$/.test(v) ? '' : 'Email chưa đúng, ví dụ: ten@email.com'; } };
          var R2 = { rname: function (v) { return v.length < 2 ? 'Bạn điền tên người nhận nhé' : ''; }, rphone: MO.RULE.phone };
          f.elements.card.value = CO.f.card || '';
          keep(f); MO.blurCheck(f, Object.assign({}, R, R2));
          f.elements.other.onchange = function () { $('[data-other]', f).hidden = !this.checked; };
          f.onsubmit = function (e) { e.preventDefault(); if (MO.checkForm(f, CO.f.other ? Object.assign({}, R, R2) : R)) go(2); };
        }

        /* ---- Bước 2 ---- */
        function step2() {
          var del = CO.f.mode === 'delivery', inv = CO.f.inv;
          box.innerHTML = '<form class="form" novalidate><h2>Cách nhận bánh</h2><div class="choice">' + [['delivery', 'truck', 'Giao tận nơi', 'Miễn phí dưới 3 km'], ['pickup', 'store', 'Nhận tại tiệm', '0đ']].map(function (x) { return '<label><input type="radio" name="mode" value="' + x[0] + '"' + (CO.f.mode === x[0] ? ' checked' : '') + '><span>' + ic(x[1]) + '<b>' + x[2] + '</b><small>' + x[3] + '</small></span></label>'; }).join('') + '</div>' +
            (del ? '<div class="row2"><div class="fld" data-k="area"><label for="f-area">Khu vực</label><select id="f-area" name="area"><option value="qn">Quy Nhơn</option><option value="other"' + (CO.f.area === 'other' ? ' selected' : '') + '>Ngoài Quy Nhơn</option></select><p class="err" role="alert"></p></div><div class="fld" data-k="zone"><label for="f-zone">Khoảng cách từ tiệm</label><select id="f-zone" name="zone">' + SHIP_ZONES.map(function (z, i) { return '<option value="' + i + '"' + (+CO.f.zone === i ? ' selected' : '') + '>' + z.label + ' (' + (z.fee ? MO.money(z.fee) : 'miễn phí') + ')</option>'; }).join('') + '</select><p class="err" role="alert"></p></div></div>' + MO.field('address', 'Số nhà, tên đường', 'autocomplete="street-address" maxlength="120" value="' + val('address') + '"') + MO.field('snote', 'Ghi chú cho người giao (không bắt buộc)', 'maxlength="150" value="' + val('snote') + '"') + '<p class="tiny">Phí giao ước tính, Mơ xác nhận lại khi gọi.</p>'
              : '<p class="note">' + ic('pin') + SHOP.address + '. Mở cửa ' + SHOP.hours + '.</p>') +
            '<h2>Ngày giờ nhận</h2><ul class="when">' + lines().map(function (l, i) { return '<li data-k="w' + i + '"><b>' + esc(nameOf(l)) + '</b><input type="date" data-nosave data-wd="' + i + '" aria-label="Ngày nhận ' + esc(nameOf(l)) + '" min="' + MO.minDate(S.lead(l)) + '" max="' + MO.iso(MO.addDays(90)) + '" value="' + l.date + '"><select data-nosave data-ws="' + i + '" aria-label="Khung giờ nhận ' + esc(nameOf(l)) + '"><option value="">Chọn khung giờ</option>' + SLOTS.map(function (s) { var t = MO.slotLabel(s); return '<option' + (t === l.slot ? ' selected' : '') + (MO.slotOk(l.date, s) ? '' : ' disabled') + '>' + t + '</option>'; }).join('') + '</select><p class="err" role="alert"></p></li>'; }).join('') + '</ul>' +
            '<label class="check"><input type="checkbox" name="inv"' + (inv ? ' checked' : '') + '><span>Xuất hóa đơn</span></label><div class="row2" data-inv' + (inv ? '' : ' hidden') + '>' + MO.field('company', 'Tên công ty', 'maxlength="120" value="' + val('company') + '"') + MO.field('tax', 'Mã số thuế', 'inputmode="numeric" maxlength="14" value="' + val('tax') + '"') + '</div><div class="cta"><button type="button" class="btn ghost" data-back>Quay lại</button><button class="btn">Tiếp tục</button></div></form>';
          var f = $('form', box); keep(f);
          f.addEventListener('change', function (e) {
            var t = e.target, d = t.dataset;
            if (t.name === 'mode') { CO.f.mode = t.value; draw(); side(); $('input[value=' + t.value + ']', box).focus(); return; }
            if (t.name === 'zone' || t.name === 'area') { CO.f[t.name] = t.value; side(); where(); }
            if (t.name === 'inv') $('[data-inv]', f).hidden = !t.checked;
            if (d.wd != null || d.ws != null) {
              var i = +(d.wd || d.ws), l = lines()[i], n = JSON.parse(JSON.stringify(l));
              if (d.wd != null) { n.date = t.value; var m = MO.dateError(n.date, S.lead(l)); MO.setErr(f, 'w' + i, m); if (m) return; if (!MO.slotValid(n.date, n.slot)) n.slot = ''; } else n.slot = t.value;
              if (q.mode === 'buynow') S.set('buynow', n);
              else if (l.custom) { var a = S.get('requests', []), r = a.find(function (x) { return x.code === l.id; }); r.date = n.date; r.slot = n.slot; S.set('requests', a); }
              else S.replace(l.key, n);
              draw(); side();
            }
          });
          $('[data-back]', f).onclick = function () { go(1); };
          function where() {
            if (CO.f.mode !== 'delivery') return true;
            var out = CO.f.area === 'other'; MO.setErr(f, 'area', out ? 'Hiện Mơ chỉ giao trong khu vực Quy Nhơn. Bạn chọn nhận tại tiệm nhé' : '');
            var near = lines().find(function (l) { return !l.custom && MO.prod(l.id).nearOnly; }), far = near && +CO.f.zone > 0; MO.setErr(f, 'zone', far ? nameOf(near) + ' chỉ giao trong bán kính 3 km' : '');
            return !out && !far;
          }
          where();
          f.onsubmit = function (e) {
            e.preventDefault(); var ok = where();
            if (CO.f.mode === 'delivery') ok = MO.checkForm(f, { address: function (v) { return v.length < 5 ? 'Bạn điền số nhà và tên đường nhé' : ''; } }) && ok;
            if (CO.f.inv) ok = MO.checkForm(f, { company: function (v) { return v ? '' : 'Bạn điền tên công ty nhé'; }, tax: function (v) { return /^\d{10}(-?\d{3})?$/.test(v) ? '' : 'Mã số thuế gồm 10 hoặc 13 số'; } }) && ok;
            lines().forEach(function (l, i) { var m = MO.dateError(l.date, S.lead(l)) || (MO.slotValid(l.date, l.slot) ? '' : 'Bạn chọn khung giờ nhận nhé'); MO.setErr(f, 'w' + i, m); if (m) ok = false; });
            if (ok) go(3); else { var b = $('.bad', f); if (b) b.scrollIntoView({ block: 'center' }); }
          };
        }

        /* ---- Bước 3 ---- */
        function amount() { var s = sums(); return s.deposit && CO.plan === 'deposit' ? s.deposit : s.total; }
        function step3() {
          var s = sums(), dep = s.deposit > 0, cus = q.mode === 'yeu-cau';
          if (cus) CO.plan = 'deposit';
          if (dep && CO.method === 'cod') CO.method = '';
          var M = (dep ? [] : [['cod', 'cash', 'Tiền mặt khi nhận (COD)', 'Trả ' + MO.money(s.total) + ' khi nhận bánh']]).concat([['qr', 'qr', 'Chuyển khoản QR', 'Quét mã bằng ứng dụng ngân hàng'], ['wallet', 'wallet', 'Ví điện tử', 'Quét mã bằng ứng dụng ví'], ['card', 'card', 'Thẻ ngân hàng', 'Dùng thẻ thử có sẵn']]);
          box.innerHTML = '<div class="demo"><b>DEMO</b><span>Không trừ tiền thật. Đừng nhập thông tin thẻ thật.</span></div><div class="form"><h2>Thanh toán</h2>' +
            (dep ? '<div class="choice">' + [['deposit', 'Đặt cọc 50% (' + MO.money(s.deposit) + ')', 'Còn ' + MO.money(s.total - s.deposit) + ' trả khi nhận']].concat(cus ? [] : [['full', 'Thanh toán toàn bộ', MO.money(s.total)]]).map(function (x) { return '<label><input type="radio" name="plan" value="' + x[0] + '"' + (CO.plan === x[0] ? ' checked' : '') + '><span><b>' + x[1] + '</b><small>' + x[2] + '</small></span></label>'; }).join('') + '</div><p class="tiny">Đơn có bánh làm sau khi đặt nên cần cọc trước, không dùng được COD.</p>' : '') +
            '<fieldset class="ways" data-k="method"><legend>Chọn cách trả</legend>' + M.map(function (m) { return '<label><input type="radio" name="method" value="' + m[0] + '"' + (CO.method === m[0] ? ' checked' : '') + '><span>' + ic(m[1]) + '<span><b>' + m[2] + (m[0] === 'cod' ? '' : ' <em>DEMO</em>') + '</b><small>' + m[3] + '</small></span></span></label>'; }).join('') + '<p class="err" role="alert"></p></fieldset><div data-card></div>' +
            '<div data-k="agree"><label class="check"><input type="checkbox" name="agree"' + (CO.agree ? ' checked' : '') + '><span>Tôi đồng ý với <a href="#/chinh-sach?muc=dat-coc" target="_blank">chính sách đặt cọc, hủy đơn và đổi trả</a></span></label><p class="err" role="alert"></p></div><div class="cta"><button type="button" class="btn ghost" data-back>Quay lại</button><button type="button" class="btn" data-place></button></div></div>';
          function lab() { var b = $('[data-place]', box); if (b) b.textContent = 'Đặt hàng' + (CO.method && CO.method !== 'cod' ? ', trả ' + MO.money(amount()) : ''); }
          function card() { if (CO.method === 'card') cardForm($('[data-card]', box)); else $('[data-card]', box).innerHTML = ''; }
          lab(); card();
          box.onchange = function (e) { var t = e.target; if (t.name === 'plan') { CO.plan = t.value; lab(); } if (t.name === 'method') { CO.method = t.value; MO.setErr(box, 'method', ''); lab(); card(); } if (t.name === 'agree') { CO.agree = t.checked; MO.setErr(box, 'agree', ''); } };
          $('[data-back]', box).onclick = function () { if (!busy) go(2); };
          $('[data-place]', box).onclick = function () {
            if (busy) return;
            MO.setErr(box, 'method', CO.method ? '' : 'Bạn chọn cách trả nhé'); MO.setErr(box, 'agree', CO.agree ? '' : 'Bạn cần đồng ý với chính sách để đặt hàng');
            var okc = CO.method !== 'card' || box._card(); if (!CO.method || !CO.agree || !okc) return;
            if (!lines().length) return MO.route();
            busy = true; this.disabled = true; var code = S.newCode();
            if (CO.method === 'cod') wait('Đang gửi đơn…', 900, function () { finish(code, 'Tiền mặt khi nhận (COD)', 0); });
            else if (CO.method === 'card') otp(code); else qr(code, CO.method);
          };
        }
        function cardForm(el) {
          el.innerHTML = '<div class="cc"><div class="cc-v" data-v aria-hidden="true"><div class="cc-f"><span data-t>Thẻ demo</span><b data-n>•••• •••• •••• ••••</b><span><i data-h>TÊN CHỦ THẺ</i><i data-x>MM/YY</i></span></div><div class="cc-b"><s></s><b data-c>•••</b></div></div><div class="cc-i"><button type="button" class="btn ghost sm" data-fill>Điền thẻ thử</button>' +
            MO.field('num', 'Số thẻ thử', 'data-nosave inputmode="numeric" autocomplete="off" maxlength="19" placeholder="4111 1111 1111 1111"') + MO.field('holder', 'Tên trên thẻ', 'data-nosave autocomplete="off" maxlength="26"') + '<div class="row2">' + MO.field('exp', 'Hết hạn (MM/YY)', 'data-nosave inputmode="numeric" autocomplete="off" maxlength="5"') + MO.field('cvv', 'CVV', 'data-nosave inputmode="numeric" autocomplete="off" maxlength="3"') + '</div></div></div>';
          var g = function (n) { return $('[name=' + n + ']', el); }, v = $('[data-v]', el);
          function paint() {
            var d = g('num').value.replace(/\D/g, '').slice(0, 16); g('num').value = d.replace(/(.{4})(?=.)/g, '$1 ');
            var x = g('exp').value.replace(/\D/g, '').slice(0, 4); g('exp').value = x.length > 2 ? x.slice(0, 2) + '/' + x.slice(2) : x;
            $('[data-t]', el).textContent = /^4/.test(d) ? 'Visa (demo)' : /^(5[1-5]|2[2-7])/.test(d) ? 'Mastercard (demo)' : /^35/.test(d) ? 'JCB (demo)' : /^9704/.test(d) ? 'Napas (demo)' : 'Thẻ demo';
            $('[data-n]', el).textContent = (d + '••••••••••••••••').slice(0, 16).replace(/(.{4})(?=.)/g, '$1 '); $('[data-h]', el).textContent = g('holder').value.toUpperCase() || 'TÊN CHỦ THẺ'; $('[data-x]', el).textContent = g('exp').value || 'MM/YY'; $('[data-c]', el).textContent = g('cvv').value.replace(/\d/g, '•') || '•••';
          }
          el.oninput = paint; g('cvv').onfocus = function () { v.classList.add('flip'); }; g('cvv').onblur = function () { v.classList.remove('flip'); };
          $('[data-fill]', el).onclick = function () { g('num').value = TEST; g('holder').value = 'KHACH DEMO'; g('exp').value = '12/29'; g('cvv').value = '123'; paint(); ['num', 'holder', 'exp', 'cvv'].forEach(function (k) { MO.setErr(el, k, ''); }); };
          box._card = function () {
            var x = g('exp').value.match(/^(\d\d)\/(\d\d)$/), now = new Date(), e = {
              num: g('num').value.replace(/\D/g, '') === TEST ? '' : 'Bản demo chỉ nhận thẻ thử 4111 1111 1111 1111', holder: g('holder').value.trim() ? '' : 'Bạn điền tên trên thẻ nhé',
              exp: !x || +x[1] < 1 || +x[1] > 12 ? 'Nhập dạng MM/YY' : new Date(2000 + (+x[2]), +x[1], 1) <= now ? 'Thẻ đã hết hạn' : '', cvv: /^\d{3}$/.test(g('cvv').value) ? '' : 'CVV gồm 3 số'
            }; var ok = true; Object.keys(e).forEach(function (k) { MO.setErr(el, k, e[k]); if (e[k]) ok = false; }); return ok;
          };
        }
        function stage(html) { box.innerHTML = '<div class="stage"><div class="demo"><b>DEMO</b><span>Không trừ tiền thật.</span></div>' + html + '</div>'; box.onchange = null; var c = $('.coupon', root); if (c) c.remove(); scrollTo({ top: 0 }); } // đang trả tiền thì khóa đổi mã
        function wait(msg, ms, cb) { stage('<div class="load" role="status"><img src="assets/brand/logo-tron.png" alt="" width="96" height="96"><p>' + msg + '</p></div>'); var t = setTimeout(function () { if (root.contains(box)) cb(); }, ms); timers.push(t); }
        function free() { busy = false; draw(); side(); }
        function fail(retry) {
          timers.forEach(clearInterval); timers = [];
          stage('<div class="done">' + ic('x', 'bigno') + '<h2>Thanh toán không thành công</h2><p>Giao dịch thử bị từ chối. Đơn chưa được tạo và bánh vẫn còn trong giỏ.</p><div class="cta"><button type="button" class="btn ghost" data-ch>Đổi cách trả</button><button type="button" class="btn" data-re>Thử lại</button></div></div>');
          $('[data-re]', box).onclick = retry; $('[data-ch]', box).onclick = function () { CO.method = ''; free(); };
        }
        function qr(code, kind) {
          var amt = amount(), note = 'MO ' + code, bank = kind === 'qr', end = Date.now() + 6e5;
          stage('<h2>' + (bank ? 'Chuyển khoản QR' : 'Ví điện tử') + '</h2><div class="qr"><div class="qr-c" data-qr role="img" aria-label="Mã QR minh họa"></div><dl class="who2"><div><dt>Số tiền</dt><dd class="price">' + MO.money(amt) + '</dd></div>' + (bank ? '<div><dt>Ngân hàng</dt><dd>Ngân hàng Minh Họa</dd></div><div><dt>Số tài khoản</dt><dd>0000 0000 0000 (minh họa)</dd></div>' : '<div><dt>Ví nhận</dt><dd>Ví Minh Họa, Tiệm bánh Mơ</dd></div>') + '<div><dt>Nội dung</dt><dd><b>' + note + '</b> <button type="button" class="iconbtn" data-act="copy" data-text="' + note + '" data-msg="Đã sao chép nội dung" aria-label="Sao chép nội dung">' + ic('copy') + '</button></dd></div><div><dt>Mã hết hạn sau</dt><dd data-cd role="timer">10:00</dd></div></dl></div><div class="cta"><button type="button" class="btn ghost" data-ch>Đổi cách trả</button><button type="button" class="btn" data-paid>' + (bank ? 'Tôi đã chuyển khoản' : 'Tôi đã thanh toán') + '</button></div><button type="button" class="link" data-fail>Thanh toán thất bại (thử)</button>');
          var el = $('[data-qr]', box);
          function paint() { if (window.QRCode && el.isConnected) { el.innerHTML = ''; new QRCode(el, { text: 'DEMO-KHONG-THANH-TOAN|TIEM BANH MO|' + amt + '|' + note, width: 200, height: 200, colorDark: '#3B2A22', colorLight: '#ffffff' }); } }
          if (window.QRCode) paint(); else { el.textContent = 'Đang tạo mã…'; var sc = document.createElement('script'); sc.src = QRLIB; sc.onload = paint; sc.onerror = function () { el.textContent = 'Không tải được mã QR. Bạn vẫn bấm nút bên dưới để thử tiếp.'; }; document.head.appendChild(sc); }
          timers.push(setInterval(function () { var s = Math.max(0, Math.round((end - Date.now()) / 1000)), c = $('[data-cd]', box); if (!c) return; c.textContent = MO.pad(Math.floor(s / 60)) + ':' + MO.pad(s % 60); if (!s) { timers.forEach(clearInterval); timers = []; stage('<div class="done"><h2>Mã đã hết hạn</h2><p>Bạn tạo mã mới để tiếp tục.</p><button type="button" class="btn" data-re>Tạo mã mới</button></div>'); $('[data-re]', box).onclick = function () { qr(code, kind); }; } }, 1000));
          $('[data-paid]', box).onclick = function () { timers.forEach(clearInterval); timers = []; wait('Đang xác nhận giao dịch…', 2500, function () { finish(code, bank ? 'Chuyển khoản QR (demo)' : 'Ví điện tử (demo)', amt); }); };
          $('[data-ch]', box).onclick = free; $('[data-fail]', box).onclick = function () { fail(function () { qr(code, kind); }); };
        }
        function otp(code) {
          var amt = amount();
          stage('<form class="done" novalidate><h2>Nhập mã OTP</h2><p>Trả ' + MO.money(amt) + ' bằng thẻ •••• 1111. Mã thử là <b>' + OTP + '</b>.</p>' + MO.field('otp', 'Mã OTP', 'data-nosave inputmode="numeric" autocomplete="off" maxlength="6" class="otp"') + '<div class="cta"><button type="button" class="btn ghost" data-ch>Đổi cách trả</button><button class="btn">Xác nhận</button></div><button type="button" class="link" data-fail>Thanh toán thất bại (thử)</button></form>');
          var f = $('form', box); f.elements.otp.focus();
          f.onsubmit = function (e) { e.preventDefault(); var ok = f.elements.otp.value.trim() === OTP; MO.setErr(f, 'otp', ok ? '' : 'Mã OTP chưa đúng. Mã thử là ' + OTP); if (ok) wait('Đang xử lý…', 1600, function () { finish(code, 'Thẻ •••• 1111 (demo)', amt); }); };
          $('[data-ch]', box).onclick = free; $('[data-fail]', box).onclick = function () { fail(function () { otp(code); }); };
        }
        function finish(code, method, paid) {
          var l = lines(), s = sums(), f = CO.f, del = f.mode === 'delivery';
          var over = l.find(function (x) { return !x.custom && l.reduce(function (n, y) { return n + (y.id === x.id ? y.qty : 0); }, 0) > S.left(x.id); });
          if (!l.length || over) { busy = false; MO.toast(over ? nameOf(over) + ' không còn đủ số lượng' : 'Đơn không còn món nào', { type: 'err' }); MO.go('#/gio-hang'); return; }
          var o = {
            code: code, createdAt: Date.now(), buyer: { name: f.name, phone: f.phone.replace(/[\s.-]/g, ''), email: f.email || '' },
            receiver: f.other ? { name: f.rname, phone: f.rphone.replace(/[\s.-]/g, '') } : null, card: f.other ? f.card || '' : '',
            lines: l.map(function (x) { return { id: x.id, custom: x.custom, name: nameOf(x), img: x.custom ? '' : MO.prod(x.id).images[0] || '', opts: S.optText(x), date: x.date, slot: x.slot, price: S.unit(x), qty: x.qty, mto: S.made(x) }; }),
            ship: { mode: f.mode, zone: del ? +f.zone : null, address: del ? f.address + ', Quy Nhơn' : '', note: del ? f.snote || '' : '' }, invoice: f.inv ? { company: f.company, tax: f.tax } : null,
            need: q.mode ? [] : S.get('need', []).filter(MO.prod).map(function (id) { return MO.prod(id).name; }), sums: s, pay: { method: method, paid: paid, isDeposit: paid > 0 && paid < s.total }
          };
          S.sell(l, 1); S.saveOrder(o);
          if (!q.mode) { S.saveCart(S.cart().filter(function (x) { return !x.sel; })); S.set('need', []); }
          if (q.mode === 'buynow') S.set('buynow', null);
          if (q.mode === 'yeu-cau') { var a = S.get('requests', []); a.find(function (x) { return x.code === q.ma; }).paid = true; S.set('requests', a); } else S.set('coupon', '');
          busy = false; MO.startCheckout(); MO.go('#/don-hang/' + code);
        }
        draw(); side();
      }
    };
  };
})();
