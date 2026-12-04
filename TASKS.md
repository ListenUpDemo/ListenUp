# Công việc và tiến độ ListenUp

Cập nhật 04/12/2026. ListenUp có chế độ khách cục bộ và cấu hình Supabase cho báo cáo môn học. Đặc tả đầy đủ nằm trong PROJECT_SPEC.md. Quy tắc phát triển nằm trong AGENTS.md.

## Đánh dấu phát âm và lưu sổ tay

- Đánh dấu từ hoặc cụm luyện phát âm trong câu hỏi của 43 bài MP3 và 6 bài mẫu có câu phát âm. Dùng cùng cách hiển thị ở phần luyện và trang kết quả.
- Sổ tay còn lượt ghi lưu mục phát âm của bài MP3 khi vượt câu hỏi. Mỗi mục hiển thị từ hoặc cụm và điểm phát âm, đồng thời giữ các mẫu WAV đã lưu. Lượt luyện IPA cũ có thể luyện lại để bổ sung mục phát âm.
- `npm test` đạt 33/33, gồm kiểm tra lời thoại trong mốc nghe lại có chứa cụm IPA, lưu khi mang sổ tay và giữ mục cũ. `npm run build` thành công.
- Chrome kiểm tra đánh dấu ở 360, 768 và 1280 px, lưu từ bài MP3, giữ mục cũ và mục mới sau tải lại, cùng hiển thị ở trang kết quả.

## Góp ý về trải nghiệm hành trình

### Đã triển khai

- Trang chủ giới thiệu chuyến du lịch ở Mỹ và mục tiêu hoàn thành toàn bộ thử thách. Hướng dẫn nêu cách kiếm và dùng vàng, hồi năng lượng và dùng XP để mở quyền mua vật phẩm.
- Giao diện có nút EN/VI và ghi nhớ lựa chọn. Điều hướng dùng Bản đồ, Thử thách và Nhật ký hành trình (Travel map, Challenges, Travel log).
- XP dùng số bài đã hoàn thành của hồ sơ hiện tại. Mỗi bài đóng góp 1 XP, kể cả bài hoàn thành trước bản cập nhật.
- Biểu tượng năng lượng dùng cùng hình tia sét ở thanh trạng thái, hướng dẫn và màn hình luyện nghe.
- Mỗi câu có chỉ dẫn chọn đáp án. Sau phản hồi đúng hoặc sai, và trong phần xem kết quả, người học có thể phát lại đoạn liên quan dựa trên mốc transcript.

### Đã kiểm chứng

- `npm test` đạt 32/32 và `npm run build` thành công. Kiểm thử kiểm tra các mốc nghe lại theo transcript của 43 MP3 và 12 WAV.
- Chrome chế độ khách kiểm tra đổi ngôn ngữ và ghi nhớ khi tải lại, đường vào hướng dẫn, luồng thư viện → lưu bài → luyện nghe → kết quả, tua transcript và XP tăng khi hoàn thành. Nút nghe lại phát đúng đoạn sau câu sai, câu đúng, khi hết năng lượng và ở trang kết quả.
- Chrome kiểm tra tràn ngang tại 360, 768 và 1280 px trên trang chủ, cửa hàng, nhật ký, đăng nhập và trang luyện nghe.
- Chrome xác nhận biểu tượng năng lượng trong thanh trạng thái và hướng dẫn khớp nhau tại 360, 768 và 1280 px.

### Còn lại

- Chưa kiểm tra hành vi phát theo đoạn trên Safari, Firefox và thiết bị thật.

## Mở khóa vật phẩm theo số bài học

- Cửa hàng dùng số bài đã hoàn thành cho mốc mở quyền mua đồ ăn, từ điển, sổ tay và bạn đồng hành. Thẻ ghi số bài còn thiếu và báo khi cần thêm vàng. Lộ trình hiển thị số bài đã hoàn thành. Chủ đề dùng để phân loại bài.
- Gộp lượt làm cục bộ với lượt đồng bộ, tính mỗi bài một lần và ghi nhận các bài đã xong trong chiến dịch cũ.
- Sửa sprite đứng và đi của Mèo Mây thành màu xám và Mèo Mực thành màu đen trên Cửa hàng, Hành trình và màn hình luyện nghe.

