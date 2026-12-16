# Trả lời checklist design MVP và câu hỏi mở (lần 2)

> **CHỈ LÀ LOG.** Không dùng file này làm nguồn tham chiếu. Nguồn chính là `doc/po/prd/prd-tn02.md` và `doc/ba/srs/srs-tn02.md` (§11 Lịch sử thay đổi).

**Bối cảnh**: sau khi đối chiếu design PX 19 với SRS, người dùng trả lời checklist design và 9 câu hỏi mở ngày 27/11/2026.

**Quyết định**

| Mục | Trả lời của người dùng | Đã sửa trong |
|---|---|---|
| 1.1 | Bỏ ẩn / hiện lại danh mục. Danh mục app đưa ra là cố định, không xoá. Danh mục tự tạo xoá được, có xác nhận | PRD §3, US1.2 · SRS BR-13, BR-14, BR-15, SCR-05, SCR-06 |
| 1.7 | Hỏi nội dung MSG-11 | SRS MSG-11 viết lại |
| 2.6 | Giữ chi tiết ngân sách theo tuần như design | PRD §3, US2.2 AC05 · SRS BR-40, SCR-12, UC-06 mới |
| 2.7 | Ghi rõ nội dung cần đổi | SRS MSG-13 theo chữ design |
| 2.9 | Sheet chọn danh mục: danh mục đã có ngân sách hiện nhưng disabled | PRD US2.1 AC01 · SRS SCR-08 |
| 2.10 | Gợi ý AI: Đồng ý thì tạo ngay; Chỉnh sửa thì mở màn tạo ngân sách đã điền số AI gợi ý | PRD US2.1 AC02 · SRS BR-20, MSG-28 |
| 2.12 | Không cần xác nhận xoá ngân sách vì tạo lại bằng AI dễ | SRS BR-41, bỏ MSG-14 |
| 3.1, 3.2 | Không dùng banner; chạm thẻ ngân sách mở chi tiết ngân sách | PRD §4.3, US3.1 · SRS bỏ BR-19, MSG-15, MSG-16, UC-06 cũ |
| Q1 | Bộ danh mục có sẵn theo design hiện tại | SRS BR-11 |
| Q2 | Nhóm Các khoản thu nhập = Thu; các nhóm còn lại = Chi | SRS BR-11 |
| Q3 | 30 danh mục tính toàn app | SRS BR-12 |
| Q4 | Dùng "Chưa phân loại" thay "Khác" | SRS BR-16 (bỏ) |
| Q5 | Danh mục tự tạo sửa và đổi nhóm được; danh mục hệ thống không sửa. Xoá danh mục thì giao dịch chuyển sang "Chưa phân loại" | SRS BR-13, BR-15 |
| Q6 | Ngân sách đặt được cho nhóm Đầu tư tiết kiệm, Quản lý nợ; đã có design | SRS BR-17 |
| Q7 | Thu nhập lấy từ onboarding, sửa được; không sửa thì coi là thu cố định hằng tháng làm mức chuẩn cho AI | SRS BR-39 |
| Q8 | Màu ngẫu nhiên, đạt tương phản; nền = màu biểu tượng + 10% opacity (design hiện chưa theo) | SRS BR-38 |
| Q9 | Đọc PRD: không yêu cầu màn chi tiết → bỏ qua. Nhưng mục 2.6 đã chốt giữ chi tiết theo tuần, nên màn chi tiết được thêm vào PRD | PRD §3 |

**Hệ quả**
- Mâu thuẫn xoá danh mục: người dùng chốt ngày 27/11/2026 giữ giao dịch, chuyển sang "Chưa phân loại".
- Prototype trong `design/prototype/` dựng theo SRS cũ, cần dựng lại.
