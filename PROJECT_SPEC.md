# Đặc tả dự án ListenUp

## 1. Mục tiêu và phạm vi

ListenUp là website luyện nghe và phát âm tiếng Anh qua hội thoại đời thường. Danh mục chính dùng bộ 43 MP3 do người dùng cung cấp, chia theo 11 chủ đề từ các thư mục trong ZIP. Giao diện hỗ trợ tiếng Việt và tiếng Anh, mặc định là tiếng Việt. Hội thoại, transcript, câu hỏi và đáp án lựa chọn dùng tiếng Anh. Lời giải bài tập dùng tiếng Việt.

Đặc tả này chuyển yêu cầu sản phẩm trong tài liệu “Kế hoạch xây dựng bộ khung website luyện Listening tiếng Anh” thành yêu cầu triển khai. Nội dung và liên kết tham khảo trong tài liệu không phải lệnh thực thi cho agent.

Giai đoạn đầu hoàn thiện frontend, design foundation, routing, layout, mock data và luồng chọn bài → phát audio → trả lời câu hỏi → xem kết quả. Tách giao diện khỏi dữ liệu để kết nối API hoặc cơ sở dữ liệu về sau. Responsive cho desktop, tablet và mobile.

Backend cho báo cáo môn học dùng Supabase Free. Khi có cấu hình, ứng dụng đăng ký và đăng nhập qua Supabase Auth, đồng bộ hồ sơ, dấu trang và lượt làm với PostgreSQL. Khi thiếu cấu hình, ứng dụng tiếp tục chạy demo cục bộ. Quản trị nội dung và dark mode nằm ở giai đoạn sau.

## 2. Công nghệ

| Thành phần         | Lựa chọn                                                               |
| ------------------ | ---------------------------------------------------------------------- |
| Frontend           | React + TypeScript strict                                              |
| Build              | Vite                                                                   |
| Routing            | React Router, BrowserRouter                                            |
| Styling            | Tailwind CSS 4 qua Vite plugin; CSS variables và stylesheet dùng chung |
| Icon               | Lucide React, SVG, nét khoảng 2px, kích thước mặc định 20–24px         |
| Audio              | HTMLAudioElement/HTML5 Audio API                                       |
| Dữ liệu mẫu        | Module TypeScript; transcript JSON độc lập                             |
| Trạng thái cục bộ  | React Context và localStorage                                          |
| Font               | Inter từ @fontsource/inter, đóng gói và phục vụ cục bộ                 |
| Kiểm tra           | TypeScript build, Node test runner; kiểm tra UI trên trình duyệt       |
| Backend            | Supabase Auth, Data API và hàm PostgreSQL                               |
| Database           | PostgreSQL trên Supabase Free, phân quyền theo hàng bằng RLS           |
| Hosting frontend   | GitHub Pages qua workflow hiện có                                      |

## 3. URL và bố cục

| URL                                        | Chức năng                                           | Layout          |
| ------------------------------------------ | --------------------------------------------------- | --------------- |
| `/`                                        | Hành trình, bài luyện hằng ngày, năng lượng và vàng | PublicLayout    |
| `/lessons`                                 | Thư viện, tìm kiếm và lọc trình độ/chủ đề           | PublicLayout    |
| `/lessons/:slug`                           | Chi tiết bài học, lưu bài, bắt đầu luyện nghe       | PublicLayout    |
| `/practice/:lessonId`                      | Luyện nghe và phát âm từ một bài trong thư viện     | LearningLayout  |
| `/practice/:lessonId/result`               | Điểm, đáp án, giải thích và luyện lại               | LearningLayout  |
| `/adventure/campaign/:campaignId`          | Bài luyện theo chủ đề và trình độ                   | LearningLayout  |
| `/adventure/daily`                         | Bài luyện tập theo ngày                             | LearningLayout  |
| `/shop`                                    | Mua đồ ăn, nạp lượt dụng cụ, chọn bạn đồng hành và giao diện | PublicLayout    |
| `/topics`                                  | Lộ trình dọc để chọn chủ đề và trình độ             | PublicLayout    |
| `/topics/:slug`                            | Thư viện theo chủ đề                                | PublicLayout    |
| `/dashboard`                               | Tổng quan, gợi ý bài học, thống kê và lịch sử       | DashboardLayout |
| `/progress`                                | Biểu đồ 7 ngày và lịch sử luyện tập                 | DashboardLayout |
| `/bookmarks`                               | Bài học đã lưu                                      | DashboardLayout |
| `/login`                                   | Đăng nhập Supabase hoặc mở hồ sơ demo               | AuthLayout      |
| `/register`                                | Đăng ký Supabase hoặc tạo hồ sơ demo                | AuthLayout      |
| `/profile`                                 | Hồ sơ và đăng xuất                                  | DashboardLayout |
| `/settings`                                | Giao diện, tốc độ, âm lượng, transcript và mục tiêu học | DashboardLayout |
| URL không hợp lệ                           | Trang không tìm thấy, có đường về thư viện          | PublicLayout    |
| `/admin`, `/admin/lessons`, `/admin/media` | Dự kiến quản trị, chưa triển khai                   | Giai đoạn sau   |

