> **Đọc file này khi** cần rule nghiệp vụ TN02 (BR), trạng thái ngân sách/danh mục, use case, mô tả SCR-05–08 và SCR-12, thông báo (MSG). Nguồn gốc: `sources/TN02-SRS.md` (bản trước khi sửa theo design).

> **Mã:** DE02-TN02-SRS · **Trạng thái:** đang cập nhật theo design PX 19 (lần 2, 27/11/2026, xem §11) · **Người viết:** Design · **PRD:** [prd-tn02.md](../../po/prd/prd-tn02.md)

# UC-DE02-02 - Danh mục và ngân sách

> Ghi giao dịch xem [SRS TN01](../../../sources/TN01-SRS.md). Mã mới đánh tiếp theo quy ước của đề: BR-38+, MSG-28+, SCR-12.

## 1. Tổng quan

| **Mục** | **Nội dung** |
| --- | --- |
| Mục tiêu | Người dùng dùng bộ danh mục có sẵn theo 7 nhóm, tạo thêm danh mục riêng, đặt ngân sách tháng cho danh mục chi (tự đặt hoặc theo gợi ý AI) và thấy ngay danh mục nào sắp vượt, đã vượt |
| Actor | Người dùng · Hệ thống (app, server) · Rolly AI (gợi ý ngân sách) |
| Phạm vi | Danh mục theo nhóm; tạo, sửa, xoá danh mục tự tạo; đặt, sửa, xoá ngân sách; gợi ý ngân sách AI; tiến độ; chi tiết ngân sách theo tháng và theo tuần |
| Ngoài phạm vi | Ẩn danh mục; danh mục con; ngân sách tổng; đặt ngân sách riêng theo tuần; lựa chọn "chỉ áp dụng tháng này"; banner cảnh báo sau khi lưu giao dịch; thông báo đẩy |
| Phụ thuộc | Thu nhập hằng tháng nhập ở onboarding (BR-39), không thuộc TN01–TN04 |
| Nền tảng | App iOS / Android |

## 2. User Story

| **ID** | **As a** | **I want** | **So that** |
| --- | --- | --- | --- |
| US-06 | Người dùng | Tạo, sửa danh mục của riêng mình | Phân loại đúng thói quen của mình |
| US-07 | Người dùng | Xoá danh mục tự tạo không dùng nữa | Chọn danh mục nhanh hơn |
| US-08 | Người dùng | Đặt ngân sách tháng cho danh mục chi, tự đặt hoặc theo gợi ý | Có hạn mức để bám theo |
| US-09 | Người dùng | Thấy đã chi bao nhiêu so với ngân sách, theo tháng và theo tuần | Biết còn được tiêu bao nhiêu |
| US-10 | Người dùng | Thấy ngay danh mục nào sắp vượt, đã vượt | Kịp điều chỉnh |

## 3. Business Rules

