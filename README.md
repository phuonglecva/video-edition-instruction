# Hướng dẫn dựng TikTok @thunganday1

Trước mỗi video, đọc README mới nhất trên nhánh mặc định và mở **Family Motion V5 — Bright Action Playbook** trên Canva: https://www.canva.com/d/whofJbatnVr0olK (design ID DAHcNZKJ4X4). Đọc đúng trang liên quan footage. Khi tiếp tục job cũ, kiểm tra thay đổi của cả GitHub và Canva. GitHub quản lý source, transcript, script, voice, edit, render, QA; Canva quản lý audience, concept, hook/payoff/CTA, visual identity, caption, motion, VFX/SFX và release gate. Không đọc được nguồn nào thì báo rõ và dừng trước khi chốt plan/render.

## 0. Codex / ChatGPT cloud-first (runtime V6, tương thích visual V5)
Không yêu cầu PC/RTX/GPU cá nhân, không dùng CapCut. Agent phải preflight quyền đọc source, sandbox, CPU/RAM/disk, FFmpeg/FFprobe, Node/npm, Python, Chromium, network và API. Không mặc định có GPU, persistent cache, internet, shell hoặc connector. Nếu thiếu file thật, không giả render. Đọc [AGENTS.md](AGENTS.md), [cloud runbook](docs/CLOUD_RUNBOOK.md), [media registry](resources/providers.json), [preset catalog](resources/presets.json), [QA](docs/QA.md). Các file này là runtime V6; Canva Family Motion V5 vẫn là visual baseline cho tới khi bản nháp V6 được duyệt và lưu. Không coi bản nháp Canva là nguồn đã xuất bản.
Ưu tiên CPU và công cụ sẵn có, tải dependency chỉ khi được phép; dùng API/connector đã cấp quyền, kiểm quyền và chi phí; không đưa footage trẻ ra ngoài nếu chưa có quyền phù hợp. Full delivery trong phiên làm việc hiện tại, không hứa chạy nền. Chạy smoke test Remotion trước khi dựng toàn video; dùng [renderer starter](engine/README.md) và [QA probe](scripts/qa_probe.py) làm nền, không coi starter là full engine. Lưu artifact trong workspace và giao link thật nếu môi trường hỗ trợ.
## 1. Nhận source và lập plan
- Tự xem footage theo timestamp, nghe/trích audio và transcribe tiếng Việt bằng công cụ sẵn có; đối chiếu transcript với hình. Không yêu cầu user gửi lại transcript nếu có thể tự lấy.
- Nếu transcript không lấy được hoặc không đáng tin sau khi đã thử, vẫn hoàn thành plan bằng hành động/hình ảnh có thật và brief đã xác minh. Đánh dấu lời tự viết là NEW VO; không gán thành thoại gốc, không bịa lời, timecode, trải nghiệm, cảm xúc hay sự kiện.
- Plan phải có timeline theo beat: timecode bản xuất; tên file + in/out nguồn; hình/hành động; mục đích kể chuyện; thoại/ý đã xác minh; KEEP/TRIM/REPAIR/NEW VO; nguồn voice; caption karaoke + từ nhấn; chuyển cảnh; VFX và target; SFX/nhạc + cue; tính khả thi. Phân biệt timecode nguồn và bản xuất.
- Ưu tiên thoại gốc/tiếng thật ở phần thân. Intro/outro dùng ElevenLabs v4, giọng Mẹ Mít Dứa, ID 5OgQc7THj9iM54NFMnR7, tiếng Việt. VO thân chỉ thêm/thay khi user duyệt và phải nêu rõ câu chữ, lý do, nguồn chứng minh.
- **Full Delivery khi user nói edit:** đây là lệnh hoàn thiện end-to-end, không phải dựng thử. Làm đủ timeline và mọi hạng mục đã chốt: picture edit, voice, karaoke caption, VFX/masking/tracking, SFX/music, color, mix, render, QA. Không bỏ beat/effect, dừng ở render đầu hay gửi draft thay final; preview chỉ dùng nội bộ để QA/sửa. Gặp lỗi thì debug hoặc thay phương án tương đương. Chỉ giao MP4 final sau khi xem/nghe toàn bộ và pass QA. Nếu blocker không thể khắc phục, nêu rõ blocker và phần thiếu; không gọi draft là hoàn thiện.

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
Không ép mọi kỹ thuật vào mọi cảnh. Baseline mỗi video: một hook treatment; rà action beat để chọn accent; thêm payoff accent nếu footage hỗ trợ. Không bỏ effect đã duyệt trong plan chỉ vì khó: nếu không khả thi, thay bằng cách đơn giản tương đương và ghi rõ trong QA.

