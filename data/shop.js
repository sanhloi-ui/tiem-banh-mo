/* Thông tin tiệm, danh mục, chính sách. Nguồn: đặc tả mục 3.6 và mo_ta_doanh_nghiep.md */
window.FESTIVE = true; // false = tắt toàn bộ lớp trang trí Giáng sinh

window.SHOP = {
  name: 'Tiệm bánh Mơ', full: 'Tiệm bánh Mơ (Mơ Bakery)', slogan: 'Mỗi chiếc bánh, một giấc mơ ngọt.',
  website: 'tiembanhmo.com', hotline: '1800 3450', tel: 'tel:18003450', zalo: '0945 694 983', zaloUrl: 'https://zalo.me/0945694983',
  fanpage: 'Tiệm bánh Mơ - Mơ Bakery',
  fanpageUrl: '', // [CHỜ BỔ SUNG] dán link fanpage vào đây, web sẽ tự hiện link
  email: 'huynhcongdanh.hcd06@gmail.com',
  address: '16 Lữ Gia, Quy Nhơn Nam, Gia Lai', hours: '07:30 – 21:00 mỗi ngày',
  map: 'https://www.google.com/maps?q=16+L%E1%BB%AF+Gia,+Quy+Nh%C6%A1n+Nam,+Gia+Lai&output=embed',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=16+L%E1%BB%AF+Gia%2C+Quy+Nh%C6%A1n+Nam%2C+Gia+Lai',
  intro: 'Tiệm bánh Mơ chuyên bánh kem, bánh ngọt và bánh tráng miệng. Tiệm vừa bán bánh có sẵn mỗi ngày, vừa nhận đặt bánh theo yêu cầu.',
  nameMeaning: '“Mơ” gợi đến giấc mơ ngọt ngào, nhẹ nhàng và ấm áp. Mỗi chiếc bánh là một giấc mơ nhỏ được làm thành hình, gắn với sinh nhật, kỷ niệm hay lời cảm ơn của khách hàng.'
};

window.CATEGORIES = [
  { slug: 'banh-kem', name: 'Bánh kem', cover: 'banh-kem/banh-kem-trai-cay-tuoi/6.jpg', intro: 'Bánh xinh cho sinh nhật, kỷ niệm và các dịp đặc biệt, nhiều kích thước, hương vị và kiểu trang trí. Tất cả bánh kem đều có thể đặt theo yêu cầu.' },
  { slug: 'banh-an-vat', name: 'Bánh ngọt & ăn vặt', cover: 'banh-an-vat/banh-donut/1.jpg', intro: 'Mousse, tiramisu, cupcake, croissant, su kem… nhiều lựa chọn cho người mê đồ ngọt.' },
  { slug: 'banh-cuoi', name: 'Bánh cưới', cover: 'banh-cuoi/banh-cuoi-nhieu-tang/1.jpg', intro: 'Bánh cưới tông trắng cho ngày trọng đại. Bạn đặt trước ít nhất 3 ngày nhé.' },
  { slug: 'set-tiec', name: 'Set tiệc', cover: 'set-tiec/set-tiec-ngot-tong-trang/3.jpg', intro: 'Bàn tiệc ngọt từ 10 bánh trở lên, kèm đồ decor cho thuê. Mơ báo giá theo số lượng bánh.' },
  { slug: 'nhan-cot-banh', name: 'Nhân & cốt bánh', cover: 'nhan-cot-banh/dau-tay/1.jpg', intro: 'Các loại nhân và cốt để bạn chọn khi đặt bánh kem. Giá tính theo mẫu bánh.' },
  { slug: 'banh-truyen-thong', name: 'Bánh truyền thống', cover: 'banh-truyen-thong/banh-da-lon/1.jpg', intro: 'Bông lan, bánh flan cùng những món bánh quen thuộc, gợi nhớ hương vị thân thương.' },
  { slug: 'banh-hot-trend', name: 'Bánh hot trend', cover: 'banh-hot-trend/mochi-kem-dau-hop-4-cai/1.jpg', intro: 'Bento cake, bánh lạnh, bánh tạo hình sáng tạo và những mẫu theo xu hướng được Mơ cập nhật thường xuyên.' },
  { slug: 'phu-kien-sinh-nhat', name: 'Phụ kiện sinh nhật', cover: 'phu-kien-sinh-nhat/bong-bay-cao-su-confetti/1.jpg', intro: 'Nến, mũ, bóng bay và đồ trang trí đi kèm bánh sinh nhật. Giá tham khảo, Mơ báo giá theo mẫu bạn chọn.' }
];

window.COUPONS = {
  NOEL2026: { text: 'Giảm 10%, tối đa 50.000đ', type: 'percent', value: 10, max: 50000 },
  FREESHIP: { text: 'Miễn phí giao hàng mọi khoảng cách trong khu vực giao', type: 'ship' },
  MO20K: { text: 'Giảm 20.000đ cho đơn từ 200.000đ', type: 'fixed', value: 20000, min: 200000 }
};