- `npm test` đạt 32/32 và `npm run build` thành công. Chrome với API mô phỏng xác nhận mốc tăng từ 1 lên 2 bài, mở quyền mua pet và dụng cụ cấp 2, kiểm tra sprite khi trang bị và luyện nghe, giữ trạng thái sau tải lại và kiểm tra Cửa hàng ở 360, 768 và 1280 px.

## Giao diện bốn mùa

### Đã triển khai

- Thêm Mặc định, Mùa xuân, Mùa hạ, Mùa thu và Mùa đông. Giao diện mùa đổi bảng màu và nền toàn trang, với ảnh cắt từ ZIP của macrovector trên Magnific. Nền phong cảnh CSS hiển thị khi không có ảnh cục bộ.
- Thêm nhóm Giao diện trong Cửa hàng. Mỗi mùa giá 60 vàng, mua một lần, áp dụng trong Cửa hàng hoặc Cài đặt. Mặc định luôn có sẵn. Vật phẩm đã mua và giao diện đang dùng lưu cùng tiến trình phiêu lưu trong trình duyệt.
- Thêm script nhập ảnh trên Windows và hiển thị dòng ghi công “designed by macrovector - Magnific.com” theo chứng nhận Free của bộ tranh.

### Đã kiểm chứng

- `npm test` đạt 31/31, gồm kiểm tra đủ vàng, chống mua trùng, áp dụng đúng vật phẩm đã sở hữu và đọc trạng thái đã lưu.
- `npm run build` thành công với và không có ảnh nhập.
- Chrome headless mở được bốn ảnh cắt 1500 × 600, mua và áp dụng từng giao diện, đổi bằng bàn phím và Cài đặt, quay về Mặc định và giữ lựa chọn qua tải lại. Kiểm tra Cửa hàng, Hành trình, Cài đặt, Đăng nhập và Thư viện tại 360, 768 và 1280 px không tràn ngang.
- Trong giao diện Mùa thu, Chrome xác nhận thư viện → luyện nghe → kết quả. Đã thử lưu bài qua tải lại, phát/tạm dừng audio, tua bằng transcript, nhận vàng và tải lại kết quả.
- GitHub Pages đã nhúng đủ bốn ảnh mùa và hiển thị dòng ghi công sau khi workflow chờ đúng gói của từng lần chạy.
- Ô xem trước Mặc định dùng nền kem trơn của trang. Chrome xác nhận màu nền khớp khi đang dùng Mặc định và khi chuyển sang Mùa đông. Đã kiểm tra lại bốn ảnh mùa, `npm test` đạt 31/31 và build thành công.

### Còn lại

- Bản không được cấu hình Actions Secrets dùng nền CSS thay thế cho bốn mùa.

## Bộ hội thoại luyện IPA · 01/12/2026

### Đã triển khai

- Nhập 43 MP3 nguyên bản từ ZIP do người dùng cung cấp và tạo transcript có mốc thời gian bằng Whisper chạy cục bộ.
- Dùng 11 nhóm thư mục trong ZIP làm chủ đề chính ở Hành trình, Thư viện, gợi ý học và bài luyện hằng ngày. Mỗi bài có một câu nghe hiểu và một câu phát âm dựa trên từ hoặc cụm từ trong hội thoại, tổng cộng 86 câu. Các câu IPA bao gồm nguyên âm đơn, nguyên âm đôi, nối âm, đồng hóa và âm yếu.
- Mỗi bài MP3 là một điểm dừng. Các bài trên Hành trình, Thư viện và danh mục tổng hợp được sắp xếp theo trình độ tăng dần (A1 → A2 → B1 → B2), giữ nguyên thứ tự chủ đề trong từng trình độ. Lượt đang làm dùng chung giữa Hành trình và Thư viện. Bài mẫu trước đây vẫn mở qua lịch sử, dấu trang hoặc đường dẫn bài đã lưu.
- Các bài dùng luồng luyện hiện có. Dấu trang và lượt làm đồng bộ với Supabase khi đăng nhập. Dữ liệu IPA từng lưu cục bộ được gửi lại khi mở lại đúng tài khoản trên trình duyệt cũ.

