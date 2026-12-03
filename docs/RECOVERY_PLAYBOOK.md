# Recovery playbook — tự khắc phục, tiếp tục job đã duyệt

Cập nhật 2026-12-03, từ lỗi thực tế khi dựng Mifan K3 v02 → v03. Đọc cùng README và CLOUD_RUNBOOK. Đây là hướng dẫn vận hành/kỹ thuật; không thêm bước QA riêng hoặc bảo đảm mọi môi trường đều khôi phục được.

## 1. Quyền chủ động và khi nào cần hỏi

- Khi user đã nói EDIT/OK/dựng hoặc duyệt sửa: tiếp tục toàn bộ công việc đã được duyệt. Tự tìm công cụ tương đương được phép, cài dependency trong project riêng, sửa cấu hình, nhận lại asset, khôi phục checkpoint và render. Không hỏi lại cùng quyền, cùng plan, cùng source chỉ vì đổi phiên/tool.
- Không yêu cầu tải lại footage/voice hoặc chép transcript khi chúng còn có thể đọc hợp lệ từ file hiện có, nguồn đã cấp quyền hoặc checkpoint. Đọc đúng job/version trước khi dùng.
- Chỉ hỏi khi thiếu quyết định làm thay đổi nội dung/phạm vi hoặc cần quyền/chi phí mới chưa được duyệt. Không coi mọi retry, repair hay khôi phục kỹ thuật là cần xin phép lại.
- Không vượt mạng, quyền, quota, từ chối của hệ thống hoặc riêng tư để làm việc. Tác vụ gửi tin/xuất bản vẫn cần đúng quyền.
- Tiếp tục các phần độc lập khi một thành phần lỗi. Chỉ báo blocker sau khi đã thử các đường hợp lệ phù hợp; ghi rõ lỗi, phần bị chặn, công việc đã giữ và điều kiện tiếp tục. Không hỏi “có làm tiếp không?” cho phần đã được duyệt.
- Không hứa chạy nền hoặc tự thức dậy khi không có cơ chế đó; không gọi bản thiếu là hoàn thiện. User không cần duyệt lại job chỉ vì môi trường hồi phục.

## 2. Công cụ/môi trường bị mất

| Triệu chứng | Cách xử lý chủ động | Giới hạn cần nói thật |
|---|---|---|
| Tool đổi tên/mất namespace | Khám phá lại tool hiện có và schema; tìm chức năng tương đương trong connector đã cấp quyền; dùng skill hiện tại và fallback được phép | Không gọi tên cũ như thể còn tồn tại, không đoán API/session hay vượt quyền |
| Connector lỗi tạm thời | Phân loại timeout/401/403/quota; retry hợp lý hoặc làm mới URL theo provider; thử route đã được phép | Không vòng qua auto-review từ chối; reconnect/quyền mới chỉ hỏi khi thật sự cần |
| Executor starting | Chờ đúng environment ID theo hướng dẫn nền tảng; khi ready, kiểm lại file/runtime và tiếp tục job | Không kết luận hỏng chỉ vì khởi động chậm |
| Executor unavailable | Khám phá các đường còn dùng được; tiếp tục phần độc lập nếu được; giữ/khôi phục checkpoint khi có route hợp lệ | Agent không tự tạo hay hồi sinh executor nếu nền tảng không có chức năng đó. Không cam kết render đang chạy |
| Scratch/file/dependency biến mất | Đọc lại source registry, Library/file đã cấp quyền và project zip; khôi phục đúng version, transcript, asset, timeline và lockfile | Không tự coi artifact phiên cũ vẫn ở đĩa; không đòi upload lại trước khi kiểm nguồn còn truy cập được |

Nếu công cụ điều phối cũng không hoạt động do không còn executor, báo đúng giới hạn đó. Không tuyên bố đã thử connector khi thực tế lời gọi không chạy được.

## 3. Chromium/Remotion/codec

- Trường hợp đã gặp: /usr/bin/chromium là wrapper nhưng thiếu binary thật; tải Playwright từ CDN trả 403.
- Đường đã chạy được trong job: project riêng với lockfile, @sparticuz/chromium để lấy binary và Playwright điều khiển browser; HTTP server và browser cùng tiến trình/network namespace. Đây là phương án có điều kiện, không giả định phiên sau vẫn có package/network/quyền tương tự.
- Kiểm symlink/mount trước npm ci; không xóa node_modules dùng chung. Tái sử dụng dependency hợp lệ. Không nâng toàn bộ version chỉ để chữa một lỗi.
- Remotion Web Renderer + WebCodecs cho hình/H.264. Khi thiếu encoder AAC: job đã dùng Fraunhofer FDK AAC WASM qua @audio/encode-aac và custom Mediabunny encoder, có timestamp/priming. Khôi phục component đã chạy từ project được phép thay vì viết lại vô cớ.
- Không dùng FFmpeg/FFprobe/renderer CLI hay fallback có FFmpeg nội bộ. Chỉ smoke kỹ thuật ngắn khi renderer chưa được xác minh trong phiên hoặc đang lỗi; không thêm preview bắt buộc/QA sau render.
- Xác nhận runtime thực sự chạy được trước khi nói “đã khắc phục”.

## 4. Lỗi thời lượng khi tua nhanh: nguyên nhân làm hở nền và mất đuôi lời

Đã gặp trong @remotion/media của job: durationInFrames được hiểu theo thời lượng media trước playbackRate. Đưa thời lượng output vào component rồi đặt rate > 1 khiến media bị ngắn lần nữa; outer Sequence vẫn còn thời gian nên lộ nền màu. Audio 1.12× bị cắt mất đuôi câu dù file nguồn và transcript đủ.

