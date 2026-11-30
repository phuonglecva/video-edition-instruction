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
- FFmpeg fallback: dùng ASS karaoke đúng thời gian hoặc overlay có alpha và motion tương đương. Tránh BorderStyle opaque box mặc định và việc tạo event làm nền giật từng từ. Nếu công cụ không hỗ trợ kỹ thuật đã duyệt, chọn cách gần nhất và nêu rõ khi bàn giao.
- Áp dụng ngay trong lúc dựng. Runtime V6.2 giữ NO QA mặc định, không thêm bước xem lại toàn video, chấm điểm hoặc tự render lại.