### Đã kiểm chứng

- `npm test` đạt 29/29 (bổ sung kiểm thử `compareLevels`, `sortByLevel` và thứ tự A1 → A2 → B1 của 43 bài IPA). `npm run build` và `npm run build -- --mode pages` thành công. Bản build chế độ Pages đã được cập nhật để đóng gói đủ 43 MP3 và transcript của bộ IPA từ `src/data/imported-media/`.
- Chromium xác nhận thư viện có 43 bài và lộ trình có 11 nhóm, bộ lọc Đi lại và du lịch trả 8 bài. Hoàn thành *Meeting an Old Friend* từ hai đường vào dùng chung một lượt, tua MP3 từ transcript, giữ kết quả 2/2 sau khi tải lại và mở đúng bài kế tiếp. Bài luyện hằng ngày dùng MP3. Trang chủ, Thư viện và Lộ trình không tràn ngang ở 360, 768 và 1280 px.
- Đối chiếu 43 MP3 với nội dung trong ZIP theo từng byte. Kiểm tra mốc thời gian transcript trong phạm vi thời lượng audio.
- Chromium mở đủ 43 bài từ bộ lọc, giữ dấu trang sau khi tải lại, phát MP3 và tua từ transcript tới 11,96 giây. Hoàn thành *Would You Call Me?* với 2/2 câu đúng và mở lại được kết quả sau khi tải lại trang.
- Không tràn ngang ở thư viện, trang luyện và kết quả tại viewport 360, 768 và 1280 px.
- Migration `20261201150539_sync_ipa_catalog.sql` đã áp dụng trên Supabase. Truy vấn cloud xác nhận đủ 43 bài và 86 câu IPA, lưu được dấu trang, chấm 2/2, gửi lại không trùng và cách ly dữ liệu giữa hai tài khoản. Dữ liệu kiểm tra đã rollback.
- Chrome với API mô phỏng xác nhận gửi lại dấu trang IPA sau lỗi, gửi lượt cũ và lượt mới, xem dấu trang và lịch sử trong phiên mới. Đã kiểm tra phát MP3, tua theo transcript, tải lại kết quả và bố cục kết quả 360, 768, 1280 px.

### Còn lại

- Transcript tự động chưa được đối chiếu thủ công từng lời thoại. Quyền phân phối công khai bộ MP3 DailyDictation chưa được xác nhận chính thức (đã đóng gói vào bản build Pages theo yêu cầu triển khai trên `main`).

## Backend Supabase và cấu hình triển khai

### Đã triển khai trong mã nguồn

- Supabase Auth cho đăng ký, đăng nhập và đăng xuất. Chế độ demo vẫn dùng được nếu chưa cấu hình Supabase.
- Migration PostgreSQL tạo hồ sơ, dấu trang, lượt làm, danh mục bài và câu hỏi dùng để tính điểm. RLS giới hạn truy cập theo tài khoản. Hàm gửi lượt chỉ nhận đáp án và thông tin thời gian, tự tính điểm và xử lý gửi lặp theo ID.
- Đồng bộ tên hiển thị, mục tiêu, dấu trang và lượt làm. Tiến độ lấy từ kết quả đã lưu. Lượt làm gửi lỗi được giữ trên trình duyệt để thử lại.
- GitHub Pages đọc biến Supabase lúc build. README ghi cách áp dụng migration, cấu hình Auth và triển khai frontend. [Từ điển dữ liệu](docs/DATABASE.md) liệt kê bảng, cột, khóa và quyền.

### Đã kiểm chứng cục bộ

- `npm test` đạt 24/24. `npm run build` và build chế độ GitHub Pages thành công.
- Migration chạy trên PostgreSQL cục bộ nhúng. Đã kiểm tra chỉ số đáp án 0, từ chối bài thiếu câu hoặc lựa chọn sai phạm vi, gửi lại cùng ID và cách ly dữ liệu giữa hai tài khoản.
- Chrome chạy bản build Pages với API mô phỏng. Đã kiểm tra đăng ký và đường dẫn xác nhận, đăng nhập, hồ sơ, dấu trang qua tải lại, audio và tua bằng transcript, luyện nghe → kết quả, gửi lại sau lỗi, lấy lịch sử trong phiên trình duyệt mới và hiển thị ở 360, 768, 1280px.

