# SCR-08: giữ chip "Tháng trước chi …" (bản tham khảo Mobbin)

> **CHỈ LÀ LOG.** Không dùng làm nguồn tham chiếu. Nguồn chính: `doc/ba/srs/srs-tn02.md`, `planning/ke-hoach.md`.

**Bối cảnh**: dựng bản prototype tham khảo Mobbin (`design/prototype-react/mobbin.html`), ngày 01/12/2026. SCR-08 thêm chip lấy theo Rocket Money add-budget:2 (mức "Average" cạnh danh mục). SRS hiện chỉ có gợi ý AI theo thu nhập (BR-20), không có gợi ý theo chi tiêu tháng trước.

**Quyết định**: người dùng chốt giữ chip.
- Chỉ hiện khi tạo mới (không hiện khi sửa), đã chọn danh mục, và tháng trước danh mục đó có chi > 0.
- Nội dung "Tháng trước chi {số tiền}". Chạm để điền hạn mức = số đã chi tháng trước làm tròn lên bội 50.000đ (`CFG.roundTo`); không tự điền.
- Không thay gợi ý AI (BR-20); hai cách gợi ý cùng tồn tại.

**Hệ quả**
- BA cần thêm vào SRS: một dòng ở SCR-08 (§7) và một BR mới, kèm 2 chỗ [THIẾU]: (1) "tháng trước" tính theo tháng lịch liền trước hay trung bình nhiều tháng (Rocket Money ghi "Average"); (2) có làm tròn không, làm tròn bao nhiêu.
- Design không sửa `doc/ba/` (quy tắc repo), nên ghi việc này vào `planning/ke-hoach.md` để BA cập nhật.
- Chỉ áp cho bản Mobbin; bản Figma chưa có chip này.
