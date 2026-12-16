# TN02 Danh mục & ngân sách: tóm tắt tài liệu

Nguồn: `docs/de02-theo-doi-chi-tieu-main/docs/TN02-danh-muc-ngan-sach/PRD.md` (PRD) và `SRS.md` (SRS). Mã BR/MSG/SCR giữ nguyên để đối chiếu.

## PRD

**Mục tiêu** (PRD 1.3)
- ≥ 40% người dùng hoạt động đặt ít nhất 1 ngân sách.
- Người dùng biết mình sắp vượt trước khi vượt.
- Giao dịch rơi vào "Khác" ≤ 15%.

**Phạm vi MVP** (PRD 3.1)
- Bộ danh mục có sẵn.
- Thêm, sửa, ẩn, xoá, sắp xếp danh mục (tên, biểu tượng, màu).
- Ngân sách tháng theo danh mục chi, lặp hằng tháng.
- Thanh tiến độ, cảnh báo 80% và 100%.
- Gợi ý mức từ tháng trước.

**Ngoài phạm vi** (PRD 3.2): danh mục con, ngân sách tổng hoặc theo tuần, chuyển phần dư, thông báo đẩy.

**Nguyên tắc** (PRD 4)
- Dùng được ngay.
- Không bao giờ làm mất giao dịch.
- Cảnh báo trước khi vượt, mỗi mốc 1 lần mỗi tháng.
- Thông tin, không phán xét: không chặn ghi khi đã vượt.

**User story** (PRD 7)
| ID | Nội dung | AC chính |
|---|---|---|
| US1.1 | Thêm, sửa danh mục | Tên + biểu tượng + màu + loại; trùng tên báo lỗi; sửa áp dụng cho giao dịch cũ; kéo thả sắp xếp |
| US1.2 | Ẩn, xoá danh mục | Ẩn: không hiện khi chọn, giữ giao dịch; xoá chưa có giao dịch → xác nhận; có giao dịch → chọn danh mục nhận hoặc ẩn; "Khác" không xoá/ẩn |
| US2.1 | Đặt ngân sách | Chọn danh mục chi chưa có ngân sách; gợi ý "Tháng trước bạn chi …" chạm để dùng; áp dụng từ tháng đặt, lặp lại |
| US2.2 | Theo dõi | Đã chi, hạn mức, còn lại, thanh tiến độ; đổi trạng thái ở 80% / 100% kèm nhãn "Sắp vượt" / "Đã vượt"; "Vượt {số tiền}"; "Còn {n} ngày" |
| US3.1 | Cảnh báo | Lưu khoản chi chạm 80% → báo còn lại; >100% → báo số vượt; mỗi mốc 1 lần/tháng; không chặn lưu |

## SRS

**Rule nghiệp vụ và validation**
| Mã | Rule |
|---|---|
| BR-11 | Danh mục có sẵn: Chi 8 (… Khác), Thu 4 (… Khác) |
| BR-12 | Tên 1–30 ký tự, không trùng trong loại (không phân biệt hoa thường); tối đa 30/loại tính cả đã ẩn |
| BR-13 | Biểu tượng từ bộ có sẵn, bảng 12 màu; loại không đổi sau khi tạo |
| BR-14 | Ẩn: không hiện ở SCR-04; giữ giao dịch, báo cáo, ngân sách |
| BR-15 | Xoá chưa có giao dịch: xác nhận rồi xoá cùng ngân sách. Có giao dịch: chọn danh mục cùng loại nhận, hoặc ẩn |
| BR-16 | "Khác" không xoá, không ẩn, không đổi tên |
| BR-17 | 1 hạn mức/danh mục chi, số nguyên > 0, từ `start_month`, lặp lại; sửa không lưu lịch sử |
| BR-18 | Tiến độ = chi tháng / hạn mức; `BINH_THUONG` < 80%, `SAP_VUOT` 80–100%, `DA_VUOT` > 100% |
| BR-19 | Cảnh báo ngay sau khi lưu giao dịch chạm mốc; 1 lần/mốc/tháng/danh mục; giảm thì không báo |
| BR-20 | Gợi ý = chi tháng trước làm tròn lên bội 50.000 ₫; không có dữ liệu thì không gợi ý |

**Trạng thái**
- Ngân sách: `BINH_THUONG` ↔ `SAP_VUOT` ↔ `DA_VUOT`. Hiển thị "Còn {số tiền}" hoặc "Vượt {số tiền}", kèm nhãn chữ.
- Danh mục: `DANG_DUNG` ↔ `DA_AN`. Từ cả hai trạng thái đều có thể xoá.

**Case lỗi / luồng thay thế** (SRS 5)
- UC-04
  - E1: tên trùng → MSG-09.
  - E2: đủ 30 → nút Thêm disabled kèm MSG-10.
  - A5: xoá danh mục có giao dịch → MSG-12 (3 nút).
- UC-05
  - A3: mọi danh mục đã có ngân sách → ẩn "Thêm ngân sách".
  - A4: tháng đã qua chỉ đọc; trước `start_month` ghi "Chưa đặt ngân sách trong tháng này".
  - A5: vừa đặt đã vượt → không bật cảnh báo.
- UC-06
  - A1: vượt cả 2 mốc → chỉ MSG-16.
  - A2: ghi bù tháng trước → không báo.
  - A3: sửa làm tăng qua mốc → báo.

**Màn hình**
- SCR-05 Quản lý danh mục: segmented Chi/Thu, list kéo thả, nhóm "Đã ẩn".
- SCR-06 Thêm/sửa: tên, grid biểu tượng, bảng màu, chip xem trước, toggle Ẩn, Xoá.
- SCR-07 Ngân sách: chọn tháng + "Còn {n} ngày", thẻ tiến độ sắp theo tiến độ giảm dần, màn trống MSG-13.
- SCR-08 Đặt ngân sách: danh mục, ô số, chip gợi ý, ghi chú lặp lại, Lưu, Xoá.

**Thông báo**
| Mã | Loại | Nội dung |
|---|---|---|
| MSG-09, MSG-10 | inline | |
| MSG-11, MSG-12, MSG-14 | popup | |
| MSG-13 | màn trống | |
| MSG-15, MSG-16 | banner | tự ẩn 5 giây, nút "Xem ngân sách" |

**Phi chức năng đáng chú ý**
- SCR-07 ≤ 500 ms; check cảnh báo ≤ 100 ms.
- Chuyển giao dịch khi xoá phải là một thao tác trọn vẹn.
- Trạng thái có nhãn chữ, không chỉ dùng màu.
- Thanh tiến độ đọc thành "{x} phần trăm".
- Kéo thả có thao tác thay thế "Di chuyển lên, xuống".