## 4. Voice và sound design

Mix hierarchy: **Voice → Reality → SFX → Music**. Giữ thoại gốc và tiếng hiện trường có giá trị; không che tiếng mẹ, bé hoặc âm thanh chứng minh hành động.
- Music duck 6–10 dB khi có thoại; thấp hơn voice 12–18 dB.
- SFX accent có thể nổi 4–8 dB trên music bed tại cue, nhưng không lấn voice. Chọn sound, timing, layering và xử lý SFX chìm theo [SFX Guide](SFX_GUIDE.md).
- Mix target −16 đến −14 LUFS-I; true peak ≤ −1 dBTP. Nghe lại bằng loa điện thoại và headphone.
ElevenLabs v4: voice Mẹ Mít Dứa, ID 5OgQc7THj9iM54NFMnR7, tiếng Việt. Kiểm phát âm/ngữ điệu; nếu không truy cập đúng voice hoặc sai ngôn ngữ, báo rõ, không tự thay giọng.

## 5. Remotion, caption và màu
**Remotion + React là nơi dựng picture edit:** timeline, composition, caption, keyframe, mask, tracking, split-screen/PIP và motion graphics. FFmpeg/FFprobe dùng để inspect, extract audio, proxy/transcode, sync, mix, encode và xác minh. Không ghi đè source.
**Caption karaoke:** căn theo audio cuối cùng ở cấp từ; từ đang nói phải được highlight/wipe đúng nhịp. Chia cụm 2–5 từ, tối đa 2 dòng; không dùng caption tĩnh giả karaoke. Rà chính tả, ngắt nghỉ, nói nhanh và tránh chữ đi trước/trễ tiếng. Hook cũng sync theo từng từ. Animation vừa đủ: pop/scale 96→106→100%, highlight wipe 160–220ms; không animate mọi từ.
Dùng Be Vietnam Pro ExtraBold cho headline, Nunito Sans SemiBold cho body; kiểm dấu tiếng Việt, tương phản và safe zone. Không che mặt bé, tay, sản phẩm hoặc bằng chứng.
**Color correction trước grading:** cân white balance/tint; chỉnh exposure, highlights/shadows; match các shot cùng cảnh; sau đó grade bright, airy, warm-neutral, pastel. Da tự nhiên, thức ăn/sản phẩm đúng màu, whites sạch, contrast mềm. Gradient/vignette chỉ hỗ trợ nền/overlay, không làm tối footage. Palette Canva V5: cream/off-white, peach/coral, mint, sky blue; chữ navy đậm.
Mask/roto: kiểm edge, feather khoảng 8–16px ở comp 1080×1920, halo, occlusion và flicker. Tracking: kiểm đầu/giữa/cuối shot, sửa drift bằng keyframe/smoothing; không để callout trôi hoặc che mặt/tay/sản phẩm. Speed ramp chỉ dùng khi footage/FPS cho phép, không méo hành động.

## 6. Render, QA và bàn giao
Render MP4 thật từ Remotion; FFmpeg hỗ trợ mix/encode. Xem và nghe toàn bộ video sau render. QA bắt buộc:
- Story/nguồn: hook có payoff; chronology đúng; mọi claim, lời và overlay có căn cứ.
- Picture: effect đã duyệt xuất hiện trong final; mask edge sạch; tracking không drift; speed ramp tự nhiên; không che hành động.
- Caption: karaoke highlight đúng từ và đúng timing sau mix; chính tả chuẩn, đọc kịp, không che nội dung.
- Color: WB/exposure cân bằng, shot match, sáng tự nhiên; da và sản phẩm trung thực.
- Audio: voice rõ; tiếng thật có giá trị được giữ; SFX nổi nhưng không lấn; không clipping, true peak ≤ −1 dBTP.
- Safety: bảo vệ privacy và phẩm giá trẻ. Lỗi nghiêm trọng hoặc claim không nguồn phải HOLD và sửa, không dùng điểm số để bỏ qua.
Handoff gồm source map + script decisions + Remotion project + final MP4 + QA note. Preview chỉ để QA/sửa; bàn giao final sau khi pass. Chưa duyệt thì chưa phát hành. Tên file YYMMDD_slug_v01; giữ source nguyên bản. Repo lưu instruction, code/preset, manifest và tài nguyên được cấp phép; không commit footage/audio riêng tư, voice clone, API keys hoặc media chưa rõ quyền.
