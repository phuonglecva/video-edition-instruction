# Hướng dẫn dựng TikTok @thunganday1

Trước mỗi video, đọc README mới nhất trên nhánh mặc định và mở **Family Motion V5 — Bright Action Playbook** trên Canva: https://www.canva.com/d/whofJbatnVr0olK (design ID DAHcNZKJ4X4). Đọc đúng trang liên quan footage. Khi tiếp tục job cũ, kiểm tra thay đổi của cả GitHub và Canva. GitHub quản lý source, transcript, script, voice, edit, render, QA; Canva quản lý audience, concept, hook/payoff/CTA, visual identity, caption, motion, VFX/SFX và release gate. Không đọc được nguồn nào thì báo rõ và dừng trước khi chốt plan/render.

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

Mix hierarchy: **Voice → Reality (tiếng mẹ/bé và foley thật) → SFX → Music**. Giữ thoại gốc và tiếng hiện trường có giá trị; không để nhạc/SFX che tiếng bé, tiếng mẹ hoặc âm thanh chứng minh hành động.

### SFX selection — chọn đúng sound, không chọn đại
Mặc định ưu tiên sound ngắn, rõ transient, có thân âm và tail gọn; nghe thử trong ngữ cảnh video trước khi dùng. Nếu SFX bị chìm, trước tiên thay asset yếu/không đúng loại hoặc hạ nhạc cục bộ — không chỉ tăng volume toàn track.

- **Core editor sounds (ưu tiên):** whoosh/swoosh, short impact/hit, pop/editing pop/bubble pop, riser, sparkle/chime, page turn, tape rip, pen writing, camera shutter.
- **UI / action:** mouse click, keyboard typing, notification ding, iMessage send, correct-answer ding, wrong-answer buzzer, cash register, Apple Pay.
- **Emotion / ambience:** clock ticking, heartbeat, rain ambience, glass clink; chỉ dùng khi câu chuyện thực sự cần mood đó.
- **Comedy / meme:** Vine Boom, Bruh, Boo-womp, Dun Dun Duuun, Ba Dum Tss/Rimshot, Crickets, Sad Violin, Sheesh, Anime Wow, A Few Moments Later. Dùng tiết chế, không biến video mẹ-bé thành meme compilation.
- **Hạn chế/không dùng mặc định:** fart, air horn, metal pipe, GTA Wasted, Roblox Oof, FBI Open Up, Emotional Damage và meme có sắc thái chế giễu. Tuyệt đối không dùng meme để chọc cười từ lúc bé khóc, đau, sợ, gặp nguy hiểm hoặc mất riêng tư.

### Event → sound → visual cue
- Text / keyword / sticker bật lên: **Pop/Bubble Pop** đúng frame xuất hiện; thêm whoosh nhỏ nếu có chuyển động.
- Camera, vật thể hoặc text lướt/chuyển cảnh: **Whoosh/Swoosh** theo hướng chuyển động.
- Reveal món ăn, sản phẩm, kết quả: **Riser → short Impact**, sparkle chỉ là điểm xuyết sau reveal.
- Freeze-frame / ảnh chụp: **Camera Shutter** đúng frame freeze.
- Punchline: **Rimshot** sau câu 1–3 frame; Bruh/Boo-womp/Crickets chỉ khi reaction thật sự phù hợp.
- Checklist / công thức / note: **Pen Writing, Page Turn, Typing** theo từng cụm nội dung.
- Countdown / chờ kết quả: **Clock Ticking / Heartbeat / Dun Dun**; chỉ tạo suspense nếu footage có tình huống chờ thật.
- Giá / đơn hàng / thanh toán: **Cash Register / Apple Pay / Ding** đúng lúc thông tin hoặc thao tác xuất hiện.

### Timing, layering và mix
- Whoosh: bắt đầu trước chuyển động 2–4 frame; pop/click: đúng frame visual xuất hiện; impact: đúng frame chạm/reveal; riser: build khoảng 0.3–1.0s trước reveal tùy nhịp; rimshot: sau punchline 1–3 frame.
- Một event thường chỉ cần **1 SFX chính + tối đa 1 lớp phụ**. Không xếp nhiều boom/hit liên tiếp; không lặp cùng một meme sound quá thường xuyên.
- SFX phải gắn với visual/action cụ thể. Pop đi với graphic pop; whoosh đi với chuyển động; shutter đi với freeze; riser đi với buildup. Không có lý do hình/tiếng thì bỏ.
- Voice luôn rõ nhất. Music thấp hơn voice 12–18 dB và duck 6–10 dB khi có thoại. SFX accent có thể nổi khoảng 4–8 dB trên music bed tại cue, nhưng không được vượt/che câu nói hoặc tiếng thật quan trọng. Chừa micro-pause hoặc hạ nhạc cục bộ để hit nghe rõ.
- Target mix tham khảo −16 đến −14 LUFS-I, true peak ≤ −1 dBTP. Kiểm tra trên loa điện thoại và headphone; không clipping, không gây giật mình bằng âm lượng đột ngột.

### Nguồn và tạo SFX
- Ưu tiên thư viện SFX có license rõ ràng hoặc âm thanh tự tạo. Không rip meme/audio từ video người khác; sound viral không đồng nghĩa với sound miễn phí bản quyền. Ghi nguồn/license cho asset tải ngoài.
- Khi dùng ElevenLabs, chọn **Sound Effects v3**; tạo từng one-shot riêng, mô tả sound type + chất âm + attack/tail + thời lượng, yêu cầu isolated/dry/no music/no voice. Tạo vài biến thể, nghe và chọn bản có transient rõ, không rè/chói, tail gọn. Dùng riser/ambience dài hơn khi cần; không generate một prompt dài chứa nhiều hiệu ứng rồi dùng nguyên khối.
- Prompt mẫu: `Clean short editor pop, bright sharp transient, tight 250ms tail, dry isolated sound, no music, no voice.`
- Với nội dung quảng bá/TikTok Shop, dùng nhạc từ TikTok Commercial Music Library hoặc nguồn đã được cấp quyền; kiểm tra license SFX riêng, không mặc định nhạc được cấp quyền đồng nghĩa SFX cũng được cấp quyền.

Voice: thân video ưu tiên thoại gốc. Intro/outro dùng ElevenLabs v4, voice Mẹ Mít Dứa, ID 5OgQc7THj9iM54NFMnR7, tiếng Việt. Nghe kiểm phát âm, ngữ điệu, nối câu. Nếu không truy cập đúng voice hoặc kết quả sai ngôn ngữ, báo rõ; không thay giọng và không giả vờ thành công.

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
Handoff gồm source map + script decisions + Remotion project + final MP4 + QA note. Preview chỉ để QA/sửa; bàn giao final sau khi pass. Chưa duyệt thì chưa phát hành. Tên file YYMMDD_slug_v01; giữ source nguyên bản. Repo chỉ lưu instruction, không commit footage/audio riêng tư hoặc API keys.