window.SLOTS = [[8, 10], [10, 12], [14, 16], [16, 18], [18, 21]];
window.SHIP_ZONES = [
  { label: 'Dưới 3 km', fee: 0 }, { label: '3–5 km', fee: 10000 }, { label: '5–8 km', fee: 25000 }, { label: '8–12 km', fee: 45000 }
];

window.VALUES = [
  { icon: 'badge', name: 'Chất lượng', text: 'Chú trọng nguyên liệu, hương vị và quy trình làm bánh.' },
  { icon: 'sparkle', name: 'Thẩm mỹ', text: 'Đề cao hình thức, sự tinh tế và tính phù hợp của từng mẫu bánh.' },
  { icon: 'bulb', name: 'Sáng tạo', text: 'Không ngừng đổi mới sản phẩm, cập nhật các xu hướng mới.' },
  { icon: 'heart', name: 'Tận tâm', text: 'Lắng nghe nhu cầu, tư vấn tận tình và gắn bó lâu dài với khách hàng.' }
];
window.COMMITS = ['Bánh làm tươi mỗi ngày, đúng hương vị và chất lượng.', 'Đúng mẫu, đúng hẹn, đóng gói cẩn thận.', 'Hỗ trợ nhanh khi có vấn đề phát sinh.'];
window.CUSTOMERS = [
  { icon: 'bag', name: 'Học sinh, sinh viên, dân văn phòng', text: 'Thích mua sắm trực tuyến, chuộng mẫu bánh đẹp và bắt kịp xu hướng.' },
  { icon: 'home', name: 'Gia đình', text: 'Đặt bánh cho sinh nhật, ngày lễ và các buổi sum họp.' },
  { icon: 'gift', name: 'Người mua quà tặng', text: 'Tặng bánh cho bạn bè, người thân, đồng nghiệp.' },
  { icon: 'users', name: 'Cá nhân, tổ chức có tiệc', text: 'Cần đặt bánh cho tiệc, liên hoan và sự kiện.' }
];
window.SERVICES = [
  { name: 'Bánh làm sẵn', text: 'Chọn và đặt mua trực tiếp trên web, nhận bánh trong ngày.', href: '#/san-pham?sansang=1', cta: 'Xem bánh có sẵn', img: 'banh-an-vat/croissant-banh-dan-mach/1.jpg' },
  { name: 'Đặt bánh theo yêu cầu', text: 'Tùy chỉnh loại bánh, kích thước, hương vị, màu sắc và nội dung trang trí.', href: '#/dat-banh-theo-yeu-cau', cta: 'Gửi yêu cầu', img: 'banh-kem/banh-kem-ve-hinh/2.jpg' },
  { name: 'Thiết kế theo chủ đề, dịp lễ', text: 'Sinh nhật, Valentine, Giáng sinh, tốt nghiệp, kỷ niệm ngày cưới, khai trương.', href: '#/dat-banh-theo-yeu-cau', cta: 'Gửi ý tưởng', img: 'banh-kem/banh-kem-tao-hinh/2.jpg' },
  { name: 'Tư vấn chọn bánh', text: 'Gợi ý theo số người, hương vị, mẫu mã và ngân sách của bạn.', href: '#/dat-banh-theo-yeu-cau?tuvan=1', cta: 'Trả lời 3 câu hỏi', img: 'nhan-cot-banh/socola-bac-ha/1.jpg' }
];
window.STEPS6 = [
  ['Chọn sản phẩm', 'Xem danh mục và chọn bánh làm sẵn hoặc bánh theo yêu cầu.'],
  ['Tùy chỉnh đơn hàng', 'Chọn kích thước, hương vị, mẫu mã và nội dung trang trí.'],
  ['Chọn thời gian, cách nhận', 'Chọn ngày giờ và địa chỉ, đúng thời gian đặt trước tối thiểu.'],
  ['Gửi đơn hàng', 'Điền thông tin liên hệ và hoàn tất đặt hàng trên web.'],
  ['Xác nhận và đặt cọc', 'Tiệm liên hệ xác nhận. Bánh theo yêu cầu cần đặt cọc để bắt đầu làm.'],
  ['Làm bánh và nhận bánh', 'Tiệm làm bánh, giao đến bạn và nhận phần thanh toán còn lại.']
];

