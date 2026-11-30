# SFX Guide — @thunganday1

Dùng cùng README và Canva **Family Motion V5**, nhất là trang 7 (hook), 9–10 (VFX/motion), 11–12 (voice, sound, pipeline).

## Nguyên tắc
SFX phải làm rõ một hành động, nhấn một ý, tạo cảm xúc hoặc chốt punchline. Chọn đúng sound editor-style, ngắn, rõ transient, có thân âm và tail gọn. Chọn trong lúc mix; không dùng sound generic yếu chỉ để lấp chỗ trống. Nếu SFX chìm, kiểm tra asset, timing và nhạc nền trước khi tăng gain.

## Sound palette
- **Core editorial — ưu tiên:** Whoosh/Swoosh, Pop/Editing Pop/Bubble Pop, Riser, Impact/Cinematic Hit/Bass Drop, Sparkle/Chime, Page Turn, Tape Rip, Pen Writing, Camera Shutter.
- **UI / thao tác:** Mouse Click, Keyboard Typing, Notification Ding, iMessage Send, Correct Answer Ding, Wrong Answer Buzzer, Cash Register, Apple Pay.
- **Emotion / ambience:** Clock Ticking, Heartbeat, Rain Ambience, Glass Clink. Chỉ dùng khi mood/tình huống thật sự cần.
- **Comedy / meme — tiết chế:** Vine Boom, Bruh, Boo-womp, Dun Dun Duuun, Ba Dum Tss/Rimshot, Crickets, Sad Violin, Sheesh, Anime Wow, A Few Moments Later.
- **Hạn chế mặc định:** Fart, MLG Air Horn, Metal Pipe, GTA Wasted, Roblox Oof, FBI Open Up, Emotional Damage và meme mang sắc thái chế giễu. Không dùng tiếng meme để cười cợt lúc bé khóc, đau, sợ, gặp nguy hiểm hoặc mất riêng tư. Không biến video mẹ-bé thành meme compilation.

## Event → SFX → visual
| Tình huống | Sound ưu tiên | Visual đi cùng |
|---|---|---|
| Hook / câu nhấn | Short Impact + Whoosh hoặc Pop | Punch-in, kinetic caption, freeze/reveal |
| Text / keyword / sticker xuất hiện | Pop / Bubble Pop | Scale pop, underline hoặc callout |
| Chuyển động / chuyển cảnh | Whoosh / Swoosh | Text hoặc vật thể di chuyển đúng hướng |
| Reveal món ăn / sản phẩm / kết quả | Short Riser → Impact; Sparkle tùy chọn | Mask wipe, reveal, payoff scale |
| Freeze frame | Camera Shutter + hit nhẹ nếu cần | Freeze 6–10 frames, label |
| Checklist / công thức / note | Pen Writing / Page Turn / Typing | Text theo từng cụm |
| Punchline / fail nhẹ | Rimshot / Bruh / Boo-womp / Crickets | Freeze hoặc reaction thật; không chế giễu trẻ |
| Countdown / chờ kết quả | Clock Ticking / Heartbeat / Dun Dun | Timer hoặc giữ shot có suspense thật |
| Giá / đơn hàng / thanh toán | Cash Register / Apple Pay / Ding | Giá, cart hoặc thao tác đúng footage |

## Timing và layering
- Whoosh: vào trước chuyển động 2–4 frames.
- Pop/click: đúng frame text/icon/đối tượng xuất hiện.
- Impact: đúng frame chạm, reveal hoặc từ khóa được chốt.
- Riser: build khoảng 0.3–1.0s trước reveal, tùy nhịp.
- Rimshot: sau punchline 1–3 frames.
- Typing: theo từng burst/cụm chữ, không gõ từng ký tự nếu gây rối.
- Mỗi event thường chỉ **1 SFX chính + tối đa 1 lớp phụ**. Không chồng nhiều boom/hit; không lặp một meme sound liên tục.
- SFX phải khớp visual event. Không có lý do hình/tiếng thì bỏ.

