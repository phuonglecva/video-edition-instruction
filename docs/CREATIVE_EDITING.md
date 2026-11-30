# Creative editing: chọn khoảnh khắc, thiết kế riêng và dựng theo âm thanh
Cập nhật 2026-11-30 theo brief user: ưu tiên sáng tạo, giảm cảm giác template/AI slop, nhất là font và màu. Áp dụng cùng README; phần này ghi đè việc dùng một palette/font treatment cho mọi video trong các ví dụ cũ. Canva vẫn là nguồn nhận diện; brief mới cho phép biến đổi art direction theo từng nội dung. Giữ source truth, trẻ được tôn trọng, không FFmpeg, không QA sau render mặc định.

## 1. Sáng tạo từ footage trước
- Xem và nghe source, ghi moment log có in/out: hành động có mở–diễn biến–kết thúc; góc/cỡ cảnh; ánh mắt, cử chỉ, lời thật; chi tiết, reveal, khoảng chờ, phản ứng có giá trị; khả năng nối chuyển động hoặc tương phản.
- Tìm shot hấp dẫn bằng tính cụ thể: điều gì vừa xảy ra, người xem cần nhìn đâu, điều gì thay đổi trong khung. Ưu tiên hành động rõ, bố cục có điểm nhìn, kết quả thật, câu nói có cá tính. Cảnh mặt nói có giá trị vẫn được giữ; không cắt mất cảm xúc để chạy hiệu ứng.
- Chọn khung hook theo lời hứa có payoff: hành động đang diễn ra, reveal, chi tiết gây tò mò, câu nói hoặc hai trạng thái thật. Không dùng lời giật gân rỗng hay gán cảm xúc cho bé.
- Trước khi chốt plan, nghĩ ít nhất hai cách kể ngắn trong nội bộ, chọn cách hợp source và mục tiêu nhất; không bắt user duyệt nhiều phiên bản và không render thử hàng loạt. Ghi lựa chọn cùng lý do một câu.
- Chọn một ý tưởng dựng riêng cho video: ví dụ “hai cách mặc”, “một thao tác quyết định”, “nhịp bận rộn của mẹ”, “chi tiết nhỏ đáng chú ý”. Concept quyết định shot, chữ và âm thanh.
- Nhịp có tăng/giảm: đoạn dồn thông tin → khoảng thở → payoff. Không ép cut/giây, số zoom, số sound hay tỷ lệ B-roll. Giữ chỗ cho tiếng thật và phản ứng có giá trị.
- B-roll phải chứng minh hoặc làm rõ câu; cắt theo tay/ánh mắt/hành động khi có nguồn. Crop cùng shot chỉ là insert, không giả thành cảnh mới. Không có shot phù hợp thì dùng graphic giải thích trung thực hoặc giữ A-roll.

## 1A. Cảnh trám và giọng kể gần gũi
Áp dụng [Content enrichment](CONTENT_ENRICHMENT.md): chủ động map ý thoại sang cảnh trám/minh họa, tìm hoặc tạo asset hợp lệ và ghép thật; ưu tiên source thật, phân biệt rõ stock/generated/graphic với bằng chứng. Không chỉ che jump cut: mỗi cảnh bổ sung phải giải thích hoặc thêm bối cảnh. Kịch bản agent viết có cảm thán/lời gọi tự nhiên phù hợp và CTA câu hỏi cụ thể + bình luận + follow. Giữ trải nghiệm/cảm xúc thật; NEW VO không tự thêm đánh giá hoặc claim. Không nhồi mọi CTA hoặc thêm cảnh minh họa không liên quan.

