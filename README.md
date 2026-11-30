# Hướng dẫn dựng TikTok @thunganday1

Trước mỗi video, đọc README mới nhất trên nhánh mặc định và mở **Family Motion V5 — Bright Action Playbook** trên Canva: https://www.canva.com/d/whofJbatnVr0olK (design ID DAHcNZKJ4X4). Đọc đúng trang liên quan footage. Khi tiếp tục job cũ, kiểm tra thay đổi của cả GitHub và Canva. GitHub quản lý source, transcript, script, voice, edit, render, bàn giao; Canva quản lý audience, concept, hook/payoff/CTA, visual identity, caption, motion, VFX/SFX. Không đọc được nguồn nào thì báo rõ và dừng trước khi chốt plan/render.


## Quy tắc dựng Remotion — ưu tiên cao nhất
Toàn bộ thao tác dựng, chuẩn bị media, caption, hiệu ứng, âm thanh và render được thực hiện qua Remotion/React và API hoặc công cụ hỗ trợ tương thích Remotion. Không chạy trực tiếp FFmpeg/FFprobe, không dùng pipeline FFmpeg hoặc fallback FFmpeg. Dùng API metadata/media của Remotion hoặc công cụ khác phù hợp để đọc thông số; thực hiện mix bằng Remotion hoặc công cụ hỗ trợ được phép. Nếu môi trường thiếu Chromium, dependency hoặc tính năng, tự khắc phục trong phạm vi quyền rồi render. Nếu bị chặn, báo rõ và giữ lại công việc, không thay bằng FFmpeg. Các chỉ dẫn cũ đề xuất FFmpeg/FFprobe không còn áp dụng. Yêu cầu loại bỏ áp dụng cả dependency nội bộ.

## 0. Codex / ChatGPT cloud-first (runtime V6.2, tương thích visual V5)
Không yêu cầu PC/RTX/GPU cá nhân, không dùng CapCut. Agent phải preflight quyền đọc source, sandbox, CPU/RAM/disk, Remotion, Node/npm, Python, Chromium, network và API. Không mặc định có GPU, persistent cache, internet, shell hoặc connector. Nếu thiếu file thật, không giả render. Đọc [AGENTS.md](AGENTS.md), [cloud runbook](docs/CLOUD_RUNBOOK.md), [media registry](resources/providers.json), [preset catalog](resources/presets.json). **Runtime V6.2 — NO QA mặc định:** bỏ hoàn toàn bước QA riêng, review toàn video, chấm điểm, QA report, preview bắt buộc và vòng tự sửa/render lại vì QA. Quy định này ghi đè mọi yêu cầu QA cũ trên Canva V5/V6 và tài liệu lịch sử. Chỉ chạy QA khi user yêu cầu rõ. Các file này là runtime V6.2; Canva Family Motion V5 vẫn là visual baseline cho tới khi bản nháp V6 được duyệt và lưu. Không coi bản nháp Canva là nguồn đã xuất bản.
Ưu tiên CPU và công cụ sẵn có, tải dependency chỉ khi được phép; dùng API/connector đã cấp quyền, kiểm quyền và chi phí; không đưa footage trẻ ra ngoài nếu chưa có quyền phù hợp. Full delivery trong phiên làm việc hiện tại, không hứa chạy nền. Chỉ smoke test Remotion nếu renderer chưa từng chạy trong phiên hoặc gặp lỗi; dùng [Web Renderer starter và component hình/chữ](web-renderer-smoke/README.md) làm nền, không coi starter là full engine. Lưu artifact trong workspace và giao link thật nếu môi trường hỗ trợ.
## 1. Nhận source và lập plan
- Tự xem footage theo timestamp, nghe/trích audio và transcribe tiếng Việt bằng công cụ sẵn có; đối chiếu transcript với hình. Không yêu cầu user gửi lại transcript nếu có thể tự lấy.
- Nếu transcript không lấy được hoặc không đáng tin sau khi đã thử, vẫn hoàn thành plan bằng hành động/hình ảnh có thật và brief đã xác minh. Đánh dấu lời tự viết là NEW VO; không gán thành thoại gốc, không bịa lời, timecode, trải nghiệm, cảm xúc hay sự kiện.
- Plan phải có timeline theo beat: timecode bản xuất; tên file + in/out nguồn; hình/hành động; mục đích kể chuyện; thoại/ý đã xác minh; KEEP/TRIM/REPAIR/NEW VO; nguồn voice; caption karaoke + từ nhấn; chuyển cảnh; VFX và target; SFX/nhạc + cue; tính khả thi. Phân biệt timecode nguồn và bản xuất.
- Ưu tiên thoại gốc/tiếng thật ở phần thân. Intro/outro dùng ElevenLabs v4, giọng Mẹ Mít Dứa, ID 5OgQc7THj9iM54NFMnR7, tiếng Việt. VO thân chỉ thêm/thay khi user duyệt và phải nêu rõ câu chữ, lý do, nguồn chứng minh.
- **Full Delivery khi user nói edit:** thực thi đầy đủ picture edit, voice, karaoke caption, VFX/masking/tracking, SFX/music, color, mix và render MP4. Render thẳng final; không tạo preview/review/chấm điểm/QA report mặc định. Chỉ sửa khi render lỗi hoặc phát hiện thiếu hạng mục trong lúc thực thi. Báo blocker và phần chưa làm được, không gọi bản thiếu tính năng là hoàn thiện.

