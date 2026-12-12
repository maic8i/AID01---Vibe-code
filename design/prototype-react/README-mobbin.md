# Bản prototype tham khảo Mobbin

Bản thứ 2 cạnh bản Figma PX 19. Luồng, rule, MSG lấy từ `doc/ba/srs/srs-tn02.md`; UI tham khảo research trong `~/Desktop/vibecode-prep/component-gallery` (flow Mobbin + report component). Chỉ TN02.

- Chạy: `npm run dev` rồi mở **http://localhost:5174/mobbin.html** (bản Figma vẫn ở `/`).
- Code: `src/mobbin/` (App.jsx, mobbin.css, main.jsx). Dùng chung `src/data.js` (rule + dữ liệu localStorage) với bản Figma, nên dữ liệu 2 bản là một.
- Ảnh tham khảo: `component-gallery/index.html#/flow/<slug>`, `#/component/<slug>`.

## Nguồn UI từng màn

| Màn | Lấy từ | Ghi chú |
|---|---|---|
| Chung | Rocket Money add-budget:6 | Nền xám, thẻ trắng bo 24, nhãn mục viết hoa, link "Tạo mới" gạch chân, nút chính đen dạng pill (add-budget:3) |
| SCR-07 chọn tháng | Rocket Money add-budget:3 | "This Month ‹ ›"; tháng đã qua ghi "chỉ xem" |
| SCR-07 thẻ | Rocket Money add-budget:6, :1; Copilot monthly-spending:1 | Vòng tiến độ quanh icon, chấm "!" khi Sắp vượt/Đã vượt, "Còn lại / Vượt {số tiền}" bằng chữ + nhãn (NFR, report badge) |
| SCR-07 tổng | Copilot monthly-spending:1 | Gợi ý (không phải từ nguồn): chỉ hiển thị tổng, không phải ngân sách tổng (PRD 3.2 loại) |
| SCR-07 màn trống MSG-13 | report empty-state | 1 CTA + lưới danh mục |
| MSG-28 | report modal | Nút "Đồng ý" chính, "Chỉnh sửa" phụ |
| SCR-08 | Rocket Money add-budget:2, :3, :5 | Chip danh mục trên, số lớn giữa, bàn phím số, toast sau lưu. Không dùng nút −/+ (SRS cần ô số) |
| SCR-08 chip "Tháng trước chi …" | Rocket Money add-budget:2 "Average" | Đã chốt giữ 01/12/2026; chờ BA thêm vào SRS (xem planning) |
| SCR-12 | Copilot category-detail:2 | "ĐÃ CHI" số lớn, "Vượt …", cột theo ngày + đường hạn mức/ngày có nhãn, giao dịch theo ngày |
| SCR-05 | Bless new-category:1, :6; report list (Atlassian) | Lưới theo nhóm; chế độ "Sắp xếp": kéo thả + nút ‹ › thay thế, live region báo vị trí |
| SCR-06 | Bless new-category:2–4; Rocket Money delete-category:2 | Huỷ/Lưu trên nav, Lưu mờ khi thiếu; xem trước đổi ngay; trường màu; link xoá ở đáy |
| SCR-06 màu | report color-picker (Fluent) | Swatch `radiogroup`, dấu ✓ (không chỉ dựa màu), chỉ hiện màu đạt tương phản BR-38, ô ↻ ngẫu nhiên |
| SCR-06 nhóm | SRS SCR-06 #3 | Sheet "Chọn nhóm" dạng danh sách, dấu ✓ ở nhóm đang chọn (chốt 01/12/2026 theo SRS) |

## Khác bản Figma / còn thiếu
- Không có SCR-12 nhóm giao dịch theo ngày có nhãn danh mục, nút sửa giao dịch (TN01).
- "Giả lập TN01" chỉ ghi nhanh 1 khoản chi để thử đổi trạng thái thẻ.
- [THIẾU] như bản Figma: công thức AI, câu Rolly theo trạng thái, làm tròn hạn mức tuần.
