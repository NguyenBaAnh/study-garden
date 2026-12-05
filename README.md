# Study Garden V2.3 - bản free ưu tiên chạy local

## Điểm đã cập nhật
- Nâng cấp mục **Lịch học / Thời khóa biểu** thành **bảng chi tiết theo khung giờ và từng ngày trong tuần**.
- Có sẵn **mẫu thời khóa biểu** giống phong cách planner học tập để sửa nhanh.
- Có thể **thêm / sửa / xóa từng hàng giờ** trong thời khóa biểu.
- Mục **Tập trung** đã hỗ trợ **chỉnh thời gian học và thời gian nghỉ**.
- Bộ đếm sẽ dùng đúng số phút bạn cài đặt và ghi nhận thống kê tương ứng.

## Cách chạy nhanh
- Mở terminal tại thư mục dự án, chạy `python -m http.server 8000`, rồi truy cập http://localhost:8000. Không mở trực tiếp index.html qua file:// vì ứng dụng dùng JavaScript module.
- Nếu không dùng Firebase thì app vẫn chạy bình thường bằng **localStorage + IndexedDB** trên trình duyệt.

## Firebase là gì?
- Firebase là **dịch vụ bên ngoài của Google**.
- Trong dự án này, Firebase **không bắt buộc**.
- Chỉ cần Firebase nếu bạn muốn:
  - đăng nhập online thật,
  - đồng bộ dữ liệu giữa nhiều máy,
  - nhắn tin realtime ổn định hơn.

## Firebase có free không?
Có. Firebase có gói miễn phí (**Spark Plan**) đủ tốt cho đồ án, demo, MVP nhỏ.

### Dùng free được khi:
- số người dùng còn ít,
- dữ liệu chưa lớn,
- chỉ dùng các tính năng cơ bản như Auth / Firestore mức nhẹ.

### Nếu muốn ưu tiên free tuyệt đối
- Cứ dùng bản hiện tại theo chế độ **local** là ổn nhất.
- Không cần mua server.
- Không cần trả phí Firebase.
- Chỉ cần trình duyệt là chạy được.

## Gợi ý cho bạn
Nếu mục tiêu hiện tại là:
- làm demo,
- nộp đồ án,
- dùng thử cá nhân,
- ưu tiên miễn phí,

thì **cứ giữ chế độ local trước**. Khi nào cần đồng bộ đa thiết bị thì mới gắn Firebase sau.

## V2.3: chỉnh ô và xuất Excel
- Trong Lịch học, bấm trực tiếp vào ô muốn sửa. Nhập nhiều dòng, bấm Lưu hoặc Ctrl+Enter; Esc hoặc Hủy để bỏ thay đổi.
- Bấm Xuất Excel để tải thời khóa biểu hiện tại dạng .xlsx (8 cột, màu pastel, xuống dòng, cố định hàng tiêu đề và cột giờ). Dữ liệu được ghi dạng văn bản, không thực thi công thức Excel.
- Chỉ xuất bảng thời khóa biểu cố định, không xuất lịch hẹn riêng. Không cần Firebase, CDN, API hay cài Excel để tạo file.
- Deploy: tải toàn bộ nội dung thư mục này lên repository GitHub, giữ nguyên .github/workflows/pages.yml. Settings > Pages > GitHub Actions. Nếu đã dùng Firebase, giữ lại config.js của bạn. Dùng lại cùng địa chỉ web để giữ dữ liệu cục bộ.
- Kiểm thử: `node tests/unit.cjs`; `node tests/excel_test.cjs`; `python tests/timetable_test.py` khi server đang chạy cổng 8765 (cần Playwright, Chromium và openpyxl).

## Âm thanh học tập V2.3
Trong Tập trung, dán link YouTube hoặc open.spotify.com, bấm Phát nhạc rồi dùng nút phát của trình nhúng. Có thể lưu tên và liên kết, phát lại, xóa, dừng. Không cần API key hoặc gói trả phí của dự án. Cần Internet; quảng cáo, giới hạn phát và quyền nhúng do nhà cung cấp quyết định. Một số nội dung Spotify chỉ có bản xem trước. Trình phát giữ nguyên khi cập nhật Pomodoro, dừng khi rời trang Tập trung hoặc đăng xuất. Danh sách liên kết lưu theo tài khoản.
Kiểm thử: `node tests/music_test.cjs`.

## V2.4 - Danh bạ trò chuyện
Mở Trò chuyện để xem danh bạ, tìm theo email (không phân biệt hoa thường), chọn người nhận hoặc làm mới. Tài khoản đang dùng không xuất hiện. Chế độ local chỉ liệt kê tài khoản đăng ký trong cùng trình duyệt. Firebase liệt kê hồ sơ `profiles` được tạo khi người dùng đăng nhập vào Study Garden; không truy cập danh sách quản trị Firebase Auth. Quy tắc Firestore hiện có cho phép người đã xác thực đọc email hồ sơ, vì vậy chỉ dùng cho nhóm tin cậy; email sẽ hiển thị cho thành viên khác. Không cần nâng cấp Blaze. Giữ nguyên config.js khi cập nhật.

## V2.5 - thu muc, biet danh, thong bao
- Tài liệu và Kỷ niệm: thư mục riêng, thư mục con, breadcrumb, hiển thị tên file gốc (file upload) và URL cho liên kết; có thể di chuyển tệp. File cũ nằm ở vị trí cũ, album cũ nằm tại gốc.
- Chat: biệt danh cá nhân cho từng người, lưu trong garden riêng; tìm theo biệt danh. Bộ đếm đỏ theo tin nhận chưa đọc, tối đa 100 tin gần nhất mỗi phòng; dấu đã đọc lưu theo tài khoản trên từng trình duyệt. Thông báo trong trang và chuông khi trang mở; cấp quyền trình duyệt nếu muốn thông báo hệ thống khi tab ẩn. Không có push khi đóng trang. Tin cũ chưa đánh dấu có thể hiện là chưa đọc.
- Hiệu ứng đầu lâu rơi thay hoa; vẫn giữ nền cẩm tú cầu.
- Không cần đổi Firestore Rules V2.4. Giữ nguyên config.js đang kết nối Firebase khi cập nhật. Không xóa .git, Local Storage, IndexedDB. Nếu dùng Git, kiểm tra git status trước khi commit.
- Thử bằng hai tài khoản ở hai trình duyệt; mở trang ngoài Chat, gửi tin từ tài khoản khác, kiểm tra huy hiệu, mở cuộc trò chuyện để xóa số. Tính năng thông báo hệ thống phụ thuộc quyền trình duyệt. Dữ liệu tệp upload vẫn lưu cục bộ.
