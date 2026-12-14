/* Thẻ sản phẩm, danh mục, lọc và sắp xếp. Bộ lọc nằm trên đường dẫn nên nút Back giữ nguyên lựa chọn. */
(function () {
  var esc = MO.esc, ic = MO.icon;
  MO.card = function (p) {
    var st = MO.stockInfo(p), r = MO.reviews.stat(p.id), tags = '';
    if (st.cls === 'out') tags = '<span class="tag out">Hết hàng</span>';
    else {
      if (FESTIVE && p.noel) tags += '<span class="tag pine">' + ic('pine') + 'Noel</span>';
      if (st.cls === 'low') tags += '<span class="tag low">Sắp hết</span>';
      else if (p.badges.length) tags += '<span class="tag hot">' + p.badges[0] + '</span>';
      else if (p.saleMode === 'buy' && p.leadDays === 0) tags += '<span class="tag ok">Có sẵn hôm nay</span>';
    }
    return '<article class="card ' + st.cls + '"><a class="card-i" href="#/san-pham/' + p.id + '" tabindex="-1" aria-hidden="true">' + MO.pimg(p, 0) + (p.images[1] ? '<span class="alt">' + MO.pimg(p, 1) + '</span>' : '') + '</a><div class="tags">' + tags + '</div>' +
      '<button type="button" class="quick" data-act="quick" data-id="' + p.id + '" aria-label="Xem nhanh ' + esc(p.name) + '">' + ic('cart') + '<span>Xem nhanh</span></button>' +
      '<div class="card-b"><h3><a href="#/san-pham/' + p.id + '">' + esc(p.name) + '</a></h3><p class="rate">' + (r.n ? ic('star', 'st on') + String(r.avg).replace('.', ',') + ' <span>(' + r.n + ')</span>' : '<span>Chưa có đánh giá</span>') + '</p><p class="price">' + MO.priceLabel(p) + '</p></div></article>';
  };

  MO.quickView = function (id) {
    var p = MO.prod(id), st = MO.stockInfo(p), buy = p.saleMode === 'buy' && st.n > 0;
    var d = MO.modal('<div class="qv"><div class="qv-i">' + MO.pimg(p, 0) + '</div><div><h2>' + esc(p.name) + '</h2><p class="rate2">' + MO.ratingHtml(p) + '</p><p class="price big" data-price>' + MO.priceLabel(p) + '</p>' + MO.stockHtml(p) +
      (buy ? '<div data-cfg></div><button type="button" class="btn" data-add>Thêm vào giỏ</button>' : '<p>' + esc(p.quoteNote || '') + '</p>') + '<a class="more" href="#/san-pham/' + p.id + '">Xem chi tiết món này</a></div></div>', 'wide');
    if (!buy) return;
    var cfg = MO.configurator(MO.$('[data-cfg]', d), p, { onChange: function (s, u, ok) { MO.$('[data-price]', d).textContent = ok ? MO.money(u * s.qty) : MO.priceLabel(p); } });
    MO.$('[data-add]', d).onclick = function () { var l = cfg.take(); if (l && MO.addToCart(l, MO.$('.qv-i img', d))) d.close(); };
  };
  MO.addToCart = function (l, img) {
    if (!MO.store.add(l)) { MO.toast('Số lượng vượt quá số còn lại', { type: 'err' }); return false; }
    MO.fly(img); MO.toast('Đã thêm ' + MO.prod(l.id).name + ' vào giỏ', { label: 'Xem giỏ', action: function () { MO.closeAll(); MO.go('#/gio-hang'); } });
    return true;
  };
  MO.stockHtml = function (p) {
    var s = MO.stockInfo(p);
    return '<div class="stock ' + s.cls + '"><p><i></i><b>' + s.text + '</b>' + (s.sub ? '<span>' + s.sub + '</span>' : '') + '</p>' + (s.cls === 'low' ? '<div class="meter"><em style="width:' + s.n * 20 + '%"></em></div>' : '') + (p.saleMode === 'buy' && s.n > 0 ? '<p class="lead-t">' + ic('clock') + MO.leadText(p) + '</p>' : '') + '</div>';
  };

  var PRICE = [['', 'Tất cả mức giá'], ['1', 'Dưới 50.000đ', 0, 49999], ['2', '50.000 – 200.000đ', 50000, 199999], ['3', '200.000 – 500.000đ', 200000, 500000], ['4', 'Trên 500.000đ', 500001, 1e9]];
  var SORT = [['', 'Nổi bật'], ['tang', 'Giá tăng dần'], ['giam', 'Giá giảm dần'], ['sao', 'Đánh giá cao'], ['moi', 'Mới nhất']];
  MO.views.category = function (slug, q) {
    var c = slug && MO.cat(slug); if (slug && !c) return null;
    var name = c ? c.name : q.q ? 'Kết quả cho “' + q.q + '”' : 'Tất cả sản phẩm', base = slug ? '#/danh-muc/' + slug : '#/san-pham', st = Object.assign({}, q);
    function apply() {
      var l = st.q ? MO.find(st.q) : PRODUCTS.slice(), pr = PRICE.find(function (x) { return x[0] === st.gia && x[0]; });
      if (slug === 'giang-sinh') l = l.filter(function (p) { return p.noel; }); else if (slug) l = l.filter(function (p) { return p.category === slug; });
      l = l.filter(function (p) {
        var m = MO.minPrice(p), buy = p.saleMode === 'buy';
        return (!pr || (buy && m >= pr[2] && m <= pr[3])) && (!st.sansang || (buy && p.leadDays === 0 && MO.store.left(p.id) > 0)) && (!st.con || MO.stockInfo(p).n > 0) && (!st.noel || p.noel);
      });
      var price = function (p, up) { return p.saleMode === 'quote' ? (up ? 1e12 : -1) : MO.minPrice(p); }, idx = function (p) { return PRODUCTS.indexOf(p); };
      if (st.sort === 'tang') l.sort(function (a, b) { return price(a, 1) - price(b, 1); });
      else if (st.sort === 'giam') l.sort(function (a, b) { return price(b) - price(a); });
      else if (st.sort === 'sao') l.sort(function (a, b) { var x = MO.reviews.stat(a.id), y = MO.reviews.stat(b.id); return y.avg - x.avg || y.n - x.n; });
      else if (st.sort === 'moi') l.sort(function (a, b) { return idx(b) - idx(a); });
      else if (!st.q) l.sort(function (a, b) { var w = function (p) { return (p.images.length ? 4 : 0) + (p.badges.length ? 2 : 0) + (MO.stockInfo(p).n > 0 ? 8 : 0); }; return w(b) - w(a) || idx(a) - idx(b); });
      return l;
    }
    var n0 = apply().length;
    var chk = function (k, t) { return '<label class="check"><input type="checkbox" data-k="' + k + '"' + (st[k] ? ' checked' : '') + '><span>' + t + '</span></label>'; };
    var filters = '<fieldset><legend>Danh mục</legend><ul class="flinks"><li><a href="#/san-pham"' + (!slug ? ' aria-current="page"' : '') + '>Tất cả</a></li>' + CATEGORIES.map(function (x) { return '<li><a href="#/danh-muc/' + x.slug + '"' + (x.slug === slug ? ' aria-current="page"' : '') + '>' + x.name + '</a></li>'; }).join('') + '</ul></fieldset>' +
      '<fieldset><legend>Khoảng giá</legend>' + PRICE.map(function (x) { return '<label class="check"><input type="radio" name="gia" value="' + x[0] + '"' + ((st.gia || '') === x[0] ? ' checked' : '') + '><span>' + x[1] + '</span></label>'; }).join('') + '</fieldset>' +
      '<fieldset><legend>Lọc thêm</legend>' + chk('sansang', 'Có sẵn hôm nay') + chk('con', 'Chỉ hàng còn') + (FESTIVE && slug !== 'giang-sinh' ? chk('noel', 'Chỉ Giáng sinh') : '') + '</fieldset>';
    return {
      title: name, cls: 'cat',
      html: '<section class="cat-h' + (slug === 'giang-sinh' ? ' xmas' : '') + '"><div class="wrap"><nav class="crumb" aria-label="Đường dẫn"><a href="#/">Trang chủ</a>' + ic('right') + (slug ? '<a href="#/san-pham">Sản phẩm</a>' + ic('right') + '<span>' + esc(name) + '</span>' : '<span>Sản phẩm</span>') + '</nav><h1 class="huge">' + esc(name) + ' <sup>' + n0 + '</sup></h1>' + (c ? '<p>' + c.intro + '</p>' : '') + '</div></section>' +
        '<section class="wrap cat-in"><aside class="filters" id="filters" aria-label="Bộ lọc"><div class="f-head"><b>Bộ lọc</b><button type="button" class="iconbtn" data-fclose aria-label="Đóng bộ lọc">' + ic('x') + '</button></div>' + filters + '<button type="button" class="btn f-done" data-fclose>Xem kết quả</button></aside>' +
        '<div><div class="cat-t"><p role="status" data-n></p><button type="button" class="btn ghost sm f-open" aria-expanded="false" aria-controls="filters">' + ic('filter') + 'Bộ lọc</button><label class="sel"><span class="sr">Sắp xếp</span><select data-sort>' + SORT.map(function (x) { return '<option value="' + x[0] + '"' + ((st.sort || '') === x[0] ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select></label></div><div class="grid" data-grid></div></div></section>',
      init: function (root) {
        var f = MO.$('.filters', root);
        function draw(save) {
          var l = apply();
          MO.$('[data-n]', root).textContent = 'Hiển thị ' + l.length + ' sản phẩm';
          MO.$('[data-grid]', root).innerHTML = l.map(MO.card).join('') || '<div class="empty wide"><img src="assets/brand/logo-tron.png" alt="" width="130" height="130"><p>Không có món nào khớp bộ lọc này.</p><button type="button" class="btn" data-clear>Xóa bộ lọc</button></div>';
          if (save) { var u = new URLSearchParams(); Object.keys(st).forEach(function (k) { if (st[k]) u.set(k, st[k]); }); var s = u.toString(); history.replaceState(null, '', base + (s ? '?' + s : '')); MO.setKey(); }
        }
        root.addEventListener('change', root._cat = function (e) {
          var t = e.target; if (!MO.$('[data-grid]', root)) return;
          if (t.name === 'gia') st.gia = t.value; else if (t.dataset.k) st[t.dataset.k] = t.checked ? '1' : ''; else if ('sort' in t.dataset) st.sort = t.value; else return;
          draw(true);
        });
        MO.$('.f-open', root).onclick = function () { f.classList.add('open'); this.setAttribute('aria-expanded', 'true'); MO.$('[data-fclose]', f).focus(); };
        MO.$$('[data-fclose]', root).forEach(function (b) { b.onclick = function () { f.classList.remove('open'); MO.$('.f-open', root).setAttribute('aria-expanded', 'false'); }; });
        MO.$('[data-grid]', root).addEventListener('click', function (e) {
          if (!e.target.closest('[data-clear]')) return;
          st = { sort: st.sort, q: st.q }; MO.$$('input', f).forEach(function (i) { i.checked = i.type === 'radio' && !i.value; }); draw(true);
        });
        MO.onLeave = function () { root.removeEventListener('change', root._cat); };
        draw();
      }
    };
  };
})();
