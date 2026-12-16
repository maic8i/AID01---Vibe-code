# TN01 Ghi thu/chi: đề xuất hướng làm và component list

Trang research: `component-gallery/index.html` (mở bằng double-click).
- Flow: `#/flow/gopay-add-expense` (12 màn) · `#/flow/rocket-money-add-transaction` (4 màn). Ảnh đều là bản full-res.
- Report tổng quan "Thêm giao dịch": đầu trang chính.
- Component: `#/component/segmented-control` · `#/component/toast` · `#/component/text-input` · `#/component/datepicker`.

## 1. Nên làm theo hướng nào

**Chọn: SCR-02 kiểu "keypad trên màn" như GoPay, cộng segmented Chi/Thu và toast xác nhận của Rocket Money.**

| Lý do | Nguồn |
|---|---|
| PRD đặt mục tiêu ≤ 10 giây và nguyên tắc "số tiền trước tiên". GoPay mở form là gõ số ngay trên keypad riêng; Rocket Money bắt nhập Name trước, Amount là ô thường | PRD 1.3, 4.1 · gopay:2 · rocket:2 |
| Keypad có "000": 350.000 chỉ 4 chạm. SRS yêu cầu đúng phím này | SRS SCR-02 #6 · gopay:6 |
| Gợi ý danh mục một chạm + sheet lưới khi cần thêm, giống BR-04 / SCR-04 | SRS BR-04 · gopay:2, gopay:10 |
| Date picker làm mờ ngày tương lai, giữ viền ở hôm nay: chặn BR-05 mà không cần báo lỗi | SRS BR-05 · gopay:3, gopay:4 |
| Chi/Thu là segmented ở đầu form | SRS SCR-02 #1 · rocket:2 · component segmented-control (Carbon, Primer: 2–5 lựa chọn, áp dụng ngay) |
| Sau lưu về màn trước + toast tóm tắt (= MSG-02), không mở màn chi tiết như GoPay | SRS UC-01 bước 7 · rocket:4 |

**Sửa giao dịch (UC3): chạm dòng mở lại SCR-02 điền sẵn, nút Xoá chữ đỏ cuối form như YNAB.** Nhóm luồng: `#/group/edit-delete-transaction`.

| Lý do | Nguồn |
|---|---|
| YNAB dùng lại form thêm cho chế độ sửa, mọi trường sửa được | US3.1 AC01, SCR-02 · ynab-edit:2 |
| "Delete Transaction" đỏ tách ở cuối, Save riêng | SCR-02 #7–#8, US3.2 AC01 · ynab-edit:3 |
| Không sửa inline lưu ngay như Monarch: mất Lưu/Huỷ, không thấy nút Xoá | SCR-02 #7 · monarch-edit:2, monarch-edit:3 |
| MSG-08 (đổi ngày sang tháng khác) không app nào chụp → tự thiết kế toast | US3.1 AC02 · component toast |

**Không lấy từ app mẫu**
- Phím + − × ÷ của GoPay: SRS chỉ cần 0–9, "000", xoá lùi. (gopay:2)
- Ghi chú mở sheet riêng (GoPay): thêm một bước; dùng ô inline. (gopay:7)
- Name bắt buộc, 2 nút Save (Rocket Money). (rocket:2, rocket:3)

**Cả hai app đều thiếu, SRS bắt buộc, phải tự thiết kế (không có ví dụ):**
- Đọc số bằng chữ dưới ô số tiền (BR-01).
- Nút Lưu disabled đến khi đủ số tiền + danh mục (AC05).
- MSG-01 inline khi vượt giới hạn; MSG-03 hỏi bỏ; MSG-04 lưu thất bại.
- Snackbar "Đã xoá… · Hoàn tác" 5 giây (BR-07, MSG-05).
- Màn trống Tổng quan (MSG-06, MSG-07), tìm kiếm/lọc sổ (BR-36).

## 2. Đối chiếu SRS với app mẫu

