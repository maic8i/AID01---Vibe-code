# Chốt 5 điểm lệch giữa design PX 19 và SRS TN02

> **CHỈ LÀ LOG.** Không dùng file này làm nguồn tham chiếu khi dựng prototype hay viết spec. Nguồn chính là `doc/ba/srs/srs-tn02.md`.

**Bối cảnh**: đối chiếu file Figma "PX 19 - design" (trang Ver 2) với SRS TN02 ngày 27/11/2026 (`design/doi-chieu-figma.md`), thấy 5 điểm design khác SRS. Người dùng chốt ngày 27/11/2026.

**Quyết định**

| # | Điểm lệch | Chốt |
|---|---|---|
| 1 | Design chia danh mục theo 7 nhóm; SRS chỉ có loại Chi/Thu | Sửa SRS theo design: 7 nhóm |
| 2 | Design có popup "Áp dụng mức này mỗi tháng?" với lựa chọn "Chỉ tháng này thôi"; SRS BR-17 luôn lặp lại | Bỏ màn này khỏi MVP, làm ở phase sau |
| 3 | Gợi ý ngân sách: design dùng Rolly AI theo mức thu nhập; SRS BR-20 dùng chi tháng trước | Sửa SRS theo design |
| 4 | Màu danh mục: design cho chọn tự do; SRS BR-13 bảng 12 màu | Sửa SRS theo design |
| 5 | Design có màn chi tiết ngân sách theo tuần; ngân sách tuần ngoài phạm vi MVP | Bỏ luồng theo tuần, cân nhắc ở phase sau |

**Hệ quả**
- SRS đã cập nhật điểm 1, 3, 4 ngày 27/11/2026 (SRS §11).
- Design bỏ qua frame `326:12380` (Tạo ngân sách với gợi ý từ AI) và phần theo tuần của `167:83004` trong MVP.
- Việc cụ thể theo dõi trong phiên làm việc, không lưu repo.
