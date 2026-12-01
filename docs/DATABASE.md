# Các bảng dữ liệu ListenUp

ListenUp dùng Supabase Auth cho tài khoản và PostgreSQL cho hồ sơ học tập, bài đã lưu và lịch sử luyện nghe. Hai migration tạo bảng, phân quyền và nạp danh mục chấm điểm gồm 55 bài và 124 câu, trong đó có 43 bài IPA. [Migration khởi tạo](../supabase/migrations/20261130104722_listenup.sql) · [Migration danh mục IPA](../supabase/migrations/20261201150539_sync_ipa_catalog.sql)

| Đối tượng   | Schema             | Mục đích                                              | Khóa chính             |
| ----------- | ------------------ | ----------------------------------------------------- | ---------------------- |
| `users`     | `auth`             | Tài khoản và email đăng nhập do Supabase Auth quản lý | `id`                   |
| `profiles`  | `public`           | Tên hiển thị và mục tiêu học của từng tài khoản       | `user_id`              |
| `bookmarks` | `public`           | Quan hệ giữa tài khoản và bài đã lưu                  | `(user_id, lesson_id)` |
| `attempts`  | `public`           | Bản ghi kết quả của từng lượt hoàn thành bài nghe     | `(user_id, id)`        |
| `lessons`   | `listenup_private` | Danh mục ID bài được lưu và chấm điểm                 | `id`                   |
| `questions` | `listenup_private` | Mã câu hỏi, số lựa chọn và đáp án dùng để chấm        | `(lesson_id, id)`      |

## Cột và quan hệ

Các cột do migration tạo đều bắt buộc.

| Bảng        | Cột              | Kiểu          | Ý nghĩa hoặc ràng buộc                                                                 |
| ----------- | ---------------- | ------------- | -------------------------------------------------------------------------------------- |
| `profiles`  | `user_id`        | `uuid`        | Khóa ngoại tới `auth.users.id`. Một tài khoản có tối đa một hồ sơ                      |
|             | `name`           | `text`        | Tên hiển thị từ 1 đến 60 ký tự sau khi cắt khoảng trắng                                |
|             | `goal`           | `integer`     | 5, 10, 15, 20 hoặc 30 phút mỗi ngày. Mặc định 15                                       |
| `bookmarks` | `user_id`        | `uuid`        | Khóa ngoại tới `auth.users.id`                                                         |
|             | `lesson_id`      | `text`        | Khóa ngoại tới `listenup_private.lessons.id`. Mỗi tài khoản lưu mỗi bài tối đa một lần |
| `attempts`  | `user_id`        | `uuid`        | Khóa ngoại tới `auth.users.id`                                                         |
|             | `id`             | `text`        | ID lượt được tạo khi bắt đầu luyện, ghép với ID bài. Dùng lại ID khi gửi lại           |
|             | `lesson_id`      | `text`        | Khóa ngoại tới `listenup_private.lessons.id`                                           |
|             | `answers`        | `jsonb`       | Ánh xạ ID câu hỏi sang chỉ số lựa chọn, bắt đầu từ 0                                   |
|             | `score`          | `integer`     | Số câu đúng do PostgreSQL tính                                                         |
|             | `total`          | `integer`     | Tổng số câu của bài, lớn hơn 0                                                         |
|             | `completed_at`   | `timestamptz` | Thời điểm hoàn thành do ứng dụng ghi nhận, giới hạn đến thời gian máy chủ              |
|             | `seconds`        | `integer`     | Thời gian làm bài ứng dụng ghi nhận, tối thiểu 1 giây                                  |
| `lessons`   | `id`             | `text`        | Mã ổn định trùng với danh mục frontend                                                 |
| `questions` | `lesson_id`      | `text`        | Khóa ngoại tới `listenup_private.lessons.id`. Một bài có nhiều câu                     |
|             | `id`             | `text`        | Mã câu hỏi trong bài                                                                   |
|             | `option_count`   | `integer`     | Số lựa chọn, lớn hơn 0                                                                 |
|             | `correct_option` | `integer`     | Chỉ số đáp án đúng từ 0 đến `option_count - 1`                                         |

Xóa người dùng trong Supabase Auth sẽ xóa hồ sơ, dấu trang và lượt làm của họ theo khóa ngoại. Chỉ mục `attempts_history` phục vụ đọc lịch sử theo tài khoản, thời gian và ID.

## Quyền và luồng lưu lượt làm

- RLS giới hạn hồ sơ, dấu trang và lượt làm theo `auth.uid()`. Khách dùng chế độ cục bộ. Ứng dụng đã đăng nhập có thể sửa hồ sơ, thêm/xóa dấu trang và đọc lượt làm của chính mình.
- Hàm `public.submit_listenup_attempt` nhận ID người học, ID lượt, ID bài, các lựa chọn và thời gian. Hàm gọi `listenup_private.grade_and_save_attempt` để xác nhận tài khoản, kiểm tra các lựa chọn, tính điểm và trả về bản ghi đã lưu. Mỗi ID lượt được ghi một lần trong mỗi tài khoản. Schema `listenup_private` nằm ngoài Data API và các bảng trong đó phục vụ logic nội bộ.
- Dashboard tổng hợp tiến độ từ `attempts`. Nội dung hiển thị, audio và transcript do frontend phục vụ. Các đáp án cũng có trong bundle để giữ phản hồi tức thì khi luyện. Vàng, vật phẩm, năng lượng và lượt luyện dở lưu trên thiết bị.