window.POLICIES = [
  { id: 'quy-trinh', name: 'Quy trình đặt hàng', steps: true },
  { id: 'dat-truoc', name: 'Thời gian đặt trước', table: [['Loại bánh', 'Đặt trước'], ['Bánh có sẵn', 'Nhận trong ngày, đặt trước giờ nhận ít nhất 3 tiếng'], ['Bánh kem', '1–2 ngày'], ['Bánh bento', '1 ngày'], ['Bánh kem theo yêu cầu', 'Ít nhất 2 ngày'], ['Bánh cưới', 'Ít nhất 3 ngày']] },
  { id: 'dat-coc', name: 'Đặt cọc', list: ['Bánh làm sau khi đặt: đặt cọc 50% giá trị bánh khi xác nhận đơn.', 'Phần còn lại thanh toán khi nhận bánh.', 'Bánh làm sẵn không cần đặt cọc.'] },
  { id: 'huy-don', name: 'Hủy đơn', list: ['Hủy trước khi tiệm bắt đầu làm bánh: hoàn lại tiền cọc.', 'Hủy sau khi bánh đã được làm: không hoàn tiền cọc.'] },
  { id: 'doi-tra', name: 'Đổi trả', list: ['Tiệm đổi hoặc hoàn tiền khi lỗi thuộc về tiệm: sai mẫu, sai hương vị, bánh hư hỏng hoặc biến dạng khi giao.', 'Bạn phản hồi kèm hình ảnh ngay khi nhận bánh để được hỗ trợ.'] },
  { id: 'thanh-toan', name: 'Thanh toán', list: ['Thanh toán trực tuyến: chuyển khoản ngân hàng, ví điện tử.', 'Thanh toán khi nhận hàng (COD) cho đơn chỉ gồm bánh có sẵn.', 'Trên website demo này, mọi bước thanh toán đều là giả lập và không trừ tiền thật.'] },
  { id: 'giao-hang', name: 'Giao hàng', list: ['Miễn phí giao hàng trong bán kính 3 km.', 'Ngoài 3 km: 5.000đ/km. Hiện Mơ chỉ giao trong khu vực Quy Nhơn.', 'Bánh được đóng gói cẩn thận để hạn chế hư hỏng, biến dạng khi vận chuyển.', 'Tiramisu, mousse và bánh lạnh được giao kèm túi giữ nhiệt và đá gel.'] },
  { id: 'bao-quan', name: 'Bảo quản', storage: true }
];
window.FAQ = {
  made: [['Đặt bánh trước bao lâu?', 'Bánh kem nên đặt trước 1–2 ngày, bento 1 ngày, bánh cưới ít nhất 3 ngày.'], ['Tôi có phải đặt cọc không?', 'Có. Bánh làm sau khi đặt cần cọc 50%, phần còn lại trả khi nhận bánh.'], ['Viết chữ lên bánh có mất phí không?', 'Không. Mơ viết lời chúc miễn phí, tối đa 40 ký tự khi đặt trên web.']],
  ready: [['Đặt hôm nay nhận hôm nay được không?', 'Được. Bạn chọn khung giờ cách lúc đặt ít nhất 3 tiếng.'], ['Bánh giao đến bị hỏng thì sao?', 'Bạn chụp ảnh và báo ngay khi nhận. Mơ đổi hoặc hoàn tiền khi lỗi thuộc về tiệm.']],
  quote: [['Bao lâu thì có báo giá?', 'Mơ gọi lại sau khi nhận yêu cầu để tư vấn và xác nhận chi phí.'], ['Có thể xem giá trước không?', 'Giá tùy mẫu và số lượng. Mức tham khảo, nếu có, được ghi ngay dưới tên sản phẩm.']]
};

/* Đơn mẫu để tra cứu thử: MO-DEMO-0001 */
/* Nhóm thực hiện website (theo file danh sách Nhóm 1). Chỉ hiện họ tên theo yêu cầu của nhóm. */
window.TEAM = {
  name: 'Nhóm 1',
  course: 'Thương mại điện tử',
  teacher: 'TS. Vũ Thị Nữ',
  note: 'Website demo phục vụ học tập, do Nhóm 1 thực hiện.',
  members: [
    { name: 'Huỳnh Công Danh', lead: true }, { name: 'Huỳnh Thị Mỹ Hạnh' }, { name: 'Bùi Thanh Hiếu' }, { name: 'Nguyễn Sanh Lợi' },
    { name: 'Ngô Phan Quỳnh Như' }, { name: 'Nguyễn Phương Hồng Thảo' }, { name: 'Nguyễn Thanh Trà' }, { name: 'Lê Ngọc Bảo Trâm' },
    { name: 'Nguyễn Thùy Trâm' }, { name: 'Lê Tấn Vĩ' }, { name: 'Nguyễn Thị Thanh Xuân' }
  ]
};

window.DEMO_ORDER = {
  code: 'MO-DEMO-0001', createdAt: new Date(2026, 11, 13, 9, 20).getTime(), fixedStep: 2, demo: true,
  buyer: { name: 'Khách Demo', phone: '0900000000', email: '' },
  lines: [{ id: 'banh-kem-red-velvet', name: 'Bánh kem red velvet', img: 'assets/products/banh-kem/banh-kem-red-velvet/1.jpg', opts: 'Size 16, lời chúc “Giáng sinh an lành”', date: '2026-12-15', slot: '14–16h', price: 300000, qty: 1, mto: true }],
  ship: { mode: 'delivery', zone: 0, address: 'Địa chỉ mẫu, Quy Nhơn' },
  sums: { sub: 300000, discount: 0, coupon: '', fee: 0, total: 300000, deposit: 150000 },
  pay: { method: 'Chuyển khoản QR (demo)', paid: 150000, isDeposit: true }
};
