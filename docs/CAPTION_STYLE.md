# Caption Style Guide — @thunganday1

## Mục tiêu
Caption đọc tự nhiên, tinh tế và đồng bộ lời nói. Ở video set xanh, hộp trắng đặc hình chữ nhật khiến phụ đề trông cứng và tạo mảng nổi bật liên tục. Chọn kiểu nền dựa trên cảnh, giữ khung hình thoáng và thông tin sản phẩm rõ.

## Cách trình bày
- Tự chọn màu chữ thường và active theo phân tích từng video/cảnh; chỉ thêm viền mảnh hoặc bóng mềm khi nền thực cần. Không đặt khung chữ nhật trắng đục sau từng cụm.
- Nếu cảnh sáng hoặc nhiều chi tiết khiến chữ khó đọc, thêm một dải gradient mờ rộng, chuyển dần về trong suốt, đặt sau vùng chữ. Với shot cần thêm nền cục bộ, dùng pill bo tròn bán trong suốt với padding gọn, màu hòa footage, opacity được chọn theo tương phản của shot, không có giá trị mặc định và shadow mờ. Duy trì hình dạng, vị trí và opacity ổn định cho toàn câu.
- Dùng Nunito Sans SemiBold cho thoại, Be Vietnam Pro Bold/ExtraBold cho hook, bảo đảm dấu tiếng Việt. Cỡ bắt đầu 48–64px body, 64–76px hook ở khung 1080×1920, điều chỉnh theo độ dài câu và safe zone.
- Chia theo nghĩa và nhịp thở, 2–5 từ mỗi cụm, tối đa 2 dòng. Căn giữa ổn định, không để từ highlight làm thay đổi layout, xuống dòng hay giật vị trí. Tránh caption, CTA và nhãn cùng che một chỗ.
- Karaoke bám thời gian thật từng từ của audio cuối. Giữ cả cụm xuyên qua khoảng nghỉ ngắn giữa các từ, highlight chữ bằng chuyển màu hoặc wipe mềm, có tương phản rõ. Không vẽ ô màu đặc nhảy liên tục sau từng từ.
- Khi cụm bắt đầu hoặc kết thúc, fade và dịch nhẹ 4–10px trong khoảng 120–200ms bằng easing. Keyword đặc biệt được nhấn scale nhẹ tối đa khoảng 1.04–1.06 và trở về vị trí cũ, không phóng to mọi từ. Hook có thể nhấn mạnh hơn khi hợp footage, giữ chữ dễ đọc và không rung.
- Dùng chữ và caption ở vị trí tránh mặt, tay, chủ thể, sản phẩm và vùng giao diện TikTok. Chọn màu, bóng, độ tương phản theo từng shot, tông sáng sạch, da và màu sản phẩm trung thực.

## Thực thi
- Remotion: giữ một wrapper cho cả cụm, layout ổn định, dùng word timing thực và nội suy alpha/clip/transform theo frame. Tách hiệu ứng chữ và nền, không dùng nền đặc mặc định. Nền chỉ xuất hiện khi shot cần tăng độ đọc.
- Dựng caption qua Remotion Web Renderer và component tương thích. Nếu môi trường chưa chạy được, nêu blocker và tiếp tục phần độc lập theo README. Không sử dụng FFmpeg hoặc fallback FFmpeg.
- Áp dụng ngay trong lúc dựng. Runtime V6.2 giữ NO QA mặc định, không thêm bước xem lại toàn video, chấm điểm hoặc tự render lại.

## Dynamic colors cho caption, annotation và graphic

