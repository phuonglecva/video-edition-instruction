# Remotion Web Renderer — smoke test

Mục đích là thử đường chạy WebCodecs với 2 giây video, voice, SFX và caption. Đây là phép thử kỹ thuật, chưa phải editor tự động hoàn chỉnh và chưa được xác nhận chạy trong môi trường Work. Không chạy FFmpeg/FFprobe.

## Chuẩn bị

Cần Node.js, npm, browser tương thích WebCodecs và quyền cài package. Từ thư mục này chạy `node scripts/check-install.cjs` rồi `npm ci`, `npm run build`, `npm start`. Mở http://127.0.0.1:4173 trong browser có thể truy cập cùng máy với server, chọn video, voice, SFX từ máy đó, chạy kiểm tra. Browser có thể lưu MP4 thử qua Download. Chỉ dùng footage/voice được phép và xử lý local. Không commit media vào repo.

Ứng dụng gọi `canRenderMediaOnWeb` để kiểm tra H.264/AAC trước khi render. Một build JavaScript thành công không chứng minh WebCodecs, nguồn media hoặc render MP4 đã hoạt động. Kiểm tra kết quả thực tế, trạng thái lỗi và file tải về. Không khẳng định smoke pass khi chưa có output.

Phiên 2026-11-30: build JavaScript thành công khi sử dụng các package có sẵn trong workspace khác. Kiểm tra cài sạch `npm ci --offline` thất bại do cache thiếu zod; kết nối registry npm timeout. `/usr/bin/chromium` thiếu binary tương ứng, đã giải nén được Chromium từ @sparticuz/chromium nhưng chưa chứng minh chạy được Web Renderer. Cloud browser không kết nối được server loopback của executor. Chưa test xong đường media → WebCodecs → MP4. Package lock chứa cây dependency từ phiên có sẵn và chưa xác nhận `npm ci` online thành công; cần kiểm chứng lại khi môi trường cho phép.

Production editor cần thêm timeline thật, cắt clip và voice, caption được căn từ, VFX, SFX được cấp phép, khôi phục checkpoint và lưu media vào vùng bền vững theo quyền hiện hành. Không lưu âm thanh riêng tư hoặc signed URL trong git. Giữ Git SHA, version Canva, timeline, transcript, metadata nguồn, bản gốc media, generation ID và các SFX/voice đã cấp quyền trong workspace bền vững riêng của job. Việc lưu và khôi phục checkpoint vẫn cần được triển khai và xác minh.


## Khôi phục an toàn

Trước khi chạy `npm ci`, kiểm tra `node_modules` thuộc chính thư mục project và không là symbolic link hoặc mount đến nơi dùng chung. Lệnh này xóa nội dung node_modules trước khi cài, nên chạy ở thư mục riêng, không trỏ sang workspace khác. Nếu package chưa có và registry/cache không truy cập được, giữ nguyên lockfile và báo blocker; không ghi đè hay xóa dependency của project khác.

Với browser, Web Renderer yêu cầu browser có WebCodecs và truy cập cùng origin server. Ưu tiên dùng server và browser trong cùng môi trường, kiểm tra khả năng bằng `canRenderMediaOnWeb`; cloud browser và executor có thể ở hai network namespace khác nhau. Chỉ chấp nhận PASS khi render ra MP4 thực tế có video, audio và caption.

Sau lần thử 2026-11-30, `npm ci` trên symlink xóa nội dung node_modules workspace khác trước khi thất bại ENOTCACHED. Vì vậy thêm `scripts/check-install.cjs` và chạy trước `npm ci`; package trong workspace bị ảnh hưởng cần được cài lại khi registry hoặc cache đầy đủ.

## Component hình và chữ

- `ProComposition.jsx` nhận timeline beat, voice/SFX và caption, sử dụng `@remotion/media` và không gọi FFmpeg trực tiếp.
- `KaraokeCaption` chia cụm theo giới hạn từ, thời gian nghỉ và dấu câu; chỉ highlight trong khoảng thời gian thực của từ, fade theo cụm.
- `SplitScreen` chia hai clip thật theo dọc hoặc ngang, có thể cắt vào nguồn khác nhau.
- `MaskReveal` tạo geometric wipe, phù hợp reveal theo hướng hành động. Không phải segmentation hay roto chủ thể.
- `KeyframedCallout` nội suy các vị trí do editor cung cấp. Không phải tự động tracking hoặc phát hiện đối tượng.
- Test smoke chỉ minh họa cue và word timing giả định, không dùng làm subtitle cho footage thật. Audio thật phải có word alignment tương ứng.
- `timing.mjs` đã được thử bằng Node với ca ngắt cụm, nội suy keyframe và input sai. Các component JSX và MP4 Web Renderer chưa được render thử trong môi trường hiện tại. Không khẳng định đã có auto tracking, roto, speed ramp hay caption hoàn thiện trước khi tự triển khai, kiểm chứng.