## Mix và xử lý SFX bị chìm
- Hierarchy: **Voice → Reality → SFX → Music**.
- Music thấp hơn voice 12–18 dB; duck 6–10 dB khi có thoại.
- Accent SFX có thể nổi 4–8 dB trên music bed tại cue, nhưng không được lấn thoại hoặc tiếng thật quan trọng. Có thể tạo micro-pause hoặc hạ nhạc cục bộ trước hit.
- Mix target −16 đến −14 LUFS-I; true peak ≤ −1 dBTP.
- Nếu SFX vẫn chìm: (1) thay bằng sample/editor sound đúng loại, (2) căn lại cue vào đúng frame, (3) bỏ lớp nhạc/foley đang che hoặc duck nhạc cục bộ, (4) EQ/gain riêng vừa đủ. Không tăng volume toàn bộ SFX và không làm master clipping.
- SFX phải rõ nhưng không chói, không gây giật mình và không làm mất tiếng mẹ/bé.

## Tạo sound bằng ElevenLabs
Ưu tiên Sound Effects v3 khi connector/API hỗ trợ trực tiếp. Kiểm tra model ID qua provider, nếu interface hiện tại chỉ hỗ trợ v2 thì dùng v2 và ghi rõ model thực tế. Tạo từng one-shot riêng; prompt mô tả sound type, chất âm, attack/tail, độ dài và yêu cầu dry/isolated/no music/no voice. Tạo vài biến thể, nghe và chọn bản sạch, punchy, đúng ngữ cảnh. Dùng riser/ambience dài hơn khi cần; đừng generate một prompt dài chứa nhiều hiệu ứng rồi dùng nguyên khối.

Prompt mẫu:
- Pop: `Clean short editor pop, bright sharp transient, tight 250ms tail, dry isolated sound, no music, no voice.`
- Whoosh: `Fast airy stereo whoosh for a short text slide, clean transient, short tail, no music, no voice.`
- Impact: `Short punchy cinematic impact, solid low-end body with crisp attack, controlled tail, no clipping, isolated.`
- Sparkle: `Tiny bright glassy sparkle chime, delicate high end, short clean decay, no music.`
- Comedy: `Short soft comedic trombone boo-womp, clean isolated one-shot, no background music.`

## Bản quyền và tiêu chuẩn khi dựng
Chỉ dùng SFX từ nhà cung cấp được cấp phép hoặc từ ElevenLabs; không rip meme/audio từ video người khác. Sound viral không đồng nghĩa được miễn bản quyền. Với nội dung quảng bá/TikTok Shop, ưu tiên nhạc TikTok Commercial Music Library hoặc nguồn có quyền thương mại; kiểm tra license SFX riêng.

Trong lúc dựng: cue đúng frame; sound đúng loại; không lặp vô cớ; visual đi cùng; SFX nổi trên nhạc; voice/reality vẫn rõ; không clipping; không có meme gây tổn thương/phơi bày trẻ; nguồn/license đã rõ.

