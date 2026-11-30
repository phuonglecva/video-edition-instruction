# Caption Style Guide — @thunganday1

## Mục tiêu
Caption đọc tự nhiên, tinh tế và đồng bộ lời nói. Ở video set xanh, hộp trắng đặc hình chữ nhật khiến phụ đề trông cứng và tạo mảng nổi bật liên tục. Chọn kiểu nền dựa trên cảnh, giữ khung hình thoáng và thông tin sản phẩm rõ.

## Cách trình bày
- Mặc định dùng chữ sáng hoặc navy đậm tùy độ tương phản, viền rất mảnh và bóng mềm. Không đặt khung chữ nhật trắng đục sau từng cụm.
- Nếu cảnh sáng hoặc nhiều chi tiết khiến chữ khó đọc, thêm một dải gradient mờ rộng, chuyển dần về trong suốt, đặt sau vùng chữ. Với shot cần thêm nền cục bộ, dùng pill bo tròn bán trong suốt với padding gọn, màu hòa footage, opacity khoảng 55–75% và shadow mờ. Duy trì hình dạng, vị trí và opacity ổn định cho toàn câu.
- Dùng Nunito Sans SemiBold cho thoại, Be Vietnam Pro Bold/ExtraBold cho hook, bảo đảm dấu tiếng Việt. Cỡ bắt đầu 48–64px body, 64–76px hook ở khung 1080×1920, điều chỉnh theo độ dài câu và safe zone.
- Chia theo nghĩa và nhịp thở, 2–5 từ mỗi cụm, tối đa 2 dòng. Căn giữa ổn định, không để từ highlight làm thay đổi layout, xuống dòng hay giật vị trí. Tránh caption, CTA và nhãn cùng che một chỗ.
- Karaoke bám thời gian thật từng từ của audio cuối. Giữ cả cụm xuyên qua khoảng nghỉ ngắn giữa các từ, highlight chữ bằng chuyển màu hoặc wipe mềm, có tương phản rõ. Không vẽ ô màu đặc nhảy liên tục sau từng từ.
- Khi cụm bắt đầu hoặc kết thúc, fade và dịch nhẹ 4–10px trong khoảng 120–200ms bằng easing. Keyword đặc biệt được nhấn scale nhẹ tối đa khoảng 1.04–1.06 và trở về vị trí cũ, không phóng to mọi từ. Hook có thể nhấn mạnh hơn khi hợp footage, giữ chữ dễ đọc và không rung.
- Dùng chữ và caption ở vị trí tránh mặt, tay, chủ thể, sản phẩm và vùng giao diện TikTok. Chọn màu, bóng, độ tương phản theo từng shot, tông sáng sạch, da và màu sản phẩm trung thực.

## Thực thi
- Remotion: giữ một wrapper cho cả cụm, layout ổn định, dùng word timing thực và nội suy alpha/clip/transform theo frame. Tách hiệu ứng chữ và nền, không dùng nền đặc mặc định. Nền chỉ xuất hiện khi shot cần tăng độ đọc.
- Dựng caption qua Remotion Web Renderer và component tương thích. Nếu môi trường chưa chạy được, nêu blocker và tiếp tục phần độc lập theo README. Không sử dụng FFmpeg hoặc fallback FFmpeg.
- Áp dụng ngay trong lúc dựng. Runtime V6.2 giữ NO QA mặc định, không thêm bước xem lại toàn video, chấm điểm hoặc tự render lại.

## Màu chữ và nền chuyển động — cập nhật 2026-11-30

Theo phản hồi bản set xanh: chữ trắng và highlight xanh nhạt có thể chìm vào áo/nền sáng. **Tương phản trên footage thật được ưu tiên trước hòa màu với outfit.** Quy tắc này ghi đè các ví dụ cũ mặc định dùng pastel hoặc lấy accent cùng màu sản phẩm.

