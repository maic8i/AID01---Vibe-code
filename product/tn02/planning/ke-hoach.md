# Kế hoạch màn TN02

Nguồn: SRS TN02 §4, §5, §7, §9 (bản cập nhật 27/11/2026).

| Màn | Thuộc UC | Trạng thái cần có (SRS) | Prototype React |
|---|---|---|---|
| SCR-05 Quản lý danh mục | UC-04 | Tìm kiếm · danh mục theo nhóm · kéo thả + nút lên/xuống · "Tạo mới" disabled khi đủ 30 (MSG-10) | ☑ React |
| SCR-06 Tạo/sửa danh mục | UC-04 | Tên 1–30, trùng → MSG-09 · chọn nhóm · biểu tượng · màu ngẫu nhiên đạt tương phản · danh mục hệ thống chỉ xem · Xoá danh mục tự tạo → MSG-11 | ☑ React |
| SCR-07 Ngân sách | UC-05 | Màn trống MSG-13 · gợi ý AI + MSG-28 · chọn tháng + "Còn {n} ngày" · thẻ BINH_THUONG / SAP_VUOT / DA_VUOT · sắp theo tiến độ · "…" → Chỉnh sửa / Xoá ngay · tháng cũ chỉ đọc · trước `start_month` | ☑ React |
| SCR-08 Đặt ngân sách | UC-05 | Sheet chọn danh mục (đã có ngân sách thì disabled) · ô số > 0 · ghi chú lặp lại · chế độ sửa · chế độ điền sẵn từ AI | ☑ React |
| SCR-12 Chi tiết ngân sách | UC-06 | Tuần này / Tháng · vòng tiến độ · biểu đồ ngày · giao dịch · màn trống | ☑ React |
| (Giả lập) Ghi giao dịch | TN01 | Có giao dịch thử; chạm giao dịch để đổi danh mục (gán lại Chưa phân loại) | ☑ React |

## Ghi chú
- 27/11/2026: prototype React + antd ở `design/prototype-react/`, bám Figma PX 19.
- Phần giả lập do SRS còn `[THIẾU]`: công thức gợi ý AI (dùng tỉ lệ cố định trên thu nhập), câu Rolly ở SCR-12, làm tròn hạn mức tuần (làm tròn nghìn), chặn màu thiếu tương phản (đang chặn nút Lưu), SCR-12 mặc định chế độ Tháng.
- Các chỗ `[THIẾU]` và `[MÂU THUẪN]` xem trong SRS.
- 01/12/2026: thêm bản tham khảo Mobbin ở `design/prototype-react/mobbin.html` (`src/mobbin/`), đủ SCR-05, 06, 07, 08, 12 + MSG-09, 10, 11, 13, 28; dùng chung `src/data.js`. Nguồn UI: `design/prototype-react/README-mobbin.md`. Chọn nhóm ở SCR-06 dùng sheet như SRS (chốt 01/12/2026).
- 01/12/2026: chốt giữ chip "Tháng trước chi {số tiền}" ở SCR-08 (chỉ khi tạo mới, chạm để điền, làm tròn lên 50.000đ). **Việc của BA**: thêm vào SRS §7 SCR-08 + BR mới; [THIẾU: tháng liền trước hay trung bình; quy tắc làm tròn]. Log: `context/decisions/20261201-chip-thang-truoc-scr08.md`.
- 12/12/2026: Figma PX 19 có page **TN-02** (handoff, màn TN02 chỉ dùng instance) và page **Snowflakes**. Danh sách component: `design/de-xuat-ds-snowflake.md`. **Việc của Design**: xác nhận 2 chỗ lệch SRS (BR-13 "Thay đổi" ở danh mục hệ thống; UC-05 A1 khoá danh mục khi sửa ngân sách). **Việc của BA**: thêm state thẻ ngân sách tháng cũ / trước `start_month` (design chưa có), công thức "Hạn mức trung bình/ngày" SCR-12. Log: `context/decisions/20261212-tach-ds-snowflake-handoff.md`.
- 12/12/2026: Figma PX 19 có page **Templates**: Form page, Action sheet, Picker sheet (`mode` icon/single/multi). Thêm Content page (gộp A3 + A4). Đã swap 19 màn TN-02 sang template. Page TN-02 xếp thành 4 flow theo UC; trang cấu trúc ban đầu (đã thay bằng site handoff trong `design/prototype-react`). Đề xuất: `design/de-xuat-template.md`. Log: `context/decisions/20261212-template-ds.md`.
- 12/12/2026: handoff chuyển sang code ở `design/prototype-react/` (`npm run dev` → http://localhost:5174): token CSS từ Figma, DS / Snowflake / Template bằng React, prototype theo 4 flow có menu, bảng 13 màn/trạng thái còn thiếu (trang Screen & Flow). Log: `context/decisions/20261212-template-ds.md`.
- 12/12/2026: sắp lại repo thành 4 vùng: DS ở `foundation/`, research ở `module/`, TN02 ở `product/tn02/` (code ở `snowflakes/`, `prototype/`), trang handoff ở `platform/`. Các đường dẫn `design/prototype-react/…` ở trên là chỗ cũ.
