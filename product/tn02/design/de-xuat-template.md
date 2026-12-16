# Đề xuất template màn / luồng (TN-02 + Ver 2)

Nguồn: Figma "PX 19 - design", ngày 12/12/2026.
- Page **TN-02**: 27 màn, đã ghép từ instance, đọc khung trực tiếp.
- Page **Ver 2**: 140 màn, đa số còn frame rời. Bỏ qua 2 section Ngân sách và Tạo danh mục mới vì đã có trên TN-02. Nhận dạng khung theo dấu hiệu trong layer: header có nút back, tab bar, Segmented, vòng tiến độ, nhóm giao dịch theo ngày, sheet + lớp phủ, ô tìm kiếm, lưới icon, bàn phím. Cách nhận dạng dựa vào tên layer, nên số đếm là ước lượng.
- SRS TN01 (SCR-02, SCR-04), TN03 (SCR-09, SCR-10) trong `docs/de02-theo-doi-chi-tieu-main`.

Template = khung màn ghép từ component DS, nội dung đặt qua slot. Không gắn với nghiệp vụ, nên thuộc tầng DS.

## Kết quả quét Ver 2

| Khung | Màn Ver 2 khớp (ngoài TN02) | Số màn |
|---|---|---|
| Header/Tab → Segmented → tóm tắt (vòng / biểu đồ tròn) → giao dịch theo ngày | Trang chủ › Xem theo tuần, Xem theo tháng (Có data, Pie chart, 1st view, Empty) | ~22 |
| Header → Segmented lọc → giao dịch theo ngày | Lịch sử giao dịch (Default, Xem theo tháng, Filter theo ngày / chi-thu / danh mục) | 7 |
| Header → vòng tiến độ + Banner → giao dịch theo ngày (+ Empty, More) | Chi tiết Tiết kiệm, Chi tiết Món nợ, Chi tiết cho vay | 9 |
| Tab/Header → Banner → danh sách thẻ có vòng tiến độ (+ Empty, More) | Tiết kiệm, Đang nợ, Cho vay | 12 |
| Header → các Field/Input → nút (+ bàn phím mở) | Tạo tiết kiệm, Tạo nợ, Tạo khoản vay (mỗi cái 3 trạng thái), Chi tiết giao dịch, Giao dịch định kỳ ×2, Thông tin tài khoản | 13 |
| Sheet + danh sách lựa chọn (Action list item) | More ×6 (Tiết kiệm, Nợ, Cho vay: danh sách và chi tiết), Giao dịch định kỳ, Tính năng support | 8 |
| Sheet + tìm kiếm + lưới danh mục | Filter danh mục: chọn 1 / chọn nhiều (Lịch sử), Chi tiết giao dịch › đổi danh mục, Universal add › Chỉnh sửa nhanh | 4 |
| Sheet + lưới icon | Chọn symbol (Tạo tiết kiệm / nợ / khoản vay) | 3 |
| Câu hỏi + danh sách lựa chọn + tiếp tục | Onboarding step 1–3 | 7 |
| Bàn phím số / keypad | **Không có màn nào.** Thêm giao dịch (Universal add) dùng ghi âm, camera, chat với bàn phím chữ | 0 |

## Đối chiếu ảnh (12/12/2026, 11 màn Ver 2)

