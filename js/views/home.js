/* Trang chủ */
(function () {
  var esc = MO.esc, ic = MO.icon, A = MO.A;
  MO.SPACE = [
    { src: 'assets/store/khong-gian-1.jpg', cap: 'Góc quầy bánh', cls: 'low' }, { src: 'assets/store/khong-gian-2.jpg', cap: 'Không gian ngồi lại' },
    { src: 'assets/store/quay-banh-1.jpg', cap: 'Quầy bánh nướng', cls: 'low' }, { src: 'assets/store/tu-banh-1.jpg', cap: 'Tủ bánh lạnh' }
  ];
  MO.gallery = function (list, cls) {
    return '<div class="space ' + (cls || '') + '" data-group>' + list.map(function (g) { return '<button type="button" class="' + (g.cls || '') + '" data-act="zoomGroup" data-cap="' + g.cap + '" aria-label="Xem ảnh lớn: ' + g.cap + '"><img src="' + g.src + '" alt="' + g.cap + '" loading="lazy"></button>'; }).join('') + '</div><p class="tiny center">Hình ảnh mang tính minh họa</p>';
  };
  /* Chữ tiêu đề tách theo từ để hiện từng từ một */
  MO.splitHtml = function (t) { return t.split(' ').map(function (w, i) { return '<span class="w" style="--d:' + i + '"><span>' + w + '</span></span>'; }).join(' '); };
  function badges(b) { return (b || []).map(function (x, i) { return '<span class="bdg b' + (i + 1) + '"><b>' + x[0] + '</b><small>' + x[1] + '</small></span>'; }).join(''); }
  var SWEEP = '<svg class="sweep" viewBox="0 0 600 540" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-30 430C90 330 170 540 320 400S520 110 640 190"/></svg>';
  function doily(img, alt, cls) { return '<div class="doily ' + cls + '"><img src="' + A + img + '" alt="' + alt + '"></div>'; }
  function slides() {
    var s = [
      { c: '#F4BFCF', ink: 1, t: 'Bánh kem sinh nhật', p: SHOP.slogan, b: 'Chọn bánh kem', h: '#/danh-muc/banh-kem', a: doily('banh-kem/banh-kem-trai-cay-tuoi/1.jpg', 'Bánh kem trái cây tươi', 'big') + doily('banh-kem/banh-kem-mini-toi-gian/2.jpg', 'Bánh kem mini tối giản', 'small'), bd: [['12–22', 'size bánh'], ['3 km', 'freeship']] },
      { c: '#FCE8EE', ink: 1, t: 'Đặt bánh theo ý bạn', p: 'Gửi ảnh mẫu, chọn vị, chọn màu và chữ trên bánh. Từ 400.000đ.', b: 'Gửi yêu cầu', h: '#/dat-banh-theo-yeu-cau', a: doily('banh-kem/banh-kem-tao-hinh/2.jpg', 'Bánh kem tạo hình gấu trắng', 'big') + doily('banh-kem/banh-kem-ve-hinh/2.jpg', 'Bánh kem vẽ hình cô bé', 'small'), bd: [['400k', 'giá từ'], ['2 ngày', 'đặt trước']] }
    ];
    if (FESTIVE) s.unshift({ c: '#C2365F', t: 'Giáng sinh ngọt ngào cùng Tiệm bánh Mơ', count: 1, b: 'Xem bộ sưu tập', h: '#/danh-muc/giang-sinh', a: doily('banh-kem/banh-kem-red-velvet/1.jpg', 'Bánh kem red velvet', 'big') + doily('banh-hot-trend/mochi-kem-dau-hop-4-cai/1.jpg', 'Mochi kem dâu', 'small'), bd: [[PRODUCTS.filter(function (p) { return p.noel; }).length + ' món', 'cho đêm Noel'], ['−10%', 'mã NOEL2026']] });
    return s;
  }
  function hero(S) {
    return '<section class="hero" aria-roledescription="carousel" aria-label="Giới thiệu nổi bật" style="--icing:' + S[0].c + '"><div class="slides">' + S.map(function (s, i) {
      var h = i ? 'h2' : 'h1';
      return '<div class="slide ' + (s.ink ? 'ink' : '') + (i ? '' : ' on') + '" style="background:' + s.c + '"' + (i ? ' inert' : '') + '><div class="wrap"><div class="hero-t"><' + h + ' class="huge">' + MO.splitHtml(s.t) + '</' + h + '>' + (s.p ? '<p>' + s.p + '</p>' : '') + (s.count ? '<div class="count" data-count-down role="timer" aria-label="Đếm ngược tới 25/12"></div>' : '') + '<a class="btn ' + (s.ink ? '' : 'light') + '" href="' + s.h + '">' + s.b + '</a></div><div class="hero-a">' + SWEEP + s.a + badges(s.bd) + '</div></div></div>';
    }).join('') + '</div><button type="button" class="iconbtn arr l" data-h="-1" aria-label="Slide trước">' + ic('left') + '</button><button type="button" class="iconbtn arr r" data-h="1" aria-label="Slide sau">' + ic('right') + '</button><div class="dots">' + S.map(function (s, i) { return '<button type="button" data-i="' + i + '" aria-label="Slide ' + (i + 1) + '"' + (i ? '' : ' aria-current="true"') + '></button>'; }).join('') + '</div><div class="drip" aria-hidden="true"></div></section>';
  }
  function heroInit(root, S) {
    var h = MO.$('.hero', root), sl = MO.$$('.slide', h), dots = MO.$$('.dots button', h), k = 0, tm, hold = false;
    function go(i) {
      k = (i + sl.length) % sl.length;
      sl.forEach(function (s, j) { s.classList.toggle('on', j === k); s.inert = j !== k; });
      dots.forEach(function (d, j) { if (j === k) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      h.style.setProperty('--icing', S[k].c); h.classList.toggle('ink', !!S[k].ink);
    }
    function play() { clearInterval(tm); if (!MO.reduced) tm = setInterval(function () { if (!hold && !document.hidden) go(k + 1); }, 5000); }
    h.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; go(b.dataset.h ? k + (+b.dataset.h) : +b.dataset.i); play(); });
    ['mouseenter', 'focusin'].forEach(function (n) { h.addEventListener(n, function () { hold = true; }); });
    ['mouseleave', 'focusout'].forEach(function (n) { h.addEventListener(n, function () { hold = false; }); });
    MO.swipe(h, function (d) { go(k + d); play(); });
    h.classList.toggle('ink', !!S[0].ink); play();
    var c = MO.$('[data-count-down]', h), t2;
    function tick() {
      var d = new Date(2026, 11, 25) - Date.now();
      if (d <= 0) { c.innerHTML = '<span><b>Giáng sinh an lành!</b></span>'; clearInterval(t2); return; }
      c.innerHTML = [[Math.floor(d / 864e5), 'ngày'], [Math.floor(d / 36e5) % 24, 'giờ'], [Math.floor(d / 6e4) % 60, 'phút'], [Math.floor(d / 1e3) % 60, 'giây']].map(function (x) { return '<span><b>' + MO.pad(x[0]) + '</b>' + x[1] + '</span>'; }).join('');
    }
    if (c) { t2 = setInterval(tick, 1000); tick(); }
    MO.onLeave = function () { clearInterval(tm); clearInterval(t2); };
  }
  function tabList(cat) {
    return PRODUCTS.filter(function (p) { return p.category === cat; })
      .map(function (p) { return { p: p, s: (p.images.length ? 100 : 0) + (p.badges.length ? 50 : 0) + MO.reviews.stat(p.id).n }; })
      .sort(function (a, b) { return b.s - a.s; }).slice(0, 8).map(function (x) { return MO.card(x.p); }).join('');
  }
  /* Dải cam kết chạy ngang dưới banner (bản sao thứ hai chỉ để nối vòng, trình đọc màn hình bỏ qua) */
  function ticker(l) {
    var row = function (hide) { return '<ul class="tk"' + (hide ? ' aria-hidden="true"' : '') + '>' + l.map(function (x) { return '<li>' + ic(x[0]) + x[1] + '</li>'; }).join('') + '</ul>'; };
    return '<section class="ticker" aria-label="Cam kết của Mơ"><div class="tk-in">' + row() + row(1) + '</div></section>';
  }
  var TABS = [['banh-kem', 'Bánh kem'], ['banh-hot-trend', 'Hot trend'], ['banh-an-vat', 'Bánh ngọt']];

  MO.views.home = function () {
    var S = slides(), noel = PRODUCTS.filter(function (p) { return p.noel; });
    var best = ['banh-kem-red-velvet', 'banh-kem-ve-hinh', 'cupcake-kem-vani'].map(function (id) { return MO.reviews.all(id).filter(function (r) { return !r.mine && r.stars === 5; })[0]; });
    return {
      title: 'Trang chủ', cls: 'home',
      html: hero(S) +
        ticker([['cake', 'Bánh làm tươi mỗi ngày'], ['check', 'Đúng mẫu, đúng hẹn'], ['box', 'Đóng gói cẩn thận'], ['truck', 'Freeship bán kính 3 km'], ['pin', '16 Lữ Gia, Quy Nhơn']]) +
        '<section class="wrap sec rise"><h2 class="huge">Hôm nay bạn thèm gì?</h2><div class="cats">' + CATEGORIES.map(function (c) { return '<a href="#/danh-muc/' + c.slug + '"><span class="sq"><img src="' + A + c.cover + '" alt="" loading="lazy"></span><b>' + c.name + '</b></a>'; }).join('') + '</div></section>' +
        (FESTIVE ? '<section class="noel rise"><div class="wrap"><div class="sec-h"><div><h2 class="huge">Bộ sưu tập Giáng sinh</h2><p>' + MO.cat('giang-sinh').intro + '</p></div><div class="rail-nav"><button type="button" class="iconbtn" data-rail="-1" aria-label="Cuộn sang trái">' + ic('left') + '</button><button type="button" class="iconbtn" data-rail="1" aria-label="Cuộn sang phải">' + ic('right') + '</button></div></div><div class="rail" tabindex="0" aria-label="Sản phẩm Giáng sinh">' + noel.map(MO.card).join('') + '</div><a class="btn" href="#/danh-muc/giang-sinh">Xem cả bộ sưu tập</a></div></section>' : '') +
        '<section class="story rise"><img src="assets/store/khong-gian-2.jpg" alt="Không gian tiệm bánh với tủ kính và bàn gỗ" loading="lazy"><div><h2 class="huge">Vì sao tên là Mơ?</h2><p class="lead">' + SHOP.nameMeaning + '</p><p>' + SHOP.intro + '</p><dl class="nums"><div><dt>mẫu bánh và phụ kiện</dt><dd><span data-num="60">60</span>+</dd></div><div><dt>dòng sản phẩm</dt><dd><span data-num="8">8</span></dd></div><div><dt>mỗi ngày</dt><dd>07:30–21:00</dd></div><div><dt>freeship</dt><dd><span data-num="3">3</span> km</dd></div></dl><a class="btn light" href="#/ve-chung-toi">Tìm hiểu thêm</a></div></section>' +
        '<section class="wrap sec rise"><h2 class="huge">Mời bạn chọn bánh</h2><div class="tabs mid" role="tablist" aria-label="Sản phẩm nổi bật">' + TABS.map(function (t, i) { return '<button type="button" role="tab" id="tab-' + t[0] + '" aria-controls="tabp" aria-selected="' + !i + '" data-tab="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div><div class="grid" id="tabp" role="tabpanel" aria-labelledby="tab-banh-kem">' + tabList('banh-kem') + '</div><p class="center"><a class="btn ghost" href="#/danh-muc/banh-kem" data-all>Xem tất cả bánh kem</a></p></section>' +
        '<section class="serv rise"><div class="wrap"><h2 class="huge">Dịch vụ của Mơ</h2><div class="serv-l">' + SERVICES.map(function (s) { return '<a href="' + s.href + '"><img src="' + A + s.img + '" alt="" loading="lazy"><span><b>' + s.name + '</b><span>' + s.text + '</span><em>' + s.cta + '</em></span></a>'; }).join('') + '</div></div></section>' +
        '<section class="wrap sec rise"><h2 class="huge">Khách hàng nói gì</h2><div class="quotes">' + best.map(function (r) { var p = MO.prod(r.productId); return '<figure><blockquote>“' + esc(r.text) + '”</blockquote><figcaption>' + MO.stars(5) + '<span><b>' + esc(r.name) + '</b> về <a href="#/san-pham/' + p.id + '">' + esc(p.name) + '</a></span></figcaption></figure>'; }).join('') + '</div><p class="tiny center">Đánh giá là dữ liệu minh họa của bản demo.</p></section>' +
        '<section class="wrap sec rise"><h2 class="huge">Không gian tiệm</h2>' + MO.gallery(MO.SPACE.concat([{ src: A + 'banh-hot-trend/cloud-cake/1.jpg', cap: 'Cloud cake' }, { src: A + 'banh-truyen-thong/bong-lan-cuon/1.jpg', cap: 'Bông lan cuộn' }, { src: A + 'banh-an-vat/mousse/1.jpg', cap: 'Mousse trái cây' }]), 'mosaic') + '</section>',
      init: function (root) {
        heroInit(root, S);
        var rail = MO.$('.rail', root);
        MO.$$('[data-rail]', root).forEach(function (b) { b.onclick = function () { rail.scrollBy({ left: +b.dataset.rail * rail.clientWidth * 0.8, behavior: MO.reduced ? 'auto' : 'smooth' }); }; });
        var tabs = MO.$$('[role=tab]', root);
        tabs.forEach(function (b, i) {
          b.onclick = function () {
            tabs.forEach(function (x) { x.setAttribute('aria-selected', x === b); x.tabIndex = x === b ? 0 : -1; });
            var p = MO.$('#tabp', root); p.innerHTML = tabList(b.dataset.tab); p.setAttribute('aria-labelledby', b.id);
            var all = MO.$('[data-all]', root); all.href = '#/danh-muc/' + b.dataset.tab; all.textContent = 'Xem tất cả ' + b.textContent.toLowerCase();
          };
          b.tabIndex = i ? -1 : 0;
          b.onkeydown = function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { var n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); n.click(); } };
        });
      },
      after: function (root) {
        var box = MO.$('.nums', root); if (MO.reduced || !('IntersectionObserver' in window)) return;
        var io = new IntersectionObserver(function (e) {
          if (!e[0].isIntersecting) return; io.disconnect(); var t0 = performance.now(), els = MO.$$('[data-num]', box);
          (function step(t) { var k = Math.max(0, Math.min(1, (t - t0) / 900)), v = 1 - Math.pow(1 - k, 3); els.forEach(function (x) { x.textContent = Math.round(x.dataset.num * v); }); if (k < 1) requestAnimationFrame(step); })(t0);
        }, { threshold: 0.4 });
        io.observe(box);
      }
    };
  };
})();