## 2. Font: art direction thay cho preset
- Viết lời, xác định từ cần nhớ và bố cục trước khi chọn treatment. Chọn một họ font có dấu Việt, cân nhắc họ thứ hai chỉ khi có vai trò rõ; baseline kênh vẫn Be Vietnam Pro/Nunito Sans khi phù hợp.
- Sự khác biệt đến từ weight, spacing, line break, scale, alignment và khoảng trống. Không dùng ExtraBold cho mọi chữ. Caption có thể 600–700, headline tương phản theo ý; cỡ chữ chỉ là điểm bắt đầu, phải đặt vào footage thật.
- Ngắt dòng theo nghĩa tiếng Việt, không chia cơ học mỗi bốn từ khi làm câu khó đọc; karaoke vẫn căn từng từ của audio cuối. Nhóm theo nghĩa, khoảng nghỉ và giới hạn đọc.
- Không mặc định Arial, chữ trắng khổng lồ, viền đen dày, glow hoặc pill pastel. Chỉ dùng stroke/shadow vừa đủ khi nền cần. Giữ điểm neo ổn định; đừng nhảy hộp theo từng từ.
- Mỗi frame có một điểm đọc chính. Dùng một hoặc hai cách nhấn (ví dụ scale + weight), không đồng thời đổi màu, bounce, stroke, xoay và glow cho mọi từ.
- Motion của chữ phản ánh ý/giọng: một cụm chắc gọn có thể vào thành khối; trình tự có thể reveal theo dòng; punchline ngắn có thể scale hit rồi giữ. Chữ phải đứng yên đủ lâu để đọc.
- Chủ động tìm và tải font thật có license và glyph Việt; không tự báo “đã dùng font kênh” nếu renderer đang fallback. Khi thiếu, tìm font tương đương hợp lệ và công bố thay thế.

## 3. Màu và texture: chọn từ shot và câu chuyện
- Palette cream/coral/mint/sky cũ là một lựa chọn, không công thức bắt buộc. Bắt đầu từ màu áo, thực phẩm, ánh sáng, không gian và sắc thái câu chuyện.
- Tự chọn họ màu, mức sáng/đậm, saturation và vai trò màu từ phân tích video/cảnh; giới hạn số màu theo thông tin cần truyền, không bắt buộc chữ trung tính hay một accent cố định. Không rải pastel, gradient, blob hoặc sticker theo thói quen.
- Fashion tinh gọn: cân nhắc typography sạch, khoảng trống và màu trung tính có tương phản rõ. Accent có thể tương phản với outfit; không bắt buộc lấy cùng màu áo. Mẹ-bé vui: cân nhắc nét mềm và sắc thái hợp footage/cảm xúc, không bắt buộc accent ấm. Nấu ăn: ưu tiên màu món ăn thật và nhãn rõ. Đây là hướng thử, không template cố định.
- Color correction theo shot: white balance/exposure/highlights/shot match trước grade. Không coi brightness/saturation tăng đều là color grading hoàn chỉnh; không đổi màu sản phẩm hoặc làm trắng da quá tay.
- Texture mặc định không dùng. Chỉ thêm giấy/grain/cloth/gradient khi có lý do phù hợp concept, ở vùng graphic; không phủ lên mặt, da, thức ăn hoặc chi tiết chứng minh sản phẩm. Không vẽ texture lên áo để giả chất vải.
- Thay đổi mật độ thiết kế: có shot để hình thật tự nói; graphic dày hơn chỉ ở ý cần giải thích. Khoảng trống là quyết định thiết kế.