| **Mã** | **Quy tắc** |
| --- | --- |
| BR-11 | **Nhóm và danh mục hệ thống.** Có 7 nhóm: Chưa phân loại · Các khoản thu nhập · Chi tiêu sinh hoạt · Chi phí phát sinh · Chi phí cố định · Đầu tư tiết kiệm · Quản lý nợ và cho vay. Nhóm **Các khoản thu nhập là Thu**, mọi nhóm còn lại là **Chi**. Khi cài app, tạo sẵn danh mục hệ thống: **Các khoản thu nhập**: Thu nhập, Lương, Thưởng · **Chi tiêu sinh hoạt**: Ăn uống, Di chuyển, Đi chợ · **Chi phí phát sinh**: Mua sắm, Giải trí, Làm đẹp, Du lịch, Thể thao, Sức khoẻ, Học tập, Từ thiện · **Chi phí cố định**: Sinh hoạt, Nhà cửa, Người thân · **Đầu tư tiết kiệm**: TK mua xe, Tiết kiệm, Đầu tư · **Quản lý nợ và cho vay**: Nợ visa, Cho vay. [THIẾU: xác nhận "TK mua xe" (tên bị cắt trong design) và "Nợ visa" là danh mục hệ thống] **"Chưa phân loại"** là một danh mục hệ thống ẩn, nằm trong nhóm cùng tên: chỉ nhận giao dịch của danh mục bị xoá (BR-15). Không hiện ở **SCR-04**, **SCR-05**, không chọn được khi ghi giao dịch, không đặt ngân sách. Giao dịch ở "Chưa phân loại" hiện nhãn "Chưa phân loại"; người dùng sửa giao dịch để gán danh mục khác. [THIẾU: khoản ở "Chưa phân loại" tính Thu hay Chi khi danh mục bị xoá thuộc nhóm thu nhập; gợi ý (không phải từ nguồn): giữ loại Thu/Chi của danh mục cũ] |
| BR-12 | **Tên danh mục** 1–30 ký tự, không trùng trong cùng nhóm (không phân biệt hoa thường). Tối đa **40 danh mục toàn app**, gồm 22 danh mục hệ thống, nên người dùng **tự tạo tối đa 18**. "Chưa phân loại" không tính |
| BR-13 | **Danh mục hệ thống** không sửa, không xoá. **Danh mục tự tạo** sửa được tên, biểu tượng, màu và đổi nhóm; thay đổi áp dụng cho cả giao dịch cũ |
| BR-14 | (Bỏ ngày 27/11/2026) Ẩn danh mục |
| BR-15 | **Xoá danh mục** chỉ áp dụng cho danh mục tự tạo. Hỏi xác nhận MSG-11 rồi xoá danh mục và ngân sách của danh mục đó; các giao dịch của danh mục chuyển sang "Chưa phân loại". Là một thao tác trọn vẹn. |
| BR-16 | (Bỏ ngày 27/11/2026, thay bằng BR-13) Danh mục "Khác" |
| BR-17 | **Ngân sách**: mỗi danh mục chi (mọi nhóm trừ Các khoản thu nhập, gồm cả Đầu tư tiết kiệm, Quản lý nợ và cho vay) có tối đa 1 hạn mức, số nguyên VND > 0, áp dụng từ **tháng đặt ngân sách** (lưu ở `start_month`) và lặp lại hằng tháng cho tới khi sửa hoặc xoá. Tháng trước `start_month` không có ngân sách. Sửa hạn mức theo BR-42 |
| BR-18 | **Tiến độ** = tổng chi của danh mục trong tháng / hạn mức. Trạng thái: `BINH_THUONG` (< 80%), `SAP_VUOT` (≥ 80% và ≤ 100%), `DA_VUOT` (> 100%). Nhãn chữ: **"Tốt"**, **"Sắp vượt"**, **"Đã vượt"** (design viết hoa: TỐT, SẮP VƯỢT, ĐÃ VƯỢT). Trạng thái hiện trên thẻ ở **SCR-07** và ở **SCR-12** |
| BR-19 | (Bỏ ngày 27/11/2026) Banner cảnh báo sau khi lưu giao dịch. Người dùng thấy cảnh báo qua trạng thái thẻ (BR-18) |
| BR-20 | **Gợi ý ngân sách AI**: Rolly AI gợi ý danh sách "danh mục + hạn mức" dựa trên thu nhập chuẩn (BR-39). Bấm "Tạo ngay" trên một gợi ý → MSG-28: **Đồng ý** thì tạo ngân sách ngay với mức gợi ý; **Chỉnh sửa** thì mở **SCR-08** đã điền sẵn danh mục và hạn mức gợi ý. Ngân sách tạo từ gợi ý lặp lại hằng tháng theo BR-17. [THIẾU: cách AI tính mức gợi ý; gợi ý cho những danh mục nào] |
| BR-38 | **Màu danh mục** gồm 2 phần: màu biểu tượng, và màu nền = màu biểu tượng với độ mờ 10%. Khi tạo danh mục, màu biểu tượng lấy ngẫu nhiên nhưng phải đạt chuẩn tương phản với nền. Danh mục tự tạo đổi được màu. [THIẾU: chuẩn tương phản cụ thể. Gợi ý (không phải từ nguồn): WCAG 1.4.11, biểu tượng so với nền ≥ 3:1] [THIẾU: người dùng chọn màu không đạt chuẩn thì chặn hay tự chỉnh] |
| BR-39 | **Thu nhập chuẩn**: người dùng nhập thu nhập hằng tháng ở bước onboarding lần đầu dùng app, sửa được sau đó. Nếu không sửa, con số này được coi là khoản thu cố định hằng tháng, làm mức chuẩn cho gợi ý AI (BR-20) và các thao tác liên quan. [THIẾU: sửa ở màn nào] |
| BR-40 | **Chi tiết ngân sách theo tuần**: **SCR-12** có 2 chế độ xem "Tuần này" và "Tháng". Chế độ tuần hiện đã chi trong tuần so với hạn mức tuần, còn lại, số ngày còn lại của tuần. Đây là cách xem của ngân sách tháng, không phải ngân sách tuần riêng. Tuần theo lịch, **bắt đầu thứ Hai**. **Hạn mức tuần = hạn mức tháng / số tuần của tháng**, số tuần = số ngày trong tháng / 7 (tháng 28 ngày = 4 tuần; tháng 31 ngày ≈ 4,43 tuần). [THIẾU: làm tròn hạn mức tuần khi chia không chẵn (vd. 5.000.000 / 4,43); design đã sửa ví dụ tháng 4 tuần thành 1.250.000đ] [THIẾU: tuần vắt qua 2 tháng thì dùng hạn mức của tháng nào; công thức "Hạn mức trung bình/ngày"] |
| BR-42 | **Sửa hạn mức** (**SCR-08** chế độ sửa) có toggle **"Lặp lại hàng tháng cho tới khi thay đổi"**, mặc định bật. **Bật**: mức mới áp dụng cho tháng đang sửa và các tháng sau. **Tắt**: mức mới chỉ áp dụng cho tháng đang sửa; từ tháng sau quay về mức trước khi sửa. Danh mục không đổi được khi sửa. [THIẾU: tháng đã qua giữ mức cũ hay theo mức mới (bản cũ BR-17: theo mức mới)] [THIẾU: sửa khi đang xem tháng cũ ở **SCR-07** có được không (A4 đang là chỉ đọc)] [THIẾU: màn tạo mới (frame 167:83432) cũng có toggle này; khi tạo mà tắt thì nghĩa là "chỉ tháng này" (đã dời phase sau)] |
| BR-41 | **Xoá ngân sách**: xoá ngay, không hỏi xác nhận (vì tạo lại nhanh bằng gợi ý AI); giao dịch không đổi |

