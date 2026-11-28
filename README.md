# Hướng dẫn dựng TikTok @thunganday1

Trước mỗi video, đọc README này trên nhánh mặc định và mở **Family Motion V4 — Lean Creative Playbook** trên Canva: [Mở thiết kế](https://www.canva.com/d/oQPee9UMebrAQOD) (design ID `DAHcNZKJ4X4`). Đọc bản đang lưu, nhất là trang phù hợp với footage. Ghi commit GitHub và thời điểm cập nhật Canva vào ghi chú job. Khi tiếp tục job cũ, kiểm tra thay đổi của cả hai nguồn trước khi dùng lại plan.

## Hai nguồn, một quy trình

- **GitHub** quy định cách xử lý footage, transcript, script, voice, dựng, render và QA.
- **Canva** quy định khán giả, concept, giọng kể, hook/payoff/CTA, visual identity, typography, palette, caption, motion, VFX/SFX và release gate. Lấy token và nguyên tắc từ thiết kế hiện hành, không tự tạo thêm một design system song song.
- Brief mới nhất của video quyết định nội dung cụ thể. Footage là sự thật gốc: không bịa lời, hành động, cảm xúc, công dụng, chronology hoặc quan hệ nhân-quả. Bảo vệ riêng tư và phẩm giá trẻ.
- Nếu một nguồn không đọc được, thử lại bằng link/ID; báo chính xác nguồn bị chặn và dừng trước khi chốt plan hoặc render.

## 1. Inspect — nghe và xem trước khi viết

Tự trích và nghe audio từng source; transcribe tiếng Việt có timecode, kiểm tra lại câu khó nghe/tên riêng. Xem hình tại cùng mốc. Tách lời mẹ, tiếng bé, ambience, nhạc. Ghi moment log: hành động, reaction, chi tiết, câu nói đáng giữ, bằng chứng hình và rủi ro. Không tự diễn giải nội tâm trẻ.

## 2. Story — một video, một trục

Viết một câu về điều người xem sẽ hiểu/nhận được. Chọn format theo footage: moment-led, explain-led, review, tutorial hoặc vlog. Dùng spine linh hoạt: **Hook → Context → Action/Proof → Payoff → CTA (nếu hợp)**. Mỗi beat phải thêm thông tin, góc nhìn hoặc cảm xúc. Thiếu lõi thì rút ngắn hoặc hỏi thêm source, không padding.

Hook phải có bằng chứng hình/tiếng và được phần thân trả lời. Không dùng câu hỏi giật gân nếu video không trả lời được. Chọn payoff đúng intent của creator; CTA lịch sự, tự nhiên, không ép tương tác.

## 3. Script — can thiệp tối thiểu

Mỗi câu final phải truy được về transcript/timecode hoặc brief đã duyệt. Đánh dấu:
- **KEEP:** câu có ý, đúng giọng, đúng sắc thái.
- **TRIM:** vấp, filler, dead air, ý lặp; bỏ nhưng không đổi nghĩa.
- **REPAIR:** chỉ sửa câu cụt/khó hiểu, giữ đại từ, chủ-vị và mức độ chắc chắn.
- **NEW VO:** chỉ thêm khi thiếu cầu nối hoặc cần làm rõ fact đã xác minh; đánh dấu riêng, không giả lời gốc.

Không đảo chronology/nhân-quả hoặc biến lời người bán thành trải nghiệm đã kiểm chứng. Khóa script và source map trước picture edit. Khi user yêu cầu plan, đưa timeline có file + in/out + hình + thoại/caption + mục đích để duyệt.

## 4. Voice & audio

Giữ thoại gốc và tiếng hiện trường làm trục phần thân. Intro/outro dùng ElevenLabs v4, voice **Mẹ Mít Dứa**, ID `5OgQc7THj9iM54NFMnR7`, tiếng Việt. Tạo riêng hai đoạn từ lời đã khóa; nghe thử phát âm, tên riêng, ngữ điệu và điểm nối. Chỉ tạo thêm VO thân bài cho đoạn cụ thể đã duyệt.

Nếu không truy cập được đúng voice/model hoặc tiếng Việt lỗi, báo rõ; không thay bằng giọng khác và không tuyên bố đã tạo thành công. Giữ preview bằng tiếng gốc nếu phù hợp. Mix theo Canva: ưu tiên Voice → Reality → Music → SFX; cue đúng hành động/nhịp tiết lộ, tránh chồng hiệu ứng.

## 5. Picture edit & design

Dựng rough cut chỉ với hình/tiếng trước; kiểm tra story và payoff rồi mới thêm design. Dùng **Remotion + React** cho composition, timeline, caption, motion, VFX, split-screen/PIP. Dùng **FFmpeg/FFprobe** để inspect, extract/proxy/transcode, mix/encode và xác minh output. Không ghi đè source.

Lấy font, màu, safe zone, component và motion token từ Canva V4. Nạp font thật vào renderer, kiểm dấu tiếng Việt. Caption theo cụm lời; mỗi beat chỉ nhấn một cụm chính. Callout phải chỉ đúng vật. B-roll phải cùng sự kiện hoặc ghi rõ là minh họa. Chỉ dùng VFX khi giúp thấy rõ chi tiết, so sánh hoặc quan hệ hành động. Hard cut mặc định; không animate mọi từ, không thêm SFX/meme chỉ để lấp chỗ trống.

## 6. Render & release

Render MP4 thực từ Remotion; dùng FFmpeg cho audio/encode khi cần. Xem và nghe toàn bộ output. Đối chiếu từng hook/claim với source, kiểm chronology, payoff, voice, caption/sync, safe zone, skin/WB, crop/mask, motion đầu-giữa-cuối, clipping và frame lỗi. Áp dụng release gate của Canva V4: **hard HOLD luôn thắng điểm số**. Claim không nguồn, sai sự thật, rủi ro riêng tư/trẻ em hoặc lỗi audio/visual nghiêm trọng phải sửa trước khi giao.

Ghi rõ file final, thông số export, QA và giới hạn còn lại. Nếu chỉ là preview, ghi rõ phần chưa hoàn thiện; không gọi preview là final.

## 7. Handoff & versioning

Handoff gồm transcript + moment/source map + script decisions + Remotion project + preview/final MP4 + QA report. Feedback theo timestamp; script lock → preview → revise → final. Chưa duyệt thì chưa phát hành. Đặt tên `YYMMDD_slug_v01`; giữ source nguyên bản.

Repo chỉ lưu instruction. Không commit footage gia đình, audio riêng tư, API keys hoặc dữ liệu từng job.
