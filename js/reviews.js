/* Đánh giá: dữ liệu mẫu (data/reviews.js) + đánh giá người xem tự viết (localStorage) */
(function () {
  var LABEL = ['', 'Tệ', 'Chưa tốt', 'Bình thường', 'Hài lòng', 'Tuyệt vời'], TAGS = ['Bánh mềm', 'Đóng gói đẹp', 'Giao đúng giờ', 'Vừa ngọt'];
  function all(id) { return MO.store.get('reviews', []).concat(SEED_REVIEWS).filter(function (r) { return (!id || r.productId === id) && MO.prod(r.productId); }); }
  function stat(id) { var a = all(id), n = a.length; return { n: n, avg: n ? Math.round(a.reduce(function (s, r) { return s + r.stars; }, 0) / n * 10) / 10 : 0 }; }
  function card(r) {
    var liked = MO.store.get('liked', []).indexOf(r.key) > -1;
    return '<article class="rv"><span class="ava" aria-hidden="true">' + MO.esc(r.name.charAt(0).toUpperCase()) + '</span><div><header><b>' + MO.esc(r.name) + '</b>' +
      (r.mine && r.bought ? '<span class="tag ok">Đã mua hàng</span>' : '') + (r.mine && Date.now() - r.date < 864e5 ? '<span class="tag new">Vừa xong</span>' : '') + '</header>' +
      '<p class="rv-meta">' + MO.stars(r.stars) + '<time>' + MO.dmy(r.date) + '</time>' + (r.variant ? '<span>' + MO.esc(r.variant) + '</span>' : '') + '</p><p>' + MO.esc(r.text) + '</p>' +
      '<button type="button" class="like" data-act="likeReview" data-key="' + r.key + '" aria-pressed="' + liked + '">' + MO.icon('heart') + 'Hữu ích (' + (r.likes + (liked ? 1 : 0)) + ')</button>' +
      (r.shopReply ? '<div class="reply"><img src="assets/brand/logo-tron.png" alt="" width="32" height="32" loading="lazy"><div><b>Phản hồi từ Tiệm bánh Mơ</b><p>' + MO.esc(r.shopReply) + '</p></div></div>' : '') + '</div></article>';
  }
  MO.reviews = {
    stat: stat, card: card, all: all,
    mount: function (el, p) {
      var st = { f: 'all', sort: 'new', n: 5 }, star = 0;
      var faq = p.saleMode === 'quote' ? FAQ.quote : p.stockType === 'made-to-order' ? FAQ.made : FAQ.ready;
      function list() {
        var a = all(p.id).filter(function (r) { return st.f === 'all' || (st.f === 'reply' ? r.shopReply : r.stars === +st.f); });
        a.sort(st.sort === 'new' ? function (x, y) { return y.date - x.date; } : function (x, y) { return y.likes - x.likes; });
        MO.$('[data-list]', el).innerHTML = a.slice(0, st.n).map(card).join('') || '<p class="muted">Chưa có đánh giá nào ở mục này.</p>';
        MO.$('[data-more]', el).hidden = a.length <= st.n;
        MO.$$('[data-f]', el).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === st.f); });
      }
      function head() {
        var a = all(p.id), s = stat(p.id);
        MO.$('[data-sum]', el).innerHTML = s.n ? '<div class="avg"><strong>' + String(s.avg).replace('.', ',') + '</strong>' + MO.stars(s.avg) + '<span>' + s.n + ' đánh giá</span></div><div class="bars">' + [5, 4, 3, 2, 1].map(function (k) { var c = a.filter(function (r) { return r.stars === k; }).length; return '<button type="button" data-f="' + k + '" aria-label="Lọc ' + k + ' sao, ' + c + ' đánh giá"><span>' + k + ' sao</span><i><em style="width:' + c / s.n * 100 + '%"></em></i><span>' + c + '</span></button>'; }).join('') + '</div>' : '<p class="muted">Chưa có đánh giá. Bạn là người đầu tiên nhé!</p>';
      }
      el.innerHTML = '<h2>Đánh giá và bình luận</h2><div class="rv-grid"><div class="rv-side"><div data-sum class="rv-sum"></div>' +
        '<form class="rv-form" novalidate><h3>Viết đánh giá</h3><div class="fld" data-k="stars"><span class="lab">Bạn chấm mấy sao?</span><div class="pick" role="radiogroup" aria-label="Số sao">' + [1, 2, 3, 4, 5].map(function (k) { return '<button type="button" role="radio" aria-checked="false" data-star="' + k + '" aria-label="' + k + ' sao, ' + LABEL[k] + '">' + MO.icon('star', 'st') + '</button>'; }).join('') + '<span data-word></span></div><p class="err" role="alert"></p></div>' +
        '<div class="fld" data-k="name"><label for="rvn">Tên của bạn</label><input id="rvn" name="name" maxlength="30" autocomplete="name"><p class="err" role="alert"></p></div><div class="fld" data-k="text"><label for="rvt">Nội dung</label><textarea id="rvt" name="text" rows="4" maxlength="500" placeholder="Bánh có mềm không, vị thế nào, giao có đúng giờ không?"></textarea><p class="err" role="alert"></p></div>' +
        '<div class="opts">' + TAGS.map(function (t) { return '<button type="button" class="pill sm" data-tag="' + t + '">' + t + '</button>'; }).join('') + '</div><button class="btn" type="submit">Gửi đánh giá</button></form></div>' +
        '<div><div class="rv-tools"><div class="opts">' + [['all', 'Tất cả'], ['5', '5 sao'], ['4', '4 sao'], ['reply', 'Có phản hồi']].map(function (x) { return '<button type="button" class="pill sm" data-f="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div><label class="sel"><span class="sr">Sắp xếp đánh giá</span><select data-sort><option value="new">Mới nhất</option><option value="help">Hữu ích nhất</option></select></label></div>' +
        '<div data-list></div><button type="button" class="btn ghost" data-more>Xem thêm đánh giá</button><div class="faq"><h3>Hỏi nhanh đáp gọn</h3>' + faq.map(function (q) { return '<details><summary>' + q[0] + MO.icon('down') + '</summary><p>' + q[1] + '</p></details>'; }).join('') + '</div><p class="tiny">Đánh giá hiển thị sẵn là dữ liệu minh họa của bản demo.</p></div></div>';
      head(); list();
      var form = MO.$('form', el);
      function err(k, m) { var f = MO.$('[data-k="' + k + '"]', form); f.classList.toggle('bad', !!m); MO.$('.err', f).textContent = m || ''; }
      function paint() { MO.$$('[data-star]', form).forEach(function (b) { var k = +b.dataset.star; b.classList.toggle('on', k <= star); b.setAttribute('aria-checked', k === star); }); MO.$('[data-word]', form).textContent = LABEL[star] || ''; }
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.f) { st.f = b.dataset.f; st.n = 5; list(); }
        if ('more' in b.dataset) { st.n += 5; list(); }
        if (b.dataset.star) { star = +b.dataset.star; paint(); err('stars', ''); }
        if (b.dataset.tag) { var t = form.text; t.value = (t.value.trim() ? t.value.trim().replace(/[.,]?$/, '. ') : '') + b.dataset.tag; t.focus(); }
      });
      MO.$('[data-sort]', el).onchange = function () { st.sort = this.value; list(); };
      form.onsubmit = function (e) {
        e.preventDefault();
        var n = form.name.value.trim(), t = form.text.value.trim();
        err('stars', star ? '' : 'Bạn chọn số sao nhé'); err('name', n ? '' : 'Bạn điền tên nhé'); err('text', t.length >= 10 ? '' : 'Nội dung cần ít nhất 10 ký tự');
        if (!star || !n || t.length < 10) return;
        var a = MO.store.get('reviews', []);
        a.unshift({ key: 'u' + Date.now(), productId: p.id, name: n, stars: star, date: Date.now(), variant: '', text: t, likes: 0, mine: true, bought: MO.store.bought(p.id) });
        MO.store.set('reviews', a);
        form.reset(); star = 0; paint(); st = { f: 'all', sort: 'new', n: 5 }; MO.$('[data-sort]', el).value = 'new'; head(); list();
        MO.$$('[data-rating]').forEach(function (x) { x.innerHTML = MO.ratingHtml(p); });
        MO.toast('Đã gửi đánh giá. Cảm ơn bạn!');
        MO.$('.rv-tools', el).scrollIntoView({ behavior: MO.reduced ? 'auto' : 'smooth', block: 'center' });
      };
    }
  };
  MO.ratingHtml = function (p) { var s = stat(p.id); return s.n ? MO.stars(s.avg) + '<span>' + String(s.avg).replace('.', ',') + ' (' + s.n + ' đánh giá)</span>' : '<span>Chưa có đánh giá</span>'; };
  MO.act.likeReview = function (b) {
    var l = MO.store.get('liked', []), k = b.dataset.key;
    if (l.indexOf(k) > -1) return MO.toast('Bạn đã bấm hữu ích cho đánh giá này');
    l.push(k); MO.store.set('liked', l);
    var r = all().find(function (x) { return x.key === k; });
    b.setAttribute('aria-pressed', 'true'); b.innerHTML = MO.icon('heart') + 'Hữu ích (' + (r.likes + 1) + ')';
  };
})();