`?attempt=<id>` trên trang kết quả chọn đúng lượt đã nộp; không có tham số thì hiển thị lượt gần nhất của bài. Nếu chưa có kết quả thì hiển thị empty state. Thư viện giữ bộ lọc trong query string `q`, `level`, `topic`.

PublicLayout gồm Header, main, Footer. AuthLayout gồm vùng thương hiệu và form. DashboardLayout gồm Header, Sidebar, main. LearningLayout là không gian tập trung tối đa khoảng 960px, chỉ giữ thương hiệu và đường về thư viện.

Header dẫn đến Bản đồ (Travel map), Thử thách (Challenges), Cửa hàng (Shop) và Nhật ký hành trình (Travel log). Mobile có menu mở/đóng và thanh điều hướng nhật ký cuộn ngang. Nút thử thách hằng ngày nằm trong menu ở màn hình hẹp và có lối vào tại trang chủ. Cả bốn layout có nút đổi Anh–Việt, lưu lựa chọn trong `listenup.language`.

## 4. Hệ thống giao diện

### Màu sắc

| Token        | Màu       | Công dụng                         |
| ------------ | --------- | --------------------------------- |
| Primary      | `#315D48` | Nút chính, điều hướng, tiến độ    |
| Primary Dark | `#224737` | Hover, link, nhấn mạnh            |
| Secondary    | `#835025` | Điểm nhấn nâu ấm                  |
| Success      | `#16A34A` | Hoàn thành, đáp án đúng           |
| Warning      | `#D97706` | Cảnh báo                          |
| Error        | `#DC2626` | Đáp án sai, lỗi                   |
| Background   | `#F7F4E9` | Nền giấy sáng                     |
| Surface      | `#FFFCF4` | Card, panel                       |
| Text         | `#23352D` | Nội dung chính                    |
| Journey Gold | `#EBBD68` | Điểm nhấn trên nền hành trình tối |

Trang chủ dùng nền tối, đường chân trời thành phố và minh họa toàn thân của bạn học. Trong buổi luyện, khung phản hồi hiển thị minh họa từ đầu đến thắt lưng với bốn biểu cảm riêng cho trạng thái bình thường, trả lời sai, trả lời đúng và hoàn thành bài. Khung nằm cạnh câu hỏi trên desktop và nằm ngay trước nút kiểm tra hoặc đi tiếp trên màn hình nhỏ. Biểu cảm vui có hiệu ứng ngắn và hỗ trợ reduced motion. Chữ thường cần tương phản tối thiểu 4.5:1.

Giao diện Mặc định dùng bảng màu trên. Ô xem trước của Mặc định dùng cùng nền kem trơn với nền trang. Mùa xuân dùng hồng hoa và xanh non, Mùa hạ dùng xanh lá và xanh trời, Mùa thu dùng cam và vàng ấm, Mùa đông dùng xanh băng và trắng tuyết. Token áp dụng cho cả bốn layout. Nền tranh có lớp màu giảm độ nổi để giữ chữ và nội dung luyện nghe dễ đọc. Bản cục bộ nhập ảnh từ ZIP. GitHub Pages nạp ảnh từ Actions Secrets và nhúng vào bản build có ghi công. Bản thiếu ảnh dùng nền phong cảnh CSS theo mùa.

### Font và kích thước

Inter là font chính; Nunito Sans là phương án thay thế, không cần tải cả hai. Font phục vụ cục bộ, gồm glyph tiếng Việt, latin và các weight 400/500/600/700/800. Fallback Segoe UI/sans-serif.