## 4. Trạng thái

### 4.1 Trạng thái ngân sách trong tháng

```mermaid
stateDiagram-v2
  [*] --> BINH_THUONG : Đặt ngân sách hoặc sang tháng mới
  BINH_THUONG --> SAP_VUOT : Chi đạt 80%
  SAP_VUOT --> DA_VUOT : Chi vượt 100%
  BINH_THUONG --> DA_VUOT : Một khoản chi lớn vượt 100%
  SAP_VUOT --> BINH_THUONG : Sửa, xoá giao dịch hoặc tăng hạn mức
  DA_VUOT --> SAP_VUOT : Sửa, xoá giao dịch hoặc tăng hạn mức
  DA_VUOT --> BINH_THUONG : Sửa, xoá giao dịch hoặc tăng hạn mức
```

| **Trạng thái** | **Điều kiện** | **Hiển thị** |
| --- | --- | --- |
| `BINH_THUONG` | Đã chi < 80% hạn mức | Vòng tiến độ màu thường, nhãn "Tốt"; "Còn lại: {số tiền}" |
| `SAP_VUOT` | 80% ≤ đã chi ≤ 100% | Vòng màu cảnh báo, nhãn "Sắp vượt"; "Còn lại: {số tiền}" |
| `DA_VUOT` | Đã chi > 100% | Vòng đầy màu vượt, nhãn "Đã vượt"; "Vượt: {số tiền}" |

### 4.2 Loại danh mục

| **Loại** | **Sửa** | **Đổi nhóm** | **Xoá** |
| --- | --- | --- | --- |
| Hệ thống (BR-11) | Không | Không | Không |
| Tự tạo | Có | Có | Có, giao dịch chuyển sang "Chưa phân loại" (BR-15) |
| Chưa phân loại | Không | Không | Không; không hiện ở màn chọn và quản lý danh mục (BR-11) |

## 5. Use Case

### UC-04 Quản lý danh mục

| **Mục** | **Nội dung** |
| --- | --- |
| Tiền điều kiện | Không có |
| Hậu điều kiện thành công | Danh mục tự tạo được thêm, sửa, xoá hoặc sắp xếp lại |
| Hậu điều kiện thất bại | Danh sách danh mục giữ nguyên |

