# Tổng quan

- **Sản phẩm**: app theo dõi chi tiêu cá nhân (Rolly), iOS/Android, VND, luôn cần mạng (SRS §10). Đề gốc ghi "dữ liệu trên máy" (`sources/de02-README.md`), đã đổi.
- **Tính năng TN02**: danh mục theo 7 nhóm (hệ thống cố định + tự tạo), ngân sách tháng cho danh mục chi, gợi ý ngân sách Rolly AI theo thu nhập, trạng thái sắp vượt / đã vượt trên thẻ, chi tiết ngân sách theo tháng và tuần (PRD §3.1).
- **Màn**: SCR-05 Quản lý danh mục · SCR-06 Tạo/sửa danh mục · SCR-07 Ngân sách · SCR-08 Đặt ngân sách · SCR-12 Chi tiết ngân sách (SRS §7).
- **Ngoài phạm vi**: ẩn danh mục, danh mục con, ngân sách tổng, đặt ngân sách riêng theo tuần, "chỉ áp dụng tháng này", banner cảnh báo sau khi lưu, thông báo đẩy (PRD §3.2).
- **Phụ thuộc**: giao dịch ghi ở TN01; thu nhập hằng tháng nhập ở onboarding (SRS BR-39).
- **Design**: Figma "PX 19 - design", trang Ver 2.

## Persona (PRD §2)

| Nhóm | Nhu cầu |
|---|---|
| Người mới đi làm | Hạn mức ăn uống, mua sắm để không tiêu quá lương |
| Sinh viên | Vài danh mục đơn giản, hạn mức nhỏ |
| Quản lý chi tiêu gia đình | Danh mục riêng (học phí, tiền chợ), hạn mức từng nhóm |

## Thuật ngữ

| Từ | Nghĩa |
|---|---|
| Nhóm | 1 trong 7 nhóm danh mục. "Các khoản thu nhập" là Thu, các nhóm khác là Chi (BR-11) |
| Danh mục hệ thống | Danh mục app tạo sẵn, không sửa, không xoá (BR-13) |
| Danh mục tự tạo | Người dùng tạo; sửa, đổi nhóm, xoá được |
| Chưa phân loại | Nhóm nhận giao dịch của danh mục bị xoá (BR-15) |
| Ngân sách / hạn mức | Số tiền tối đa mỗi tháng cho 1 danh mục chi (BR-17) |
| `start_month` | Tháng đặt ngân sách lần đầu; trước tháng này không có ngân sách |
| Tiến độ | Đã chi tháng / hạn mức (BR-18) |
| `BINH_THUONG` · `SAP_VUOT` · `DA_VUOT` | < 80% · 80–100% · > 100% |
| Thu nhập chuẩn | Thu nhập hằng tháng từ onboarding, mức chuẩn cho gợi ý AI (BR-39) |
| Rolly AI | Trợ lý trong app, gợi ý ngân sách |
