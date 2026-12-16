# TN03 Báo cáo tháng: tóm tắt tài liệu

Nguồn: `docs/de02-theo-doi-chi-tieu-main/docs/TN03-bao-cao-thang/PRD.md` (PRD) và `SRS.md` (SRS).

## PRD

**Mục tiêu** (PRD 1.3)
- Trả lời "tháng này tiêu nhiều nhất vào đâu" trong ≤ 5 giây.
- ≥ 50% người dùng hoạt động xem báo cáo ít nhất 1 lần/tháng.
- Mọi con số truy được về danh sách giao dịch.

**Phạm vi MVP** (PRD 3.1): tổng thu/chi/còn lại + so tháng trước; cơ cấu chi theo danh mục (donut + danh sách xếp hạng); chi theo ngày (cột); chạm danh mục xem giao dịch; chuyển tháng; chuyển Chi/Thu.

**Ngoài phạm vi** (PRD 3.2): báo cáo tuần/quý/năm, xu hướng nhiều tháng, nhận xét AI, xuất ảnh/PDF.

**Nguyên tắc** (PRD 4): câu trả lời trước, biểu đồ sau; con số nào cũng truy được; so sánh có ngữ cảnh ("Tháng chưa kết thúc"); thành thật khi thiếu dữ liệu (không vẽ biểu đồ rỗng).

**User story** (PRD 7)
| ID | Nội dung | AC chính |
|---|---|---|
| US1.1 | Xem tóm tắt | Thu, chi, còn lại; chênh lệch tiền + % + mũi tên kèm chữ; không có tháng trước → ẩn; tháng hiện tại ghi "Tháng chưa kết thúc" |
| US1.2 | Cơ cấu chi | Donut 5 lớn nhất + "Còn lại"; danh sách mọi danh mục giảm dần, tiền + %; trạng thái ngân sách; đổi sang Thu |
| US1.3 | Chi theo ngày | Cột mỗi ngày; chạm cột hiện ngày + tiền; trung bình/ngày |
| US2.1 | Giao dịch của danh mục | Chạm danh mục → danh sách; đầu màn tổng, số giao dịch, so tháng trước; chạm giao dịch → sửa, quay lại đã cập nhật |
| US3.1 | Xem tháng khác | Nút trước/sau, không sang tương lai; tháng trống → màn trống, không vẽ biểu đồ |

## SRS

**Rule nghiệp vụ**
| Mã | Rule |
|---|---|
| BR-21 | Kỳ = tháng lịch, mặc định hiện tại, không tương lai, lùi tới tháng có giao dịch đầu |
| BR-22 | Còn lại = thu − chi (như BR-08) |
| BR-23 | Tháng đã qua so cả tháng trước; tháng đang diễn ra so cùng kỳ (ngày 1 → cùng ngày). % làm tròn nguyên; tháng trước = 0 → chỉ tiền; không có giao dịch → ẩn |
| BR-24 | Tỉ lệ = danh mục / tổng loại, 1 chữ số thập phân |
| BR-25 | Donut 5 lớn nhất + "Còn lại"; ≤ 5 thì không có "Còn lại" |
| BR-26 | Ngày chưa đến để trống; TB ngày = tổng / số ngày đã qua (hoặc số ngày tháng) |
| BR-27 | Danh mục ẩn vẫn hiện; có ngân sách → hạn mức, %, trạng thái (BR-18) |
| BR-28 | Tính lại khi mở và khi quay lại từ màn sửa |

**Trạng thái SCR-09**: `DANG_TAI` (skeleton nếu > 300 ms), `CHUA_CO_DU_LIEU` (MSG-17 + "Ghi khoản đầu tiên"), `THANG_TRONG` (MSG-18), `CO_DU_LIEU`. Loại không có giao dịch → MSG-19 ở phần cơ cấu.

**Luồng thay thế**: UC-07 A3 ẩn so sánh; A4 MSG-20; A5 Thu ẩn biểu đồ ngày; A7 chạm "Còn lại" → cuộn + tô sáng. UC-08 A1 sửa sang danh mục/tháng khác → rời SCR-10; A2 xoá hết → về SCR-09; A3 có ngân sách → thanh tiến độ.

**Màn hình**
- SCR-09 Báo cáo: chọn tháng + nút Xuất; thẻ tóm tắt "▲/▼ {tiền} ({x}%) so với tháng {m}"; MSG-20; segmented Chi/Thu; donut (tổng ở giữa, chạm lát tô sáng dòng); danh sách danh mục (icon, tên, tiền, %, thanh tỉ lệ, nhãn ngân sách); bar chart ngày + đường TB + tooltip; empty state.
- SCR-10 Chi tiết danh mục: header, tóm tắt (tổng, "{n} giao dịch", chênh lệch), tiến độ ngân sách, list nhóm theo ngày.

**Thông báo**: MSG-17 (chưa có dữ liệu), MSG-18 (tháng trống), MSG-19 (loại trống), MSG-20 (tháng chưa kết thúc, so cùng kỳ).

**Phi chức năng**: SCR-09 ≤ 1 s với 10.000 giao dịch; đổi tháng ≤ 500 ms; biểu đồ có bản thay thế dạng danh sách; lát phân biệt bằng nhãn chữ; tăng/giảm có chữ kèm mũi tên.