### Đã triển khai và kiểm chứng trên Supabase Free

- Project ListenUp chạy ở Singapore. Migration `20261130104722_listenup.sql` có trong lịch sử cloud. Đã xác nhận 5 bảng có RLS và danh mục có 12 bài, 38 câu.
- Truy vấn cloud xác nhận chấm đáp án có chỉ số 0, từ chối lượt thiếu câu, giữ nguyên kết quả khi gửi lại và cách ly dữ liệu giữa hai tài khoản. Dữ liệu kiểm tra đã được rollback.
- Kiểm tra HTTP xác nhận dịch vụ Auth bật đăng nhập qua email và Data API trả 401 khi khách đọc lượt làm.
- Supabase Advisors báo mức thông tin về hai bảng nội bộ có RLS mặc định chặn truy cập và các chỉ mục chưa được dùng trên cơ sở dữ liệu mới.

### Còn lại

- Kiểm tra đăng nhập và xác nhận email với tài khoản demo trên dịch vụ Auth thật.
- Cấu hình URL xác nhận email cho môi trường công khai và kiểm tra bằng tài khoản demo thật.
- Khôi phục mật khẩu, quản lý nội dung và đồng bộ vàng, vật phẩm, năng lượng chưa triển khai.

### Bản demo công khai · 01/12/2026

