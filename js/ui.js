/* Công cụ dùng chung: icon, định dạng, toast, hộp thoại, xem ảnh lớn, bộ chọn lựa chọn sản phẩm */
window.MO = { views: {}, act: {} };
(function () {
  var I = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
    cart: '<path d="M3 4h2.2l2.3 11.2h10.6L20.5 8H6.2"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>',
    left: '<path d="m15 5-7 7 7 7"/>', right: '<path d="m9 5 7 7-7 7"/>', down: '<path d="m5 9 7 7 7-7"/>', up: '<path d="m5 15 7-7 7 7"/>',
    snow: '<path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5M3 11l3.4-.9-.9-3.4M21 13l-3.4.9.9 3.4M21 11l-3.4-.9.9-3.4M3 13l3.4.9-.9 3.4"/>',
    phone: '<path d="M5 3.5h3.5l1.7 4.3L8 9.3a12 12 0 0 0 6.2 6.2l1.5-2.2 4.8 1.7v3.5a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 5.7a2 2 0 0 1 2-2.2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    chat: '<path d="M4 5h16v11H11l-4.5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
    heart: '<path d="M12 20S3.5 14.8 3.5 8.9A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8.5 2.4C20.5 14.8 12 20 12 20z"/>',
    star: '<path d="m12 3 2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z"/>',
    minus: '<path d="M5 12h14"/>', plus: '<path d="M12 5v14M5 12h14"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    truck: '<path d="M2.5 6H14v10.5H2.5zM14 10h4l3.5 3.5v3H14"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>',
    store: '<path d="M4 11v9h16v-9M3 10l2-6h14l2 6M9 20v-6h6v6"/><path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.2l3.3 2"/>',
    pin: '<path d="M12 21s7-6.3 7-11.5a7 7 0 0 0-14 0C5 14.7 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="17.5" cy="5.5" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/><path d="m8.2 10.8 7-4M8.2 13.2l7 4"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>', edit: '<path d="m4 20 1-4.5L16 4.5 19.5 8l-11 11z"/>',
    cake: '<path d="M4 20h16v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z"/><path d="M4 15c2 2 3.3 2 5.3 0 2 2 3.4 2 5.4 0 2 2 3.3 2 5.3 0M12 11V7.5M12 5.2c-1-.8-.6-1.9 0-2.7.6.8 1 1.9 0 2.7z"/>',
    box: '<path d="M4 8h16v12H4zM3 4.5h18V8H3zM12 4.5V20"/>',
    gift: '<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C9 7 7 6 7 4.5S10 2.5 12 7c2-4.5 5-4 5-2.5S15 7 12 7z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6.5 6.5-6.5s6.5 2.5 6.5 6.5M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.2c2.2.9 3.5 3 3.5 5.8"/>',
    home: '<path d="m3.5 11 8.5-7.5 8.5 7.5M6 9.5V20h12V9.5"/>', bag: '<path d="M5 8h14l1 12.5H4zM8.5 10V7a3.5 3.5 0 0 1 7 0v3"/>',
    badge: '<circle cx="12" cy="9.5" r="6"/><path d="m9 15-1.5 6.500L12 19l4.500 2.500L15 15M9.800 9.600l1.600 1.600 3-3.200"/>',
    sparkle: '<path d="M11 3c.8 5 3 7.200 8 8-5 .8-7.200 3-8 8-.8-5-3-7.200-8-8 5-.8 7.200-3 8-8zM19 16.500v5M16.500 19h5"/>',
    bulb: '<path d="M8.500 15.500a6.500 6.500 0 1 1 7 0V18h-7zM9.500 21h5"/>', print: '<path d="M7 9V3.500h10V9M7 17H4V9h16v8h-3M7 14h10v6.500H7z"/>',
    qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z"/>',
    wallet: '<path d="M3.500 6.500h15v13h-15zM3.500 6.500l11-3v3M18.500 11H21v4h-5a2 2 0 0 1 0-4z"/>', card: '<rect x="2.500" y="5" width="19" height="14" rx="2.500"/><path d="M2.500 10h19M6 15h4"/>',
    cash: '<rect x="2.500" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.800"/>', pine: '<path d="M12 2.500 7.500 9H10l-4.500 6H11v6h2v-6h5.500L14 9h2.500z"/>'
  };
  MO.icon = function (n, c) { return '<svg class="ic ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (I[n] || '') + '</svg>'; };
  MO.$ = function (s, r) { return (r || document).querySelector(s); };
  MO.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  MO.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  MO.money = function (n) { return Math.round(n).toLocaleString('vi-VN') + 'đ'; };
  MO.norm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim(); };
  MO.prod = function (id) { return PRODUCTS.find(function (p) { return p.id === id; }); };
  MO.cat = function (slug) {
    if (slug === 'giang-sinh') return { slug: slug, name: 'Giáng sinh', intro: 'Những chiếc bánh hợp với đêm Noel: socola, red velvet và kem trắng như tuyết.' };
    return CATEGORIES.find(function (c) { return c.slug === slug; });
  };
  MO.A = 'assets/products/';
  MO.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pad = MO.pad = function (n) { return (n < 10 ? '0' : '') + n; };
  MO.iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  MO.addDays = function (n) { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
  MO.dmy = function (v) { var d = typeof v === 'string' ? new Date(v + 'T00:00') : new Date(v); return isNaN(d) ? '' : pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear(); };
  MO.minPrice = function (p) { return p.variants.length ? Math.min.apply(null, p.variants.map(function (v) { return v.price; })) : 0; };
  MO.priceLabel = function (p) { return p.saleMode === 'quote' ? 'Liên hệ báo giá' : (p.variants.length > 1 ? 'Từ ' : '') + MO.money(MO.minPrice(p)); };
  MO.ph = function (small) { return '<span class="ph"><img src="assets/brand/logo-tron.png" alt="" width="120" height="120" loading="lazy">' + (small ? '' : '<small>Ảnh đang cập nhật</small>') + '</span>'; };
  MO.pimg = function (p, i, small) {
    var s = p.images && p.images[i || 0];
    return s ? '<img src="' + s + '" alt="' + MO.esc(p.name) + (i ? ', ảnh ' + (i + 1) : '') + '" loading="lazy">' : MO.ph(small);
  };
  MO.stars = function (n) {
    var o = '';
    for (var i = 1; i <= 5; i++) o += '<svg class="ic st' + (i <= Math.round(n) ? ' on' : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + I.star + '</svg>';
    return '<span class="stars" role="img" aria-label="' + String(n).replace('.', ',') + ' trên 5 sao">' + o + '</span>';
  };
  MO.go = function (h) { MO._nav = true; if (location.hash === h) MO.route(); else location.hash = h; };

  /* Toast: dùng popover để luôn nổi trên hộp thoại */
  MO.toast = function (msg, o) {
    o = o || {};
    var box = MO.$('#toasts'), t = document.createElement('div');
    t.className = 'toast ' + (o.type || '');
    t.innerHTML = MO.icon(o.type === 'err' ? 'x' : 'check') + '<span>' + MO.esc(msg) + '</span>';
    if (o.label) { var b = document.createElement('button'); b.textContent = o.label; b.onclick = function () { o.action(); kill(); }; t.appendChild(b); }
    while (box.children.length > 2) box.firstChild.remove();
    box.appendChild(t);
    if (box.showPopover) { try { if (box.matches(':popover-open')) box.hidePopover(); box.showPopover(); } catch (e) { /* trình duyệt cũ: toast vẫn hiện bằng CSS */ } }
    var tm = setTimeout(kill, o.ms || 3200);
    function kill() {
      clearTimeout(tm); t.classList.add('out');
      setTimeout(function () { t.remove(); if (!box.children.length && box.hidePopover) { try { box.hidePopover(); } catch (e) { /* đã đóng */ } } }, 220);
    }
  };

  /* Hộp thoại <dialog>: giữ focus, Esc để đóng */
  MO.modal = function (html, cls, onclose) {
    var d = document.createElement('dialog');
    d.className = 'dlg ' + (cls || '');
    d.innerHTML = '<button type="button" class="dlg-x iconbtn" data-act="closeModal" aria-label="Đóng">' + MO.icon('x') + '</button><div class="dlg-in">' + html + '</div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () { if (onclose) onclose(); d.remove(); });
    d.showModal();
    return d;
  };
  MO.closeAll = function () { MO.$$('dialog[open]').forEach(function (d) { d.close(); }); };
  MO.act.closeModal = function (el) { el.closest('dialog').close(); };

  MO.lightbox = function (list, i) {
    var d = MO.modal('<button type="button" class="lb-nav l iconbtn" aria-label="Ảnh trước">' + MO.icon('left') + '</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb-nav r iconbtn" aria-label="Ảnh sau">' + MO.icon('right') + '</button>', 'lightbox');
    function show(k) {
      i = (k + list.length) % list.length;
      var im = MO.$('img', d); im.src = list[i].src; im.alt = list[i].alt || '';
      MO.$('figcaption', d).textContent = (list[i].cap || list[i].alt || '') + (list.length > 1 ? ' (' + (i + 1) + '/' + list.length + ')' : '');
    }
    if (list.length < 2) MO.$$('.lb-nav', d).forEach(function (b) { b.hidden = true; });
    MO.$('.l', d).onclick = function () { show(i - 1); };
    MO.$('.r', d).onclick = function () { show(i + 1); };
    d.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
    MO.swipe(d, function (dir) { show(i + dir); });
    show(i);
  };
  MO.swipe = function (el, cb) {
    var x = null, y;
    el.addEventListener('touchstart', function (e) { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (x === null) return;
      var dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y; x = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) cb(dx < 0 ? 1 : -1);
    });
  };
  MO.copy = function (text, msg) {
    function old() {
      var t = document.createElement('textarea'); t.value = text; (MO.$('dialog[open]') || document.body).appendChild(t); t.select();
      try { document.execCommand('copy'); } catch (e) { /* không hỗ trợ */ }
      t.remove();
    }
    var p = navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(text).catch(old) : (old(), Promise.resolve());
    p.then(function () { MO.toast(msg || 'Đã sao chép'); });
  };
  MO.act.copy = function (el) { MO.copy(el.dataset.text, el.dataset.msg); };
  MO.fly = function (img) {
    var to = MO.$('#cartBtn');
    if (!img || !to || MO.reduced) return;
    var a = img.getBoundingClientRect(), b = to.getBoundingClientRect(); if (!a.width) return;
    var c = img.cloneNode(true), s = Math.min(a.width, 220);
    c.className = 'flying'; c.removeAttribute('id');
    c.style.cssText = 'left:' + (a.left + a.width / 2 - s / 2) + 'px;top:' + (a.top + a.height / 2 - s / 2) + 'px;width:' + s + 'px;height:' + s + 'px';
    document.body.appendChild(c);
    var dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    c.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + dx * 0.55 + 'px,' + (dy * 0.55 - 50) + 'px) scale(.55)', opacity: 0.95, offset: 0.55 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.1)', opacity: 0.4 }], { duration: 620, easing: 'cubic-bezier(.4,0,.2,1)' })
      .onfinish = function () { c.remove(); to.classList.add('bump'); setTimeout(function () { to.classList.remove('bump'); }, 260); };
  };

  /* Ngày giờ nhận */
  MO.slotLabel = function (s) { return pad(s[0]) + '–' + pad(s[1]) + 'h'; };
  MO.slotOk = function (iso, s) { if (iso !== MO.iso(new Date())) return true; var n = new Date(); return s[0] * 60 >= n.getHours() * 60 + n.getMinutes() + 180; };
  MO.slotValid = function (iso, label) { return SLOTS.some(function (s) { return MO.slotLabel(s) === label && MO.slotOk(iso, s); }); };
  MO.minDate = function (lead) {
    if (lead > 0) return MO.iso(MO.addDays(lead));
    var t = MO.iso(new Date());
    return SLOTS.some(function (s) { return MO.slotOk(t, s); }) ? t : MO.iso(MO.addDays(1));
  };
  MO.dateError = function (iso, lead) {
    var m = MO.minDate(lead);
    return !iso ? 'Chọn ngày nhận bánh' : iso < m ? 'Ngày sớm nhất có thể nhận là ' + MO.dmy(m) : iso > MO.iso(MO.addDays(90)) ? 'Mơ nhận đặt trước tối đa 90 ngày' : '';
  };
  MO.slotsHtml = function (iso, cur) {
    return SLOTS.map(function (s) {
      var l = MO.slotLabel(s), ok = MO.slotOk(iso, s);
      return '<button type="button" class="pill" data-slot="' + l + '" aria-pressed="' + (cur === l && ok) + '"' + (ok ? '' : ' disabled') + '>' + l + '</button>';
    }).join('');
  };
  MO.PEOPLE = { 10: '1–2', 12: '2–4', 14: '4–6', 16: '6–8', 18: '8–10', 20: '10–14', 22: '14–18' };

  /* Trạng thái kho */
  MO.stockInfo = function (p) {
    if (p.saleMode === 'quote') return { n: Infinity, cls: 'ok', text: 'Nhận đặt theo yêu cầu' };
    var n = MO.store.left(p.id), made = p.stockType === 'made-to-order';
    if (n <= 0) return { n: 0, cls: 'out', text: 'Tạm hết hàng' };
    if (n <= 5) return { n: n, cls: 'low', text: 'Sắp hết – chỉ còn ' + n };
    return { n: n, cls: 'ok', text: 'Còn hàng', sub: made ? 'Còn nhận ' + n + ' đơn hôm nay' : 'Còn ' + n + ' sản phẩm' };
  };
  MO.leadText = function (p) {
    if (p.nearOnly) return 'Làm tươi, chờ 15–20 phút';
    if (p.leadDays === 0) return 'Có sẵn – nhận trong ngày';
    return p.category === 'banh-cuoi' ? 'Đặt trước ít nhất 3 ngày' : p.id === 'banh-bento' ? 'Đặt trước 1 ngày' : 'Nên đặt trước 1–2 ngày';
  };

  /* Bộ chọn lựa chọn: dùng ở trang chi tiết, xem nhanh và sửa giỏ */
  MO.configurator = function (el, p, o) {
    o = o || {};
    var init = o.line || {}, uid = 'c' + Math.random().toString(36).slice(2, 7);
    var s = {
      id: p.id, v: init.v != null ? init.v : p.variants.length === 1 ? 0 : null, flavor: init.flavor || '', addons: (init.addons || []).slice(), message: init.message || '',
      date: init.date && !MO.dateError(init.date, p.leadDays) ? init.date : MO.minDate(p.leadDays), slot: init.slot || '', qty: init.qty || 1
    };
    var inCart = function () { return MO.store.inCart(p.id, o.line && o.line.key); };
    var max = function () { return Math.max(0, MO.store.left(p.id) - inCart()); };
    var isCake = p.category === 'banh-kem' || p.id === 'banh-bento';
    function people(v) {
      if (!isCake) return '';
      if (/18cm/.test(p.name)) return '4–6 người';
      var m = v.label.match(/^Size (\d+)$/);
      return m && MO.PEOPLE[m[1]] ? MO.PEOPLE[m[1]] + ' người' : '';
    }
    var ERR = '<p class="err" role="alert"></p>';
    el.innerHTML =
      '<fieldset class="opt" data-f="v"><legend>' + (p.category === 'banh-kem' ? 'Kích thước' : p.variants.length > 1 ? 'Chọn loại' : 'Quy cách') + '</legend><div class="opts">' +
      p.variants.map(function (v, i) { return '<button type="button" class="pill size" data-v="' + i + '" aria-pressed="' + (s.v === i) + '"><b>' + MO.esc(v.label) + '</b><span>' + MO.money(v.price) + '</span>' + (people(v) ? '<small>' + people(v) + '</small>' : '') + '</button>'; }).join('') + '</div>' + ERR + '</fieldset>' +
      (p.flavors.length ? '<fieldset class="opt" data-f="flavor"><legend>' + (p.category === 'banh-kem' ? 'Vị nhân' : 'Vị') + '</legend><div class="opts">' + p.flavors.map(function (f) { return '<button type="button" class="pill" data-flavor="' + MO.esc(f) + '" aria-pressed="' + (s.flavor === f) + '">' + MO.esc(f) + '</button>'; }).join('') + '</div>' + ERR + '</fieldset>' : '') +
      (p.addons.length ? '<fieldset class="opt"><legend>Trang trí thêm' + (p.addonSingle ? ' (chọn một)' : '') + '</legend><div class="checks">' + p.addons.map(function (a, i) { return '<label class="check"><input type="checkbox" data-addon="' + i + '"' + (s.addons.indexOf(i) > -1 ? ' checked' : '') + '><span>' + MO.esc(a.label) + '</span><em>+' + MO.money(a.price) + '</em></label>'; }).join('') + '</div></fieldset>' : '') +
      (p.allowMessage ? '<div class="opt"><label class="lab" for="' + uid + 'm">Lời chúc trên bánh <span>(miễn phí)</span></label><div class="counted"><input id="' + uid + 'm" data-msg maxlength="40" autocomplete="off" placeholder="Ví dụ: Chúc mừng sinh nhật Mai" value="' + MO.esc(s.message) + '"><span data-count>' + s.message.length + '/40</span></div></div>' : '') +
      '<div class="opt" data-f="date"><label class="lab" for="' + uid + 'd">Ngày nhận</label><input type="date" id="' + uid + 'd" data-date min="' + MO.minDate(p.leadDays) + '" max="' + MO.iso(MO.addDays(90)) + '" value="' + s.date + '">' + ERR + '</div>' +
      '<fieldset class="opt" data-f="slot"><legend>Khung giờ nhận</legend><div class="opts" data-slots>' + MO.slotsHtml(s.date, s.slot) + '</div>' + ERR + '</fieldset>' +
      '<div class="opt qtyrow" data-f="qty"><span class="lab">Số lượng</span><div class="qty"><button type="button" data-q="-1" aria-label="Bớt một">' + MO.icon('minus') + '</button><input data-qty inputmode="numeric" aria-label="Số lượng" value="' + s.qty + '"><button type="button" data-q="1" aria-label="Thêm một">' + MO.icon('plus') + '</button></div>' + ERR + '</div>';

    function err(f, m) {
      var b = MO.$('[data-f="' + f + '"]', el); if (!b) return;
      b.classList.toggle('bad', !!m); MO.$('.err', b).textContent = m || '';
      if (m && !MO.reduced) b.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(0)' }], { duration: 280 });
    }
    function press(sel, b) { MO.$$(sel, el).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }
    function changed() { if (o.onChange) o.onChange(s, MO.store.unit(s), s.v != null); }
    function setQty(n) {
      var m = max();
      if (n > m) { n = Math.max(1, m); err('qty', m ? 'Chỉ còn đặt được ' + m + (inCart() ? ' (đã tính số trong giỏ)' : '') : 'Giỏ hàng đã có hết số còn lại'); } else err('qty', '');
      s.qty = Math.max(1, n || 1); MO.$('[data-qty]', el).value = s.qty; changed();
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var d = b.dataset;
      if (d.v != null) { s.v = +d.v; press('[data-v]', b); err('v', ''); changed(); }
      else if (d.flavor) { s.flavor = d.flavor; press('[data-flavor]', b); err('flavor', ''); }
      else if (d.slot) { s.slot = d.slot; press('[data-slot]', b); err('slot', ''); }
      else if (d.q) setQty(s.qty + (+d.q));
    });
    el.addEventListener('change', function (e) {
      var t = e.target, d = t.dataset;
      if (d.addon != null) {
        if (p.addonSingle && t.checked) MO.$$('[data-addon]', el).forEach(function (x) { if (x !== t) x.checked = false; });
        s.addons = MO.$$('[data-addon]', el).filter(function (x) { return x.checked; }).map(function (x) { return +x.dataset.addon; }); changed();
      }
      if ('date' in d) {
        s.date = t.value; err('date', MO.dateError(s.date, p.leadDays));
        if (!MO.slotValid(s.date, s.slot)) s.slot = '';
        MO.$('[data-slots]', el).innerHTML = MO.slotsHtml(s.date, s.slot);
      }
      if ('qty' in d) setQty(parseInt(t.value, 10));
    });
    el.addEventListener('input', function (e) { if ('msg' in e.target.dataset) { s.message = e.target.value; MO.$('[data-count]', el).textContent = s.message.length + '/40'; } });
    changed();
    return {
      state: s,
      take: function (buyNow) {
        var bad = [], lim = buyNow ? MO.store.left(p.id) : max();
        if (s.v == null) bad.push(['v', p.category === 'banh-kem' ? 'Bạn chọn kích thước nhé' : 'Bạn chọn loại nhé']);
        if (p.flavors.length && !s.flavor) bad.push(['flavor', 'Bạn chọn vị nhé']);
        var de = MO.dateError(s.date, p.leadDays); if (de) bad.push(['date', de]);
        if (!MO.slotValid(s.date, s.slot)) bad.push(['slot', 'Bạn chọn khung giờ nhận nhé']);
        if (s.qty > lim) bad.push(['qty', lim ? 'Chỉ còn đặt được ' + lim : 'Giỏ hàng đã có hết số còn lại']);
        bad.forEach(function (b) { err(b[0], b[1]); });
        if (bad.length) { MO.$('[data-f="' + bad[0][0] + '"]', el).scrollIntoView({ block: 'center', behavior: MO.reduced ? 'auto' : 'smooth' }); return null; }
        s.message = s.message.trim();
        return JSON.parse(JSON.stringify(s));
      }
    };
  };
})();
