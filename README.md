# Hướng dẫn dựng TikTok @thunganday1

Trước mỗi video, đọc README trên nhánh mặc định và mở **Family Motion V5 — Bright Action Playbook** trên Canva: https://www.canva.com/d/whofJbatnVr0olK (design ID `DAHcNZKJ4X4`). Đọc trang phù hợp với footage. Khi tiếp tục job cũ, kiểm tra thay đổi của cả hai nguồn. GitHub quy định xử lý footage, transcript, script, voice, dựng, render, QA; Canva quy định audience, concept, hook/payoff/CTA, visual identity, typography, palette, caption, motion, VFX/SFX và release gate. Nếu không đọc được nguồn nào, báo rõ và dừng trước khi chốt plan/render.

## Khi nhận yêu cầu lên plan và khi được yêu cầu edit
- **Plan phải tự hoàn thiện:** xem footage theo timestamp, nghe/chép lời và lập timeline chi tiết dựa trên bằng chứng trước khi trình. Không dừng ở khung plan chung, không yêu cầu user tự cung cấp transcript nếu có thể tự trích. Nếu audio/source không truy cập được hoặc nhận dạng chưa tin cậy, nêu cụ thể phần thiếu; không bịa thoại hay timecode, không chốt kịch bản dựa trên phỏng đoán.
- **Bảng timeline theo từng beat:** mốc in–out của video xuất; tên file + in–out nguồn; hình/hành động và mục đích kể chuyện; lời chính xác hoặc ý được kiểm chứng; KEEP/TRIM/REPAIR/NEW VO; nguồn giọng (thoại gốc / ElevenLabs / âm thanh hiện trường), chỉ rõ đoạn nào và lý do; caption karaoke + từ nhấn; chuyển cảnh; VFX/masking/tracking và đối tượng bám; SFX/nhạc với cue đúng hành động; ghi chú tính khả thi. Phân biệt mốc nguồn với mốc bản dựng. Hook, body, payoff và CTA cần mạch logic; hook phải có payoff. Thời lượng là ước tính tới khi dựng và sync xong.
- **Quyết định voice:** ưu tiên giọng gốc và tiếng thật ở phần thân; intro/outro dùng ElevenLabs v4, giọng Mẹ Mít Dứa theo mục Voice & sound. Nếu dự kiến thay/thêm VO ở thân, ghi rõ nguyên văn, lý do, nguồn chứng minh và nhịp đọc trong plan; chỉ áp dụng sau khi plan/phần VO thân được duyệt. Không viết lời mới thành lời gốc hoặc khẳng định trải nghiệm chưa được chứng minh.
- **Khi user yêu cầu edit:** tự triển khai trọn vẹn theo brief và plan đã duyệt: dựng, voice, caption, VFX/SFX, màu, mix và QA; xuất MP4 hoàn thiện để user xem. Không chủ động dừng ở bản nháp/preview thiếu hạng mục. Nếu có blocker hoặc hạng mục không thể làm, cố khắc phục; nếu vẫn không xong, nêu chính xác phần thiếu và không gọi bản đó là hoàn thiện. User duyệt trước khi phát hành công khai.

## Source truth & inspect
Footage là sự thật gốc. Không bịa lời, hành động, cảm xúc, công dụng, chronology hay nhân-quả. Bảo vệ riêng tư và phẩm giá trẻ. Trích/nghe audio từng source, transcribe tiếng Việt có timecode, xem hình cùng mốc, tách thoại/tiếng bé/ambience/nhạc. Ghi moment log và bằng chứng. **Action opportunity pass bắt buộc:** rà từng hành động (đặt, nhấc, mở, rót, múc, chỉ, chạm, xoay, đưa, reaction, reveal); ghi in/out, target, hướng chuyển động, frame đẹp, cơ hội mask/track/speed ramp/freeze/punch-in và SFX đồng bộ.

## Story & script
Một video một trục. Chọn format moment-led, explain-led, review, tutorial hoặc vlog. Spine: **Hook → Context → Action/Proof → Payoff → CTA nếu hợp**. Mỗi beat phải thêm thông tin/góc nhìn/cảm xúc. Hook có bằng chứng và được body trả lời. Hook 0–2s nên có pattern interrupt phù hợp (cold open, punch-in, freeze, mask reveal, kinetic caption, split-screen) + một SFX hit rõ; không ngụy tạo hành động.
Mỗi câu final truy được về transcript/timecode hoặc brief. Đánh dấu KEEP (giữ), TRIM (bỏ vấp/lặp không đổi nghĩa), REPAIR (sửa câu cụt, giữ giọng và mức chắc chắn), NEW VO (cầu nối/fact đã xác minh, đánh dấu riêng). Không biến lời người bán thành trải nghiệm đã kiểm chứng. Khóa script + source map trước picture edit. Plan phải có file/in-out/hình/thoại-caption/mục đích/VFX-SFX/khả thi.

## Voice & sound
Giữ thoại gốc và tiếng hiện trường làm trục. Intro/outro dùng ElevenLabs v4, voice **Mẹ Mít Dứa**, ID `5OgQc7THj9iM54NFMnR7`, tiếng Việt. Tạo riêng hai đoạn, nghe kiểm phát âm/ngữ điệu/nối. VO thân chỉ thêm khi được duyệt. Không truy cập đúng voice hoặc tiếng Việt lỗi thì báo rõ, không thay giọng và không giả vờ thành công.
Mix hierarchy: **Voice → Reality → SFX → Music**. SFX không mix dè dặt: impact/whoosh/pop/tick transient nổi khoảng 4–8 dB so với music bed tại cue (mức tương đối); music duck 6–10 dB khi thoại, thường thấp hơn voice 12–18 dB. Tạo khoảng trống quanh impact, tránh chồng hit. Không che tiếng bé/tiếng hiện trường có giá trị. Target tham khảo −16 đến −14 LUFS-I, true peak ≤ −1 dBTP; nghe bằng loa điện thoại/headphone, giảm gain nếu harsh/clipping/mệt tai.