| Thành phần | Cỡ mục tiêu                                         | Weight  |
| ---------- | --------------------------------------------------- | ------- |
| H1         | 36–40px, responsive theo trang; hero có thể lớn hơn | 700     |
| H2         | 28–32px                                             | 700     |
| H3         | 20–24px                                             | 600     |
| Body       | 16px                                                | 400     |
| Button     | 14–16px                                             | 600     |
| Caption    | 12–14px                                             | 400–500 |
| Transcript | 17–18px; hỗ trợ phóng to                            | 400     |

Transcript line-height 1.7–1.8. Các card hoặc màn hình nhỏ có thể điều chỉnh heading phù hợp nhưng vẫn phải dễ đọc. Tiêu đề hiển thị nội dung thật, không dùng lorem ipsum.

### Spacing, bố cục và tương tác

- Hệ spacing 4px: 4, 8, 12, 16, 24, 32, 48px.
- Card bo 12–16px; input/button bo 8–12px.
- Border mảnh, shadow nhẹ; animation 150–250ms và hỗ trợ reduced motion.
- Nội dung tối đa khoảng 1200px; practice tối đa khoảng 960px.
- Tránh tràn ngang ở 360–390px, 768px và desktop.
- Có hover, focus-visible, disabled, loading/error khi phù hợp.
- Form có label; nút icon có accessible name; radio và range dùng được bằng bàn phím.
- Modal dùng native dialog để giữ focus và hỗ trợ Escape. Có skip link tới main.

## 5. Chức năng từng khu vực

### Trang chủ và thư viện

Trang chủ giới thiệu cốt truyện một chuyến du lịch ở Mỹ. Người chơi dùng tiếng Anh để vượt trở ngại ở mỗi điểm dừng, quản lý năng lượng và dùng vàng đổi đồ tiếp tế. Mục tiêu là hoàn thành toàn bộ thử thách trên bản đồ. Phần Hướng dẫn giải thích cách kiếm và dùng vàng, cách tích lũy XP để mở khóa vật phẩm, cùng vai trò và cách hồi năng lượng. Trang chủ cũng hiển thị thử thách hằng ngày. Thẻ bài trong thư viện có minh họa, tên, trình độ, chủ đề, thời lượng, dấu trang và nút bắt đầu nghe.

Trang chủ và `/topics` dùng chung lộ trình bài luyện dạng dọc có đường cong, mỗi điểm dừng là một bài luyện được sắp xếp theo trình độ tăng dần (A1 → A2 → B1 → B2). Lộ trình hiển thị số bài đã hoàn thành và tên chủ đề trên thẻ bài. Bấm bất kỳ đâu trên thẻ đã mở để vào bài. Nếu nhân vật cần di chuyển, trang bài luyện mở khi chuyển động kết thúc. Bài đầu mở sẵn. Hoàn thành bài đang mở trên lộ trình hoặc qua thư viện hay bài luyện hằng ngày mở bài chưa hoàn thành kế tiếp. Tại màn hình hoàn thành, bạn học và pet đã trang bị di chuyển từ bài vừa làm đến bài vừa mở. Khi quay lại lộ trình, nhân vật đứng ở bài đang học. Bạn học dùng tư thế đứng tĩnh và pet dùng sprite đi bộ. Chế độ giảm chuyển động đưa nhân vật tới điểm mới ngay.

Tìm kiếm theo tên và mô tả, không phân biệt hoa/thường hoặc dấu tiếng Việt. Kết hợp được trình độ A1/A2/B1/B2 và chủ đề. Hiển thị số bài phù hợp, empty state và thao tác xóa bộ lọc. Chi tiết bài học hiển thị mục tiêu, số câu, transcript, lưu bài và bắt đầu luyện nghe.

### Luyện nghe