### 3A. Dynamic colors: phân tích video rồi resolve palette
- Mỗi video có palette riêng dựa trên concept/cảm xúc, chủ thể, màu không gian, ánh sáng, độ sáng/đậm, saturation và biến động nền ngay vùng chữ. Không khởi đầu bằng một cặp màu cố định hay palette của video trước.
- Cân nhắc các quan hệ màu thích hợp và tự chọn; không bắt buộc accent ấm, màu bổ túc, navy, off-white hoặc pastel. Đồng màu vẫn hợp lệ nếu đủ tách; tương phản hue không thay thế tương phản sáng tối.
- Tách vai trò headline, caption thường/active, annotation, CTA, nền graphic và decoration; số lượng màu theo nhu cầu. Nhận diện đến từ vai trò, hierarchy, chất chữ và motion, không cần khóa một bộ HEX.
- Palette tổng thể có thể có biến thể theo shot/beat để giải quyết nền thực. Giữ ổn định trong câu, chuyển theo ranh giới cảnh/ý có lý do; không random, đổi từng từ/frame hoặc nhấp nháy.
- Chọn/đo cả trạng thái thường và active trên nền cục bộ, chỉnh vị trí hoặc backing nếu cần; không đổi màu da/sản phẩm để cứu chữ. Ghi lý do và token đã resolve theo video/cảnh vào timeline; không tái dùng làm mặc định cho video sau.
- Chi tiết thực thi trong [Dynamic caption colors](CAPTION_STYLE.md#dynamic-colors-cho-caption-annotation-và-graphic). Đây là quyết định trong lúc dựng, giữ NO QA sau render.

## 4. Sound-led editing và beat drop
- Chọn nhạc theo cảm xúc, tiết tấu giọng và diễn biến; kiểm license và khả năng tải asset trước khi đưa vào plan thực thi. Tìm nguồn khác được phép nếu nguồn đầu lỗi; không dùng SFX từ GitHub.
- Lập cue map từ file nhạc thật: phrase/build/drop/break/ending, transient cần nhấn và vị trí lời. BPM chỉ là gợi ý grid; dùng waveform/nghe được để xác định cue, không tự bịa timecode beat.
- Beat drop có mục đích: chuẩn bị bằng nhịp/động tác/lời gợi mở → giảm hoặc ngắt music bed ngắn nếu hợp → reveal/shot mạnh rơi vào transient/drop → giữ payoff. Không cắt lời để ép drop, không tự ghép âm lượng lớn gây giật mình.
- Có thể dùng pre-lap SFX trước cảnh để tạo anticipation, hit ngay action peak, tail/crossfade nối cảnh. Độ lệch frame phải theo asset và ý, không áp con số cứng.
- Phân vai âm thanh: tiếng thật/foley làm hành động có trọng lượng; whoosh theo chuyển động; impact cho reveal; click/pop cho ý nhỏ; riser chỉ khi có build. Meme chỉ khi hợp văn hóa/ngữ cảnh và có quyền; không chế giễu trẻ.
- Dùng khoảng im lặng tương đối để tạo tương phản; không lấp mọi cut bằng whoosh. Một sound chính + lớp phụ khi có ích, kiểm quan hệ âm lượng trong lúc mix; voice luôn rõ, headroom đủ.
- Cắt nhạc theo câu nhạc và decay, không chặt giữa nốt để vừa timeline. Duck dưới thoại, trả nhạc có chủ đích ở khoảng không lời. Không coi “đã thêm nhạc” là đã sound design.

## 5. Slow motion và speed ramp có căn cứ
- Dùng để người xem thấy một chuyển động đẹp/quan trọng: mở khóa, rót, xoay trang phục, reveal; không làm chậm mọi cảnh. Chọn đoạn nguồn rõ chuyển động và không phá chronology.
- Xác minh FPS thực và output FPS. Ví dụ nguồn 60fps phát ở 30fps có thể dùng 0,5× với từng frame nguồn; 120→30 tương ứng 0,25×. Công thức giới hạn không nội suy: tốc độ >= output FPS / source FPS khi nguồn đều và đủ frame khác nhau. Đây không bảo đảm đẹp nếu shutter/blur/source không phù hợp.
- Nguồn 30fps ở timeline 30fps giảm tốc sẽ cần lặp/nội suy frame. Không gọi là slow motion mượt khi chưa thực hiện; tránh optical-flow artifact ở tay, vải, dao, mặt trẻ và che khuất. Nếu tool không hỗ trợ an toàn, giữ tốc độ thật hoặc freeze có chủ ý.
- Ramp có điểm vào/ra theo hành động: tăng tốc phần chờ hợp lệ → giảm tốc ở khoảnh khắc cần thấy → trở về nhịp. Ánh xạ source time liên tục, không nhảy frame vô cớ.
- Giữ voice độc lập tốc độ hình khi phù hợp; không vô tình đổi giọng/pitch hoặc biến nhịp ăn của bé thành claim sai. Căn sound vào khoảnh khắc hình thực sau retiming.

## 6A. Biến thể visual theo footage
Áp dụng [Visual options](VISUAL_OPTIONS.md): split-screen không bắt buộc và không là lựa chọn mở đầu mặc định. Sinh động đến từ shot/moment, biến đổi nhịp, cỡ khung và âm thanh có ý; chọn full-frame hero, detail sequence, action/match cut, B-roll audio bridge, A→B toggle, PIP, freeze/replay, focus, reveal/mask, graphic hoặc montage khi từng cách giúp hiểu rõ hơn. Có thể giữ reaction/tiếng thật với rất ít graphic. Chọn vài biến thể hợp một concept, không chạy checklist, random template hoặc ép mọi video có cùng hook/payoff. Cân nhắc nội bộ các hướng khả thi và ghi lý do chọn cùng fallback theo nguồn thực.

## 6. Motion graphics có ý tưởng
- Storyboard ngắn cho graphic quan trọng: ý cần hiểu → hình thức → điểm nhìn → chuyển động → âm thanh → kết nối lại footage.
- Dùng graphic để giải thích quan hệ/so sánh/trình tự; không chỉ dựng chữ nổi lên trên nền cream. Có thể thiết kế editorial typography, collage từ ảnh thật, silhouette/cutout, đường dẫn theo hành động, chuyển hình theo liên hệ thật.
- Dùng anticipation, easing, follow-through, stagger và motion blur chọn lọc; giữ object permanence, hướng chuyển động và điểm neo. Không spring/bounce mặc định cho tất cả.
- Một visual motif riêng/video, phát triển ở vài beat khi có ích; tránh trộn comic, luxury, UI dashboard và scrapbook vô cớ.
- Tracking phải theo điểm quan sát thật, roto đúng biên/occlusion; không giả tracking bằng label trôi. Dùng fallback đã cho phép khi cần. Xây bằng Remotion/React và tìm công cụ hỗ trợ hợp lệ.
- Mỗi animation có start–hold–exit; hold theo độ phức tạp và lời thật. Không flash/strobe toàn màn; nhấn bằng bố cục, chuyển động cục bộ và tương phản có kiểm soát.

## 7. Thực thi và tiêu chuẩn dừng
Plan ghi cụ thể: concept, moment/source map, A/B/graphic, art direction với lý do, cue audio thật, slowmo/FPS nếu dùng, effect target và công cụ/asset. Không viết thuật ngữ để làm plan có vẻ chuyên nghiệp.
Thực hiện hạng mục đã duyệt; sửa thiếu sót trong quá trình dựng. Không dùng “đã render” để kết thúc khi nhạc, SFX, motion đã hứa còn thiếu. Chỉ báo blocker có bằng chứng sau các phương án hợp lệ; không tự thêm QA sau render hay bảo đảm viral.

## 8. Cách học reference ở các job tiếp theo
Khi cần style mới, chủ động tìm ví dụ phù hợp niche/footage từ editor/creator có nguồn gốc rõ. Nếu truy cập được video, xem và nghe để ghi treatment/cue có timecode; nếu chỉ có bài hướng dẫn hoặc thumbnail, ghi rõ giới hạn, không nói đã phân tích video.
Học cơ chế (phân cấp chữ, chọn shot, tương phản nhịp, sound cue), không sao chép nguyên identity, script hoặc lấy nhạc/media chưa có quyền. Không suy ra “viral nhờ effect” từ lượt xem; muốn kết luận hiệu quả cần dữ liệu thực.

## Tài liệu đã tham khảo
Đây là tổng hợp và điều chỉnh cho kênh, không phải bằng chứng một treatment sẽ viral.
- School of Motion: https://schoolofmotion.com/blog/tiny-typography-decisions-motion-graphics — hierarchy, negative space, spacing và typography trong bố cục thực.
- Frame.io: https://workflow.frame.io/guide/?ch=color — phân lớp tiếng, dialogue/music edit và phối hợp hình–âm thanh.
- Adobe: https://helpx.adobe.com/premiere/desktop/edit-projects/change-clip-speed/apply-time-interpolation-methods-to-adjust-clip-speed.html — phân biệt sampling/blending/optical flow.
- Adobe: https://helpx.adobe.com/premiere/desktop/edit-projects/modify-clip-properties/change-the-frame-rate-of-a-clip.html — quan hệ frame rate, thời lượng và audio.