## 1A. INTRO / OUTRO BẮT BUỘC — V6.2
Đọc [Hook & Outro execution contract](docs/HOOK_OUTRO.md) và [hook templates](resources/hook_templates.json). Mỗi EDIT tự thêm intro/outro ElevenLabs Mẹ Mít Dứa, không chờ user nhắc, trừ khi user yêu cầu bỏ rõ ràng. Hook frame 0 là footage thật mạnh nhất; 0–0.35s có visual hit (snap zoom/split/edge pulse), lời mở tò mò hoặc lợi ích cụ thể, caption karaoke động từ khóa, SFX impact đúng cue và music ducking. Hook 2–3s mục tiêu, tối đa khoảng 4–6s nếu câu cần; body trả lời lời hứa. Outro 2–4s trên footage payoff, giọng clone + CTA tự nhiên + animated caption/CTA + chime. Không flash toàn màn/strobe/âm lượng đột ngột gây giật mình; dùng localized pulse nhẹ và relative gain có headroom. Không bịa sự kiện hoặc câu hỏi sai nguồn. Xây hook/outro tương thích Web Renderer, dùng actual voice/SFX file và word alignment; không giả thành công. Đây là ràng buộc lúc dựng, không phải QA; render thẳng.
## 2. Source truth và storytelling
Footage là sự thật gốc. Không bịa hành động, lời thoại, phản ứng, cảm xúc, chronology, công dụng hoặc quan hệ nhân-quả. Bảo vệ riêng tư và phẩm giá trẻ; không biến phản ứng của bé thành trò chế giễu.
Một video chỉ có một trục chính. Chọn format moment-led, explain-led, review, tutorial hoặc vlog theo footage. Story spine: **Hook → Context → Action/Proof → Payoff → CTA nếu hợp**. Mỗi beat phải thêm thông tin, góc nhìn hoặc cảm xúc; hook phải được body trả lời.
Mỗi câu final phải truy được về transcript/timecode, hình ảnh/hành động có thật hoặc brief. Dùng:
- KEEP: giữ câu/shot tốt.
- TRIM: bỏ vấp, filler, dead air, ý lặp nhưng không đổi nghĩa.
- REPAIR: sửa câu cụt cho dễ hiểu, giữ giọng và mức chắc chắn.
- NEW VO: lời nối/giải thích mới; đánh dấu riêng, chỉ nói điều được source/brief chứng minh.
Lập moment/source map; rà các hành động đặt, nhấc, mở, rót, múc, khuấy, chỉ, chạm, xoay, đưa, reaction, reveal để tìm frame và điểm nhấn hình/tiếng.

