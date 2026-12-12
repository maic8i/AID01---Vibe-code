# Trả lời các câu hỏi mở còn lại (lần 4)

> **CHỈ LÀ LOG.** Không dùng file này làm nguồn tham chiếu. Nguồn chính là `doc/po/prd/prd-tn02.md` và `doc/ba/srs/srs-tn02.md` (§11).

**Bối cảnh**: sau khi cập nhật PRD/SRS lần 2, còn 5 chỗ `[THIẾU]`. Người dùng trả lời ngày 27/11/2026.

**Quyết định**

| Câu hỏi | Trả lời | Đã sửa trong |
|---|---|---|
| Giới hạn 30 có tính 22 danh mục hệ thống không | Không tính; nâng giới hạn lên 40 toàn app → tự tạo tối đa 18 | SRS BR-12, MSG-10 · PRD §5 |
| "Chưa phân loại" là danh mục hay nhóm | Người dùng hỏi ý Design. Design đề xuất: một danh mục hệ thống ẩn, chỉ nhận giao dịch của danh mục bị xoá; người dùng sửa giao dịch để gán danh mục mới | SRS BR-11, §4.2 · PRD §5 |
| Hạn mức tuần, tuần bắt đầu thứ mấy | Tuần theo lịch, bắt đầu thứ Hai; hạn mức tuần = ngân sách / số tuần trung bình của tháng (4 đến 4,5 tuần) | SRS BR-40 · PRD §5 |
| Nhãn 3 trạng thái | Tốt / Sắp vượt (80%) / Đã vượt (> 100%); design đã bổ sung (frame 167:82915) | SRS BR-18, §4.1 · PRD §5 |
| Gợi ý AI cần mạng không, thu nhập có lên server không | App luôn cần mạng; không có mạng thì không làm gì được | SRS §10, Actor |

**Hệ quả**
- Đổi giả định của đề gốc "dữ liệu lưu trên máy" sang luôn cần mạng.
- Còn `[THIẾU]`: làm tròn hạn mức tuần (design 1.246.000đ không khớp 5.000.000 / 4), tuần vắt 2 tháng, màn mất mạng, loại Thu/Chi của giao dịch trong "Chưa phân loại".
- Design: frame "Chỉnh sửa ngân sách" (1368:60079) vẫn có toggle "Lặp lại hàng tháng" và danh mục chưa khoá, khác SRS SCR-08.
