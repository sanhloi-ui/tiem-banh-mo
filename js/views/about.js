/* Về chúng tôi + Liên hệ */
(function () {
  var ic = MO.icon;
  MO.visitHtml = function () {
    return '<div class="visit"><iframe title="Bản đồ tới Tiệm bánh Mơ, 16 Lữ Gia" src="' + SHOP.map + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><div><ul class="contact"><li>' + ic('pin') + '<span>' + SHOP.address + '</span></li><li>' + ic('clock') + '<span>' + SHOP.hours + '</span></li><li>' + ic('phone') + '<a href="' + SHOP.tel + '">' + SHOP.hotline + '</a></li><li>' + ic('chat') + '<a href="' + SHOP.zaloUrl + '" target="_blank" rel="noopener">Zalo ' + SHOP.zalo + '</a></li><li>' + ic('users') + (SHOP.fanpageUrl ? '<a href="' + MO.esc(SHOP.fanpageUrl) + '" target="_blank" rel="noopener">' + SHOP.fanpage + '</a>' : '<span>Fanpage: ' + SHOP.fanpage + '</span>') + '</li>' + (SHOP.email ? '<li>' + ic('mail') + '<a href="mailto:' + MO.esc(SHOP.email) + '">' + MO.esc(SHOP.email) + '</a></li>' : '') + '</ul><a class="btn" href="' + SHOP.directions + '" target="_blank" rel="noopener">Chỉ đường</a></div></div>';
  };
  MO.stepsHtml = function () { return '<ol class="steps">' + STEPS6.map(function (s) { return '<li><b>' + s[0] + '</b><p>' + s[1] + '</p></li>'; }).join('') + '</ol>'; };
  MO.views.about = function () {
    var lines = [['banh-kem', 'Bánh kem'], ['banh-an-vat', 'Bánh ngọt hiện đại'], ['banh-truyen-thong', 'Bánh truyền thống'], ['banh-hot-trend', 'Bánh hot trend']];
    return {
      title: 'Về chúng tôi', cls: 'about',
      html: '<section class="ab-hero"><img class="bg" src="assets/store/khong-gian-2.jpg" alt=""><div class="wrap"><img class="lg" src="assets/brand/logo-ngang.png" alt="Mơ Bakery" width="1200" height="675"><h1 class="huge">' + SHOP.slogan + '</h1></div><div class="drip" aria-hidden="true"></div></section>' +
        '<section class="wrap sec two"><h2 class="huge">Chào bạn, Mơ đây</h2><div><p class="lead">Tiệm bánh Mơ (Mơ Bakery) chuyên cung cấp bánh kem, bánh ngọt và bánh tráng miệng, kết hợp bán sản phẩm có sẵn và nhận đặt bánh theo yêu cầu.</p><p>Qua website tiembanhmo.com, bạn dễ dàng tìm kiếm, xem thông tin từng món và đặt bánh. Đây cũng là nơi Mơ kể về thương hiệu và giữ liên lạc với khách hàng.</p></div></section>' +
        '<section class="meaning rise"><blockquote class="wrap"><p>' + SHOP.nameMeaning + '</p></blockquote></section>' +
        '<section class="wrap sec two rise"><h2 class="huge">Bánh của những khoảnh khắc đáng nhớ</h2><div><p class="lead">Mơ muốn trở thành thương hiệu bánh trực tuyến không chỉ bán bánh, mà giúp bạn biến ý tưởng của mình thành chiếc bánh riêng.</p><p>Từng bước, Mơ đa dạng hóa sản phẩm, cập nhật xu hướng mới và nâng cao chất lượng dịch vụ.</p></div></section>' +
        '<section class="values rise"><div class="wrap"><h2 class="huge">Bốn điều Mơ giữ</h2><ul>' + VALUES.map(function (v) { return '<li>' + ic(v.icon) + '<b>' + v.name + '</b><p>' + v.text + '</p></li>'; }).join('') + '</ul></div></section>' +
        '<section class="wrap sec two rise"><h2 class="huge">Mơ cam kết</h2><ul class="commit">' + COMMITS.map(function (c) { return '<li>' + ic('check') + c + '</li>'; }).join('') + '</ul></section>' +
        '<section class="wrap sec rise"><h2 class="huge">Các dòng bánh</h2><div class="cats">' + lines.map(function (l) { return '<a href="#/danh-muc/' + l[0] + '"><span class="sq"><img src="' + MO.A + MO.cat(l[0]).cover + '" alt="" loading="lazy"></span><b>' + l[1] + '</b><small>' + MO.cat(l[0]).intro + '</small></a>'; }).join('') + '</div></section>' +
        '<section class="wrap sec rise"><h2 class="huge">Ai hay ghé Mơ?</h2><ul class="who">' + CUSTOMERS.map(function (c) { return '<li>' + ic(c.icon) + '<div><b>' + c.name + '</b><p>' + c.text + '</p></div></li>'; }).join('') + '</ul></section>' +
        '<section class="how rise"><div class="wrap"><h2 class="huge">Đặt bánh trong 6 bước</h2>' + MO.stepsHtml() + '</div></section>' +
        '<section class="wrap sec rise"><h2 class="huge">Không gian tiệm</h2>' + MO.gallery(MO.SPACE) + '</section>' +
        '<section class="wrap sec rise"><h2 class="huge">Ghé thăm Mơ</h2>' + MO.visitHtml() + '</section>'
    };
  };
  MO.views.contact = function () {
    return { title: 'Liên hệ', html: '<section class="wrap page"><h1 class="huge">Liên hệ với Mơ</h1><p class="lead">Gọi hoặc nhắn Zalo khi bạn cần tư vấn nhanh. Muốn làm bánh theo ý riêng, bạn <a href="#/dat-banh-theo-yeu-cau">gửi yêu cầu đặt bánh</a> nhé.</p>' + MO.visitHtml() + '</section>' };
  };
})();