| Màn chụp | Thấy trong ảnh | Kết luận |
|---|---|---|
| Trang chủ › Có data, Pie chart | Thẻ số dư + Banner, Segmented Tuần/Tháng, chip lọc ngang (Thu/Chi/Tiết kiệm/Nợ), nhiều khối tóm tắt (thanh tiến độ, biểu đồ tròn, hàng thẻ Ngân sách cuộn ngang), Lịch sử theo ngày, TabBar | **Không khớp A3.** Tách thành template riêng A7 Home dashboard |
| Lịch sử giao dịch › Default | Header (back + lọc + tìm), Segmented, dải lịch tuần có số tiền/ngày, chip lọc, giao dịch theo ngày | Khớp A3 nếu thêm slot `filter` (lịch tuần + chip) |
| Chi tiết Tiết kiệm | Header (back + "…"), Banner, vòng tiến độ lớn, số đã đạt / mục tiêu, ngày đạt, Section header + "Thêm mới", giao dịch theo ngày. Không có Segmented | Khớp A3: Segmented phải tuỳ chọn, slot tóm tắt chứa vòng lớn |
| Tiết kiệm, Quản lý nợ | Tiêu đề không back, 2 thẻ số liệu, Banner, Section header "Danh sách…" + "Thêm mới", thẻ có vòng tiến độ + "…", TabBar. Hai màn giống hệt nhau | **Khớp A4.** Cần slot `stats` (2 thẻ số) và TabBar tuỳ chọn |
| Tạo tiết kiệm, Tạo món nợ | Header back, ô biểu tượng + "Thay đổi", các ô nhập có nhãn, nút chính ở đáy | **Khớp A1.** Ô biểu tượng là phần đầu form, dùng chung Category icon picker |
| Tiết kiệm › More | Sheet "Chọn hành động": Chỉnh sửa, Xoá (đỏ) | **Khớp B1** |
| Filter danh mục - Chọn nhiều | Sheet "Lọc theo danh mục": tìm kiếm + Tạo mới, **lưới icon chia nhóm** (Chọn / Bỏ chọn mỗi nhóm), đáy Xoá bộ lọc / Áp dụng | B2 không phải danh sách mà là lưới chia nhóm. **Gộp B2 + B3** |
| Tạo tiết kiệm › Chọn symbol | Sheet "Thay đổi biểu tượng": lưới icon, không tìm kiếm, không nút đáy | Là B2 ở chế độ tối giản |

Thấy thêm, ngoài phạm vi template: form Tạo món nợ ghi nhãn "Tên khoản tiết kiệm", "Số tiền tiết kiệm" (chép từ form tiết kiệm). Báo lại người vẽ.

## A. Template màn (sau khi xem ảnh)

| # | Template | Khung | TN-02 | Ver 2 | Ưu tiên |
|---|---|---|---|---|---|
| A3 | **Detail page** | Header (back, action, Badge) → Banner? → `filter`? (Segmented / lịch tuần / chip) → `summary` (vòng lớn, thẻ, biểu đồ) → Section header → Transaction day group / Empty state | 3 (SCR-12) | ~16: Lịch sử giao dịch, Chi tiết tiết kiệm/nợ/cho vay | **Rất cao** |
| A1 | **Form page** | Header → `form` (ô biểu tượng? + Field) → Bottom action bar. Trạng thái: bàn phím mở, chỉ xem | 7 | 13 | **Rất cao** |
| A4 | **List page** | Tiêu đề (màn gốc, TabBar) hoặc Header back → `stats`? → Banner? → Month bar? → Section header + Thêm mới → thẻ (slot) → Empty state | 2 + 2 Empty | 12 | **Cao** |
| A7 | Home dashboard | Thẻ số dư + Banner → Segmented → chip → nhiều khối tóm tắt (slot) → Lịch sử theo ngày → TabBar | 0 | ~22, nhưng chỉ 1 màn gốc | Thấp: một màn duy nhất, để ở mức snowflake |
| A6 | Onboarding question | Câu hỏi → lựa chọn → tiếp tục | 0 | 7 | Thấp |
| A2 | Amount entry page | Header → thẻ form → bàn phím số | 3 | 0 | Thấp: Ver 2 không dùng keypad |

## B. Template sheet (sau khi xem ảnh)

| # | Template | Nội dung | TN-02 | Ver 2 | Ưu tiên |
|---|---|---|---|---|---|
| B1 | **Action sheet** | Action list item (`danger`, `selected`) | 3 | 8 | **Rất cao** |
| B2 | **Picker sheet** (gộp B2 + B3 cũ) | `showSearch` (tìm + Tạo mới), lưới icon có hoặc không chia nhóm (Category group), `multi` (Chọn / Bỏ chọn mỗi nhóm + đáy Xoá bộ lọc / Áp dụng) | 3 | 7 | **Rất cao** |
| B4 | Confirm sheet | minh hoạ + câu xác nhận + 2 nút | 1 | 0 | Thấp: giữ snowflake |

## C. Template luồng

| # | Luồng | Bước | Lặp lại ở |
|---|---|---|---|
| C1 | **Tạo mới với picker** | A1 Form → gõ tên (bàn phím) → B2 chọn biểu tượng → lưu | Tạo danh mục, Tạo tiết kiệm, Tạo nợ, Tạo khoản vay (4 lần) |
| C2 | **Thao tác trên item** | A4/A3 → "…" / More → B1 Action sheet → Sửa (A1) hoặc Xoá → Alert | Ngân sách, Danh mục, Tiết kiệm, Nợ, Cho vay (5 lần) |
| C4 | **Danh sách → chi tiết** | A4 List → chạm thẻ → A3 Detail | Ngân sách → SCR-12, Tiết kiệm → Chi tiết, Nợ → Chi tiết món nợ, Cho vay → Chi tiết (4 lần) |
| C5 | **Lọc bằng picker** | A3 → B2 (`multi`) → Áp dụng | Lịch sử giao dịch › Filter danh mục |
| C3 | Nhập số tiền | A2 → B2 → lưu | Chỉ có ở TN02. Bỏ khỏi danh sách ưu tiên |