```mermaid
flowchart TD
  A["SCR-05 Quản lý danh mục"] --> B{"Thao tác"}
  B -->|Tạo mới| C["SCR-06: tên, nhóm, biểu tượng, màu"]
  C --> D{"Hợp lệ BR-12?"}
  D -->|Tên trùng| D1["MSG-09"] --> C
  D -->|Đủ 30 danh mục| D2["MSG-10"]
  D -->|Có| E["Lưu danh mục"]
  B -->|Chạm danh mục| T{"Hệ thống hay tự tạo?"}
  T -->|Hệ thống| V["SCR-06 chỉ xem, không sửa, không xoá"]
  T -->|Tự tạo| C
  B -->|Kéo thả| G["Lưu thứ tự mới"]
  C -->|Xoá, chỉ danh mục tự tạo| J["MSG-11 xác nhận"]
  J --> K["Xoá danh mục và ngân sách; giao dịch sang Chưa phân loại"]
```

**Luồng chính (tạo danh mục)**

| **Bước** | **Actor** | **Mô tả** |
| --- | --- | --- |
| 1 | Người dùng | Mở **SCR-05** từ Menu → Quản lý danh mục, hoặc bấm "Tạo mới" ở sheet chọn danh mục (**SCR-04**) |
| 2 | Người dùng | Bấm "Tạo mới" |
| 3 | Hệ thống | Mở **SCR-06**, biểu tượng mặc định, màu ngẫu nhiên đạt chuẩn (BR-38) |
| 4 | Người dùng | Nhập tên, chọn nhóm, đổi biểu tượng, màu nếu muốn, bấm "Tạo mới" |
| 5 | Hệ thống | Kiểm tra BR-12, lưu, thêm vào cuối nhóm |

**Luồng thay thế**

| **Mã** | **Điều kiện** | **Xử lý** |
| --- | --- | --- |
| A1 | Sửa danh mục tự tạo | Mở **SCR-06** với dữ liệu hiện có; sửa tên, nhóm, biểu tượng, màu; áp dụng cho giao dịch cũ (BR-13) |
| A2 | Chạm danh mục hệ thống | **SCR-06** chỉ xem: không sửa, không có nút Xoá (BR-13) |
| A4 | Xoá danh mục tự tạo | MSG-11 → xoá (BR-15) |
| A6 | Kéo thả | Lưu thứ tự trong nhóm; áp dụng ở **SCR-04** |

**Luồng lỗi**

| **Mã** | **Điều kiện** | **Xử lý** |
| --- | --- | --- |
| E1 | Tên trùng | MSG-09, không lưu |
| E2 | Đã đủ 30 danh mục (BR-12) | Nút "Tạo mới" disabled kèm MSG-10 |

### UC-05 Đặt và theo dõi ngân sách

| **Mục** | **Nội dung** |
| --- | --- |
| Tiền điều kiện | Có ít nhất 1 danh mục chi |
| Hậu điều kiện thành công | Ngân sách được lưu; tiến độ hiện ở **SCR-07** |
| Hậu điều kiện thất bại | Ngân sách giữ nguyên |

```mermaid
flowchart TD
  A["Tab Ngân sách"] --> B{"Đã có ngân sách?"}
  B -->|Chưa| C["SCR-07 trống: MSG-13, lưới tạo theo danh mục, gợi ý AI"]
  B -->|Có| D["SCR-07: thẻ tiến độ, gợi ý AI"]
  C --> E["SCR-08: chọn danh mục chi"]
  D -->|Tạo mới| E
  C -->|Tạo ngay trên gợi ý| M["MSG-28"]
  D -->|Tạo ngay trên gợi ý| M
  M -->|Đồng ý| K["Lưu, tính tiến độ BR-18"]
  M -->|Chỉnh sửa| E2["SCR-08 điền sẵn danh mục và mức gợi ý"]
  E --> I["Nhập hạn mức"]
  E2 --> I
  I --> J{"Hạn mức > 0?"}
  J -->|Không| J1["Nút Tạo mới disabled"]
  J -->|Có| K
  K --> D
  D -->|Chạm thẻ| S12["SCR-12 Chi tiết ngân sách"]
  D -->|Nút ... trên thẻ| H["Sheet Chọn hành động"]
  H -->|Chỉnh sửa| L["SCR-08 chế độ sửa"]
  H -->|Xoá| X["Xoá ngay BR-41"]
```

**Luồng chính**

| **Bước** | **Actor** | **Mô tả** |
| --- | --- | --- |
| 1 | Người dùng | Mở tab Ngân sách, bấm "Tạo mới" hoặc chạm một danh mục ở lưới "Tạo ngân sách theo danh mục" |
| 2 | Hệ thống | Mở **SCR-08** |
| 3 | Người dùng | Chọn danh mục ở sheet "Chọn danh mục": danh mục đã có ngân sách vẫn hiện nhưng disabled |
| 4 | Người dùng | Nhập hạn mức bằng bàn phím số, bấm "Tạo mới" |
| 5 | Hệ thống | Lưu (BR-17), về **SCR-07**, hiện tiến độ theo BR-18 |