### Chọn theo vai trò và vùng đặt chữ
- Tách ba vai trò: màu chữ chính để đọc; một màu nhấn để dẫn mắt; màu trang trí để nhận diện. Màu áo có thể dùng cho swatch, đường viền hoặc background graphic, không bắt buộc làm màu chữ/keyword.
- Xem độ sáng, sắc độ và độ phức tạp ngay vùng glyph sẽ đi qua trong shot. Không quyết định từ màu trung bình toàn khung hoặc bảng palette đặt trên nền trắng.
- Nền sáng/áo pastel: thử chữ ink/navy đậm và accent ấm đủ đậm. Nền tối: thử off-white và accent amber ấm. Đây là hai nhánh thích nghi cùng ý đồ màu, không đổi màu theo từng frame.
- Chọn một treatment ổn định cho cả shot/câu, kể cả lúc tay, áo hoặc vùng sáng đi qua. Không để chữ tự đảo sáng/tối hoặc nhấp nháy liên tục.
- Từ đang nói phải rõ cả ở trạng thái thường và highlight. Giữ độ sáng/weight đủ đọc; thêm underline hoặc weight khi cần phân biệt. Không chỉ đổi trắng thành xanh nhạt gần cùng độ sáng.
- Không tăng saturation toàn video hoặc đổi màu áo/da để cứu chữ. Chỉ xử lý lớp đồ họa và vùng đệm chữ.

### Điểm bắt đầu cho set xanh — không phải preset áp mọi video
| Bối cảnh | Chữ chính | Từ nhấn | Cách tách nền |
| --- | --- | --- | --- |
| Áo/nền sáng xanh xám | Ink `#142635` | Rust `#8F2D18` + underline | Ưu tiên đặt vùng trống; thêm nền mờ cục bộ nếu nền chuyển động vẫn làm mất chữ |
| Vùng tối hoặc backing charcoal | Off-white `#FFFDF8` | Amber `#FFD166` + underline | Shadow/stroke mảnh; backing chỉ ở vùng chữ khi cần |
| Card sáng để so sánh | Ink `#142635` | Rust đủ đậm | Hai panel ảnh thật, khoảng trống rõ, không dùng xanh nhạt làm headline trên cream |

Các mã trên là đề xuất triển khai mới theo góp ý, không phải mã màu trích từ Canva. Với nền phẳng ví dụ `#B7C6D3`, trắng có tỷ lệ tương phản khoảng 1,75:1 và xanh nhạt `#C4E5F8` khoảng 1,32:1; ink mới khoảng 8,86:1, rust khoảng 4,71:1. Đây là phép tính trên màu giả định, **không phải phép đo nền thực của MP4 hoặc chứng nhận khả năng đọc**.

### Quyết định ngay trong lúc dựng
1. Đặt chữ lên frame nguồn tại đúng vị trí và kích thước output; xét cả các trạng thái nền thay đổi trong shot.
2. Chọn mục tiêu nội bộ khoảng 4,5:1 cho caption và chữ nhấn so với vùng nền cục bộ; chữ lớn ít nhất khoảng 3:1. Không tuyên bố đạt khi chưa tính trên nền thực sau compositing. Ngưỡng chỉ hỗ trợ quyết định, không thay thế đánh giá nét chữ, chuyển động và độ phức tạp của nền.
3. Nếu chữ còn chìm: đổi vị trí trong safe zone → chọn cặp sáng/tối phù hợp → tăng weight vừa đủ → thêm shadow/stroke mảnh → dùng gradient/backing gọn, ổn định cho cả câu. Không mặc định hộp trắng đục; không đặt opacity backing cố định cho mọi shot.
4. Arrow/callout cũng cần tách nền: dùng nét tối trên áo sáng, nét sáng trên nền tối; thêm viền đối màu hoặc backing cho nhãn khi cần. Chấm neo và thân đường dẫn phải nhìn thấy mà không che chi tiết.
5. Ghi vào visual map mỗi shot: vùng đặt chữ, màu chữ thường/active, màu backing và opacity nếu có, lý do tương phản, trạng thái nền khó nhất đã xét. Thực hiện trước render trong quá trình thiết kế; giữ NO QA mặc định, không thêm vòng xem lại toàn output.
