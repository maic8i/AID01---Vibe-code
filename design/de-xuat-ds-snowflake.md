# Đề xuất tách DS / Snowflake / Handoff — page TN-02

Nguồn: Figma "PX 19 - design". Đã quét page TN-02 (26 màn, clone từ Ver 2) và page Components, section "DS Components", ngày 12/12/2026.
Màn và trạng thái lấy từ `doc/ba/srs/srs-tn02.md`.

## Hiện trạng

- DS base có: Button, Input, Field, Segmented-Item, Avatar, Switch, `_icon/*`.
- Component cũ nằm ngoài section DS: Card/Log giao dịch, Card/Log lịch sử GD, Item Danh mục, Category with bg, category, Tag, Nav - Bottom TabBar.
- Màn dùng instance base khá nhiều (Button ×50, Field ×28, Input ×4, Switch ×4, Segmented-Item ×9).
- Phần khung (header, bottom sheet, footer, card ngân sách) đều là **frame rời** tên "Frame 37xx", chép lại ở từng màn. Chưa đủ chuẩn Handoff (chỉ dùng instance).
- Thẻ ngân sách tên "Card/Log lịch sử GD" nhưng là frame rời, không phải instance. Có thể đã detach từ card giao dịch.
- Bottom sheet ở mọi màn đều tên "Chỉnh sửa danh mục - chọn 1", kể cả sheet "Chọn hành động" hay "Tạo ngân sách".

## 1. Nên làm thành component DS (khái quát, dùng lại ngoài TN02)

| Component | Thấy ở (TN-02) | Ghép từ base | Props / states đề xuất |
|---|---|---|---|
| Header (top bar) | Frame 3737, ~20 màn | `_Buttons - Top` (iOS kit) + text + Button icon | title, showBack, trailing slot (0–2 icon) |
| Bottom sheet | Overlay + "Chỉnh sửa danh mục - chọn 1", 7 màn | Button icon (close) + slot nội dung + Home Indicator | title, showClose, content slot, footer slot |
| Action list item | "Overlay+Border" Chỉnh sửa / Xoá trong sheet Chọn hành động | text + `_icon` | label, icon, danger:false/true, disabled |
| Bottom action bar | Frame 3779 (Button + Home Indicator) | Button | 1 hoặc 2 nút, nút chính disabled khi form chưa hợp lệ |
| Section header | "Các khoản thu nhập · Chọn", "Heading 4" ngày ở SCR-12 | text + Button type=link | title, showAction, actionLabel |
| Segmented-Group | Segmented-Group ở SCR-12 (Segmented-Item ×3, ô thứ 4 rời) | Segmented-Item | items 2–4; thêm `showTrailingIcon` cho ô "Tháng này + lịch" để bỏ ô rời |
| Progress ring | Ellipse 13/14 quanh icon danh mục, thẻ ngân sách và SCR-12 | Avatar type=icon / Category with bg | value 0–100+, status: normal/warning/danger, size sm/lg |
| List row + switch | "Lặp lại hàng tháng cho tới khi thay đổi" + Switch (SCR-08) | text + Switch | label, helperText, checked, disabled |
| Banner | "AI Suggestion Header" (Rectangle + text), SCR-07 và SCR-12 | text + `_icon` | tone: info/ai/warning/danger, showIcon |

Remote iOS kit (Status bar, Keyboard, Home Indicator, Alert, Color Picker) giữ nguyên là instance, không cần đưa vào DS.

## 2. Nên đưa vào Snowflakes (gắn với context TN02)

Mỗi snowflake ghi kèm context: màn, BR/MSG.

| Snowflake | Context | Ghép từ | States (SRS) |
|---|---|---|---|
| Budget card | SCR-07, danh sách ngân sách (BR-18, UC-05 A1/A7) | Progress ring + Category with bg + text + nút "…" | BINH_THUONG "Tốt" / SAP_VUOT / DA_VUOT ("Vượt {số tiền}") · tháng cũ chỉ đọc · trước `start_month` ("Chưa đặt ngân sách trong tháng này") |
| Budget summary | Đầu SCR-12 (Đã chi / Còn lại / còn n ngày) | Progress ring lg + text | Tuần / Tháng (BR-40) · 3 trạng thái BR-18 |
| Budget daily chart | SCR-12 (cột chi theo ngày + đường "Hạn mức trung bình/ngày") | vector/rect | có dữ liệu / trống · cột vượt hạn mức |
| Month bar | SCR-07 ("Tháng 2/2026 · Còn 7 ngày" + nút) | text + Button | tháng hiện tại / tháng cũ (ẩn "Còn n ngày") |
| AI budget suggestion | SCR-07 và màn trống (Rolly AI + danh sách "danh mục + hạn mức + Tạo ngay", BR-20, MSG-28) | Category with bg + text + Button | có gợi ý / đã tạo (ẩn dòng) / không có gợi ý `[THIẾU trong SRS]` |
| Category group | SCR-05, lưới "Tạo ngân sách theo danh mục" ở SCR-07 trống, sheet chọn danh mục | Section header + lưới Item Danh mục | mặc định · chọn · disabled (đã có ngân sách, SCR-08) · đủ 30 (MSG-10) |
| Category icon picker | Đầu SCR-06 (Category with bg + "Thay đổi") | Category with bg + Button link | tạo mới / sửa / danh mục hệ thống chỉ xem (không có "Thay đổi") |
| Transaction day group | SCR-12 "Giao dịch tháng …" (ngày + list card) | Section header + Card/Log lịch sử GD | có giao dịch / trống |

