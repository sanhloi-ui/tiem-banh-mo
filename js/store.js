/* Dữ liệu trên trình duyệt: giỏ, đơn, tồn kho đã trừ, đánh giá tự viết.
   localStorage lỗi (chế độ riêng tư, hết chỗ) thì chạy bằng bộ nhớ của trang. */
(function () {
  var mem = {};
  function get(k, d) {
    if (k in mem) return mem[k];
    try { var v = localStorage.getItem('mo_' + k); mem[k] = v == null ? d : JSON.parse(v); } catch (e) { mem[k] = d; }
    if (mem[k] == null) mem[k] = d;
    return mem[k];
  }
  function set(k, v) { mem[k] = v; try { localStorage.setItem('mo_' + k, JSON.stringify(v)); } catch (e) { /* giữ trong bộ nhớ */ } }
  function keyOf(l) { return [l.id, l.v, l.flavor, l.addons.join('.'), l.message, l.date, l.slot].join('|'); }

  var S = MO.store = {
    get: get, set: set,
    /* ---- giỏ ---- */
    cart: function () { return get('cart', []).filter(function (l) { var p = MO.prod(l.id); return p && p.variants[l.v]; }); },
    saveCart: function (c) { set('cart', c); if (MO.refreshCart) MO.refreshCart(); },
    count: function () { return S.cart().reduce(function (n, l) { return n + l.qty; }, 0); },
    left: function (id) { var p = MO.prod(id); return p && p.stock != null ? Math.max(0, p.stock - (get('sold', {})[id] || 0)) : Infinity; },
    inCart: function (id, skip) { return S.cart().reduce(function (n, l) { return n + (l.id === id && l.key !== skip ? l.qty : 0); }, 0); },
    unit: function (l) {
      if (l.custom) return l.price;
      var p = MO.prod(l.id), v = p.variants[l.v];
      return (v ? v.price : MO.minPrice(p)) + l.addons.reduce(function (n, i) { return n + p.addons[i].price; }, 0);
    },
    add: function (l) {
      if (l.qty + S.inCart(l.id) > S.left(l.id)) return false;
      var c = S.cart(), k = keyOf(l), old = c.find(function (x) { return x.key === k; });
      if (old) old.qty += l.qty; else { l.key = k; l.sel = true; c.push(l); }
      S.saveCart(c); return true;
    },
    replace: function (oldKey, l) {
      var c = S.cart(), i = c.findIndex(function (x) { return x.key === oldKey; }), k = keyOf(l);
      if (i < 0) return;
      var dup = c.findIndex(function (x, j) { return x.key === k && j !== i; });
      l.key = k; l.sel = c[i].sel;
      if (dup > -1) { c[dup].qty += l.qty; c.splice(i, 1); } else c[i] = l;
      S.saveCart(c);
    },
    optText: function (l) {
      if (l.custom) return l.opts;
      var p = MO.prod(l.id);
      return [p.variants[l.v].label, l.flavor && 'vị ' + l.flavor.toLowerCase()].concat(l.addons.map(function (i) { return p.addons[i].label.toLowerCase(); })).concat(l.message ? 'lời chúc “' + l.message + '”' : []).filter(Boolean).join(', ');
    },
    made: function (l) { return !!l.custom || MO.prod(l.id).deposit; },
    lead: function (l) { return l.custom ? 2 : MO.prod(l.id).leadDays; },

    /* ---- tiền ---- */
    coupon: function () { return get('coupon', ''); },
    checkCoupon: function (code, sub) {
      var c = COUPONS[code];
      if (!c) return 'Mã không hợp lệ';
      if (c.min && sub < c.min) return 'Mã ' + code + ' áp dụng cho đơn từ ' + MO.money(c.min) + '. Bạn cần mua thêm ' + MO.money(c.min - sub);
      return '';
    },
    sums: function (lines, ship) {
      var sub = 0, made = 0;
      lines.forEach(function (l) { var t = S.unit(l) * l.qty; sub += t; if (S.made(l)) made += t; });
      var code = S.coupon(), c = code && sub && !S.checkCoupon(code, sub) ? COUPONS[code] : null, disc = 0;
      if (c && c.type === 'percent') disc = Math.min(c.max, Math.round(sub * c.value / 100));
      if (c && c.type === 'fixed') disc = c.value;
      var raw = ship && ship.mode === 'delivery' ? SHIP_ZONES[ship.zone].fee : 0, fee = c && c.type === 'ship' ? 0 : raw;
      /* Cọc 50% giá trị phần bánh làm sau khi đặt (đã trừ giảm giá theo tỷ lệ); bánh có sẵn không cần cọc */
      return { sub: sub, discount: disc, coupon: c ? code : '', rawFee: raw, fee: fee, total: sub - disc + fee, made: made, deposit: made ? Math.ceil(made * (1 - disc / sub) * 0.5 / 1000) * 1000 : 0 };
    },

    /* ---- đơn ---- */
    orders: function () { return get('orders', []); },
    order: function (code) { code = String(code).toUpperCase(); return code === DEMO_ORDER.code ? DEMO_ORDER : S.orders().find(function (o) { return o.code === code; }); },
    newCode: function () {
      var d = new Date(), c;
      do { c = 'MO-' + String(d.getFullYear()).slice(2) + MO.pad(d.getMonth() + 1) + MO.pad(d.getDate()) + '-' + (1000 + Math.floor(Math.random() * 9000)); } while (S.order(c));
      return c;
    },
    sell: function (lines, dir) {
      var s = get('sold', {});
      lines.forEach(function (l) { if (!l.custom) s[l.id] = Math.max(0, (s[l.id] || 0) + dir * l.qty); });
      set('sold', s);
    },
    saveOrder: function (o) { var a = S.orders().filter(function (x) { return x.code !== o.code; }); a.unshift(o); set('orders', a); },
    step: function (o) {
      if (o.cancelled) return o.cancelStep;
      if (o.fixedStep != null) return o.fixedStep;
      return Math.min(4, Math.floor((Date.now() - o.createdAt) / 20000) + (o.skip || 0));
    },
    bought: function (id) { return S.orders().some(function (o) { return !o.cancelled && o.lines.some(function (l) { return l.id === id; }); }); }
  };
})();