## Gợi ý triển khai (không phải từ nguồn)

1. Thêm page **Templates** giữa Components và Snowflakes.
2. Dựng theo thứ tự **A1, B1, B2, A4, A3**. 5 template phủ khoảng 60 màn Ver 2 + TN-02 (Trang chủ tách ra, không tính).
3. A3 cần thêm DS còn thiếu:
   - Lịch tuần có số tiền/ngày (Lịch sử giao dịch).
   - Thanh tab dưới (cả A4 cũng cần) (`Nav - Bottom TabBar`), hiện đang nằm ở section cũ "Nav bar".
4. Kiểm template bằng cách dựng lại 1 màn mỗi loại ngoài TN02, ví dụ Chi tiết Tiết kiệm (A3), Tạo nợ (A1), Đang nợ (A4).
5. Luồng C1, C2, C4 làm thành 1 trang flow mẫu ghép từ template.

## Chưa kiểm

- Đã xem ảnh 11 màn đại diện. Chưa xem: Cho vay, Chi tiết giao dịch, Giao dịch định kỳ, Onboarding, Universal add.
- Universal add (ghi âm, camera, chat; ~25 màn) là luồng AI riêng của TN01, không khớp template nào. Nên để ở mức snowflake.
- Mascot, Noti, Widget không phải màn app, nên bỏ qua.

## Đã dựng (12/12/2026)

Page **Templates** › section "DS Templates", kèm khung "Review · Templates" (instance đặt trên màn TN-02).

| Template | Props | Ghi chú |
|---|---|---|
| A1 Form page | slot `form`, `showKeyboard`, Header + Bottom action bar exposed | Bật bàn phím thì home indicator của thanh nút vẫn hiện |
| B1 Action sheet | slot `background`, Bottom sheet exposed | Mặc định: Chỉnh sửa, Xoá (danger) |
| B2 Picker sheet | `mode` icon / single / multi, slot `background`, Bottom sheet exposed | Dùng variant vì không gắn được boolean vào layer trong slot lồng |

Swap vào TN-02 (version "Trước khi swap Template vào TN-02"): mỗi màn giữ frame cũ, bên trong chỉ còn 1 instance template.
- Form page ×8: Thông tin danh mục ×2, Tạo danh mục ×3, Tạo / Chỉnh sửa ngân sách ×3.
- Action sheet ×3: Chọn nhóm, Chọn hành động ×2. Picker sheet ×3: Chọn biểu tượng (icon), Chọn danh mục khác, Chỉnh sửa nhanh - chọn 1 (single).
- Sheet trên nền form: slot `background` chứa một Form page.
- Đã chuẩn hoá vào component: slot content của Bottom sheet padding 0, slot form căn giữa, độ mờ Scrim đặt ở layer.
- Override còn lại trên màn: sheet cao hơn màn ở "chọn 1" neo trên (padding 46).

**Content page** (gộp A3 + A4, 12/12/2026): trên TN-02 cả danh sách Ngân sách lẫn Chi tiết ngân sách đều là vùng trắng (Status bar, Header, slot `top`) rồi vùng xám (Section header, slot `list`). Màn Tiết kiệm / Chi tiết tiết kiệm trên Ver 2 cũng cùng khung, nên dựng 1 template thay vì 2.
- Props: slot `top`, slot `list`, `showSectionHeader`, `showTabBar`, Header + Section header exposed.
- Swap 5 màn: Danh sách Ngân sách, Ngân sách - Empty, Chi tiết (tháng, tuần, Empty).
- Override trên màn: lề slot `list` = 0 khi nội dung có lề riêng (Category group, Month bar); AI budget suggestion ở "Danh sách Ngân sách" để absolute (nổi ở đáy) trong slot `list`; icon action trên Header (lịch sử, trợ giúp) phải đặt lại vì là swap lồng, không phải prop.

Chưa swap: Xoá danh mục (Alert), Thay đổi màu (Color Picker), Ngân sách - Empty có AI confirm (B4).
