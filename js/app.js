/* Router, header, footer, tìm kiếm, giỏ trượt, khởi tạo */
(function () {
  var $ = MO.$, $$ = MO.$$, ic = MO.icon, esc = MO.esc, S = MO.store;
  var NOEL_N = PRODUCTS.filter(function (p) { return p.noel; }).length;

  function navLinks() {
    return [['#/', 'Trang chủ'], ['#/san-pham', 'Sản phẩm', 1]].concat(FESTIVE ? [['#/danh-muc/giang-sinh', 'Giáng sinh']] : []).concat([['#/dat-banh-theo-yeu-cau', 'Đặt theo yêu cầu'], ['#/ve-chung-toi', 'Về chúng tôi'], ['#/tra-cuu', 'Tra cứu đơn']]);
  }
  function count(slug) { return PRODUCTS.filter(function (p) { return p.category === slug; }).length; }
  var HAT = '<svg class="hat" viewBox="0 0 60 46" aria-hidden="true"><path d="M8 34C12 14 26 3 47 8c-7 3-9 9-7 25z" fill="#C2365F"/><path d="M4 33c10-4 28-5 39-1 3 1 3 8 0 9-11 3-28 3-39 1-4-1-4-8 0-9z" fill="#fff" stroke="#F4BFCF"/><circle cx="50" cy="11" r="6" fill="#fff" stroke="#F4BFCF"/></svg>';

  function header() {
    var mega = '<div class="mega"><div class="wrap mega-in"><ul>' + CATEGORIES.map(function (c) { return '<li><a href="#/danh-muc/' + c.slug + '"><img src="' + MO.A + c.cover + '" alt="" loading="lazy" width="72" height="72"><span><b>' + c.name + '</b><small>' + count(c.slug) + ' sản phẩm</small></span></a></li>'; }).join('') + '</ul>' +
      (FESTIVE ? '<a class="mega-ad" href="#/danh-muc/giang-sinh"><span><b>Bộ sưu tập Giáng sinh</b><small>' + NOEL_N + ' món cho đêm Noel</small></span><img src="' + MO.A + 'banh-kem/banh-kem-red-velvet/1.jpg" alt="" loading="lazy"></a>' : '') + '</div></div>';
    $('#top').innerHTML = (S.get('barClosed', false) ? '' : '<div class="bar"><p>' + (FESTIVE ? '<b>Giáng sinh 2026: nhập NOEL2026 giảm 10%</b>' : '') + '<span>Freeship bán kính 3 km</span><a href="' + SHOP.tel + '">Hotline ' + SHOP.hotline + '</a></p><button type="button" class="iconbtn" data-act="closeBar" aria-label="Đóng thông báo">' + ic('x') + '</button></div>') +
      '<header class="head"><div class="wrap head-in"><button type="button" class="iconbtn burger" data-act="openMenu" aria-label="Mở menu">' + ic('menu') + '</button>' +
      '<a class="logo" href="#/" aria-label="Tiệm bánh Mơ, về trang chủ"><span><img src="assets/brand/logo-tron.png" alt="" width="56" height="56">' + (FESTIVE ? HAT : '') + '</span><b>Tiệm bánh Mơ</b></a>' +
      '<nav class="nav" aria-label="Menu chính">' + navLinks().map(function (l) { return '<div class="' + (l[2] ? 'has-mega' : '') + '"><a href="' + l[0] + '">' + l[1] + (l[2] ? ic('down') : '') + '</a>' + (l[2] ? mega : '') + '</div>'; }).join('') + '</nav>' +
      '<div class="search" role="search"><label class="sr" for="q">Tìm bánh</label>' + ic('search') + '<input id="q" type="search" placeholder="Tìm bánh" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="qlist"><div id="qlist" class="qlist" hidden></div></div>' +
      '<div class="tools"><button type="button" class="iconbtn only-m" data-act="toggleSearch" aria-label="Tìm kiếm">' + ic('search') + '</button>' + (FESTIVE ? '<button type="button" class="iconbtn" id="snowBtn" data-act="toggleSnow" aria-label="Tuyết rơi" title="Bật hoặc tắt tuyết">' + ic('snow') + '</button>' : '') +
      '<button type="button" class="iconbtn cartbtn" id="cartBtn" data-act="openCart" aria-label="Giỏ hàng">' + ic('cart') + '<span id="cartN" hidden></span></button></div></div>' + (FESTIVE ? '<div class="lights" aria-hidden="true"></div>' : '') + '</header>';
  }
  function footer() {
    var pol = [['dat-coc', 'Đặt cọc'], ['huy-don', 'Hủy đơn'], ['doi-tra', 'Đổi trả'], ['giao-hang', 'Giao hàng'], ['bao-quan', 'Bảo quản']];
    var team = '<section class="team" aria-labelledby="team-h"><div class="wrap"><div class="team-h"><h2 id="team-h" class="huge">' + TEAM.name + '</h2><dl class="team-c"><div><dt>Học phần</dt><dd>' + TEAM.course + '</dd></div><div><dt>Giảng viên giảng dạy</dt><dd>' + TEAM.teacher + '</dd></div></dl></div><ol class="team-l">' + TEAM.members.map(function (m) { var w = m.name.split(' '); return '<li' + (m.lead ? ' class="lead"' : '') + '><span class="ava" aria-hidden="true">' + w[w.length - 1].charAt(0) + '</span><span><b>' + esc(m.name) + '</b>' + (m.lead ? '<small>Nhóm trưởng</small>' : '') + '</span></li>'; }).join('') + '</ol><p class="team-n">' + TEAM.note + '</p></div></section>';
    $('#foot').innerHTML = team + '<footer class="foot"><div class="wrap foot-in"><div class="foot-a"><img src="assets/brand/logo-tron.png" alt="Logo Tiệm bánh Mơ" width="104" height="104" loading="lazy"><p class="slogan">' + SHOP.slogan + '</p><p>' + SHOP.intro + '</p></div>' +
      '<div><h2>Liên hệ</h2><ul class="contact"><li>' + ic('pin') + '<a href="' + SHOP.directions + '" target="_blank" rel="noopener">' + SHOP.address + '</a></li><li>' + ic('phone') + '<a href="' + SHOP.tel + '">' + SHOP.hotline + '</a></li><li>' + ic('chat') + '<a href="' + SHOP.zaloUrl + '" target="_blank" rel="noopener">Zalo ' + SHOP.zalo + '</a></li><li>' + ic('users') + (SHOP.fanpageUrl ? '<a href="' + esc(SHOP.fanpageUrl) + '" target="_blank" rel="noopener">' + SHOP.fanpage + '</a>' : '<span>Fanpage: ' + SHOP.fanpage + '</span>') + '</li>' + (SHOP.email ? '<li>' + ic('mail') + '<a href="mailto:' + esc(SHOP.email) + '">' + esc(SHOP.email) + '</a></li>' : '') + '<li>' + ic('clock') + '<span>' + SHOP.hours + '</span></li></ul></div>' +
      '<div><h2>Xem nhanh</h2><ul>' + navLinks().slice(1).concat([['#/lien-he', 'Liên hệ']]).map(function (l) { return '<li><a href="' + l[0] + '">' + l[1] + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h2>Chính sách</h2><ul>' + pol.map(function (l) { return '<li><a href="#/chinh-sach?muc=' + l[0] + '">' + l[1] + '</a></li>'; }).join('') + '</ul></div></div><p class="copy">© 2026 Tiệm bánh Mơ • Website demo phục vụ học tập</p></footer>';
    $('#floats').innerHTML = '<a class="fl" href="' + SHOP.zaloUrl + '" target="_blank" rel="noopener" aria-label="Chat Zalo">' + ic('chat') + '<span>Chat Zalo</span></a><a class="fl" href="' + SHOP.tel + '" aria-label="Gọi ngay">' + ic('phone') + '<span>Gọi ngay</span></a><button type="button" class="fl up" data-act="toTop" aria-label="Lên đầu trang" hidden>' + ic('up') + '</button>';
  }

  /* ---- tìm kiếm ---- */
  function bindSearch() {
    var q = $('#q'), box = $('#qlist');
    function close() { box.hidden = true; q.setAttribute('aria-expanded', 'false'); }
    function run() {
      var t = MO.norm(q.value); if (t.length < 2) return close();
      var r = MO.find(t).slice(0, 6);
      box.innerHTML = r.length ? r.map(function (p) { return '<a href="#/san-pham/' + p.id + '"><span class="sq">' + MO.pimg(p, 0, true) + '</span><span><b>' + esc(p.name) + '</b><small>' + MO.priceLabel(p) + '</small></span></a>'; }).join('') + '<a class="all" href="#/san-pham?q=' + encodeURIComponent(q.value.trim()) + '">Xem tất cả kết quả</a>' : '<p>Không tìm thấy bánh nào. Thử “red velvet” hoặc “mousse”.</p>';
      box.hidden = false; q.setAttribute('aria-expanded', 'true');
    }
    q.addEventListener('input', run); q.addEventListener('focus', run);
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { close(); q.blur(); }
      if (e.key === 'Enter' && q.value.trim()) { close(); q.blur(); MO.go('#/san-pham?q=' + encodeURIComponent(q.value.trim())); }
      if (e.key === 'ArrowDown') { e.preventDefault(); var a = $('a', box); if (a) a.focus(); }
    });
    box.addEventListener('keydown', function (e) {
      var l = $$('a', box), i = l.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (l[i + 1] || l[0]).focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); (l[i - 1] || q).focus(); }
      if (e.key === 'Escape') { close(); q.focus(); }
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.search')) close(); });
    box.addEventListener('click', function (e) { if (e.target.closest('a')) { close(); q.value = ''; $('.search').classList.remove('open'); } });
  }
  MO.find = function (t) {
    t = MO.norm(t); var w = t.split(' ');
    return PRODUCTS.map(function (p) { var n = MO.norm(p.name), c = MO.norm(p.name + ' ' + MO.cat(p.category).name); return { p: p, s: n.indexOf(t) === 0 ? 3 : n.indexOf(t) > -1 ? 2 : w.every(function (x) { return c.indexOf(x) > -1; }) ? 1 : 0 }; })
      .filter(function (x) { return x.s; }).sort(function (a, b) { return b.s - a.s; }).map(function (x) { return x.p; });
  };

  /* ---- giỏ trượt ---- */
  function drawerHtml() {
    var c = S.cart();
    if (!c.length) return '<h2>Giỏ hàng</h2>' + MO.emptyCart();
    return '<h2>Giỏ hàng <sup>' + S.count() + '</sup></h2><ul class="dl">' + c.map(function (l) {
      var p = MO.prod(l.id);
      return '<li><a class="sq" href="#/san-pham/' + p.id + '">' + MO.pimg(p, 0, true) + '</a><div><a href="#/san-pham/' + p.id + '"><b>' + esc(p.name) + '</b></a><small>' + esc(S.optText(l)) + '</small><small>Nhận ' + MO.dmy(l.date) + ', ' + l.slot + '</small><span class="dl-b"><span>x' + l.qty + '</span><b class="price">' + MO.money(S.unit(l) * l.qty) + '</b></span></div><button type="button" class="iconbtn" data-act="removeLine" data-key="' + esc(l.key) + '" aria-label="Xóa ' + esc(p.name) + '">' + ic('trash') + '</button></li>';
    }).join('') + '</ul><div class="dl-foot"><p><span>Tạm tính</span><b class="price">' + MO.money(S.sums(c).sub) + '</b></p><a class="btn" href="#/gio-hang">Xem giỏ hàng</a></div>';
  }
  MO.emptyCart = function () { return '<div class="empty"><img src="assets/brand/logo-tron.png" alt="" width="130" height="130"><p>Giỏ hàng đang trống</p><a class="btn" href="#/san-pham">Tiếp tục mua sắm</a></div>'; };
  MO.refreshCart = function () {
    var n = S.count(), b = $('#cartN'); if (!b) return;
    b.hidden = !n; b.textContent = n > 99 ? '99+' : n; $('#cartBtn').setAttribute('aria-label', 'Giỏ hàng, ' + n + ' sản phẩm');
    var d = $('dialog.side-r .dlg-in'); if (d) d.innerHTML = drawerHtml();
  };

  /* ---- hành động chung ---- */
  Object.assign(MO.act, {
    closeBar: function (b) { S.set('barClosed', true); b.closest('.bar').remove(); },
    toggleSnow: function () { var on = MO.snow.toggle(); syncSnow(); MO.toast(on ? 'Đã bật tuyết rơi' : 'Đã tắt tuyết rơi'); },
    toggleSearch: function () { var s = $('.search'); s.classList.toggle('open'); if (s.classList.contains('open')) $('#q').focus(); },
    openCart: function () { MO.modal(drawerHtml(), 'side-r'); },
    openMenu: function () {
      MO.modal('<a class="logo" href="#/"><span><img src="assets/brand/logo-tron.png" alt="" width="56" height="56"></span><b>Tiệm bánh Mơ</b></a><nav class="mnav" aria-label="Menu">' + navLinks().map(function (l) { return '<a href="' + l[0] + '">' + l[1] + '</a>' + (l[2] ? '<ul>' + CATEGORIES.map(function (c) { return '<li><a href="#/danh-muc/' + c.slug + '"><img src="' + MO.A + c.cover + '" alt="" width="44" height="44">' + c.name + '</a></li>'; }).join('') + '</ul>' : ''); }).join('') + '<a href="#/lien-he">Liên hệ</a></nav>', 'side-l');
    },
    removeLine: function (b) {
      var c = S.cart(), i = c.findIndex(function (l) { return l.key === b.dataset.key; }); if (i < 0) return;
      var l = c.splice(i, 1)[0]; S.saveCart(c); if (MO.cartPage) MO.cartPage();
      MO.toast('Đã xóa ' + MO.prod(l.id).name, { label: 'Hoàn tác', ms: 5000, action: function () { var k = S.cart(); if (l.qty + S.inCart(l.id) > S.left(l.id)) return; k.splice(i, 0, l); S.saveCart(k); if (MO.cartPage) MO.cartPage(); } });
    },
    toTop: function () { scrollTo({ top: 0, behavior: MO.reduced ? 'auto' : 'smooth' }); },
    skip: function (a, e) { e.preventDefault(); $('#main').focus(); },
    scrollTo: function (b) { var t = $(b.dataset.to); if (t) t.scrollIntoView({ behavior: MO.reduced ? 'auto' : 'smooth' }); },
    zoomGroup: function (b) {
      var g = $$('[data-act="zoomGroup"]', b.closest('[data-group]'));
      MO.lightbox(g.map(function (x) { var i = $('img', x); return { src: i.getAttribute('src'), alt: i.alt, cap: x.dataset.cap }; }), g.indexOf(b));
    },
    quick: function (b) { MO.quickView(b.dataset.id); },
    fav: function (b) {
      var f = S.get('favs', []), id = b.dataset.id, i = f.indexOf(id); if (i > -1) f.splice(i, 1); else f.push(id);
      S.set('favs', f); b.setAttribute('aria-pressed', i < 0); MO.toast(i < 0 ? 'Đã thêm vào yêu thích' : 'Đã bỏ yêu thích');
    }
  });
  function syncSnow() { var b = $('#snowBtn'); if (b) b.setAttribute('aria-pressed', MO.snow.isOn()); }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-act]'); if (a && MO.act[a.dataset.act]) MO.act[a.dataset.act](a, e);
    var l = e.target.closest('a[href^="#/"]');
    if (l) {
      MO._nav = true; $$('dialog[open]').forEach(function (d) { d.close(); });
      var n = l.closest('.has-mega'); if (n) { n.classList.add('shut'); l.blur(); n.addEventListener('mouseleave', function () { n.classList.remove('shut'); }, { once: true }); }
      if (l.getAttribute('href') === location.hash) { e.preventDefault(); MO.route(); }
    }
  });
  /* Ảnh đang tải: khung lấp lánh */
  document.addEventListener('load', function (e) { if (e.target.tagName === 'IMG') e.target.classList.add('ok'); }, true);
  document.addEventListener('error', function (e) { if (e.target.tagName === 'IMG') e.target.classList.add('ok'); }, true);

  /* ---- router ---- */
  var R = [[/^\/$/, 'home'], [/^\/ve-chung-toi$/, 'about'], [/^\/san-pham$/, 'category'], [/^\/danh-muc\/([\w-]+)$/, 'category'], [/^\/san-pham\/([\w-]+)$/, 'product'], [/^\/dat-banh-theo-yeu-cau$/, 'custom'], [/^\/gio-hang$/, 'cart'], [/^\/thanh-toan$/, 'checkout'], [/^\/don-hang\/([\w-]+)$/, 'order'], [/^\/tra-cuu$/, 'lookup'], [/^\/chinh-sach$/, 'policy'], [/^\/lien-he$/, 'contact']];
  var pos = {}, cur = null, io;
  MO.onLeave = null;
  MO.setKey = function () { cur = location.hash; }; // bộ lọc đổi hash bằng replaceState
  MO.notFound = function () { return { title: 'Không tìm thấy trang', html: '<section class="wrap empty page"><img src="assets/brand/logo-tron.png" alt="" width="180" height="180"><h1>Chiếc bánh này đã bị ăn mất rồi</h1><p>Đường dẫn không đúng hoặc món này không còn trên web.</p><a class="btn" href="#/">Về trang chủ</a></section>' }; };
  MO.route = function () {
    var h = location.hash.replace(/^#/, '') || '/', i = h.indexOf('?'), path = i < 0 ? h : h.slice(0, i), q = {};
    new URLSearchParams(i < 0 ? '' : h.slice(i + 1)).forEach(function (v, k) { q[k] = v; });
    if (MO.onLeave) { MO.onLeave(); MO.onLeave = null; }
    MO.cartPage = null; MO.$$('dialog[open]').forEach(function (d) { d.close(); });
    var v = null;
    R.some(function (r) { var m = path.match(r[0]); if (m) v = MO.views[r[1]](m[1], q); return m; });
    v = v || MO.notFound();
    var main = $('#main'), key = location.hash, back = !MO._nav && cur !== null;
    main.innerHTML = v.html; main.className = v.cls || ''; if (v.init) v.init(main);
    document.title = path === '/' ? 'Tiệm bánh Mơ | Mỗi chiếc bánh, một giấc mơ ngọt' : v.title + ' | Tiệm bánh Mơ';
    $$('.nav a[href], .mnav a[href]').forEach(function (a) { var on = a.getAttribute('href') === '#' + path || (a.getAttribute('href') === '#/san-pham' && a.closest('.nav') && !a.closest('.mega') && /^\/(san-pham\/|danh-muc\/(?!giang-sinh))/.test(path)); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    scrollTo(0, back && pos[key] ? pos[key] : 0); cur = key; MO._nav = false;
    if (!MO.reduced) main.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
    if (v.after) v.after(main);
    reveal();
  };
  /* Tiêu đề lớn: tách chữ thành từng từ, giữ nguyên thẻ con như số mũ */
  function splitWords(h) {
    var n = 0;
    Array.prototype.slice.call(h.childNodes).forEach(function (c) {
      if (c.nodeType !== 3 || !c.textContent.trim()) return;
      var f = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(function (w) {
        if (!w) return;
        if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(' ')); return; }
        var o = document.createElement('span'), i = document.createElement('span');
        o.className = 'w'; o.style.setProperty('--d', n++); i.textContent = w; o.appendChild(i); f.appendChild(o);
      });
      h.replaceChild(f, c);
    });
    h.classList.add('split');
  }
  /* Khối hiện dần khi cuộn tới; luôn có lối thoát để nội dung không bao giờ bị ẩn */
  function reveal() {
    if (io) io.disconnect();
    $$('#main .huge:not(.split), #foot .huge:not(.split)').filter(function (h) { return !h.closest('.hero'); }).forEach(splitWords);
    var heads = $$('.huge.split:not(.in)'), show = function (h) { h.classList.add('in'); };
    if (MO.reduced || !('IntersectionObserver' in window)) { heads.forEach(show); return; }
    io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('wait'); e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rise').forEach(function (el) { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); io.observe(el); } });
    heads.forEach(function (h) { if (h.getBoundingClientRect().top < innerHeight) requestAnimationFrame(function () { requestAnimationFrame(function () { show(h); }); }); else io.observe(h); });
    setTimeout(function () { heads.forEach(show); }, 6000);
  }
  addEventListener('hashchange', MO.route);
  addEventListener('scroll', function () { if (cur === location.hash) pos[cur] = scrollY; var u = $('.fl.up'); if (u) u.hidden = scrollY < 700; }, { passive: true });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* ---- khởi động ---- */
  if (FESTIVE) document.body.classList.add('festive');
  header(); footer(); bindSearch(); MO.refreshCart(); MO.snow.init(); syncSnow(); MO.route();
  setTimeout(function () { var l = $('#loader'); l.classList.add('out'); setTimeout(function () { l.remove(); }, 250); }, MO.reduced ? 0 : 550);
})();