**Mẫu đã dùng để sửa:**

```jsx
<Sequence from={outputStartFrame} durationInFrames={outputDurationFrames}>
  <Video
    src={source}
    trimBefore={Math.round(sourceInSeconds * fps)}
    trimAfter={Math.ceil(sourceOutSeconds * fps)}
    playbackRate={rate}
    disallowFallbackToOffthreadVideo
  />
</Sequence>
```

Áp dụng cùng cách cho Audio: Sequence ngoài quyết định thời lượng bản xuất; Audio bên trong nhận trim nguồn, rate, preservePitch và asset thật. Không truyền lại outputDurationFrames làm thời lượng nguồn trong component con.

- Đọc schema/version API thực tế; không giả mọi phiên bản dùng cùng đơn vị.
- Phân biệt source seconds, source frames, output frames và offset của từng từ.
- Khi dựng, kiểm liên tục khoảng phủ hình của timeline và khoảng audio theo câu; không mặc định stream tồn tại là mọi đoạn lời đã đủ.
- Với lỗi đã báo, xem đúng khung/đoạn cần chẩn đoán trong quá trình sửa; không biến thành review/QA toàn video mặc định.

## 5. Caption nhấp nháy, màu tràn và karaoke thiếu nhấn

Hai lỗi riêng đã gặp:
1. Hở footage do sai thời lượng ở mục 4 làm lộ nền màu toàn màn.
2. Vẽ cả caption base và active thành hai SVG có cùng gradient/backdrop, rồi đổi opacity theo từ làm nền tối nhấp nháy.

Cách sửa hiện hành:
- Caption mặc định **không nền** theo brief mới; không gradient toàn bề ngang, không hộp trắng đặc, không vẽ backdrop lặp theo từng từ.
- Mỗi frame một SVG caption trong suốt hoàn chỉnh hoặc base glyph + active glyph riêng không mang backdrop. Nếu một brief sau thực sự cần backing, chỉ một backing gọn và ổn định cho cả cụm.
- Giữ vị trí/cụm ổn định qua khoảng nghỉ ngắn; không tắt/bật nền hoặc cả dòng giữa các từ.
- Chọn size/weight dễ đọc theo khung thật. Job v03 dùng glyph vector, chữ trắng viền tối, active vàng + underline nhỏ và scale 1.06; đây là cách triển khai của job, không palette mặc định cho mọi video.
- Chọn màu động từ nền/shot và brief, giữ font có dấu. Nhấn từ đang nói thật rõ; không chỉ thay màu gần giống nhau hoặc fade mờ đến mức mất trọng tâm.
- Card sản phẩm/annotation gọn, không tự lấp toàn màn bằng màu nếu không giúp kể chuyện.

## 6. Voice thiếu, asset lỗi và mix

- Đọc transcript/word timing và asset thật trước khi kết luận cần generate lại. Phân biệt: chưa generate, generate xong chưa nhận file, file không đọc được, mapping/trim sai, hoặc tiếng hiện trường che lời.
- Nếu generation đã xong: nhận lại take cũ bằng route provider hỗ trợ, URL mới nếu hết hạn; không trả thêm phí tạo lại chỉ để chữa tải.
- Khôi phục đúng voice/model đã duyệt, không đổi giọng âm thầm. NEW VO chỉ nối/làm rõ điều có nguồn; giữ lời thật làm thân video khi có giá trị.
- Nếu đoạn dự kiến có lời nhưng còn thiếu: tự tìm/khôi phục hoặc tạo phần cần thiết trong phạm vi đã duyệt; cập nhật timeline và word alignment trên take cuối. Không giữ một khoảng trống ngoài ý đồ rồi gọi là đầy đủ.
- Timestamps phải căn đúng asset, offset và rate. Không chia đều thời lượng câu cho số từ.
- Duck nhạc và tiếng máy/nước khi có lời, trả lại tiếng thật ở khoảng nghỉ. So mức giọng gốc và clone từ asset thực, không chỉ tăng master. Không tăng gain bừa để bù một lỗi trim.
- Không SFX GitHub, không media/giọng riêng tư lên repo, không signed URL/API key trong log chia sẻ.

## 7. Sáng và màu

Cân exposure/WB theo nhóm cảnh trước grade; giữ cùng cảnh ổn định, không tự động hunting theo frame. Tránh tăng sáng làm mất vết bẩn hoặc đổi da/màu máy. Lưu thông số từng shot trong job. 1080p từ nguồn thấp là upscale; không hứa khôi phục chi tiết đã mất.

## 8. Checkpoint và bàn giao

Lưu project khôi phục ở nơi bền vững được phép: timeline/source IDs/version, transcript và word timing, script, asset/license/generation ID, code, package-lock, renderer config và trạng thái. Media riêng tư chỉ lưu ở nơi đã được phép, không vào repo public.

Khi tiếp tục: đọc README + Canva mới, khôi phục đúng job/checkpoint, đối chiếu source thực và tiếp tục phần còn thiếu. Không bắt user duyệt lại nội dung đã duyệt.

Sau render: exit code thành công, file không rỗng, đọc nhanh một lần duration/video/audio metadata bằng công cụ tương thích. Không tự thêm full review, scoring, QA report hoặc vòng render lại vì QA. Debug lỗi cụ thể và sửa hạng mục thiếu trong lúc thực thi vẫn là công việc dựng.

**Không dùng playbook để che một blocker:** chỉ nói đã tạo voice/dựng effect/khôi phục tool/xuất MP4 khi có kết quả thật.
