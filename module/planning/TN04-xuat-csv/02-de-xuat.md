# TN04 Xuất CSV: đề xuất hướng làm và component list

Trang research: `component-gallery/index.html#/feature/tn04-xuat-csv`.

| Nhóm luồng | Flow (ảnh full-res) |
|---|---|
| US1.1 Chọn dữ liệu `#/group/export-csv` | `buddy-export-csv` (3 màn), `apple-wallet-export` (3), `rocket-money-export-csv` (4) |
| US1.2 Nhận file `#/group/export-receive-file` | `bluesky-export-data` (5), `visible-export-csv` (3), `buddy-export-csv` |
| US1.3 Xử lý sự cố `#/group/export-errors` | `bluesky-export-data`, `finch-export-data` (3), `craft-export-document` (3) |

## 1. Nên làm theo hướng nào

**SCR-11 lấy bố cục của Buddy, cộng phần điền sẵn tháng và tên file theo kỳ của Apple Wallet. Không gửi email như Rocket Money.**

| Lý do | Nguồn |
|---|---|
| Hiện "FOUND 13 TRANSACTIONS" ngay trên nút Export: người dùng biết trước sẽ nhận gì | PRD 4.3, SCR-11 #5 · buddy-export-csv:2 |
| Bấm Export mở thẳng share sheet iOS, người dùng tự chọn nơi lưu | PRD 4.4, US1.2 AC01 · buddy-export-csv:3 |
| Mô tả "use them in Excel, Numbers, Google Spreadsheets" | SCR-11 #6 · buddy-export-csv:2 |
| Mở từ báo cáo thì điền sẵn tháng đang xem; tên file theo kỳ | BR-29, BR-34 · apple-wallet-export:1, :3 |
| Không gửi qua email: phải có tài khoản và máy chủ | PRD 4.1, NFR Bảo mật · rocket-money-export-csv:2, :4 |
| 0 giao dịch thì nút disabled + MSG-21. Apple Wallet xuất file rỗng, Rocket Money vẫn để Export bật | BR-35, US1.1 AC05 · apple-wallet-export:3 · rocket-money-export-csv:3 |

**Nhận file (US1.2): đi trọn vòng như Bluesky; tên file có ngày như Visible.**

| Lý do | Nguồn |
|---|---|
| Nút đổi sang loading → share sheet → về màn cũ + toast "File saved successfully!" | US1.2 AC01, MSG-25 · bluesky-export-data:3, :4, :5 |
| Cả 3 app trao file cho share sheet, không tự lưu | PRD 4.4 · bluesky:4 · visible:3 · buddy:3 |
| Share sheet hiện tên file + "CSV • 6 KB"; tên có ngày | BR-34, US1.2 AC05 · visible-export-csv:3 |
| MSG-25 nêu "Đã xuất {n} giao dịch" thay vì "saved", vì share sheet có thể là gửi đi | Gợi ý (không phải từ nguồn) · bluesky:5 |

**Xử lý sự cố (US1.3): chỉ có ví dụ cho phần đang tạo file; lỗi phải tự thiết kế.**

| Lý do | Nguồn |
|---|---|
| Khi đang tạo, nút thành loading, chặn bấm lại | US1.3 AC01 · bluesky:3 · finch:3 |
| Thêm chữ "Đang tạo file…" đọc được. Craft có "Item 4 of Total 5"; Bluesky và Finch chỉ có vòng xoay | NFR a11y · craft-export-document:2 · component spinner |
| Cảnh báo trước khi xuất như Finch → MSG-26, nhưng chỉ hiện lần đầu | UC-09 A4 · finch-export-data:2 |
| Không dùng hộp tiến trình che màn của Craft: ≤ 3 giây thì loading trong nút là đủ | NFR hiệu năng · craft:2 |
| MSG-23/24 (hết dung lượng, Thử lại) không có ví dụ: đã tìm 3 lượt trên Mobbin. Làm dialog [Thử lại] [Đóng], giữ lựa chọn | US1.3 AC02 · component modal |