**Luồng thay thế**

| **Mã** | **Điều kiện** | **Xử lý** |
| --- | --- | --- |
| A1 | Sửa hạn mức | Nút "…" trên thẻ → "Chỉnh sửa" → **SCR-08** chế độ sửa, danh mục khoá; chọn bật/tắt lặp lại (BR-42); lưu thì tính lại tiến độ |
| A2 | Xoá ngân sách | Nút "…" trên thẻ → "Xoá" → xoá ngay, không xác nhận (BR-41) |
| A3 | Mọi danh mục chi đã có ngân sách | Nút "Tạo mới" ẩn |
| A4 | Xem tháng đã qua | **SCR-07** chỉ đọc. Tháng từ `start_month` trở đi: tính tiến độ theo hạn mức hiện tại. Tháng trước `start_month`: danh mục không hiện vòng tiến độ, ghi "Chưa đặt ngân sách trong tháng này" (BR-17) |
| A5 | Chi vừa đặt đã ở mức `SAP_VUOT` hoặc `DA_VUOT` | Thẻ hiện đúng trạng thái |
| A6 | Tạo từ gợi ý AI | "Tạo ngay" → MSG-28: Đồng ý lưu ngay; Chỉnh sửa mở **SCR-08** điền sẵn (BR-20) |
| A7 | Chạm thẻ ngân sách | Mở **SCR-12** (UC-06) |

### UC-06 Xem chi tiết ngân sách

> Thay cho UC-06 Cảnh báo ngân sách (bỏ ngày 27/11/2026).

| **Mục** | **Nội dung** |
| --- | --- |
| Tiền điều kiện | Danh mục có ngân sách |
| Hậu điều kiện | Người dùng thấy tiến độ theo tháng hoặc tuần và các giao dịch của danh mục |

| **Bước** | **Actor** | **Mô tả** |
| --- | --- | --- |
| 1 | Người dùng | Chạm thẻ ngân sách ở **SCR-07** |
| 2 | Hệ thống | Mở **SCR-12** ở chế độ "Tháng" [THIẾU: mặc định tuần hay tháng] |
| 3 | Người dùng | Đổi giữa "Tuần này" và "Tháng" (BR-40) |

## 6. Điểm vào

| **Điểm vào** | **Dẫn tới** | **Ghi chú** |
| --- | --- | --- |
| Menu → Quản lý danh mục | UC-04, **SCR-05** | |
| "Tạo mới" ở sheet chọn danh mục (**SCR-04**) | UC-04, **SCR-06** | Quay lại **SCR-04** sau khi xong |
| Tab Ngân sách | UC-05, **SCR-07** | |
| Chạm thẻ ngân sách | UC-06, **SCR-12** | |

## 7. Mô tả màn hình

### SCR-05 Quản lý danh mục

| **#** | **Thành phần** | **Loại** | **Hành vi** |
| --- | --- | --- | --- |
| 1 | Tìm kiếm | Search bar | Lọc danh mục theo tên |
| 2 | "Tạo mới" | Button | Mở **SCR-06**; disabled khi đủ 30 (MSG-10) |
| 3 | Danh mục theo nhóm | Section theo nhóm, lưới biểu tượng | Biểu tượng, tên; chạm mở **SCR-06**; sắp xếp trong nhóm bằng kéo thả, có thao tác thay thế "Di chuyển lên, xuống" |

### SCR-06 Tạo / sửa danh mục

| **#** | **Thành phần** | **Loại** | **Bắt buộc** | **Validate / hành vi** |
| --- | --- | --- | --- | --- |
| 1 | Biểu tượng + "Thay đổi" | Nút → sheet Chọn hành động | Có | Thay đổi biểu tượng; Thay đổi màu (BR-38) |
| 2 | Tên danh mục | Text | Có | BR-12; trùng → MSG-09 |
| 3 | Thuộc nhóm | Chọn 1 (sheet "Chọn nhóm") | Có | 7 nhóm BR-11 |
| 4 | Tạo mới / Lưu thay đổi | Button | – | Disabled khi tên rỗng hoặc chưa chọn nhóm |
| 5 | Xoá | Button | – | Chỉ có khi sửa danh mục tự tạo; MSG-11 |
| 6 | Chế độ chỉ xem | – | – | Danh mục hệ thống: mọi trường khoá, không có nút 4, 5 (BR-13) |