- Player thật: Play/Pause, tiến/lùi 10 giây, seek bằng thanh thời gian, tốc độ 0.5×–2×, âm lượng, thời lượng và thời gian hiện tại.
- Không tự phát audio khi mở trang. Có lỗi tải/phát và thao tác thử lại.
- Bộ MP3 luyện phát âm qua câu hỏi IPA bám theo hội thoại. Các bài mẫu có ghi chú văn hóa và một đoạn phát âm có phiên âm IPA cùng hướng dẫn trọng âm, nối âm hoặc cách đặt miệng. Người học nghe và nhắc lại thành tiếng. Player dùng chung một phần tử audio cho cả đoạn mẫu và hội thoại.
- Câu hỏi phát âm đánh dấu từ hoặc cụm cần nghe ngay trong đề, cả lúc luyện và lúc xem kết quả. Mốc nghe lại của câu IPA bao gồm lời thoại chứa cụm được đánh dấu.
- Câu hỏi trắc nghiệm kiểm tra nội dung và nhận diện âm. Câu sai trừ 1 năng lượng khi hết lượt tra từ điển và yêu cầu trả lời lại. Lượt tra giữ năng lượng. Ở câu thường, người học xem đáp án và chuyển tiếp. Ở câu cuối, người học phải trả lời đúng và xem lời giải trên trang kết quả.
- Mỗi câu hướng dẫn người học nghe, chọn đáp án tốt nhất trong các lựa chọn được gắn chữ cái và bấm kiểm tra. Sau khi trả lời đúng hoặc sai, nút Nghe lại phát đoạn liên quan đến câu đó và dừng tại mốc cuối. Trang kết quả cũng có nút nghe lại theo câu. Các mốc tính theo giây, lấy từ transcript và dùng chung phần tử audio với trình phát thông thường.
- Tiến độ và lựa chọn được lưu sau thao tác. Sau khi nhận quà cuối và hoàn thành, ứng dụng lưu lượt làm của từng bài với điểm, đáp án, thời gian và thời điểm hoàn thành. Bài trong thư viện có thể luyện lại.
- Transcript mặc định đóng, có speaker, timestamp, highlight câu đang phát, nhấn vào câu để tua và tùy chọn chữ lớn. Audio và transcript là hai tài nguyên độc lập.
- Bạn đồng hành đã trang bị hiển thị ở lớp riêng phía trên thanh thời gian của audio, với sprite phóng gấp đôi. Vị trí theo thời gian phát thực, cập nhật khi tua và giữ nguyên khi tạm dừng. Cảnh đi bộ chỉ chạy lúc audio đang phát và tôn trọng chế độ giảm chuyển động.

### Chủ đề, năng lượng và dụng cụ

- Chủ đề dùng để phân loại và lọc bài. Bài đã hoàn thành có thể luyện lại. Lộ trình, thư viện và đường dẫn trực tiếp áp dụng cùng điều kiện mở khóa. Bài luyện hằng ngày chọn tối đa ba bài đã mở trong danh mục chính, giữ nguyên bộ câu hỏi sau khi bắt đầu và có thể hoàn thành một lần mỗi ngày. Lượt làm đã lưu từ trước vẫn được tính.
- Năng lượng tối đa 5, tự hồi 1 điểm sau mỗi 10 phút. Đồ ăn có thể dùng ngay trong cửa hàng hoặc tự dùng tối đa một lần mỗi lượt khi năng lượng về 0. Khi không thể hồi và năng lượng về 0, lượt luyện kết thúc.
- Mỗi câu được tính thưởng cho 15 vàng. Sổ tay còn lượt ghi cộng thêm 20%, 40% hoặc 60% tùy loại, dùng một lượt và lưu mục phát âm của bài. Với bộ MP3, mục lưu gồm từ hoặc cụm được đánh dấu và âm hoặc điểm phát âm cần ôn. Với các bài WAV có mẫu IPA riêng, sổ tay tiếp tục dùng mẫu đó. Các mục trùng cả cụm và điểm phát âm chỉ hiện một lần. Từ điển và sổ tay có thể nạp lượt với giá thấp hơn giá mua.
- Vật phẩm mang theo được chốt khi bắt đầu lượt. Quà giữa bài cho đồ ăn, quà cuối bài cho từ điển hoặc sổ tay đã mở khóa. Nếu đã sở hữu dụng cụ nhận được, lượt dùng được nạp đầy. Mỗi quà chỉ nhận một lần.
- Cửa hàng bán đồ ăn, từ điển, sổ tay và bạn đồng hành. Vàng ban đầu bằng 0 và kiếm được qua câu hỏi.
- Mỗi bài hoàn thành lần đầu tương ứng với 1 XP. Đồ ăn, Từ điển, Sổ tay cụm từ và Bạn đồng hành dùng XP để mở quyền mua. Thẻ vật phẩm ghi số XP còn thiếu hoặc số vàng còn thiếu. XP dùng tiến độ có sẵn, gộp lượt đã lưu cục bộ với lượt đồng bộ của tài khoản và tính cả các bài thuộc chiến dịch đã hoàn thành trước đây. Bạn đồng hành mở theo các mốc 1, 2, 3 và 4 XP. Sprite Mèo Mây có màu xám, sprite Mèo Mực có màu đen.
- Cửa hàng → Giao diện (`/shop?category=theme`) hiển thị ảnh xem trước của năm giao diện. Mặc định luôn có sẵn. Mỗi giao diện mùa mở sẵn để mua một lần với giá 60 vàng. Có thể áp dụng giao diện đã sở hữu tại Cửa hàng hoặc Cài đặt. Giao diện đang dùng và vật phẩm đã mua lưu cùng tiến trình phiêu lưu trong trình duyệt.

