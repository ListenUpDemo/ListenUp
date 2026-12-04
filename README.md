# ListenUp

Ứng dụng luyện nghe và phát âm tiếng Anh qua hội thoại đời thường. Chạy cục bộ với React, TypeScript, Vite, React Router, Tailwind CSS, Lucide và Inter.

## Chạy dự án

Yêu cầu Node 22.12+ hoặc Node 24 và npm.

```powershell
npm ci
npm run dev
```

Mở URL Vite in trong terminal (mặc định http://127.0.0.1:5173). Nếu cổng đang bận, Vite chọn cổng kế tiếp. Muốn chọn cổng cố định: `npm run dev -- --port 5174 --strictPort`.

```powershell
npm test
npm run build
npm run preview
```

Build được xuất ra `dist`. Khi chưa cấu hình Supabase, các chức năng chạy ở chế độ demo cục bộ.

## Kết nối Supabase Free

1. Tạo một project gói **Free** trong Supabase Dashboard. Chọn Singapore nếu phù hợp với người dùng của bản demo.
2. Nếu dùng một project mới, chạy [migration khởi tạo](supabase/migrations/20261130104722_listenup.sql), sau đó chạy [migration danh mục IPA](supabase/migrations/20261201150539_sync_ipa_catalog.sql) trong **SQL Editor**. Project ListenUp hiện có đã chạy cả hai.
3. Trong **Authentication → URL Configuration**, đặt **Site URL** là `http://127.0.0.1:5173/` khi demo cục bộ. Thêm URL này vào **Redirect URLs**. Nếu Vite chạy cổng khác, thêm URL thực tế.
4. Chép `.env.example` thành `.env.local`. Điền **Project URL** và **Publishable key** lấy từ Supabase vào `VITE_SUPABASE_URL` và `VITE_SUPABASE_PUBLISHABLE_KEY`. Biến `VITE_*` xuất hiện trong bundle trình duyệt. Dùng publishable key và giữ secret key, `service_role` cùng mật khẩu database ngoài cấu hình frontend.
5. Chạy lại `npm run dev`. Đăng nhập, lưu một bài và làm bài đầu tiên. Sau đó mở một phiên trình duyệt khác, đăng nhập cùng tài khoản và kiểm tra dấu trang, điểm và bài đã mở.

Nếu bật xác nhận email, tài khoản đăng ký phải xác nhận trước khi đăng nhập. Dịch vụ gửi email tích hợp của Supabase giới hạn người nhận ngoài đội quản lý project. Để demo nhanh, tạo người dùng đã xác nhận trong **Authentication → Users**. Nếu cần trình diễn luồng đăng ký và xác nhận email với người ngoài đội, cấu hình SMTP riêng. [Tài liệu SMTP](https://supabase.com/docs/guides/auth/auth-smtp)

## Chuẩn bị xuất bản

Backend chạy trên **Supabase Free** qua Auth, Data API và hàm PostgreSQL trong migration. Frontend dùng **GitHub Pages** qua workflow `.github/workflows/deploy.yml` hiện có. Bản build chế độ Pages dùng `/ListenUp/` và URL dạng `#/lessons` để tải lại đường dẫn trực tiếp trên static hosting.

1. Chạy migration và kiểm tra với Supabase theo phần trên.
2. Khi sẵn sàng xuất bản, chọn **GitHub Actions** tại **Settings → Pages** của repo GitHub. Thêm hai biến `VITE_SUPABASE_URL` và `VITE_SUPABASE_PUBLISHABLE_KEY` tại **Settings → Secrets and variables → Actions → Variables**.
3. Trong Supabase, đặt **Site URL** thành địa chỉ Pages thực tế, chẳng hạn `https://listenupdemo.github.io/ListenUp/`. Thêm chính URL đó vào **Redirect URLs** và giữ URL cục bộ nếu vẫn cần chạy demo trên máy.
4. Chạy workflow **Deploy ListenUp** từ tab Actions sau khi cập nhật source. Mở URL workflow trả về, kiểm tra đăng nhập, làm bài, tải lại trang kết quả và đăng nhập lại từ một phiên khác. Hai biến Pages có hiệu lực từ lần build tiếp theo.

[Cấu hình GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

Bản trình diễn công khai triển khai từ nhánh `main` bao gồm đầy đủ bộ 43 bài MP3 luyện IPA và transcript. [ListenUp trên GitHub Pages](https://listenupdemo.github.io/ListenUp/)

## Trải nghiệm mẫu

Trên **Bản đồ**, mở **Hướng dẫn** để xem mục tiêu chuyến đi qua nước Mỹ cùng cách dùng vàng, XP và năng lượng. Hoàn thành thử thách đang mở để tới điểm dừng kế tiếp. Bạn cũng có thể luyện qua **Thử thách** hoặc bài hằng ngày, rồi mở **Nhật ký hành trình** để xem lịch sử. Nút **EN / VI** chuyển ngôn ngữ giao diện và ghi nhớ lựa chọn trong trình duyệt.

Trong bài luyện, nghe hội thoại, chọn đáp án đúng nhất và bấm **Kiểm tra đáp án**. Sau phản hồi đúng hoặc sai, bấm **Nghe lại** để phát riêng đoạn liên quan. Trang kết quả có nút nghe lại theo từng câu. Transcript hỗ trợ tua theo từng lời thoại.

Năng lượng tối đa 5 và tự hồi 1 điểm sau mỗi 10 phút. Dùng đồ ăn ở cửa hàng để hồi ngay hoặc mang theo để tự dùng một lần khi năng lượng về 0. Từ điển dùng một lượt để giữ năng lượng khi chọn sai. Ở câu thường, bạn được xem đáp án và đi tiếp. Ở câu cuối, hãy thử lại.

Mỗi bài hoàn thành lần đầu cho 1 XP, dùng để mở quyền mua vật phẩm. Dùng vàng kiếm khi vượt câu hỏi để mua đồ ăn, dụng cụ, bạn đồng hành, giao diện hoặc nạp lượt cho dụng cụ. Khi mang sổ tay còn lượt ghi, vượt câu hỏi sẽ cộng thêm vàng và lưu mục phát âm của bài nếu có. Xem từ hoặc cụm đã lưu cùng điểm phát âm ở **Cửa hàng → Sổ tay cụm từ**.

Trong **Cửa hàng → Giao diện**, bạn có thể mở khóa Mùa xuân, Mùa hạ, Mùa thu và Mùa đông với giá 60 vàng mỗi mùa. Mua một lần rồi chọn **Dùng giao diện**, hoặc đổi ở **Cài đặt → Giao diện**. Mặc định luôn có sẵn. Lựa chọn và quyền sở hữu được lưu trong trình duyệt cùng dữ liệu vàng.

Nhánh Git cục bộ `backup/adventure-theme` giữ theme phiêu lưu tại commit `0531a5b`. Bài cũ, dấu trang, tiến độ đã nộp và vật phẩm đã mua vẫn đọc được trên trình duyệt.

Danh mục dự phòng có 6 bài, 18 câu hỏi và 4 chủ đề. WAV có sẵn và dùng một giọng tổng hợp tiếng Anh. Các bài này có ghi chú văn hóa và đoạn mẫu để nhắc lại thành tiếng. Điểm số dựa trên trắc nghiệm. Sinh lại audio trên Windows có giọng en-US bằng:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/generate-audio.ps1
```

Transcript JSON và mốc của đoạn luyện phát âm được sinh cùng audio, dựa trên độ dài PCM. Khi cập nhật audio hoặc transcript, đối chiếu mốc nghe lại mỗi câu trong `src/data/mock/question-clips.json` với transcript mới. Font đóng gói từ @fontsource/inter (SIL Open Font License), icon từ lucide-react (ISC); giấy phép nằm trong các package tương ứng.

## Nhập ảnh nền bốn mùa

Trên Windows, dùng ZIP `four-seasons-landscape-banners-set.zip` tải từ Magnific. Script cắt `10795.jpg` thành bốn ảnh 1500 × 600 trong `src/assets/themes/`. [Bộ tranh của macrovector](https://www.magnific.com/free-vector/four-seasons-landscape-banners-set_3817343.htm)

```powershell
./scripts/import-seasonal-backgrounds.ps1 -ZipPath "C:\Users\ngotr\Downloads\four-seasons-landscape-banners-set.zip"
npm run dev
```

Giấy phép Free của bộ tranh cho phép chỉnh sửa và dùng trên website, kể cả mục đích thương mại, khi có ghi công. Ứng dụng hiển thị dòng “designed by macrovector - Magnific.com” có liên kết theo chứng nhận. ZIP và các ảnh cắt nằm ngoài kho mã nguồn công khai vì giấy phép hạn chế phân phối tệp riêng. [Quyền sử dụng trên website](https://www.magnific.com/ai/docs/usage-rights-digital)

Để GitHub Pages dùng tranh thật, tạo bốn secret Actions `THEME_SPRING_AVIF`, `THEME_SUMMER_AVIF`, `THEME_AUTUMN_AVIF` và `THEME_WINTER_AVIF`. Mỗi giá trị là nội dung Base64 của ảnh AVIF tương ứng, dưới 48 KB. Workflow **Deploy ListenUp** nạp ảnh trước khi build và nhúng vào ứng dụng. Khi chưa cấu hình secret nào, bản build dùng nền CSS. [Hướng dẫn nhập tệp vào Actions Secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets#storing-base64-binary-blobs-as-secrets)

## Nhập bộ MP3 luyện IPA

Bộ `drive-download-20261201T110024Z-1-001.zip` do người dùng cung cấp có 43 hội thoại. Dùng Python 3.10+ để chép audio nguyên bản từ ZIP và tạo transcript có mốc thời gian bằng Whisper. Lần chạy đầu tải mô hình công khai, sau đó xử lý audio trên máy.

```powershell
python -m pip install faster-whisper==1.2.1
python scripts/import-listening.py "C:\Users\ngotr\Downloads\drive-download-20261201T110024Z-1-001.zip"
npm run dev
```

Sau khi nhập, mở **Hành trình** hoặc **Bài học** để xem 11 chủ đề chính từ bộ MP3 được sắp xếp theo trình độ tăng dần (A1 → A2 → B1 → B2). Bài đầu là *How About a Drink?* (A1). Mỗi bài có một câu nghe hiểu và một câu nhận diện âm, giải thích bằng tiếng Việt. Phiên âm dùng quy ước Anh Mỹ khi cần chỉ rõ giọng. Câu về biến thể nối âm ghi rõ ngữ cảnh nói nhanh. Transcript nhận dạng tự động có thể sai ở tên riêng hoặc từ nói nhanh.

Các MP3 và transcript đã nhập nằm trong `src/data/imported-media/`, được theo dõi trong Git và đóng gói vào bản build GitHub Pages triển khai từ nhánh `main`. Nếu thư mục này chưa có tệp, ứng dụng dùng danh mục dự phòng gồm 6 bài mẫu. Quyền phân phối công khai bộ MP3 từ nguồn người dùng cung cấp chưa được xác nhận chính thức. Supabase lưu mã bài và dữ liệu chấm điểm để đồng bộ dấu trang và lượt làm khi đăng nhập. Dấu trang và lượt IPA từng lưu trên máy được gửi lên khi mở lại đúng tài khoản trong trình duyệt đã làm bài. Khách tiếp tục lưu trên thiết bị.

Nguồn MP3 do người dùng cung cấp là DailyDictation. Trang tải xuống mô tả cách tải audio về máy để nghe. Quyền đăng lại MP3 và transcript trên một website khác chưa được xác nhận. [Trang tải audio DailyDictation](https://dailydictation.com/english-listening-materials-audio-free-download)

Để xem trước bản build cục bộ gồm đủ 43 MP3 và transcript, chạy `npm run build` rồi `npm run preview -- --port 4173 --strictPort`. Bản xem trước mở tại `http://127.0.0.1:4173/` trên máy chạy lệnh.

## Giới hạn có chủ đích

- Khi đăng nhập qua Supabase, tên hiển thị, mục tiêu, dấu trang và lượt làm đã đồng bộ có thể đọc từ thiết bị khác. Dữ liệu khách chỉ nằm trên thiết bị. Bản nháp, vàng, vật phẩm, năng lượng và tùy chọn trình phát vẫn lưu cục bộ.
- Phiên Supabase lưu trong `sessionStorage` để tải lại trang trong cùng tab. Mở một phiên trình duyệt khác có thể yêu cầu đăng nhập lại.
- Đáp án có trong bundle để giữ phản hồi tại chỗ. PostgreSQL tính điểm lưu vào lịch sử. Luật thưởng cục bộ phục vụ demo môn học.
- Điểm chỉ là số câu đúng trên bộ bài mẫu. Nhãn CEFR chưa được thẩm định chuyên môn.
- Thời gian dashboard là thời gian làm bài đã nộp, không đo riêng thời gian audio thực phát.
- Dark mode và mục tiêu học có nhắc tự động chưa triển khai.
- Khi mở rộng thư viện, cân nhắc audio được cấp phép và MP3 qua CDN.

## Tài liệu dự án

- [PROJECT_SPEC.md](PROJECT_SPEC.md): yêu cầu, URL, UI, design tokens, dữ liệu và tiêu chí nghiệm thu.
- [AGENTS.md](AGENTS.md): quy tắc cho Codex và các agent phát triển tiếp.
- [TASKS.md](TASKS.md): tiến độ, bằng chứng kiểm tra và các giai đoạn tiếp theo.
- [docs/DATABASE.md](docs/DATABASE.md): bảng, cột, khóa, quan hệ và phân quyền PostgreSQL.

Test tự động kiểm tra chấm điểm, tìm kiếm, năng lượng, đồ ăn, từ điển, sổ tay, phần thưởng và đồng bộ WAV/transcript. Kết quả kiểm tra trình duyệt được ghi trong TASKS.md.