### SCR-07 Ngân sách

| **#** | **Thành phần** | **Loại** | **Hành vi** |
| --- | --- | --- | --- |
| 1 | Chọn tháng | Header | Nút trước, sau; tháng hiện tại hiện "Còn {n} ngày" |
| 2 | Thẻ ngân sách | Card | Vòng tiến độ, biểu tượng, tên danh mục; "Hạn mức: {số tiền}"; "Còn lại: {số tiền}" hoặc "Vượt {số tiền}"; nhãn trạng thái (BR-18). Chạm thẻ → **SCR-12**. Nút "…" → sheet Chọn hành động: Chỉnh sửa, Xoá |
| 3 | "Tạo mới" | Button | Ẩn khi mọi danh mục chi đã có ngân sách |
| 4 | Màn trống | Empty state | MSG-13 + lưới "Tạo ngân sách theo danh mục" |
| 5 | Gợi ý Rolly AI | Danh sách cuộn ngang | Danh mục + hạn mức gợi ý theo thu nhập, nút "Tạo ngay" → MSG-28 (BR-20); hiện ở cả màn trống và màn có ngân sách |

Thẻ sắp xếp theo tiến độ giảm dần, để danh mục cần chú ý nằm trên.

### SCR-08 Đặt ngân sách

| **#** | **Thành phần** | **Loại** | **Bắt buộc** | **Validate / hành vi** |
| --- | --- | --- | --- | --- |
| 1 | Danh mục | Chọn 1 (sheet "Chọn danh mục", có tìm kiếm) | Có | Hiện mọi danh mục chi; danh mục đã có ngân sách hiện nhưng disabled; khoá khi sửa |
| 2 | Ngân sách chi tiêu trong tháng | Ô số | Có | Số nguyên > 0; bàn phím số như **SCR-02** |
| 3 | Lặp lại hằng tháng | Text phụ khi tạo; Toggle khi sửa | – | Tạo: "Áp dụng hằng tháng cho tới khi bạn thay đổi". Sửa: toggle "Lặp lại hàng tháng cho tới khi thay đổi", mặc định bật (BR-42) |
| 4 | Tạo mới / Lưu | Button | – | Disabled khi chưa đủ 1, 2 |
| 5 | Chế độ điền sẵn | – | – | Mở từ "Chỉnh sửa" ở MSG-28: điền sẵn danh mục và mức gợi ý, sửa được cả hai |

### SCR-12 Chi tiết ngân sách (mới)

| **#** | **Thành phần** | **Loại** | **Hành vi** |
| --- | --- | --- | --- |
| 1 | Tên danh mục + nhãn trạng thái | Header | BR-18 |
| 2 | Tuần này / Tháng | Segmented | Đổi chế độ xem (BR-40) |
| 3 | Lời nhắn Rolly | Banner trong màn | Câu theo trạng thái. [THIẾU: bộ câu cho từng trạng thái; giữ nguyên tắc "không phán xét" PRD §4.4] |
| 4 | Tổng quan | Card | Vòng tiến độ; "Đã chi {số tiền} / {hạn mức}"; "Còn lại {số tiền}" hoặc số âm khi vượt; "tiêu trong {n} ngày tới" |
| 5 | Biểu đồ | Cột theo ngày | Chi tiêu từng ngày, đường "Hạn mức trung bình/ngày" (BR-40) |
| 6 | Giao dịch | List | Giao dịch của danh mục trong tuần hoặc tháng, nhóm theo ngày |
| 7 | Màn trống | Empty state | "Chưa có giao dịch được lưu" + "Ghi chép ngay!" |

## 8. Dữ liệu và thao tác