| Yêu cầu SRS | GoPay | Rocket Money |
|---|---|---|
| Segmented Chi/Thu (SCR-02 #1) | — (flow chỉ có chi) | màn 2 |
| Số tiền lớn, ngăn nghìn (BR-01) | màn 6 | ô thường, màn 3 |
| Đọc số bằng chữ (BR-01) | — | — |
| Keypad 0–9 / 000 / xoá lùi (#6) | màn 2 (thừa phép tính) | — |
| 4 gợi ý danh mục + "Tất cả" (BR-04) | 3 + More, màn 2 | dropdown, màn 2 |
| Sheet chọn danh mục (SCR-04) | màn 10 | ? |
| Ngày mặc định hôm nay, chặn tương lai (BR-05) | màn 2, 3 | màn 2 (chặn: ?) |
| Lối tắt Hôm nay / Hôm qua (AC US1.3) | — (chỉ lịch) | ? |
| Ghi chú tuỳ chọn ≤ 200 (BR-06) | màn 7–8 (có đếm ký tự) | — |
| Lưu disabled khi thiếu (AC05) | ? | — (nút lớn luôn đậm) |
| Toast sau lưu (MSG-02) | — (mở màn chi tiết) | màn 4 |
| Xoá + Hoàn tác (BR-07) | ? | ? |
| Thu có dấu "+" (a11y) | ? | màn 1 |

— = thấy màn nhưng không có · ? = flow không chụp tới.

## 3. Component list dự định build

| # | Component | Dùng ở | States / props cần | Research |
|---|---|---|---|---|
| 1 | **AmountDisplay** (số tiền lớn + dòng đọc bằng chữ) | SCR-02 #2, #2b | empty (ẩn dòng chữ), filled, error (MSG-01); format ngăn nghìn + "₫"; chặn 0 đầu | gopay:6; text-input (không có DS nào làm sẵn) |
| 2 | **NumericKeypad** | SCR-02 #6 | phím 0–9, "000", xoá lùi; pressed; nhãn đọc màn hình; ≥ 44 pt | gopay:2 |
| 3 | **SegmentedControl** | SCR-02 #1 (Chi/Thu), SCR-03 lọc Loại | selected / unselected, focus, disabled; fullWidth; aria-label | `#/component/segmented-control` |
| 4 | **CategoryChip** + hàng gợi ý | SCR-02 #3 | default, selected (viền + tick, không chỉ màu); chip "Tất cả"; multi-select khi dùng ở lọc SCR-03 | gopay:2, gopay:11; badge (đã có) |
| 5 | **CategoryGrid** trong **BottomSheet** | SCR-04 | item icon + tên; link "Quản lý danh mục"; case chỉ còn "Khác" + "Tạo danh mục" | gopay:10 |
| 6 | **DateField** + **DatePicker** | SCR-02 #4 | lối tắt Hôm nay / Hôm qua; lịch tháng; ngày tương lai disabled; hôm nay có viền | gopay:3–4; `#/component/datepicker` (chưa có report) |
| 7 | **TextInput** (ghi chú) | SCR-02 #5, ô tìm kiếm SCR-03 | empty, focus, filled, đếm 200 ký tự; placeholder "Ghi chú (không bắt buộc)" | `#/component/text-input` |
| 8 | **Button** | Lưu, Xoá (text), "Ghi khoản đầu tiên" | primary, text/destructive; disabled | chưa research |
| 9 | **Toast** / **Snackbar** | MSG-02, MSG-08 / MSG-05 + Hoàn tác | tự đóng; snackbar có 1 action, 5 giây | `#/component/toast` |
| 10 | **Dialog** | MSG-03, MSG-04 | 2 nút [Tiếp tục nhập] [Bỏ]; 1 nút | chưa research (slug `modal`) |
| 11 | **TransactionRow** (swipe để xoá) | SCR-01 #3, SCR-03 #3–4 | icon + danh mục, ghi chú 1 dòng, số tiền "−"/"+"; swiped (lộ Xoá) | rocket:1 |
| 12 | **SummaryCard** | SCR-01 #2 | còn lại dương / âm (màu cảnh báo + "−"), thu, chi | chưa research |
| 13 | **DayHeader** (section header) | SCR-03 #2 | "{thứ}, {dd/mm}" + tổng chi, thu | rocket:1 (nhóm theo tháng) |
| 14 | **MonthSwitcher** | SCR-03 #1 | nút trước / sau; sau disabled ở tháng hiện tại | chưa research |
| 15 | **SearchBar** + **FilterChips** | SCR-03 #6–8 | có từ khoá thì ẩn MonthSwitcher; "Xoá lọc"; dòng tổng kết quả | rocket:1; slug `search-input` chưa crawl |
| 16 | **EmptyState** | SCR-01 (MSG-06/07), SCR-03, MSG-27 | có / không nút | slug `empty-state` chưa crawl |
| 17 | **TabBar** + **FAB "+"** | Điều hướng chung | tab active; FAB ở mọi tab | chưa research |

Thứ tự build gợi ý (không phải từ nguồn): 1–3 → 4–7 → 8–9 → 11–13 → còn lại. Nhóm 1–9 đủ để chạy luồng UC-01 Thêm giao dịch.

## 4. Chưa lấy được

- Không có ví dụ cho: đọc số bằng chữ, Lưu disabled, lỗi vượt giới hạn, xoá + Hoàn tác, màn trống. Nếu cần bằng chứng, research thêm flow "delete transaction undo" và "empty state" trên Mobbin.
- Datepicker: đã crawl 44 ví dụ, chưa đọc docs nên chưa có report.
- Toast: chỉ đọc được docs Carbon (Spectrum 404, Material và Base Web là SPA rỗng). Carbon khuyên toast có action nên **giữ đến khi người dùng đóng**, mâu thuẫn với BR-07 (tự đóng sau 5 giây). Cần chốt với PO.
- Chưa crawl: button, modal, empty-state, search-input, list, card.

**Bổ sung sau khi thêm flow sửa (UC3):** `TransactionForm` dùng chung cho thêm và sửa (SCR-02). Chế độ sửa điền sẵn dữ liệu, có nút Xoá chữ đỏ cuối form; đóng khi có thay đổi chưa lưu thì hiện MSG-03; đổi sang tháng khác thì hiện toast MSG-08. Bằng chứng: ynab-edit-transaction:2, :3 · monarch-edit-transaction:2.
