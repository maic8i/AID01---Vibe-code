# TN04 Xuất CSV: tóm tắt tài liệu

Nguồn: `docs/de02-theo-doi-chi-tieu-main/docs/TN04-xuat-csv/PRD.md` (PRD) và `SRS.md` (SRS).

## PRD

**Mục tiêu** (PRD 1.3): xuất trong ≤ 3 chạm từ màn xuất; file mở đúng tiếng Việt trên Excel/Google Sheets, số tiền cộng được; ≥ 10% người dùng hoạt động xuất ≥ 1 lần / 3 tháng.

**Phạm vi MVP** (PRD 3.1): chọn khoảng (tháng này, tháng trước, năm nay, tất cả, tuỳ chọn); chọn loại (tất cả, chi, thu); xem trước số giao dịch; tạo CSV và mở bảng chia sẻ của hệ điều hành.

**Ngoài phạm vi** (PRD 3.2): nhập CSV, .xlsx/PDF, sao lưu đám mây. (Câu hỏi mở đã chốt: có tuỳ chọn kèm file danh mục + ngân sách, BR-37.)

**Nguyên tắc** (PRD 4): dữ liệu là của người dùng (không giới hạn, không tài khoản, không máy chủ); mở ra là dùng được; biết trước sẽ nhận gì; người dùng chọn nơi lưu (share sheet).

**User story** (PRD 7, UC1 Xuất dữ liệu)
| ID | Nội dung | AC chính |
|---|---|---|
| US1.1 | Chọn dữ liệu | Lối tắt 5 khoảng; tuỳ chọn từ–đến, không tương lai, bắt đầu ≤ kết thúc; loại mặc định Tất cả; số giao dịch cập nhật ngay; 0 khớp → Xuất disabled + lý do |
| US1.2 | Nhận file | Xuất → share sheet; đúng tiếng Việt; số tiền là số thuần; ghi chú có phẩy/ngoặc/xuống dòng không lệch cột; tên file thể hiện khoảng |
| US1.3 | Sự cố | Đang tạo → tiến trình, chặn bấm lại; lỗi → báo + thử lại, giữ lựa chọn; đóng share sheet → không báo lỗi |

## SRS

**Rule nghiệp vụ**
| Mã | Rule |
|---|---|
| BR-29 | Khoảng: Tháng này (mặc định), Tháng trước, Năm nay, Tất cả, Tuỳ chọn (từ ≤ đến ≤ hôm nay); mở từ SCR-09 điền sẵn tháng đang xem |
| BR-30 | Loại: Tất cả (mặc định), Chỉ chi, Chỉ thu |
| BR-31 | CSV, UTF-8 BOM, dấu phẩy, CRLF, dòng tiêu đề |
| BR-32 | Cột: Ngày dd/mm/yyyy, Loại, Danh mục, Số tiền (nguyên dương), Ghi chú |
| BR-33 | Thoát ký tự; ô bắt đầu =, +, -, @ thêm nháy đơn (chặn formula injection) |
| BR-34 | Sắp ngày tăng dần; tên `chi-tieu_{yyyymmdd}-{yyyymmdd}.csv` |
| BR-35 | 0 khớp → không xuất; xoá file tạm sau share sheet |
| BR-37 | Toggle kèm `danh-muc_…csv`, `ngan-sach_…csv`, chia sẻ cùng lúc |

**Trạng thái SCR-11**: `CHON_DU_LIEU` ("Sẽ xuất {n} giao dịch"), `KHONG_CO_GIAO_DICH` (MSG-21, nút disabled), `DANG_TAO_FILE` (vòng xoay "Đang tạo file…", khoá lựa chọn), `DANG_CHIA_SE`, `LOI` (MSG-23/24).

**Luồng thay thế / lỗi** (UC-09): A1 Tuỳ chọn hiện 2 ô ngày; A3 đóng share sheet → giữ lựa chọn; A4 lần đầu MSG-26 cảnh báo dữ liệu nhạy cảm; E1 từ > đến → tự sửa + MSG-22; E2 hết dung lượng MSG-23; E3 MSG-24 [Thử lại]; E4 xuống nền → huỷ.

**SCR-11 Xuất dữ liệu**: chip chọn 1 khoảng; 2 date picker khi Tuỳ chọn; segmented loại; dòng xem trước "Sẽ xuất {n} giao dịch, từ … đến …"; mô tả cột file; toggle kèm danh mục/ngân sách; nút "Xuất CSV".

**Thông báo**: MSG-21 inline, MSG-22 inline dưới ô ngày, MSG-23/24 popup, MSG-25 toast "Đã xuất {n} giao dịch", MSG-26 popup lần đầu.

**Phi chức năng**: 10.000 giao dịch ≤ 3 s, không đứng UI; file chỉ trong thư mục tạm; tiến trình được trình đọc màn hình thông báo; nút disabled có lý do đọc được.
