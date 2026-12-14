# Tiệm bánh Mơ

Website demo phục vụ học tập của Tiệm bánh Mơ (Mơ Bakery), 16 Lữ Gia, Quy Nhơn. Bố cục tham khảo Vinamilk (chữ lớn, khoảng trống rộng, menu ảnh), màu và chữ theo logo Mơ.

## Mở web

- Bấm đúp `index.html`, hoặc chạy `python -m http.server` trong thư mục này.
- Web chỉ dùng HTML, CSS, JavaScript. Không cần cài gì, không có bước build.

## Sửa nội dung

| Cần sửa | File |
| --- | --- |
| Hotline, Zalo, địa chỉ, link fanpage, email, mã giảm giá, phí giao, chính sách | `data/shop.js` |
| Bật hoặc tắt chủ đề Giáng sinh | `FESTIVE` trong `data/shop.js` |
| Giá, tồn kho, mô tả, ảnh sản phẩm | `data/products.js` |
| Đánh giá mẫu | `data/reviews.js` |
| Màu, chữ, khoảng cách | `css/style.css` |

`data/products.js` được tạo bằng `python -I tools/gen_products.py <thư mục gói giao việc>`. Chạy lại script sẽ ghi đè các chỗ đã sửa tay.

## Phần giả lập

- Thanh toán là DEMO, không trừ tiền, không lưu và không gửi số thẻ. Thẻ thử `4111 1111 1111 1111`, OTP `123456`.
- Giỏ hàng, đơn, tồn kho và đánh giá mới chỉ nằm trong trình duyệt của người xem. Tiệm không nhận được đơn từ bản này.
- 110 đánh giá có sẵn là dữ liệu minh họa.
- Đơn mẫu để tra cứu: `MO-DEMO-0001`. Đơn thật tự chuyển trạng thái mỗi 20 giây.

## Các lựa chọn đã ghi lại

- Đã bỏ 7 ảnh có tên cửa hàng hoặc tài khoản của người khác. Sáu phụ kiện dùng khung "Ảnh đang cập nhật": băng đô, kính mắt, set bóng chữ, pháo giấy, hashtag, dây cờ. Bánh kem tạo hình bỏ 1 ảnh, còn 2 ảnh.
- Ảnh mũ chóp sinh nhật có nhân vật hoạt hình có bản quyền. Nên thay ảnh khác trước khi dùng web để bán hàng thật.
- Ảnh không gian tiệm là ảnh minh họa, có ghi chú trên trang.
- Link fanpage và email chưa có nên đang ẩn. Điền vào `data/shop.js` là tự hiện.
- Sáu sản phẩm bổ sung chưa có ảnh: bánh kem dâu tươi, bánh kem socola, mousse xoài, croissant bơ, su kem nhân vani, bánh bento.
- Cọc 50% tính trên phần bánh làm sau khi đặt, đã trừ giảm giá, làm tròn lên 1.000đ.
- Thư viện ngoài duy nhất là qrcode.js, chỉ tải ở bước thanh toán QR. Không tải được thì vẫn thử tiếp được.
