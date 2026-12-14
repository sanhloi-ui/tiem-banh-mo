/* Đánh giá MINH HỌA cho bản demo (không phải đánh giá thật).
   Mỗi dòng: id | tên | sao | ngày (dd/mm năm 2026) | biến thể | nội dung | lượt hữu ích | phản hồi của tiệm */
window.SEED_REVIEWS = `
banh-kem-nhan-mut|Minh A.|5|02/12|Size 16, Việt quất|Mứt việt quất chua nhẹ nên ăn hai miếng vẫn chưa ngán. Cốt bông lan mềm, để tủ lạnh qua đêm vẫn không khô.|14|Cảm ơn bạn đã chọn vị việt quất. Hẹn bạn thử thêm nhân chanh nhé!
banh-kem-nhan-mut|Thu H.|4|21/11|Size 18, Chanh|Nhân chanh thơm, cả nhà 8 người ăn vừa đủ. Mình thích lớp mứt dày hơn một chút.|6|
banh-kem-nhan-mut|Bảo N.|5|09/11|Size 14, Dâu|Mứt dâu còn nguyên miếng nhỏ, kem không gắt. Trái cây trên mặt xếp rất xinh.|3|
banh-kem-ve-hinh|Khánh L.|5|07/12|Size 16|Gửi hình con mèo nhà mình, bánh nhận về nhìn là nhận ra ngay. Nét vẽ gọn, màu nhẹ.|18|Mơ rất vui khi bé mèo được nhận ra ngay. Cảm ơn bạn nhiều!
banh-kem-ve-hinh|Phương T.|4|28/11|Size 14|Hình vẽ đáng yêu, viền kem đều. Màu hồng ngoài đời nhạt hơn ảnh mình gửi một chút.|5|
banh-kem-ve-hinh|Đức P.|5|15/11|Size 12|Bánh nhỏ cho 3 người, hình gấu cười rất ngộ. Viết thêm lời chúc không tính phí.|4|
banh-kem-bap|Ngọc V.|5|05/12|Size 16|Bắp giòn ngọt, hạnh nhân quanh thành bánh thơm bùi. Ông bà ăn khen không ngấy.|11|
banh-kem-bap|Hải Y.|4|18/11|Size 14|Kem nhẹ, mát. Phần nhân bắp giữa bánh ngon nhất, ước gì nhiều hơn.|4|Mơ ghi nhận góp ý của bạn về phần nhân bắp. Cảm ơn bạn!
banh-kem-red-velvet|Thanh M.|5|10/12|Size 16|Cốt đỏ ẩm, kem phô mai chua nhẹ đúng kiểu mình thích. Cắt ra lớp nào lớp nấy đều nhau.|22|Cảm ơn bạn! Bánh ngon nhất khi để ngoài ngăn mát khoảng 10 phút trước khi cắt.
banh-kem-red-velvet|Quỳnh C.|5|03/12|Size 18|Đặt cho kỷ niệm ngày cưới, màu đỏ lên ảnh rất đẹp. Dâu và việt quất tươi.|16|
banh-kem-red-velvet|Long D.|4|24/11|Size 14|Vị cacao thoang thoảng, không ngọt gắt. Mình thấy lớp kem trên cùng hơi dày.|7|
banh-kem-red-velvet|Vy N.|3|12/11|Size 12|Bánh ngon nhưng size 12 nhỏ hơn mình nghĩ, 4 người ăn hơi thiếu. Nên chọn size 14 trở lên.|9|Cảm ơn góp ý của bạn. Size 12 hợp với 2–4 người, nhóm đông hơn bạn chọn size 14 hoặc 16 nhé.
banh-kem-red-velvet|Tú K.|5|04/11|Size 20|Tiệc cơ quan 12 người vừa xinh. Đóng hộp chắc, mang đi xa không bị xô.|8|
banh-kem-tao-hinh|An H.|5|06/12|Size 16|Bánh hình gấu tròn xoe, con gái mình không cho cắt. Cốt bên trong vẫn mềm.|15|Mơ gửi lời chúc tới bé. Cảm ơn gia đình đã chọn bánh!
banh-kem-tao-hinh|Trâm B.|4|22/11|Size 14|Tạo hình kỹ, tai gấu cân. Kem phần tạo hình hơi dày nên ngọt hơn phần dưới.|5|
banh-kem-tao-hinh|Gia K.|5|10/11|Size 18|Tặng bạn tốt nghiệp, ai cũng chụp hình trước khi ăn. Nhận đúng giờ hẹn.|6|
banh-kem-mini-toi-gian|Linh P.|5|08/12|Size 10|Nhỏ gọn cho hai người, chữ viết tay nắn nót. Ngọt vừa phải.|10|
banh-kem-mini-toi-gian|Huy T.|4|19/11|Size 10|Viền kem đẹp, hộp gọn dễ cầm. Giá mà có thêm lựa chọn màu kem.|3|Bạn có thể chọn màu ở trang Đặt bánh theo yêu cầu. Cảm ơn bạn đã góp ý!
banh-kem-trai-cay-tuoi|Hạnh N.|5|09/12|Size 18|Xoài và dâu ngọt, kem tươi nhẹ nên cả nhà ăn hết trong một tối.|19|
banh-kem-trai-cay-tuoi|Sơn V.|5|30/11|Size 16, thêm trái cây|Mình thêm trái cây, mặt bánh phủ kín luôn. Trái cây không bị chảy nước.|12|Cảm ơn bạn! Trái cây tươi nên dùng trong ngày là ngon nhất.
banh-kem-trai-cay-tuoi|Mai D.|4|17/11|Size 14|Thanh mát, dễ ăn. Để sang hôm sau trái cây bớt tươi, nên ăn ngay trong ngày.|8|
banh-kem-trai-cay-tuoi|Cường L.|3|07/11|Size 12|Bánh ngon nhưng hôm mình đặt ít dâu hơn trong ảnh, chủ yếu là xoài và nho.|6|Trái cây thay đổi theo mùa, lần sau bạn ghi chú loại muốn có để Mơ chuẩn bị nhé.
banh-kem-chocomin|Yến T.|5|04/12|Size 16|Bạc hà mát vừa đủ, không bị cảm giác kem đánh răng. Socola chảy quanh thành rất đẹp.|13|
banh-kem-chocomin|Nam H.|4|14/11|Size 14|Hợp người thích bạc hà. Bố mẹ mình thì thấy hơi lạ miệng.|4|
banh-kem-chocorum|Việt Q.|5|01/12|Size 18|Mùi rum nhẹ, socola đắng dịu. Ăn kèm cà phê rất hợp.|9|
banh-kem-chocorum|Diễm S.|4|16/11|Size 16, trái cây vừa|Đậm đà, hợp người lớn. Trái cây giúp đỡ ngấy, nên chọn thêm.|5|Cảm ơn bạn đã chia sẻ cách kết hợp rất hay!
banh-kem-bong-lan-trung-muoi|Oanh B.|5|05/12|Size 16|Trứng muối bùi, sốt phô mai béo mà không gắt. Chà bông cho nhiều.|12|
banh-kem-bong-lan-trung-muoi|Kiên G.|4|20/11|Size 18|Mặn ngọt cân bằng. Mình muốn sốt phô mai ở giữa nhiều hơn chút nữa.|4|
banh-mousse-socola-cao-cap|Hoàng Y.|5|06/12|Size 18|Nơ socola làm rất công phu, mousse tan ngay trong miệng. Vị đắng nhẹ, sang.|17|Cảm ơn bạn. Phần nơ socola được làm riêng cho từng chiếc bánh ạ.
banh-mousse-socola-cao-cap|Nga T.|4|23/11|Size 14|Mềm mịn, không quá ngọt. Cần để lạnh đến lúc ăn vì mousse mềm khá nhanh.|7|
banh-matcha|Như Q.|5|02/12|Size 16|Matcha chát nhẹ thật chứ không phải chỉ có màu. Lớp phủ xanh chảy đẹp.|10|
banh-matcha|Tuấn A.|4|11/11|Size 14|Vị trà rõ, kem vừa phải. Trẻ con nhà mình chưa quen vị chát.|3|
banh-mi-bo-toi-pho-mai|Phúc L.|5|08/12|1 cái|Nướng lại 5 phút là phô mai kéo sợi, mùi bơ tỏi thơm cả phòng.|14|Mẹo nướng lại rất chuẩn, cảm ơn bạn đã chia sẻ!
banh-mi-bo-toi-pho-mai|Trang V.|4|25/11|1 cái|Phô mai nhiều, bánh to ăn hai người. Nguội thì hơi dai nên phải hâm nóng.|6|
banh-su-dai|Giang M.|5|03/12|Hộp 10 cái|Vỏ dai dai lạ miệng, kem sữa mát. Để lạnh ăn ngon hơn hẳn.|7|
banh-su-dai|Hiếu N.|4|13/11|Hộp 6 cái|Cái nhỏ vừa một miếng, trái cây tươi. Hộp 6 hết rất nhanh, nên lấy hộp 15.|3|
banh-donut|Châu P.|5|07/12|Nhân Coffee choco|Nhân cà phê socola thơm, bơm đầy tới mép. Bánh mềm chứ không bã.|9|
banh-donut|Duy K.|4|26/11|Không nhân|Donut mềm, lớp phủ không quá ngọt. Phần hạt rắc rơi hơi nhiều.|3|
banh-donut|Uyên L.|5|08/11|Nhân Chanh vàng|Chanh vàng chua thật, rất đỡ ngấy. Đã mua lại lần hai.|6|Cảm ơn bạn đã quay lại với Mơ!
croissant-banh-dan-mach|Tâm H.|5|05/12|1 cái|Vỏ nhiều lớp, cắn vào vụn bay khắp bàn. Nhân custard trứng béo nhẹ.|8|
croissant-banh-dan-mach|Khoa B.|4|18/11|1 cái|Mua sáng ăn liền rất giòn. Để đến chiều thì vỏ mềm đi nhiều.|5|Bánh ngon nhất trong ngày. Bạn làm nóng lại 3 phút thì vỏ sẽ giòn hơn nhé.
tiramusu-hop|Ly N.|5|09/12|1 hộp, Socola|Lớp cacao dày, kem mềm. Hộp gọn mang lên văn phòng ăn trưa rất tiện.|13|
tiramusu-hop|Quân T.|5|29/11|1 hộp, Matcha|Vị matcha hợp hơn mình tưởng. Giao kèm đá gel nên tới nơi vẫn lạnh.|8|Cảm ơn bạn! Bánh lạnh luôn được Mơ giao kèm túi giữ nhiệt.
tiramusu-hop|Bích D.|4|15/11|1 hộp, Vani|Mềm, dễ ăn. Mình thích vị cà phê đậm hơn.|2|
panna-cotta-trai-cay|Hà L.|5|04/12|1 ly|Mịn và mát, trái cây phía trên chua ngọt cân với lớp sữa.|5|
panna-cotta-trai-cay|Nhật M.|4|14/11|1 ly|Ngon, nhẹ bụng. Ly hơi nhỏ, ăn một lúc hai ly mới đã.|3|
banh-su-kem-trai-cay|Thảo V.|5|02/12|1 cái|Vỏ giòn nhẹ bên ngoài, nho xanh mọng nước. Kem không bị lỏng.|7|
banh-su-kem-trai-cay|Trí Đ.|4|19/11|1 cái|Nhìn đã mắt, trái cây nhiều. Ăn hơi khó vì kem đầy tràn.|4|Cảm ơn bạn! Bạn thử tách nửa vỏ trên để chấm kem, sẽ dễ ăn hơn nhé.
tart-trung-trai-cay|Xuân P.|5|06/12|Hộp 4 cái|Bốn vị bốn màu, đế giòn. Mình thích nhất cái việt quất.|6|
tart-trung-trai-cay|Lộc H.|4|21/11|Hộp 4 cái|Nhân trứng mềm, trái cây tươi. Nên ăn trong ngày vì đế mềm dần.|4|
mousse|Trinh K.|5|08/12|Hộp 6 cái, Chanh dây|Chanh dây chua thơm, mousse nhẹ như bọt. Cả hộp hết trong buổi trà chiều.|9|
mousse|Phát L.|4|22/11|Mousse size vừa, Dâu|Vị dâu tự nhiên, không ngọt gắt. Nhớ để lạnh, ngoài nóng là chảy mặt.|3|Đúng rồi ạ, mousse không nên để ngoài quá 30 phút. Cảm ơn bạn!
cupcake-kem-vani|Hương G.|5|10/12|Hộp 12 cái|Đặt cho lớp con ăn sinh nhật, mỗi bé một cái rất gọn. Kem vani thơm dịu.|12|Chúc các bé có buổi tiệc thật vui!
cupcake-kem-vani|Thiên B.|5|27/11|Hộp 6 cái|Cốt ẩm, kem xoắn đẹp. Mở hộp ra không cái nào bị đổ.|6|
cupcake-kem-vani|My C.|4|12/11|Hộp 4 cái|Dễ thương và mềm. Phần kem hơi nhiều so với bánh.|2|
banh-cuoi-doi-thien-nga|Hiền và Phong|5|05/12|Cốt thật|Đôi thiên nga trên mặt bánh ai cũng hỏi. Cốt bánh mềm, chia đủ khách hai bàn lớn.|11|Mơ chúc hai bạn trăm năm hạnh phúc!
banh-cuoi-doi-thien-nga|Vân A.|4|16/11|Cốt giả|Bánh trưng bày giữ dáng đẹp suốt buổi tiệc. Bánh dài nên nhớ đo bàn trước.|7|
banh-cuoi-dang-dai-no-trang|Thúy Đ.|5|29/11|Cốt thật|Nơ trắng mềm như lụa, lên hình rất sang. Tiệm gọi xác nhận kỹ trước ngày cưới.|8|
banh-cuoi-dang-dai-no-trang|Khải V.|4|09/11|Cốt giả|Đơn giản, thanh lịch. Mình ước có thêm mẫu màu kem ngà.|3|Bạn có thể chọn màu kem ngà khi đặt theo yêu cầu. Cảm ơn bạn đã góp ý!
banh-cuoi-nhieu-tang|Nhi và Tài|5|02/12|Size 16 x 18 x 22|Ba tầng cân đối, viền kem mềm mại. Phần bánh bên dưới vẫn mềm và thơm.|10|
banh-cuoi-nhieu-tang|Loan M.|4|13/11|Size 16 x 18 x 22|Đẹp và chắc khi di chuyển. Cắt tầng dưới cần dao dài.|4|
set-tiec-ngot-tong-trang|Thư N.|5|30/11|Tiệc đính hôn|Cả bàn tông trắng hợp với hoa, khách khen nhiều. Macaron hết đầu tiên.|9|Cảm ơn bạn đã tin tưởng giao bàn tiệc cho Mơ!
set-tiec-ngot-tong-trang|Vinh Q.|4|10/11|Tiệc cưới nhỏ|Trình bày đẹp, đúng giờ. Nên chốt số lượng bánh sớm để dễ chuẩn bị.|4|
set-tiec-tiramisu|Đan T.|5|26/11|Tiệc trà 15 người|Tông nâu kem ấm, tiramisu khối cắt gọn. Mùi cacao rất thơm.|5|
set-tiec-trai-cay-banh-ngot|Hậu L.|5|07/12|Liên hoan công ty|Trái cây tươi, tart nhỏ dễ cầm. Khay bày sẵn nên không phải chuẩn bị gì.|7|
set-thap-cupcake|Ngân H.|5|04/12|Tiệc thôi nôi|Tháp gỗ ba tầng xinh, cupcake trang trí theo màu mình chọn.|8|Chúc bé hay ăn chóng lớn nhé!
socola-bac-ha|Kim O.|5|24/11|Cốt cho size 16|Chọn cốt này cho bánh sinh nhật, mát và không ngấy.|3|
dau-tay|Trúc L.|5|01/12|Cốt cho size 18|Lớp dâu giữa bánh chua ngọt rõ vị, cắt ra rất đẹp.|5|
socola-dam|Bình S.|4|17/11|Cốt cho size 16|Đậm cacao, ẩm. Hợp người thích đắng hơn là thích ngọt.|4|
bap-sua|Dung P.|5|28/11|Cốt cho size 14|Thơm mùi bắp sữa, bà ngoại mình ăn được hai miếng.|4|
bong-lan-cuon|Tiến H.|5|06/12|1 cuộn|Cuộn chặt tay mà vẫn xốp, kem vani vừa phải. Ăn sáng với cà phê là đủ.|8|
bong-lan-cuon|Lan Q.|4|20/11|1 cuộn|Mềm, thơm trứng. Cắt lát nên dùng dao nóng để không bị dính kem.|5|Mẹo hay quá, cảm ơn bạn đã chia sẻ!
banh-flan-caramel|Nhung B.|5|09/12|1 cái|Mịn, không rỗ. Caramel hơi đắng nhẹ nên không bị ngọt gắt.|10|
banh-flan-caramel|Hùng D.|4|23/11|1 cái|Béo trứng sữa, ăn lạnh ngon. Mua về nên để tủ mát trước khi ăn.|3|
bong-lan-trung-muoi|Sang N.|5|08/12|1 hộp|Chà bông phủ kín mặt, trứng muối bùi. Ăn chiều rất hợp.|11|Cảm ơn bạn đã ủng hộ món bông lan của Mơ!
bong-lan-trung-muoi|Tuyết A.|4|25/11|1 hộp|Mặn ngọt vừa miệng. Phần sốt ở giữa hơi ít.|4|
bong-lan-trung-muoi|Đạt V.|5|11/11|1 hộp|Cốt ẩm, để hôm sau ăn vẫn mềm. Sẽ mua lại cho mẹ.|5|
banh-chuoi-nuong|Thắm K.|5|03/12|1 cái|Mùi chuối và nước cốt dừa giống bánh bà nội hay làm. Dẻo, không khô.|9|
banh-chuoi-nuong|Phong E.|4|15/11|1 cái|Chuối ngọt tự nhiên. Mình thích cháy cạnh hơn một chút.|2|
banh-da-lon|Mỹ D.|5|01/12|1 cái|Lớp lá dứa thơm, tách từng lớp ăn vui. Dai mềm vừa phải.|6|
banh-da-lon|Toàn P.|4|12/11|1 cái|Béo nhẹ vị dừa. Bán hết sớm, chiều ghé là không còn.|5|Mơ sẽ làm thêm. Bạn bấm “Báo tôi khi có hàng” hoặc gọi trước để Mơ giữ bánh nhé.
banh-bo-nuong|Cúc H.|5|05/12|1 ổ|Rễ tre đều tăm tắp, thơm cốt dừa. Dai mềm mà không bột.|8|
banh-bo-nuong|Thái L.|4|18/11|Nửa ổ|Ngon khi còn ấm. Hôm sau hơi chắc, hấp lại thì mềm như mới.|4|
banh-lanh-matcha|Ái N.|5|07/12|1 cái|Bột matcha rắc dày, vị trà thanh. Kem lạnh tan từ từ.|7|
banh-lanh-matcha|Minh T.|4|21/11|1 cái|Đắng nhẹ dễ chịu. Cốt bánh mỏng, mình thích dày hơn.|3|
banh-lanh-oreo|Gia H.|5|09/12|1 cái|Đế oreo giòn, kem phô mai mịn. Ăn lạnh là ngon nhất.|12|
banh-lanh-oreo|Thùy C.|5|27/11|1 cái|Vụn oreo nhiều, không ngọt gắt. Giao tới vẫn còn lạnh.|6|Cảm ơn bạn! Bánh lạnh được giao kèm đá gel để giữ độ mát.
banh-lanh-oreo|Nghĩa B.|4|10/11|1 cái|Phô mai béo thơm, một người ăn vừa đủ.|2|
basque-cheesecake|Hân Đ.|5|10/12|1 cái|Mặt cháy caramel thơm, ruột mềm gần như kem. Chua nhẹ rất cuốn.|14|Cảm ơn bạn! Món này mỗi ngày Mơ làm số lượng ít, bạn đặt sớm nhé.
basque-cheesecake|Trung P.|4|24/11|1 cái|Béo phô mai, ít ngọt. Nên để ngoài 10 phút trước khi ăn.|6|
mochi-kem-dau-hop-4-cai|Vân K.|5|08/12|Hộp 4 cái|Vỏ dẻo mỏng, kem dâu mát. Hộp bốn viên màu hồng xinh để tặng.|11|
mochi-kem-dau-hop-4-cai|Bảo T.|4|22/11|Hộp 4 cái|Ngon lúc còn lạnh. Hạn dùng trong 24 giờ nên mua vừa đủ ăn.|5|Đúng rồi ạ, mochi ngon nhất trong ngày. Cảm ơn bạn đã nhắc giúp Mơ!
souffle-pancake|Hoa M.|5|30/11|1 phần|Ăn tại tiệm, bánh rung rinh như mây. Chờ 15 phút rất đáng.|9|
souffle-pancake|Lâm N.|3|14/11|1 phần|Bánh ngon nhưng mình mang về thì xẹp. Món này nên ăn ngay tại chỗ.|7|Soufflé xẹp nhanh khi nguội, bạn dùng trong 30 phút là ngon nhất. Cảm ơn góp ý của bạn!
cloud-cake|Trà G.|5|06/12|Size 8 (8 cm)|Lớp kem mây dày, bột sữa phủ như tuyết. Cốt socola ẩm, ít ngọt.|13|
cloud-cake|Khang V.|4|19/11|Size 8 (8 cm)|Béo thanh, ăn lạnh ngon. Kem tràn nên cần chuẩn bị khăn giấy.|4|
banh-kem-dau-tuoi|Ngọc A.|5|04/12|Size 18|Dâu phủ kín mặt, kem tươi nhẹ. Nhà 5 người ăn hết trong ngày.|6|
banh-kem-dau-tuoi|Thịnh H.|4|20/11|Size 18|Bông lan mềm. Vài quả dâu hơi chua nhưng hợp với kem.|3|
banh-kem-socola|Đăng K.|5|02/12|Size 18|Ganache bóng mịn, cốt đậm socola. Hợp người không thích kem quá ngọt.|7|
banh-kem-socola|Ánh T.|4|17/11|Size 18|Đậm đà, cắt lát nhỏ là vừa. Ăn kèm trà thì cân vị hơn.|3|
mousse-xoai|Quyên B.|5|03/12|1 phần|Vị xoài chín thật, mát và mịn.|4|
mousse-xoai|Vũ L.|4|16/11|1 phần|Thơm xoài, nhẹ. Cần giữ lạnh kỹ khi mang về.|2|
croissant-bo|Tường V.|5|07/12|1 cái|Giòn rụm, thơm bơ, ruột rỗ đều. Ghé buổi sáng là có bánh nóng.|6|
croissant-bo|Hoài D.|4|22/11|1 cái|Bơ thơm, không bị ngấy dầu. Giá hợp lý.|2|
su-kem-nhan-vani|Nhã P.|5|05/12|Hộp 4 cái|Vỏ mỏng, kem vani đầy ắp. Trẻ con nhà mình mê.|5|
su-kem-nhan-vani|Tấn C.|4|18/11|Hộp 4 cái|Kem mịn, ngọt vừa. Nên ăn trong ngày để vỏ còn giòn.|2|
banh-bento|Linh Đ.|5|09/12|Size 10|Chữ viết đúng như mình nhắn, hộp nhỏ xinh. Tặng bạn cùng phòng rất hợp.|8|
banh-bento|Sỹ N.|4|23/11|Size 10|Bánh 10cm cho hai người, kem nhẹ. Đặt trước một ngày là có.|3|Cảm ơn bạn đã đặt bento của Mơ!
nen-so-nen-chu|Tâm N.|5|02/12|Nến số 5|Nến kim tuyến vàng, cắm chắc trên bánh.|2|
topper-cam-banh-kem|Huyền T.|4|14/11|Topper gỗ|Chữ cắt sắc nét, dùng lại được nhiều lần.|2|
`.trim().split('\n').map(function (l, i) {
  var c = l.split('|'), d = c[3].split('/');
  return { key: 's' + i, productId: c[0], name: c[1], stars: +c[2], date: new Date(2026, d[1] - 1, +d[0]).getTime(), variant: c[4], text: c[5], likes: +c[6], shopReply: c[7] || '' };
});