| **Thao tác** | **Input chính** | **Output chính** | **Ghi chú** |
| --- | --- | --- | --- |
| \[CategoryCreate\] | group, name, icon, icon_color | category_id | BR-12, BR-38 |
| \[CategoryUpdate\] | category_id, name, icon, icon_color, group, sort_order | – | BR-13; từ chối với danh mục hệ thống |
| \[CategoryDelete\] | category_id | Số giao dịch đã chuyển sang Chưa phân loại | BR-15; từ chối với danh mục hệ thống |
| \[BudgetSet\] | category_id, amount | budget_id | BR-17; lần đặt đầu ghi `start_month` = tháng hiện tại, sửa hạn mức không đổi `start_month` |
| \[BudgetDelete\] | budget_id | – | BR-41 |
| \[BudgetProgress\] | month | Từng ngân sách: spent, amount, percent, status | BR-18; bỏ qua ngân sách có `start_month` sau `month` (BR-17) |
| \[BudgetWeekProgress\] | category_id, ngày trong tuần | spent tuần, hạn mức tuần, còn lại, số ngày còn lại | BR-40 |
| \[BudgetSuggest\] | monthly_income | Danh sách (category_id, mức gợi ý) hoặc rỗng | BR-20, BR-39 |

**Mô hình dữ liệu**

| **Đối tượng** | **Trường** |
| --- | --- |
| Category | id, group (7 nhóm BR-11), name, icon, icon_color (màu nền tính từ icon_color, BR-38), is_system, sort_order |
| Budget | id, category_id, amount, start_month, created_at, updated_at |
| BudgetOverride | budget_id, month, amount (mức chỉ áp dụng cho 1 tháng khi tắt lặp lại, BR-42) |
| UserProfile | monthly_income (BR-39; thuộc onboarding, ngoài TN02) |

## 9. Danh sách thông báo

| **ID** | **Nơi hiện** | **Nội dung (VI)** |
| --- | --- | --- |
| MSG-09 | Inline | Đã có danh mục tên này |
| MSG-10 | Inline | Bạn đã tạo đủ 18 danh mục. Xoá bớt danh mục tự tạo để thêm mới |
| MSG-11 | Popup | **Xoá danh mục "{tên}"?** {n} giao dịch của danh mục này sẽ chuyển sang "Chưa phân loại". Ngân sách của danh mục sẽ bị xoá. \[Đóng\] \[Xoá\] (khi {n} = 0 bỏ câu về giao dịch) |
| MSG-12 | – | (Bỏ ngày 27/11/2026) |
| MSG-13 | **SCR-07** | Đặt Ngân sách giúp tiết kiệm nhiều hơn. Không lo chi vượt, nhắc nhở kịp lúc |
| MSG-14 | – | (Bỏ ngày 27/11/2026, xoá ngân sách không cần xác nhận) |
| MSG-15 | – | (Bỏ ngày 27/11/2026) |
| MSG-16 | – | (Bỏ ngày 27/11/2026) |
| MSG-28 | Popup | **Tạo ngân sách** · Ngân sách {danh mục} {số tiền} mỗi tháng đã sẵn sàng. Áp dụng hằng tháng cho tới khi bạn thay đổi. \[Chỉnh sửa\] \[Đồng ý\] |

## 10. Yêu cầu phi chức năng

| **Mục** | **Yêu cầu** |
| --- | --- |
| Hiệu năng | **SCR-07** hiện ≤ 500 ms với 30 ngân sách và 10.000 giao dịch |
| Toàn vẹn dữ liệu | Xoá danh mục là một thao tác trọn vẹn: hoặc chuyển hết giao dịch sang Chưa phân loại rồi xoá, hoặc không đổi gì |
| Mạng | App luôn cần mạng; không có mạng thì không thao tác được. [THIẾU: màn / thông báo khi mất mạng] |
| Bảo mật | Dữ liệu và thu nhập gửi lên server để dùng cho gợi ý AI; số tiền và tên danh mục không đưa vào tracking |
| Log / audit | Ghi log mỗi lần tạo, sửa, xoá danh mục; đặt, đổi, xoá ngân sách |
| Tracking | Tạo, sửa, xoá danh mục; đặt, sửa, xoá ngân sách; dùng gợi ý AI (Đồng ý hay Chỉnh sửa); mở chi tiết ngân sách, đổi tuần/tháng |
| Accessibility | Trạng thái ngân sách có nhãn chữ, không chỉ dựa vào màu; vòng tiến độ được đọc thành "{x} phần trăm"; kéo thả có thao tác thay thế "Di chuyển lên, xuống"; biểu tượng danh mục đạt tương phản BR-38 |

## 11. Lịch sử thay đổi