## Picture edit — Remotion first
Remotion + React cho composition, timeline, captions, keyframes, motion, mask, tracking, split-screen/PIP, VFX. FFmpeg/FFprobe cho inspect, extract/proxy/transcode, sync, mix/encode và xác minh. Không ghi đè source.
**Action-to-effect matrix:** đặt/nhấc/mở → tracked outline/label, mask reveal theo hướng tay, scale hit; rót/múc/khuấy → speed ramp 100→70–80→100% nếu fps cho phép, SFX đúng điểm tiếp xúc; chỉ/trỏ → object/planar tracking cho arrow/circle/label; thao tác nhỏ/đồ ăn/sản phẩm → punch-in 1.10–1.18×, detail crop/highlight; reaction → giữ reaction thật, freeze 6–10 frames/micro slow-mo + punchline/SFX phù hợp, không chế giễu trẻ; before/after/hai thao tác → split-screen đồng bộ + mask wipe; foreground pass → roto/mask/pop-out khi edge đủ rõ.
Mỗi video có ít nhất một hook treatment; audit action beat để chọn accent; payoff treatment nếu source hỗ trợ. Không ép mọi hiệu ứng vào mọi cảnh, nhưng **không lược bỏ effect đã ghi trong plan chỉ vì khó triển khai**. Nếu không khả thi, thay phương án tương đương và ghi lý do trong QA.

### Masking & tracking
Mask/roto: kiểm tra hair/hand edges, motion blur, feather tham khảo 8–16px ở comp 1080×1920, halo/spill, occlusion, temporal flicker. Tracking: kiểm tra đầu/giữa/cuối shot và lúc target bị che; sửa drift bằng keyframes/smoothing; callout bám anchor. Giữ contact shadow/scale/perspective; không để sticker/arrow trôi hoặc che mặt/tay/sản phẩm. Không mask làm mất vật thể, đổi thứ tự hoặc sai không gian.

## Caption & motion
**Caption karaoke bắt buộc cho thoại/VO:** chép và rà đúng tiếng Việt; căn thời gian ở cấp từ theo âm thanh cuối cùng (word-level alignment), đồng bộ từng từ đang được nói bằng đổi màu/highlight hoặc wipe chạy liên tục. Chia dòng/cụm 2–5 từ, tối đa 2 dòng; các từ còn lại vẫn dễ đọc, từ khóa có thể nhấn thêm. Không dùng caption cả cụm tĩnh giả karaoke; xử lý ngắt nghỉ, nói nhanh và cắt dựng để chữ không đi trước hoặc trễ tiếng. Hook cũng đồng bộ từng từ; pop/scale 96→106→100%, highlight wipe 160–220ms, underline hoặc pill reveal chỉ bổ trợ karaoke, chọn vừa đủ. Callout có entrance ngắn và tracking khi chỉ vật. Entrance 180–260ms, exit 120–180ms, easing mềm; tránh bounce quá tay/preset lặp. Dùng font thật theo Canva V5, kiểm dấu tiếng Việt, contrast, safe zone; không che mặt bé, tay, sản phẩm hoặc bằng chứng.

## Color — correction before grade
Không bỏ color correction hoặc áp filter tối đồng loạt.
1. Balance WB/tint bằng vùng trung tính, bỏ ám màu không chủ đích.
2. Exposure: highlights/shadows/whites/blacks; không crush shadow/cháy da.
3. Shot match exposure, WB, contrast, saturation giữa các clip cùng cảnh.
4. Grade bright, airy, warm-neutral, pastel; da tự nhiên, màu thức ăn/sản phẩm trung thực, whites sạch, contrast mềm, saturation kiểm soát.
5. Gradient/vignette/soft color wash chỉ hỗ trợ background/overlay/caption plate; không đổi màu da/sản phẩm hay làm footage tối.
6. QC frame liền kề và trên điện thoại; kiểm banding, clipping, noise, skin hue.
Palette Canva V5: cream/off-white, peach/coral, mint, sky blue; chữ navy đậm. Không dùng nền tối làm default.

## Render & release
Render MP4 thực từ Remotion; FFmpeg hỗ trợ audio/encode. Xem/nghe toàn bộ. QA: mọi effect plan có trong render; mask edge sạch; tracking không drift; speed ramp không méo; caption karaoke highlight từng từ khớp lời sau mix, đúng chính tả và đọc kịp; WB/exposure cân bằng, shot match; grade sáng, da/sản phẩm trung thực; SFX nổi nhưng không lấn voice/reality; không clipping, true peak ≤ −1 dBTP; privacy/phẩm giá trẻ được bảo vệ. Hard HOLD thắng điểm số. Claim không nguồn, sai sự thật, rủi ro trẻ em/riêng tư hoặc lỗi audio/visual nghiêm trọng phải sửa. Plan có VFX mà output không có thì không pass.
Handoff: transcript + moment/source map + action-effect map + script decisions + Remotion project + preview/final MP4 + QA. Feedback theo timestamp; script lock → preview → revise → final. Chưa duyệt chưa phát hành. Tên `YYMMDD_slug_v01`; giữ source. Repo chỉ lưu instruction, không commit footage/audio riêng tư/API keys.