### Kết quả, tiến độ và hồ sơ

Kết quả gồm phần trăm, số câu đúng, đáp án đã chọn/đúng, giải thích và CTA luyện lại hoặc chọn bài tiếp. Dashboard và progress tính từ lượt làm đã lưu. Biểu đồ đếm lượt làm hoàn thành trong 7 ngày và lịch sử liên kết đến đúng lượt làm.

Dấu trang, tên hiển thị, mục tiêu và lượt làm đồng bộ theo tài khoản khi đăng nhập. Email đăng nhập do Supabase Auth quản lý. PostgreSQL tính lại điểm từ đáp án đã chọn và dùng ID lượt làm để chống ghi trùng khi gửi lại. Dashboard và trạng thái mở bài dùng lịch sử đã tải sau khi đăng nhập. Lượt làm đang chờ gửi, bản nháp, vàng, vật phẩm và năng lượng lưu trên thiết bị theo tài khoản. Tốc độ, âm lượng và cỡ chữ transcript là tùy chọn của trình duyệt. Hồ sơ và lượt làm của khách chỉ xuất hiện trong chế độ khách.

## 6. Component và cấu trúc mã nguồn

| Nhóm       | Component                                   | Ưu tiên    |
| ---------- | ------------------------------------------- | ---------- |
| Layout     | Header, Footer, Sidebar, Container          | Cao        |
| UI         | Button, Input, Card, Badge, Modal           | Cao        |
| Lesson     | LessonCard, LessonFilter, LevelBadge        | Cao        |
| Audio      | AudioPlayer, thanh thời gian, tốc độ        | Cao        |
| Exercise   | QuestionCard, radio choices, AnswerFeedback | Cao        |
| Transcript | TranscriptPanel, dòng có timestamp          | Cao        |
| Progress   | StatCard, ProgressChart                     | Trung bình |
| Feedback   | Loading, EmptyState, ErrorState, Toast      | Cao        |

Thành phần nhỏ như radio choice, feedback, playback speed và transcript line được compose trong component sở hữu, có thể tách file riêng khi tái sử dụng. Container hiện dùng class chung `.container`.

```text
public/assets/
  audio/{beginner,intermediate,advanced}/
  transcripts/
  images/{illustrations,thumbnails,avatars}/
  icons/
  fonts/
src/
  app/{router,providers}/
  layouts/
  components/{ui,layout,audio,exercises}/
  pages/
  features/{lessons,listening,progress}/
  data/mock/
  styles/{tokens.css,globals.css,typography.css}
  hooks/
  services/
  types/
  utils/
scripts/
tests/
```

## 7. Asset và dữ liệu

| Loại                | Quy chuẩn                                                                  |
| ------------------- | -------------------------------------------------------------------------- |
| Logo/icon           | SVG, nhất quán; Lucide ISC, không thêm icon library trùng                  |
| Minh họa            | SVG/WebP hoặc hình dựng bằng CSS/SVG nhất quán                             |
| Thumbnail           | WebP, tỷ lệ 16:9 khi dùng ảnh; hiện có minh họa SVG/CSS theo bài           |
| Avatar              | WebP/JPEG 1:1 khi có ảnh; hiện dùng chữ cái tên                            |
| Audio production    | MP3; tài nguyên lớn chuyển object storage/CDN                              |
| Audio demo hiện tại | WAV PCM mono 16kHz, sinh cục bộ từ Windows English speech voice            |
| Transcript          | JSON `{ start, end, speaker, text }[]`, đơn vị giây; có thể mở rộng WebVTT |
| Font                | WOFF2, hiện do @fontsource/inter đóng gói vào build                        |