## 3. Chọn kỹ thuật editor — dùng đúng lúc, không chạy checklist
Mỗi beat chỉ chọn kỹ thuật giúp người xem hiểu rõ hơn, chú ý đúng điểm hoặc cảm nhận câu chuyện tốt hơn. Trong plan ghi rõ target, timecode, mục đích và cue; không dùng thuật ngữ chỉ để trang trí.
- **Cutting:** hard cut/jump cut để bỏ khoảng thừa; J-cut/L-cut để nối âm thanh tự nhiên; B-roll/cutaway để minh họa hoặc chứng minh; match cut chỉ khi hai hình thực sự có liên hệ.
- **Motion:** punch-in để nhấn chi tiết; pan/tilt khi cần dẫn mắt; freeze-frame cho khoảnh khắc; speed ramp cho hành động có chuyển động rõ và đủ FPS. Dùng keyframe + easing mượt, không zoom/lắc ngẫu nhiên.
- **VFX:** masking/roto để reveal hoặc tách lớp; motion/object tracking để gắn callout vào vật thể; split-screen/PIP để so sánh hai cảnh thật; overlay/arrow chỉ khi giúp chỉ đúng đối tượng.
- **Caption:** karaoke word-level là mặc định cho thoại/VO; kinetic emphasis/word highlight cho từ khóa; callout/lower-third chỉ cho thông tin phụ cần thiết.
- **SFX:** chọn theo event map ở mục 4 (core editor / UI / emotion / meme); timing khớp frame, gắn với visual cụ thể, tối đa 1 sound chính + 1 lớp phụ. Không chồng hit hoặc dùng meme ngẫu nhiên.
- **Color:** color correction (white balance/exposure/shot match) trước color grading; ưu tiên sáng, tự nhiên, da và màu sản phẩm trung thực.
Không ép mọi kỹ thuật vào mọi cảnh. Baseline mỗi video: một hook treatment; rà action beat để chọn accent; thêm payoff accent nếu footage hỗ trợ. Không bỏ effect đã duyệt trong plan chỉ vì khó: nếu không khả thi, thay bằng cách đơn giản tương đương và ghi rõ khi bàn giao.

## 4. Voice và sound design