**Không lấy từ app mẫu**
- Chọn định dạng OFX/QFX/QBO (Apple Wallet): MVP chỉ CSV. (apple-wallet-export:2)
- Khoảng và loại giấu sau "Filters N Applied" (Rocket Money): SCR-11 hiện thẳng trên màn. (rocket-money-export-csv:3)
- Báo thành công bằng sheet chặn (Rocket Money): SRS dùng toast MSG-25. (rocket-money-export-csv:4)

**Không app nào có, SRS bắt buộc, phải tự thiết kế**
- 5 chip lối tắt khoảng (BR-29) và segmented Tất cả/Chi/Thu (BR-30).
- Tuỳ chọn từ–đến kèm lỗi MSG-22.
- Trạng thái đang tạo file (vòng xoay, khoá lựa chọn), lỗi MSG-23/24 [Thử lại].
- Cảnh báo lần đầu MSG-26; toggle kèm danh mục/ngân sách (BR-37); toast MSG-25.
- Nội dung file: UTF-8 BOM, thoát ký tự, chặn formula injection (BR-31–33). Không flow nào cho thấy file có dữ liệu.

## 2. Đối chiếu SRS với app mẫu

Ký hiệu: — = thấy màn nhưng không có, ? = flow không chụp tới.

| Yêu cầu SRS | Buddy | Apple Wallet | Rocket Money |
|---|---|---|---|
| 5 lối tắt khoảng (BR-29) | — chỉ From/To | — chỉ tháng đang xem | ẩn trong Filters |
| Điền sẵn tháng đang xem | ? | màn 1 | ? |
| Chọn Chi/Thu (BR-30) | — | — | ? |
| "Sẽ xuất n giao dịch" | màn 2 | — | — |
| 0 khớp → chặn + MSG-21 | ? | — file rỗng | — Export vẫn bật |
| Share sheet | màn 3 | màn 3 | — email |
| Tên file theo kỳ (BR-34) | — "buddy_export" | màn 3 | ? |
| Đang tạo / lỗi / MSG-26 | ? | ? | ? |

US1.2 nhận file (Bluesky · Visible · Buddy): share sheet — màn 4 · 3 · 3; tên file theo khoảng — "repo" · có ngày · "buddy_export"; toast — màn 5 · ? · ?; đóng share sheet không lưu — ? · ? · ?.

US1.3 sự cố (Bluesky · Finch · Craft): chặn bấm lại khi đang tạo — màn 3 · 3 · 2; tiến trình bằng chữ — — · — · màn 2; huỷ — ? · ? · nút ×; lỗi + Thử lại — ? · ? · ?; cảnh báo trước — sheet giải thích · Warning · ?.

## 3. Component dự định build

| Component | Dùng ở | States | Report |
|---|---|---|---|
| Chip chọn 1 | SCR-11 #1 | selected, unselected | `#/component/badge` |
| DateField + DatePicker | SCR-11 #2–#3 | ngày tương lai disabled, error MSG-22 | `#/component/datepicker` |
| SegmentedControl | SCR-11 #4 | selected | `#/component/segmented-control` |
| Dòng xem trước | SCR-11 #5 | có n, n = 0 (MSG-21) | |
| **Checkbox** (thay Toggle) | SCR-11 #6b | checked, unchecked (mặc định); khoá khi đang tạo | `#/component/checkbox`: Carbon, PatternFly, Polaris, Atlassian đều nói checkbox dùng khi lựa chọn chỉ áp dụng lúc bấm nút; toggle có hiệu lực ngay. GOV.UK: không chọn sẵn. SRS ghi Toggle → cần PO chốt |
| Button "Xuất CSV" | SCR-11 #7 | enabled, disabled (có lý do đọc được), loading "Đang tạo file…" (aria-live) · bluesky:3, craft:2 | `#/component/button`, `#/component/spinner`  |
| Bottom sheet giải thích file | trước khi xuất / MSG-26 lần đầu | lần đầu có [Đã hiểu] | `#/component/modal` · bluesky:2, finch:2 |
| Dialog | MSG-23/24/26 | lỗi, cảnh báo lần đầu | `#/component/modal` |
| Toast | MSG-25 | success | `#/component/toast` |
| Share sheet hệ điều hành | UC-09 bước 7 | completed, huỷ | (native) |

Gợi ý (không phải từ nguồn): gần như toàn bộ là component đã có. Chỉ cần thêm Chip chọn 1, dòng xem trước và trạng thái loading cho Button.