- Bản build trước đây từ nhánh `codex/listenup-demo` dùng bài mẫu WAV (không gồm MP3 và transcript IPA). [Bản demo](https://listenupdemo.github.io/ListenUp/) · [Lần chạy triển khai cũ](https://github.com/ListenUpDemo/ListenUp/actions/runs/46676451981)
- Chrome kiểm tra trang đăng nhập, dấu trang ở chế độ khách, phát audio, tua transcript, làm bài, tải lại kết quả và hiển thị ở 360 px trên bản công khai cũ.
- Sau khi cập nhật `vite.config.ts` và `.gitignore`, nhánh `main` triển khai GitHub Pages gồm đủ 43 MP3 và 43 transcript IPA cùng các migration Supabase. Quyền phân phối công khai bộ DailyDictation vẫn chưa được xác nhận chính thức.

## Hành trình

### Đã triển khai

- Lưu theme phiêu lưu vào nhánh cục bộ `backup/adventure-theme` tại `0531a5b`.
- Chuyển danh mục chính sang 4 chủ đề văn hóa đời thường, 6 bài, 18 câu hỏi. Mỗi bài có hội thoại en-US, transcript và mẫu nghe riêng với IPA, hướng dẫn nhắc lại.
- Dùng lộ trình dọc có đường cong để chọn chủ đề ở trang chủ và `/topics`. Bạn học và pet đã trang bị di chuyển tới điểm được chọn. Pet có sprite đi bộ và bạn học giữ tư thế đứng.
- Mỗi điểm dừng là một bài. Mở lần lượt theo lượt làm đã hoàn thành, áp dụng chung cho lộ trình và thư viện. Khi có bài mới, màn hình hoàn thành đưa nhân vật và pet tới điểm vừa mở.
- Toàn bộ thẻ đã mở trên lộ trình là liên kết vào bài. Khi chọn điểm dừng khác, màn hình giữ lộ trình đến khi nhân vật tới nơi rồi mới chuyển trang.
- Bạn học dùng hình toàn thân ở trang chủ. Khung phản hồi ghép bốn biểu cảm vào hai tư thế thân từ bộ vector cho trạng thái bình thường, trả lời sai, trả lời đúng và hoàn thành. Thiết bị nhỏ có khung phản hồi sát nút đi tiếp.
- Pet đã trang bị theo vị trí phát trên thanh audio, đi khi phát và đứng lại khi tạm dừng. Thanh hiển thị phần audio đã nghe và cập nhật khi tua.
- Phóng sprite pet trên thanh audio gấp đôi và đặt ở lớp riêng phía trên thanh tua.
- Bỏ tên riêng trong giao diện, câu hỏi, hội thoại và transcript. Tạo lại audio demo và mốc phát âm để khớp hội thoại.
- Dùng nhãn chủ đề và hành trình không gắn với một quốc gia. Audio và nội dung luyện phát âm tiếp tục dùng bộ mẫu hiện có.
- Đổi sinh mệnh thành năng lượng, dùng đồ ăn để hồi. Từ điển dùng lượt khi sai. Sổ tay cộng vàng theo hệ số cũ và lưu cụm phát âm. Giữ dữ liệu cục bộ đã có.

### Đã kiểm chứng

- `npm test` đạt 23/23, gồm WAV/transcript và mốc phát âm mới, chấm điểm, hồi năng lượng, lượt từ điển, thưởng và lưu cụm từ không trùng.
- `npm run build` thành công.
- Chrome kiểm tra thư viện → bài luyện → kết quả, dấu trang và phản hồi qua tải lại, phát/tạm dừng, tua transcript, phát riêng đoạn mẫu, hoàn thành chủ đề, ăn để hồi năng lượng, dùng lượt từ điển khi sai và ghi sổ tay. Kiểm tra trang chủ và bài luyện không tràn ngang tại 360, 768 và 1280px.
- Sau khi thay minh họa, Chrome xác nhận tư thế toàn thân trên trang chủ, tư thế luyện và tư thế phản hồi. Đã chạy lại các kiểm tra trên.
- Chrome xác nhận bốn biểu cảm hiển thị đúng trạng thái, kể cả câu sai có dùng từ điển. Đã kiểm tra transcript dùng danh xưng chung và audio phát được sau khi tạo lại.
- Sau khi ghép thân, Chrome xác nhận cả bốn ảnh phản hồi tương ứng với trạng thái. Đã xem bố cục trả lời đúng và hoàn thành ở 360px, đồng thời chạy lại kiểm thử và build.
- Chrome xác nhận pet theo vị trí audio khi phát, tạm dừng, tua bằng bàn phím, nút ±10 giây và transcript. Kiểm tra ở 360px gồm hai đầu thanh tua và chế độ giảm chuyển động.
- Sau khi phóng to, Chrome xác nhận toàn bộ sprite nằm trên lớp thanh tua, trong khung audio ở hai đầu thanh và vẫn cho tua bằng bàn phím. Kiểm tra ở 360 và 1280px.
- Chrome xác nhận lộ trình cong ở trang chủ và trang chủ đề, nhân vật và pet tới đúng điểm dừng, có thể chọn bằng bàn phím, và chế độ giảm chuyển động hoạt động. Kiểm tra ở 360, 768 và 1280px, gồm đường vào bài luyện và thư viện theo chủ đề.
- Chrome xác nhận chỉ bài đầu mở khi chưa có tiến độ, đường dẫn trực tiếp tới bài khóa bị chặn, hai lượt trên lộ trình và một lượt từ thư viện mở đúng bài kế tiếp. Kiểm tra chuyển động khi mở khóa, giữ bộ bài hằng ngày qua thay đổi tiến độ, và hiển thị ở 360, 768, 1280px.
- Chrome xác nhận bấm góc trống của thẻ hoặc nhấn Enter đều vào bài sau khi nhân vật đến nơi. Thẻ khóa không điều hướng và chế độ giảm chuyển động vào bài ngay.

### Còn lại

- Giọng mẫu là giọng tổng hợp. Bài tập phát âm theo hình thức nghe rồi nhắc lại. Điểm phản ánh câu trả lời trắc nghiệm.
- Chưa kiểm tra Firefox, Safari, thiết bị thật hoặc thẩm định nội dung với người dạy phát âm. Ảnh tại `docs/screenshots` là ảnh lịch sử.

## Lịch sử giao diện và tiến trình RPG

### Đã triển khai

- Bản đồ chiến dịch theo cặp chủ đề/trình độ, ải một bài từ thư viện và ải hằng ngày luân phiên ba bài. Nhà thám hiểm và mèo đã trang bị di chuyển trên bản đồ.
- Mỗi chặng có một câu hỏi nghe, phản hồi đúng/sai, phần thưởng và tiến độ lưu cục bộ. Kết quả mới xuất hiện trong lịch sử cùng các lượt đã nộp trước đây.
- Hệ thống 5 sinh mệnh, hồi 1 mỗi 10 phút, vàng, thuốc hồi phục, khiên, kiếm, kho đồ, mua và bảo dưỡng trang bị, mở khóa và mua pet.
- Rương thuốc giữa ải và rương trang bị cuối ải. Rương trang bị có thể cấp món đã mở khóa hoặc sửa món đã sở hữu lên độ bền tối đa.
- Cửa hàng cho dùng thuốc trong túi. Trong ải, thuốc trang bị tự kích hoạt tối đa một lần khi sinh mệnh về 0. Nếu không còn lượt tự hồi, ải thất bại. Chặng cuối buộc trả lời đúng và chỉ hiển thị lời giải trong kết quả.
- Khiên đỡ đòn, giữ sinh mệnh và cho xem đáp án khi bỏ qua chặng thường. Ở chặng cuối, khiên chỉ giữ sinh mệnh. Khi không có khiên còn độ bền, người chơi phải trả lời lại sau khi mất 1 sinh mệnh.

### Đã kiểm chứng

- Trình duyệt Chromium tích hợp kiểm tra đường đi từ thư viện đến kết quả At the Coffee Shop, lưu bài qua tải lại, giữ lựa chọn đang làm, phát/tạm dừng audio và tua transcript đến 11,8 giây.
- Ở ải chiến dịch, đã nhận 18 vàng với kiếm cộng 20%, mở rương và hoàn thành chủ đề để mua, trang bị mèo. Ải hằng ngày hiển thị cả sprite nhân vật và mèo, với một phần tử audio.
- Trong bản cập nhật luật thuốc, Chromium xác nhận dùng thuốc trực tiếp, tự hồi đúng một lần, giữ trạng thái sau tải lại, thua ải ở lần hết sinh mệnh tiếp theo và bắt đầu lượt mới sau khi hồi tại cửa hàng. Chặng cuối giữ đủ lựa chọn và ẩn lời giải khi sai, chỉ cho hoàn thành sau khi chọn đúng.
- Kiểm tra bố cục bản đồ, ải, cửa hàng và thư viện tại 1280, 768 và 360px. Đã đo ải đang hoạt động không tràn ngang.
- Chromium xác nhận khiên ở chặng thường mở đường sang chặng tiếp theo và hiển thị đáp án qua tải lại. Ở chặng cuối, khiên giữ sinh mệnh và giữ đủ lựa chọn. Khiên cạn khiến câu sai tiêu hao sinh mệnh. Cả hai loại chặng yêu cầu trả lời lại khi không có khiên. Màn hình trả lời lại không tràn ngang ở 360, 768 và 1280px.
- `npm test` đạt 17/17 và `npm run build` thành công. Các bài kiểm tra bao phủ hao độ bền, bỏ qua chặng thường, chặng cuối bắt buộc đúng, thuốc tự hồi và phần thưởng của lượt lưu cũ.

### Còn lại

- Bổ sung các kiểu tương tác ngoài trắc nghiệm khi có yêu cầu nội dung.
- Chưa kiểm tra Safari, Firefox, thiết bị thật hoặc chạy kiểm định hỗ trợ tiếp cận đầy đủ. Các ảnh tại `docs/screenshots` thuộc giao diện trước RPG.

## Tổng quan bộ khung trước RPG

Checklist bộ khung trong kế hoạch: **10/10 hạng mục đã triển khai**, đã kiểm tra build, luồng sử dụng chính và responsive cơ bản. Đây không phải tuyên bố đã hoàn tất kiểm định production hoặc WCAG trên mọi trình duyệt.

| Giai đoạn               | Trạng thái                 | Kết quả                                                                                                  |
| ----------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------- |
| 1. Design Foundation    | Hoàn thành                 | Tokens, Inter cục bộ, typography, màu, spacing, border, UI dùng chung                                    |
| 2. Routing & Layout     | Hoàn thành                 | 14 URL chính, 4 layout, Header/Footer/Sidebar, navigation mobile, fallback                               |
| 3. Các trang chính      | Hoàn thành                 | Home, thư viện/filter, chủ đề, chi tiết bài, dashboard, progress, bookmarks, auth demo, profile/settings |
| 4. Listening Components | Hoàn thành                 | Player thật, transcript theo thời gian, câu hỏi, chấm điểm và lưu lượt làm                               |
| 5. Kiểm tra bộ khung    | Hoàn thành kiểm tra cơ bản | 8 test tự động đạt, build đạt, luồng trình duyệt và các kích thước đại diện                              |

## Checklist gốc

- [x] Chốt cấu trúc URL và sơ đồ điều hướng.
- [x] Thiết lập React, TypeScript, Vite và router.
- [x] Tạo design tokens cho màu sắc, font và spacing.
- [x] Tổ chức thư mục và asset.
- [x] Xây dựng Button, Input, Card và Badge.
- [x] Tạo Header, Footer, Sidebar và bốn layout.
- [x] Xây dựng Home và danh sách Lessons.
- [x] Xây dựng trang luyện Listening mẫu.
- [x] Tích hợp AudioPlayer và transcript hoạt động.
- [x] Kiểm tra responsive và khả năng truy cập cơ bản.

## Chức năng của bộ khung trước RPG

- [x] Tìm tên/mô tả không phân biệt dấu và hoa/thường; kết hợp lọc trình độ/chủ đề; query string giữ bộ lọc.
- [x] 6 bài nghe, 4 chủ đề, 20 câu hỏi có giải thích, nhãn A1–B2.
- [x] 6 WAV PCM sinh từ giọng tiếng Anh cục bộ; 6 transcript JSON khớp thời gian.
- [x] Audio Play/Pause, seek, tiến/lùi 10 giây, tốc độ, âm lượng và thời lượng thật.
- [x] Transcript mặc định đóng, highlight theo audio, nhấn câu để tua, phóng to chữ.
- [x] Chọn đáp án bằng radio, chuyển/nhảy câu, feedback đúng/sai có icon và chữ.
- [x] Khóa đáp án đã kiểm tra; yêu cầu trả lời đủ câu trước nộp; modal xác nhận.
- [x] Kết quả lưu theo attempt ID, xem lại lời giải, luyện lại và lịch sử.
- [x] LocalStorage: bookmark, profile, preferences, draft và attempts.
- [x] Dashboard/progress tính từ lượt làm thật; biểu đồ 7 ngày, empty state khi chưa học.
- [x] Form login/register demo có thông báo rõ phạm vi, không lưu/gửi mật khẩu.
- [x] Settings tốc độ/âm lượng/chữ transcript/mục tiêu; profile tên/email.
- [x] Loading/error/retry cho tài nguyên; trang 404 và slug/ID không tìm thấy.
- [x] Focus-visible, skip link, form label, radio/range bàn phím, dialog có tên và Escape, reduced motion.
- [x] PROJECT_SPEC.md, AGENTS.md, TASKS.md và README.md.
- [x] Prettier cho mã nguồn; npm run format để tiếp tục giữ định dạng.

## Bằng chứng kiểm tra bộ khung trước RPG

### Tự động

- `npm test`: **8/8 đạt**. Kiểm tra grading có index 0, câu chưa trả lời và tất cả đúng; chuẩn hóa tìm kiếm tiếng Việt; cấu trúc WAV và mốc transcript của từng bài.
- `npm run build`: **đạt**, TypeScript strict và Vite production bundle.
- Audio đã được kiểm tra header RIFF/WAVE, thời lượng hợp lệ và timestamp cuối khớp độ dài PCM.

### Trình duyệt trong phiên triển khai

- Hoàn thành At the Coffee Shop, chủ động chọn sai một câu: kết quả **80%, 4/5**, lời giải đúng cho câu sai.
- Audio phát/tạm dừng được; tốc độ đổi sang 0.75×; seek bằng transcript tới khoảng 16 giây; slider + tua tiến hiển thị 10.1 giây; âm lượng đổi từ 0.80 xuống 0.79 bằng bàn phím.
- Space và ArrowDown chọn đáp án; Escape đóng dialog làm lại và trả focus về nút mở.
- Reload giữ bản nháp câu đã chọn; xác nhận làm lại xóa draft.
- Tìm `hieu sach` cùng trình độ B1 chỉ trả về A Little Bookshop; tìm không khớp hiện empty state và xóa filter được.
- Lưu A Little Bookshop, reload vẫn có trạng thái đã lưu.
- Dashboard phản ánh đúng 1 bài đã hoàn thành và 4/5 câu đúng từ lượt thử; không có số liệu seed giả.
- Kiểm tra các trang chính và các ID/slug/route không tồn tại tại 768px, nội dung hiển thị và không tràn ngang.
- Kiểm tra Home, Lessons, Detail, Practice, Dashboard, Login, Settings ở 360px: scrollWidth bằng clientWidth.
- Kiểm tra Home/Practice và menu tại 390px, cùng giao diện desktop khoảng 1265px. Đã sửa phần orbit minh họa gây tràn ngang mobile.
- Ảnh tham chiếu lưu tại docs/screenshots/home-desktop.png, home-mobile.png, practice-mobile.png.

### Giới hạn kiểm tra

Chưa chạy bộ E2E lặp lại tự động, screen reader, audit WCAG đầy đủ, thử mạng chậm/lỗi trong browser, storage quota, Safari/iOS, Firefox, hoặc kiểm tra bằng thiết bị thật. Error/retry đã có trong code nhưng chưa mô phỏng toàn bộ lỗi mạng trên UI. Các mục này nằm trong công việc tiếp theo, không phải tính năng backend đã triển khai.

## Giai đoạn tiếp theo

### 6. Hoàn thiện trước production

- [ ] Thêm E2E cho luồng chọn bài → audio → submit → result; bookmark/draft qua refresh; URL trực tiếp.
- [ ] Kiểm tra audio trên Safari/iOS và Android thật; lỗi tải, mạng chậm, file thiếu và range request.
- [ ] Audit tương phản toàn bộ token/trạng thái; screen reader, keyboard-only và zoom 200%.
- [ ] Thẩm định nội dung/nhãn CEFR và rà soát câu hỏi bởi người có chuyên môn.
- [ ] Thay giọng tổng hợp bằng audio được cấp phép; chuẩn hóa MP3, loudness và transcript đã biên tập.
- [ ] Dùng ảnh WebP 16:9 khi có asset chính thức; tối ưu font subset và bundle theo nhu cầu.
- [ ] Thêm schema validation/migration cho dữ liệu localStorage trước khi mở rộng cấu trúc.
- [ ] Chuẩn hóa API client/repository, loading/error theo API; thêm pagination khi thư viện lớn.
- [ ] Cấu hình SPA fallback, caching và kiểm tra deep link tại môi trường hosting được chọn.

### 7. Mở rộng backend sau bản báo cáo

- [ ] Thêm khôi phục mật khẩu và xác nhận email trên môi trường sử dụng thật.
- [ ] Chuyển nội dung câu hỏi và kiểm tra luật thưởng sang máy chủ nếu cần chống gian lận.
- [ ] Object storage/CDN cho audio, ảnh và transcript; quản lý quyền truy cập nếu cần.
- [ ] Chốt retention dữ liệu, quyền riêng tư, export/xóa tài khoản và backup theo yêu cầu sản phẩm.

### 8. Quản trị và trải nghiệm mở rộng

- [ ] `/admin`, `/admin/lessons`, `/admin/media` có kiểm tra quyền phía máy chủ.
- [ ] CMS quản lý bài, câu hỏi, audio, hình ảnh và transcript.
- [ ] Dark mode hoàn chỉnh dựa trên token, kiểm tra tương phản riêng.
- [ ] Mục tiêu/ngày, streak và nhắc học nếu được yêu cầu; không tạo automation ngoài phạm vi người dùng.
- [ ] Mở rộng loại câu hỏi, từ vựng, ghi chú và thống kê học tập.

## Quy tắc cập nhật

Đánh dấu hoàn thành chỉ sau khi chức năng tồn tại và kiểm tra thích hợp đạt. Ghi rõ công việc mới, phạm vi thay đổi, giới hạn kiểm tra và blocker thực tế. Không đánh dấu backend, đăng nhập thật hoặc production audit là hoàn thành khi mới có mock UI.