Component cũ nên **chuyển từ Components sang Snowflakes** vì gắn với content cụ thể:
- **Item Danh mục** (Default/Selected): chỉ dùng trong lưới danh mục.
- **Card/Log giao dịch**, **Card/Log lịch sử GD**: card giao dịch của TN01/TN03.
- **Tag**: 23 variant theo tên danh mục. Nội dung đang nằm trong variant, nên đổi thành 1 component có text + màu, rồi mới tính chuyện đưa lên DS.
- **Category with bg** và **category** trùng vai trò (icon danh mục có nền). Nên gộp làm 1 component, giữ ở DS dạng Avatar type=icon kèm biến màu.

## 3. Handoff (page TN-02 sau khi có 1 + 2)

- Thay frame rời bằng instance: Header, Bottom sheet, Bottom action bar, Budget card…
- Đổi tên frame "Frame 37xx" và "Chỉnh sửa danh mục - chọn 1" theo vai trò (vd. `Sheet / Chọn hành động`).
- Mỗi màn ghi mã SCR, mỗi thông báo ghi mã MSG (theo quy tắc trong `CLAUDE.md`).

## Thứ tự gợi ý (không phải từ nguồn)

1. DS: Header, Bottom sheet, Bottom action bar, Progress ring. 4 cái này phủ gần hết frame rời.
2. Snowflake: Budget card. Thay ngay "Card/Log lịch sử GD" bị detach.
3. Các DS và snowflake còn lại, rồi swap trên TN-02.

## Đã dựng

- 12/12/2026, nhóm 1 (page Components › DS Components): Header, Bottom sheet (slot `content`), Bottom action bar, Progress ring (status success/warning/error). Thêm token `progress/progress-success|warning|error` (Semantic). Khung review: "Review · Nhóm 1".
- 12/12/2026, đã swap vào TN-02: 19 Header, 10 Bottom action bar, 7 Bottom sheet, 7 Progress ring. Thêm `_icon/help`, `_icon/history`. Chưa swap: header 3 màn SCR-12 (có tag trạng thái cạnh tiêu đề), nút Lưu đứng trên bàn phím ở 4 màn ngân sách (không nằm trong thanh đáy).

- 12/12/2026, nhóm 2: Action list item (selected, danger), Section header (tone default/muted), List row (nhãn + Switch), Segmented-Group (2–3 mục + nút icon cuối), Banner (tone ai/success/warning/error). Đã swap vào TN-02: 11 Action list item, 20 Section header, 4 List row, 3 Segmented-Group, 6 Banner. Banner dùng màu semantic `bg-*-subtle` nên nhạt hơn design gốc.

- 12/12/2026, snowflake (page Snowflakes, 3 section theo context SCR-07 / SCR-12 / SCR-05-06, mỗi section có ghi chú Context): Budget card (status success/warning/error), Month bar, AI suggestion item, AI budget suggestion (slot items), Budget summary (success/error/empty), Budget chart (month/week/empty) + Budget chart legend, Transaction day group (slot items), Category group (slot items), Category icon picker (showChange). Đã swap vào TN-02: 5 Budget card, 2 Month bar, 4 AI block, 3 summary, 3 chart, 3 legend, 10 Transaction day group, 8 Category group, 10 icon picker.

- 12/12/2026: chuyển Item Danh mục, Card/Log lịch sử GD, Card/Log giao dịch, Tag từ Components sang Snowflakes (section "Dùng chung · Danh mục & giao dịch"). Instance trên TN-02 vẫn liên kết.

- 12/12/2026, Handoff nhóm 1: DS thêm Scrim, Badge (success/warning/error), Header thêm showBadge; Item Danh mục thêm removable; snowflake AI budget confirm (SCR-07, MSG-28); Budget card dùng Badge. Swap trên TN-02: 9 Scrim, 3 Header SCR-12, 4 ô danh mục, 1 sheet xác nhận AI.

- 12/12/2026, dọn nốt: DS thêm Empty state; snowflake Budget form (SCR-08: categoryEditable, showRepeat); Item Danh mục thêm Type=Add. Swap: 4 Budget form, 3 tiêu đề "Giao dịch tháng…", 1 ô Thêm mới, header màn Ngân sách (AI), 1 Empty state. Các màn TN02 trên TN-02 không còn layer rời có nội dung, chỉ còn frame bọc layout.

## Chưa làm

- Tag vẫn 1 variant mỗi danh mục, chưa đổi sang text + màu.
- Budget card thiếu state tháng cũ chỉ đọc và trước `start_month` (design chưa có).
- Còn rời: Profile & Settings, 2 màn TN01 (Tiết kiệm, Đổi danh mục), form chi tiết giao dịch ở "Chỉnh sửa nhanh danh mục" (TN01).
- Màn "Chỉnh sửa ngân sách" vẫn cho đổi danh mục (có mũi tên) theo design, trái UC-05 A1 (danh mục khoá khi sửa): cần design xác nhận rồi tắt categoryEditable.
- Màn "Thông tin danh mục mặc định" vẫn hiện "Thay đổi" theo design, trái BR-13 (hệ thống chỉ xem): cần design xác nhận.
- Chưa quét page Ver 2 và các page khác, nên số lần dùng chỉ đếm trên TN-02.