| **Ngày** | **Thay đổi** | **Lý do** |
| --- | --- | --- |
| 27/11/2026 | Loại Chi/Thu → 7 nhóm (BR-11, BR-12, BR-15, SCR-05, SCR-06, dữ liệu) | Theo design PX 19 |
| 27/11/2026 | Gợi ý theo chi tháng trước → gợi ý Rolly AI theo thu nhập (BR-20) | Theo design PX 19 |
| 27/11/2026 | Bảng 12 màu → màu tự do (BR-13) | Theo design PX 19 |
| 27/11/2026 | Ngoài phạm vi: "chỉ áp dụng tháng này" | Dời phase sau |
| 27/11/2026 (lần 2) | Danh mục có sẵn theo design (BR-11); Thu = nhóm Các khoản thu nhập, còn lại là Chi; tối đa 30 toàn app (BR-12) | Trả lời Q1–Q3 |
| 27/11/2026 (lần 2) | Bỏ ẩn danh mục (BR-14, US-07, SCR-05 #3, SCR-06 #5); bỏ "Khác" (BR-16), dùng "Chưa phân loại" | Trả lời 1.1, Q4 |
| 27/11/2026 (lần 2) | Danh mục hệ thống không sửa/xoá; tự tạo sửa, đổi nhóm, xoá; xoá thì giao dịch sang Chưa phân loại (BR-13, BR-15, MSG-11; bỏ MSG-12) | Trả lời 1.1, Q5 |
| 27/11/2026 (lần 2) | Ngân sách cho mọi nhóm chi, gồm Đầu tư tiết kiệm, Quản lý nợ (BR-17) | Trả lời Q6 |
| 27/11/2026 (lần 2) | Thu nhập chuẩn từ onboarding (BR-39) | Trả lời Q7 |
| 27/11/2026 (lần 2) | Màu ngẫu nhiên đạt tương phản, nền = màu biểu tượng 10% (BR-38) | Trả lời Q8 |
| 27/11/2026 (lần 2) | Sheet chọn danh mục: danh mục đã có ngân sách hiện nhưng disabled (SCR-08) | Trả lời 2.9 |
| 27/11/2026 (lần 2) | Thêm SCR-12 Chi tiết ngân sách, xem theo tuần (BR-40, UC-06 mới); bỏ "chi tiết theo tuần" khỏi Ngoài phạm vi | Trả lời 2.6 |
| 27/11/2026 (lần 2) | Gợi ý AI: MSG-28 Đồng ý / Chỉnh sửa (BR-20) | Trả lời 2.10 |
| 27/11/2026 (lần 2) | Xoá ngân sách không xác nhận (BR-41; bỏ MSG-14) | Trả lời 2.12 |
| 27/11/2026 (lần 2) | Bỏ banner cảnh báo sau khi lưu giao dịch (BR-19, UC-06 cũ, MSG-15, MSG-16, BudgetAlertLog); cảnh báo qua trạng thái thẻ, chạm thẻ mở SCR-12 | Trả lời 3.1, 3.2 |
| 27/11/2026 (lần 2) | MSG-13 theo chữ design | Trả lời 2.7 |
| 27/11/2026 (lần 3) | Chốt BR-15: xoá danh mục giữ giao dịch, chuyển sang Chưa phân loại (không xoá data) | Người dùng chốt mâu thuẫn |
| 27/11/2026 (lần 4) | Tối đa 40 danh mục, gồm 22 hệ thống → tự tạo tối đa 18 (BR-12, MSG-10) | Người dùng chốt |
| 27/11/2026 (lần 4) | "Chưa phân loại" là danh mục hệ thống ẩn, sửa giao dịch để gán lại (BR-11, §4.2) | Người dùng chốt hướng, Design đề xuất là danh mục |
| 27/11/2026 (lần 4) | Tuần bắt đầu thứ Hai; hạn mức tuần = hạn mức tháng / số tuần của tháng (BR-40) | Người dùng chốt |
| 27/11/2026 (lần 4) | Nhãn trạng thái Tốt / Sắp vượt / Đã vượt (BR-18, §4.1) | Người dùng chốt, design đã có |
| 27/11/2026 (lần 4) | App luôn cần mạng; dữ liệu, thu nhập lên server (§10, Actor) | Người dùng chốt |
| 27/11/2026 (lần 5) | Thêm BR-42: sửa hạn mức có toggle lặp lại; tắt thì chỉ áp dụng tháng đang sửa. Thay câu "sửa không lưu lịch sử" ở BR-17. Danh mục khoá khi sửa | Người dùng chốt |
| 27/11/2026 (lần 5) | Design sửa ví dụ hạn mức tuần thành 1.250.000đ (BR-40) | Người dùng sửa design |