## Tài liệu tham khảo
- [ElevenLabs — Sound Effects](https://elevenlabs.io/docs/overview/capabilities/sound-effects)
- [ElevenLabs — Sound Effects Playground](https://elevenlabs.io/docs/eleven-creative/playground/sound-effects)
- [Adobe — Essential Sound](https://helpx.adobe.com/premiere/desktop/add-audio-effects/adjust-volume-and-levels/audio-editing-with-essential-sound-panel.html)
- [Adobe — Automatic Ducking](https://helpx.adobe.com/premiere/desktop/add-audio-effects/adjust-volume-and-levels/automatically-duck-audio.html)
- [TikTok — Commercial Music Library](https://ads.tiktok.com/resources/help/article/commercial-music-library?lang=en)

## Cloud runtime V6
Ưu tiên ElevenLabs SFX và thư viện được cấp phép như Pixabay cho SFX biên tập. Dùng resources/providers.json. Không dùng SFX hoặc script tạo SFX từ GitHub/repository, kể cả scripts/generate_sfx.py. Khi không lấy được nguồn được phép, tiếp tục các phần dựng khác và báo rõ hạng mục SFX còn thiếu. Search/cache only with verified item and API rights, record cue offset and actual asset metadata. No private footage or voice files committed; never silently replace required voice. Audition suitable licensed SFX when selecting new assets; do not claim a professional asset library has been downloaded.

V6.1: không có bước nghe lại toàn bộ hoặc QA âm thanh sau render mặc định; giữ các tiêu chuẩn mix ngay trong lúc dựng.

## Hook V6.2 — dynamic contrast
First seconds: one licensed impact on frame 0 or exact action/keyword cue, optional riser before payoff, local music duck. Boost opening voice +1–2 dB vs body only with headroom, hit +4–8 dB vs music not voice, limiter/normalization in mix. No blanket volume boost, strobe or startling sounds. Outro soft chime and music resolve. See docs/HOOK_OUTRO.md. No post-render QA.

## Nguồn ưu tiên và kiểm tra đường tải
- Ưu tiên ElevenLabs Sound Effects hoặc SFX từ Pixabay có trang và license cụ thể. Tìm whoosh, pop, impact, chime theo cảnh và nghe chọn asset trước khi dùng. Chọn theo chất âm và quyền sử dụng từng item.
- Pixabay Content License cho phép sử dụng, chỉnh sửa trong tác phẩm theo điều khoản, không phân phối lại file gốc độc lập. Lưu source URL, tác giả, ngày lấy, giấy phép, thời lượng và cue trong manifest nội bộ. Xem https://pixabay.com/service/license-summary/.
- 2026-11-30 đã thử ElevenLabs `eleven_text_to_sound_v2`, tạo một whoosh, tải MP3 và FFprobe nhận audio. Danh sách model báo có v3 nhưng schema generate hiện chỉ cho phép chọn v2, nên chưa xác nhận gọi được v3 qua giao diện này. Pixabay đã tải thử asset Whoosh Transition của SoundReality https://pixabay.com/sound-effects/film-special-effects-whoosh-transition-208040/ và FFprobe nhận MP3. Kết quả là tại thời điểm thử, không bảo đảm truy cập ở phiên khác.
- Tải lại khi lỗi mạng tạm thời theo CLOUD_RUNBOOK, không vượt giới hạn truy cập. Ghi rõ nguồn thực dùng và báo blocker nếu không lấy được SFX mong muốn. Không coi file tồn tại là bằng chứng chất âm phù hợp.

## Chọn sound nổi tiếng và signature
- Chọn theo hành động, cảm xúc và nhịp câu chuyện. Với mỗi cue, xác định loại sound, thời lượng, chất âm, độ mạnh và vị trí transient. Tra bằng tên phổ biến lẫn mô tả âm thanh, ví dụ “vine boom impact”, “record scratch”, “comedic rimshot”, “camera shutter”, “bubble pop”, “sparkle chime”, “fast whoosh”, “suspense riser” hoặc “comedy fail trombone”. Tên là từ khóa tìm kiếm, không khẳng định mọi bản mang tên đó là bản gốc hoặc được cấp phép.
- Tìm trước trong Pixabay, Mixkit, Freesound hoặc thư viện có quyền sử dụng phù hợp, hoặc tạo sound bằng ElevenLabs. Với sound đặc trưng của thương hiệu/tác phẩm, chỉ sử dụng bản cụ thể khi xác minh quyền cho nền tảng và mục đích, gồm thương mại nếu là quảng cáo. Khi không xác minh được, chọn âm tương tự theo mô tả đặc tính hoặc tạo sound mới, không khẳng định đó là bản gốc.
- Kiểm trang asset và điều khoản thực tế, quyền sử dụng thương mại, attribution và hạn chế phân phối. Lưu URL trang asset, tên, tác giả, license, ngày lấy, duration và cue offset trong manifest nội bộ. Với ElevenLabs lưu model, prompt, generation ID và quyền của gói đang dùng. Chỉ gọi “bản gốc” hoặc tên chính thức khi đã xác minh được nguồn.
- Khi công cụ nghe có sẵn, nghe và so sánh ngắn các ứng viên cho từng cue, chọn transient rõ, đuôi gọn và phù hợp footage. Khi không nghe được, nêu hạn chế, không khẳng định đã nghe hoặc sound giống bản nổi tiếng. Phối cue theo timeline, không che thoại; tôn trọng trẻ và tránh làm tiếng meme thành công cụ chế giễu.
- Không dùng SFX từ repo GitHub hay script tạo SFX trong repo làm nguồn cho video. Nếu provider gặp lỗi, thử lại trong phạm vi quyền và tìm nhà cung cấp khác phù hợp. Ghi rõ thiếu SFX nếu chưa có nguồn hợp lệ.
