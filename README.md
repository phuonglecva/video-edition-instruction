# Hướng dẫn dựng TikTok @thunganday1

Đọc README này trên nhánh mặc định trước mỗi video, kể cả khi chỉ lập plan. Sau đó mở [Family Motion — thiết kế kênh trên Canva](https://www.canva.com/d/VHuPNfLol9yOuHq) (design ID `DAHcLcqK6zk`). Đọc nội dung bản đang lưu, gồm các trang về người xem, storytelling, hook, payoff, CTA, typography, nền, màu, caption, motion, VFX, SFX, voice và QA; đọc playbook phù hợp với footage. Ghi commit GitHub và thời điểm cập nhật Canva vào ghi chú dựng. Khi tiếp tục job, kiểm tra thay đổi trước khi dùng lại plan.

## Hai nguồn, hai trách nhiệm

- **GitHub** quản lý cách làm việc với footage, viết kịch bản, tạo voice, dựng và kiểm tra file. Sửa quy trình tại đây.
- **Canva** quyết định concept của kênh: người xem, giọng kể, cảm giác mở và kết video, ngôn ngữ hình ảnh và âm thanh. Lấy font, màu chữ/nền, safe zone, component, timing và tiêu chuẩn release trực tiếp từ thiết kế hiện hành. Mọi video của kênh đều dùng chung nguồn này.
- Bảo vệ trẻ và giữ đúng sự thật của footage trước hết. Áp dụng brief mới nhất cho video cụ thể. Khi hai tài liệu đề cập cùng chủ đề, dùng Canva để quyết định cách thể hiện và GitHub để quyết định cách triển khai. Nếu một nguồn chưa đọc được, thử đường dẫn hoặc ID tương ứng, báo chính xác phần bị chặn và dừng trước khi chốt plan hay render.

## 1. Nghe và xem trước khi viết

Tự lấy tiếng từ từng source, nghe hoặc transcribe tiếng Việt kèm timecode và kiểm tra lại tên riêng, câu khó nghe. Xem diễn biến hình ở cùng mốc. Phân biệt lời mẹ, tiếng bé, tiếng đồ vật và nhạc. Với clip ít lời, dùng hành động và âm thanh thật làm bằng chứng. Ghi lại câu nói hoặc hành động đáng giữ nhất, điều thay đổi và chi tiết hình trả lời được câu mở đầu.

## 2. Chốt câu chuyện từ footage

Viết một câu mô tả điều người xem sẽ hiểu sau khi xem. Chọn một trục: khoảnh khắc gia đình, trải nghiệm dùng đồ, hướng dẫn, thời trang hoặc vlog. Lập timeline ngắn có mốc bản dựng, file + in/out gốc, hành động nhìn thấy, lời/caption và lý do cắt. Với số liệu ngoài footage, ghi nguồn trong brief được duyệt. Phân biệt lời người bán và trải nghiệm của mẹ.

- Giữ nguyên các câu có ý, đại từ, sắc thái và mức độ chắc chắn. Cắt vấp, ngập ngừng và ý trùng khi bỏ đi vẫn giữ nghĩa. Chỉ sửa câu khó hiểu hoặc thêm cầu nối khi thật sự cần. Đánh dấu từng câu KEEP / TRIM / REPAIR / NEW VO và bằng chứng tương ứng.
- Intro dùng câu hoặc khoảnh khắc có thật, mở ngay trên cảnh chứa bằng chứng. Nếu hỏi một câu, ghi rõ shot nào trả lời. Thân bài phải tiến triển; thu ngắn khi hết thông tin. Outro kết ở payoff, có thể kèm một câu hỏi hoặc lời mời tự nhiên theo brief và Canva. Kết một lần.
- Ví dụ: với clip hai kiểu cổ áo, dùng động tác kéo khóa và hai trạng thái nhìn thấy để trả lời câu hỏi mở. Với review phụ kiện xe, nếu lời nói về bất tiện khi lên xuống thì tìm cảnh tương ứng; nếu chỉ có lời mẹ, giữ dưới dạng nhận xét cá nhân. Không tự chuyển chủ đề sang tư vấn mua hàng.
- Khi user yêu cầu plan, trình timeline để duyệt. Khi đã được yêu cầu dựng, tự kiểm tra kịch bản và bản cắt thô rồi tiếp tục trong phạm vi đã duyệt.

## 3. Voice và âm thanh

Tạo **hai đoạn VO tiếng Việt** cho intro và outro bằng ElevenLabs, giọng **Mẹ Mít Dứa**, voice ID `5OgQc7THj9iM54NFMnR7`, model Eleven v4 theo cấu hình của chủ kênh. Đây là hai vị trí NEW VO đã được chủ kênh cho phép. Tạo riêng từng đoạn theo lời đã khóa; đặt nhịp theo cảnh và giọng Thu Ngân. Giữ thoại gốc và tiếng hiện trường làm trục phần thân. Chỉ tạo thêm VO phần thân cho đoạn cụ thể đã được duyệt.

Kiểm tra đúng voice và model thực sự được dịch vụ cung cấp; nghe thử tiếng Việt, tên riêng, ngữ điệu và âm nối với thoại gốc. Nếu model hoặc giọng chưa dùng được, giữ nhịp bằng tiếng gốc trong preview và báo phần VO còn thiếu; chỉ giao final khi đã có đúng VO hoặc user duyệt phương án khác. Mix nhạc, room tone và SFX theo Canva. Đặt cue ở đúng hành động hoặc điểm lộ thông tin.

## 4. Dựng hình và motion

Dựng rough cut chỉ với hình và lời; kiểm tra hook, tiến triển và payoff trước khi phủ graphics. Dùng Remotion + React để dựng composition thật. Dùng FFmpeg/FFprobe để kiểm nguồn, xử lý media, mix/encode và kiểm file xuất. Đọc đúng font và component trên Canva, nạp font thực vào renderer, kiểm dấu tiếng Việt. Chọn một trọng tâm thị giác mỗi beat. Caption theo cụm lời; callout chỉ đúng vật; split-screen chỉ khi hai khung giúp so sánh. Tránh lặp cùng một câu trên tiêu đề, card và phụ đề.

Với animation theo shot, lấy frame cục bộ bên trong Sequence hoặc trừ frame bắt đầu. Đối chiếu frame đầu–giữa–cuối trên MP4 để thấy chuyển động diễn ra đúng lúc. Bảo toàn tiếng thật, tránh cắt reaction làm sai nghĩa. Bảo vệ riêng tư và phẩm giá của trẻ.

## 5. Kiểm tra trước khi giao

Xem và nghe toàn bộ bản xuất. Kiểm tra bằng chứng của từng line, câu trả lời cho hook, độ tự nhiên của hai VO, caption/sync, độ rõ của lời, safe zone và điểm kết. So từng hiệu ứng quan trọng trong plan với timestamp trên MP4. Áp dụng release gate hiện hành của Canva. Thiếu voice bắt buộc, claim chưa có nguồn, hình gây hiểu sai, motion hỏng hoặc lỗi audio nghiêm trọng: sửa và render lại, hoặc giao preview ghi rõ phần còn thiếu. Ghi đúng những gì đã kiểm và giới hạn còn lại.

Repo này chỉ lưu hướng dẫn. Giữ footage gia đình, âm thanh riêng tư, khóa dịch vụ và dữ liệu từng job ngoài repo.