### Quy trình tự chọn màu cho mỗi video
1. **Phân tích trước khi chọn:** xác định nội dung, concept và cảm xúc; quan sát màu chủ thể/sản phẩm, nền, ánh sáng, độ sáng tối, độ bão hòa và chi tiết ngay vùng chữ. Xét biến động do tay, chủ thể, camera và chuyển cảnh. Không chọn từ màu trung bình toàn khung.
2. **Đề xuất nội bộ rồi quyết định:** cân nhắc một vài quan hệ màu hợp footage (đồng màu, tương phản, bổ túc, trung tính hoặc quan hệ khác có lý do). Chọn phương án vừa phục vụ câu chuyện vừa tách rõ hình–chữ; không cần bắt user duyệt palette mỗi video.
3. **Phân vai:** định nghĩa màu headline, caption thường, karaoke active, annotation/đường dẫn, CTA, nền graphic và trang trí. Có thể dùng chung token khi hợp lý; không buộc mỗi vai trò một màu hoặc ép đủ số màu. Ưu tiên ít màu có nhiệm vụ rõ.
4. **Giải quyết từng cảnh:** palette tổng thể tạo liên tục; shot sáng/tối hoặc nhiều chi tiết có thể cần biến thể về độ sáng, sắc độ, weight hoặc backing. Cả chữ thường và active phải đọc được. Không bắt buộc chữ navy, off-white, accent cam đất/amber hoặc palette pastel.
5. **Chốt trong timeline:** lưu mã màu/opacity thực tế, vùng đặt chữ, lý do chọn, quan hệ với footage và biến thể của từng shot. Các mã HEX được resolve cho video hiện tại, không tự trở thành mặc định cho video sau.

### Thích nghi có kiểm soát
- Dynamic colors nghĩa là tự quyết theo phân tích video/cảnh/ý; không random hue, đổi palette từng từ hoặc đảo sáng–tối theo từng frame.
- Giữ màu và backing ổn định trong một cụm/câu khi có thể; nếu nền đổi mạnh, chọn treatment chịu được toàn shot hoặc chuyển tại ranh giới cảnh/ý có chủ đích. Tránh nhấp nháy, hunting và đổi màu chỉ vì một vùng sáng thoáng qua.
- Từ active phân biệt được bằng màu kết hợp underline/weight khi cần; không dùng màu làm tín hiệu duy nhất. Kiểm cả khả năng đọc so với nền và độ phân biệt active so với chữ thường.
- Màu chủ thể là dữ liệu đầu vào, không phải màu bắt buộc của chữ. Một accent cùng hue vẫn dùng được nếu độ sáng/đậm và vị trí tạo đủ tách; màu tương phản cũng không tự bảo đảm dễ đọc.
- Màu ở A-roll, B-roll và full-screen graphic cần liên tục theo vai trò và concept, không bắt buộc giống hệt mã màu. Texture, gradient, stroke/shadow/backing chỉ thêm khi có nhiệm vụ; không cố định opacity cho mọi shot.
- Giữ màu da, thức ăn, sản phẩm trung thực. Color correction và grade cũng được chọn theo nguồn/mood, không tăng saturation toàn cảnh hoặc đổi màu sản phẩm để làm chữ nổi.

### Độ đọc là ràng buộc, không phải bảng màu
- Đặt chữ tại đúng vùng và kích thước output trên frame nguồn; xét các trạng thái nền đại diện trong shot ngay lúc dựng.
- Mục tiêu nội bộ tham khảo: khoảng 4,5:1 cho caption và chữ active, khoảng 3:1 cho chữ lớn, so với nền cục bộ sau compositing. Không tuyên bố đạt khi chưa tính; độ phức tạp, chuyển động, font và kích thước vẫn ảnh hưởng khả năng đọc.
- Nếu bị chìm: thử vị trí trong safe zone, thay quan hệ sáng/tối hoặc sắc độ, weight, stroke/shadow; thêm backing cục bộ khi cần. Tự chọn thứ tự phù hợp shot, không áp cứng một cặp màu hoặc hộp trắng đục.
- Arrow, điểm neo và nhãn phụ cũng áp cùng cách phân tích. Giữ nét đủ rõ, không che mặt/tay/chi tiết chứng minh.
- Các bảng màu và ví dụ lịch sử trong repository/Canva chỉ để tham khảo. Brief dynamic colors này ghi đè mọi chỉ dẫn cũ buộc dùng một họ màu hoặc mã HEX cho mọi video.
- Quyết định và ghi thông số trong quá trình thiết kế trước render; giữ NO QA mặc định, không thêm vòng review toàn output.