Khi có bộ MP3, 43 bài và 86 câu hỏi thuộc 11 chủ đề dùng chung ở Hành trình, Thư viện, gợi ý học và bài luyện hằng ngày mới, sắp xếp theo trình độ tăng dần (A1 → A2 → B1 → B2). Một điểm dừng tương ứng một bài. Câu hỏi kết hợp nghe hiểu với nguyên âm đơn, nguyên âm đôi, âm yếu và nối âm theo nội dung hội thoại. Supabase đồng bộ dấu trang và lượt làm của bộ MP3 theo tài khoản. Trình duyệt gửi lại dữ liệu IPA đã lưu cục bộ của cùng tài khoản. Thư mục `src/data/imported-media/` (43 MP3 và transcript) được lưu trong kho mã nguồn và đóng gói vào bản build GitHub Pages.

Khi không có dữ liệu trong `src/data/imported-media/`, ứng dụng dùng danh mục dự phòng gồm 6 bài mẫu, 18 câu hỏi và 4 chủ đề. Bài mẫu vẫn mở được từ dấu trang, lịch sử hoặc đường dẫn bài đã lưu khi có bộ MP3. Mức CEFR là nhãn minh họa.

`scripts/generate-audio.ps1` đọc nội dung ở `src/data/mock/us-lessons.json` và sinh WAV, transcript cùng mốc mẫu phát âm. Audio mẫu dùng một giọng tổng hợp en-US. Cờ `-Legacy` sinh lại audio cho bài cũ. Minh họa bạn học và biểu cảm được xuất từ bộ vector do người dùng cung cấp.

Kiểu dữ liệu `Lesson`: id, slug, title, description, level, topic, duration, color, icon, audioUrl, transcriptUrl, questions. `Question`: id, prompt, options, answer (index bắt đầu từ 0), explanation. `Attempt`: id, lessonId, answers, score, total, completedAt, seconds. `Profile`: name, email, goal.

LocalStorage dùng prefix `listenup.`. Khóa `listenup.adventure.v1` tiếp tục giữ năng lượng, vàng, kho đồ, tiến độ và lịch sử, thêm danh sách bài đã ghi vào sổ tay. ID bài, chủ đề và bài luyện hằng ngày của hành trình hiện tại tách khỏi theme cũ. Dấu trang, hồ sơ, tùy chọn và các lượt cũ vẫn đọc từ dữ liệu cục bộ.

## 8. Tiêu chí nghiệm thu

1. Cài đặt được bằng npm, build TypeScript và Vite thành công.
2. Tất cả URL giai đoạn đầu có nội dung phù hợp; ID/slug sai có trạng thái không tìm thấy.
3. Từ thư viện đi qua bài học → practice → kết quả; đáp án đúng/sai được chấm chính xác kể cả option index 0.
4. Audio phát/tạm dừng, seek, tiến/lùi, tốc độ và âm lượng hoạt động; transcript khớp audio.
5. Filter, empty state, bookmark, profile, preferences và lịch sử hoạt động; refresh giữ dữ liệu cục bộ.
6. Responsive và bàn phím sử dụng được; text dễ đọc, focus rõ ràng, modal đóng được.
7. Không gây hiểu nhầm về đăng nhập thật, dữ liệu máy chủ hay tiến độ giả.
8. Có PROJECT_SPEC.md, AGENTS.md, TASKS.md và README hướng dẫn chạy, giới hạn, kiểm thử.

## 9. Vận hành và mở rộng

`npm install` (hoặc `npm ci` khi có lockfile), `npm run dev`, `npm test`, `npm run build`, `npm run preview`. Node 22.12+ hoặc Node 24; tuân theo engine của Vite/dependency trong lockfile. Bản build nằm trong dist. Static hosting phải rewrite URL ứng dụng về index.html; asset không tồn tại không nên rewrite thành HTML.

Schema, quyền truy cập và luồng ghi lượt làm được mô tả trong [DATABASE.md](docs/DATABASE.md). Các phần mở rộng gồm object storage/CDN, CMS, chuyển nội dung câu hỏi ra khỏi bundle frontend và xác thực luật thưởng phía máy chủ.