Mix hierarchy: **Voice → Reality → SFX → Music**. Giữ thoại gốc và tiếng hiện trường có giá trị; không che tiếng mẹ, bé hoặc âm thanh chứng minh hành động.
- Music duck 6–10 dB khi có thoại; thấp hơn voice 12–18 dB.
- SFX accent có thể nổi 4–8 dB trên music bed tại cue, nhưng không lấn voice. Chọn sound signature theo [SFX Guide](SFX_GUIDE.md), ưu tiên ElevenLabs và thư viện được cấp phép như Pixabay. Không dùng SFX hay script tạo SFX từ repository GitHub.
- Mix target −16 đến −14 LUFS-I; true peak ≤ −1 dBTP. Áp dụng thông số trong lúc mix, không nghe lại toàn bộ sau render mặc định.
ElevenLabs v4: voice Mẹ Mít Dứa, ID 5OgQc7THj9iM54NFMnR7, tiếng Việt. Khi tải audio lỗi hoặc timeout, thực hiện [quy trình nhận media](docs/CLOUD_RUNBOOK.md#elevenlabs-voice--nhận-media-và-xử-lý-lỗi-tải). Kiểm phát âm/ngữ điệu; nếu không truy cập đúng voice hoặc sai ngôn ngữ, báo rõ, không tự thay giọng.

## 5. Remotion, caption và màu
**Remotion + React là nơi dựng picture edit:** timeline, composition, caption, keyframe, mask, tracking, split-screen/PIP và motion graphics. Dùng API và công cụ tương thích Remotion để đọc metadata, xử lý media và mix. Không ghi đè source.
**Caption karaoke:** Thực hiện theo [Caption Style Guide](docs/CAPTION_STYLE.md), ưu tiên guide này nếu ví dụ cũ khác về nền và motion. Căn theo audio cuối cùng ở cấp từ; từ đang nói phải được highlight/wipe đúng nhịp. Chia cụm 2–5 từ, tối đa 2 dòng; không dùng caption tĩnh giả karaoke. Rà chính tả, ngắt nghỉ, nói nhanh và tránh chữ đi trước/trễ tiếng. Hook cũng sync theo từng từ. Chuyển động theo cụm, highlight từng từ mềm và đúng tiếng. Tránh hộp chữ nhật trắng đục, nền đóng khung từng cụm và làm chữ nhảy vị trí.
Dùng Be Vietnam Pro ExtraBold cho headline, Nunito Sans SemiBold cho body; kiểm dấu tiếng Việt, tương phản và safe zone. Không che mặt bé, tay, sản phẩm hoặc bằng chứng.
**Color correction trước grading:** cân white balance/tint; chỉnh exposure, highlights/shadows; match các shot cùng cảnh; sau đó grade bright, airy, warm-neutral, pastel. Da tự nhiên, thức ăn/sản phẩm đúng màu, whites sạch, contrast mềm. Gradient/vignette chỉ hỗ trợ nền/overlay, không làm tối footage. Palette Canva V5: cream/off-white, peach/coral, mint, sky blue; chữ navy đậm.
Mask/roto: kiểm edge, feather khoảng 8–16px ở comp 1080×1920, halo, occlusion và flicker. Tracking: kiểm đầu/giữa/cuối shot, sửa drift bằng keyframe/smoothing; không để callout trôi hoặc che mặt/tay/sản phẩm. Speed ramp chỉ dùng khi footage/FPS cho phép, không méo hành động.

## 6. Render trực tiếp và bàn giao (NO QA)
Render MP4 thật từ Remotion Web Renderer theo quy tắc ở đầu README. Không có bước QA sau render, không xem/nghe lại toàn video, không chạy model review, không chấm điểm, không auto-repair loop, không tạo qa.json/QA report. Kiểm tra kỹ thuật tối thiểu bằng exit code, file tồn tại và dung lượng >0; đọc nhanh metadata một lần bằng công cụ tương thích (video/audio stream, duration). Không dùng token để phân tích lại output. Nếu lệnh render lỗi, sửa lỗi kỹ thuật và chạy lại; không tự dựng thêm phiên bản vì QA. Giữ source truth, license, privacy, caption, voice và các chuẩn thiết kế ngay trong lúc dựng; không bỏ effect đã chốt. Bàn giao MP4 và ghi ngắn các giới hạn thực tế nếu có. Không tuyên bố đã QA. QA chỉ chạy khi user yêu cầu rõ. Tên file YYMMDD_slug_v01; không tự phát hành. Repo không lưu footage riêng tư, voice clone, API keys hoặc media chưa rõ quyền.

Quy định loại bỏ FFmpeg áp dụng cả dependency chạy nội bộ. Server-side Remotion renderer thông thường dùng FFmpeg; dùng Remotion web renderer/WebCodecs nếu môi trường hỗ trợ và xác nhận pipeline không sử dụng FFmpeg. Không tuyên bố đã đáp ứng yêu cầu khi chưa xác minh. Nếu không khả thi, báo blocker và không tự chuyển renderer có FFmpeg. https://www.remotion.dev/docs/web-renderer

## Tăng tốc và tự khắc phục
- Khi bắt đầu, đọc README và Canva, kiểm nhanh file nguồn, quyền truy cập, tài nguyên và renderer. Tái sử dụng project, dependency và asset còn hợp lệ; chỉ cài mới khi thiếu hoặc hỏng. Không mặc định chạy lại toàn bộ preflight, smoke render hay QA ở mỗi yêu cầu. Smoke test renderer khi chưa xác minh trong phiên hoặc đang lỗi.
- Khi lỗi, tự xử lý trong phạm vi được phép và tiếp tục phần độc lập. Phân biệt lỗi kết nối tạm thời, package thiếu, browser thiếu, sai cấu hình, codec và thiếu quyền. Thử lại timeout hợp lý, link mới/connector hợp lệ, thư mục project riêng và nguồn dependency đáng tin cậy được phép. Không dùng FFmpeg kể cả nội bộ theo brief hiện tại.
- Trước khi npm ci kiểm tra symlink và mount, không xóa hay thay node_modules dùng chung. Nếu registry/cache không có package, không khẳng định đã khôi phục. Nếu browser khác network namespace, tìm cách kết nối được cấp phép và giữ media riêng tư.
- Lưu checkpoint ở nơi bền vững được phép khi công việc dài hoặc khó tái tạo, gồm timeline, transcript, source refs, phiên bản, trạng thái, generation ID và asset đã cấp quyền; khôi phục và đối chiếu file trước khi tiếp tục. Không lưu media/voice riêng tư, signed URL hoặc khóa trong GitHub.
- Chỉ dừng khi thực sự không còn bước an toàn, hợp lệ và hữu ích. Báo bước cụ thể đã thử, lỗi, tác động, phần đã hoàn thành và điều kiện để tiếp tục. Không hứa khả năng khắc phục tuyệt đối hoặc coi một test cũ là xác nhận môi trường mới.
