/* Chính sách */
(function () {
  function table(rows) { return '<div class="tbl"><table><thead><tr>' + rows[0].map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.slice(1).map(function (r) { return '<tr>' + r.map(function (c, i) { return i ? '<td>' + c + '</td>' : '<th scope="row">' + c + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }
  function storage() {
    var rows = [['Sản phẩm', 'Hình thức', 'Bảo quản', 'Hạn dùng']];
    PRODUCTS.filter(function (p) { return p.saleMode === 'buy'; }).sort(function (a, b) { return CATEGORIES.findIndex(function (c) { return c.slug === a.category; }) - CATEGORIES.findIndex(function (c) { return c.slug === b.category; }); })
      .forEach(function (p) { rows.push(['<a href="#/san-pham/' + p.id + '">' + MO.esc(p.name) + '</a>', p.stockType === 'ready' ? (p.nearOnly ? 'Làm tươi tại chỗ' : 'Có sẵn') : MO.leadText(p), p.storage, p.shelfLife]); });
    return '<p>Hạn dùng tính từ lúc nhận bánh, khi bảo quản đúng cách. Tiramisu, mousse và bánh lạnh cần giữ lạnh liên tục.</p>' + table(rows);
  }
  MO.views.policy = function (_, q) {
    return {
      title: 'Chính sách',
      html: '<section class="wrap page"><h1 class="huge">Chính sách của Mơ</h1><div class="pol"><nav aria-label="Mục lục"><ul>' + POLICIES.map(function (p) { return '<li><button type="button" data-act="scrollTo" data-to="#' + p.id + '">' + p.name + '</button></li>'; }).join('') + '</ul></nav><div>' +
        POLICIES.map(function (p) { return '<section id="' + p.id + '"><h2>' + p.name + '</h2>' + (p.steps ? MO.stepsHtml() : p.table ? table(p.table) : p.storage ? storage() : '<ul class="ticks">' + p.list.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>') + '</section>'; }).join('') + '</div></div></section>',
      after: function (root) { if (q.muc) { var t = document.getElementById(q.muc); if (t && root.contains(t)) t.scrollIntoView(); } }
    };
  };
})();
