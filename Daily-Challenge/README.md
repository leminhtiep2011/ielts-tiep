# Daily Challenge

Một khu vực ôn tập từ vựng ngắn theo ngày trong Tiep.

## Hoạt động
- **Flashcards:** lật thẻ xem nghĩa, phát âm bằng Web Speech API, ví dụ và đánh dấu từ đã thuộc.
- **Daily Quiz:** 10 câu hỏi từ vựng/ngày; bộ 10 từ được chọn ổn định theo ngày trên thiết bị.
- **Chuỗi 5 ngày:** ghi nhận ngày hoàn thành Daily Quiz và hiển thị tiến độ 5 ngày gần nhất.
- **Sổ tay từ vựng:** Flashcards có thể lấy thêm các mục đã lưu trong sổ tay của học sinh, nếu mục đó có nghĩa.

## Ngân hàng từ
Có sẵn 39 mục từ vựng học thuật/IELTS (nghĩa tiếng Việt, phiên âm, từ loại và ví dụ). Mỗi ngày chọn 10 từ dựa trên ngày địa phương; hôm sau bộ từ sẽ đổi.

## Lưu dữ liệu
Lưu trên localStorage của trình duyệt hiện tại, tách theo hồ sơ học sinh đang đăng nhập tại portal. Không gửi điểm Daily Challenge lên Google Sheet hoặc Supabase và chưa tự đồng bộ giữa các thiết bị. Nếu xóa dữ liệu trình duyệt thì lịch sử thử thách trên thiết bị đó cũng bị xóa.

## Kiểm tra mã
Workflow Pages chạy node --check với app.js và assets/daily-challenge-home.js trước khi deploy.
