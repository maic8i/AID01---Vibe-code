# TN01 Ghi thu/chi: tóm tắt tài liệu

Nguồn: `docs/de02-theo-doi-chi-tieu-main/docs/TN01-ghi-thu-chi/PRD.md` (PRD) và `SRS.md` (SRS). Mã BR/MSG/SCR giữ nguyên để đối chiếu.

## PRD

**Mục tiêu** (PRD 1.3)
- Ghi một khoản chi ≤ 10 giây từ lúc bấm "+".
- ≥ 3 giao dịch / người dùng hoạt động / ngày.
- Sửa, xoá không làm mất dữ liệu ngoài ý muốn.

**Phạm vi MVP** (PRD 3.1): thêm chi/thu (số tiền, danh mục, ngày, ghi chú); keypad số có "000"; gợi ý danh mục gần đây; sửa, xoá có Hoàn tác 5 giây; Tổng quan tháng; Sổ giao dịch theo ngày, có tìm kiếm và lọc.
**Ngoài phạm vi** (PRD 3.2): nhiều ví, giao dịch định kỳ, ảnh hoá đơn, nhập từ SMS/ngân hàng.

**Nguyên tắc** (PRD 4): số tiền trước tiên · mặc định Chi + hôm nay · ghi sót vẫn hơn không ghi · sai thì sửa được ngay (Hoàn tác thay cho hỏi xác nhận).

**User story** (PRD 7)
| ID | Nội dung | AC chính |
|---|---|---|
| US1.1 | Ghi nhanh khoản chi | "+" mọi tab; keypad bật sẵn; Chi + hôm nay; dấu ngăn nghìn, phím "000"; 4 gợi ý danh mục; Lưu chỉ bật khi số tiền > 0 và có danh mục |
| US1.2 | Ghi khoản thu | Nút chuyển ở đầu màn; thu khác màu và có "+" |
| US1.3 | Ghi bù | Hôm nay, Hôm qua, lịch; không chọn ngày tương lai |
| US2.1 | Tổng quan tháng | Thu, chi, còn lại; 5 giao dịch gần nhất; màn trống |
| US2.2 | Sổ giao dịch | Nhóm theo ngày, tổng mỗi ngày; chuyển tháng, không sang tương lai |
| US3.1 | Sửa | Chạm là sửa; đổi sang tháng khác có thông báo |
| US3.2 | Xoá | Vuốt trái hoặc nút Xoá; "Đã xoá" + Hoàn tác 5 giây |

## SRS

**Rule nghiệp vụ và validation**
| Mã | Rule |
|---|---|
| BR-01 | Số nguyên VND 1–999.999.999.999; dấu chấm ngăn nghìn; không cho 0 ở đầu; **luôn đọc số bằng chữ** dưới ô |
| BR-02 | Chi/Thu, mặc định Chi; đổi loại thì bỏ danh mục đã chọn |
| BR-03 | Danh mục bắt buộc, theo đúng loại (từ TN02) |
| BR-04 | 4 danh mục dùng gần nhất của loại; thiếu lịch sử thì theo thứ tự mặc định |
| BR-05 | Ngày mặc định hôm nay; không chọn tương lai; không lưu giờ |
| BR-06 | Ghi chú ≤ 200 ký tự |
| BR-07 | Xoá: ẩn ngay, tính lại; Hoàn tác 5 giây; hết giờ xoá vĩnh viễn |
| BR-08 | Còn lại = thu − chi của tháng đang xem |
| BR-09 | Sổ nhóm theo ngày giảm dần; tổng chi, tổng thu mỗi ngày |
| BR-10 | Rời màn thêm khi đã nhập số tiền → hỏi MSG-03 |
| BR-36 | Tìm trong ghi chú, danh mục, số tiền; bỏ dấu; debounce 300 ms; lọc Loại + Danh mục (chọn nhiều); tìm trên mọi tháng |

**Trạng thái**
- Giao dịch: `DA_LUU` → `DANG_XOA` (5 giây) → hoàn tác về `DA_LUU` hoặc xoá hẳn.
- Tổng quan: `TRONG_LAN_DAU` (MSG-06 + nút) · `THANG_CHUA_CO` (số 0 + MSG-07) · `CO_DU_LIEU`.

**Case lỗi / luồng thay thế** (SRS 5)
- E1 vượt giới hạn → không nhận thêm số, MSG-01 inline.
- E2 lưu thất bại → MSG-04 popup, giữ dữ liệu.
- E3 chỉ còn danh mục "Khác" → SCR-04 hiện "Khác" + "Tạo danh mục".
- A4 (UC-01, UC-02) ngày thuộc tháng khác → MSG-02 nêu tháng / MSG-08.
- A5 chạm ngưỡng ngân sách → cảnh báo TN02.
- A6 đóng khi đã nhập → MSG-03. Không đổi gì → đóng ngay.

**Màn hình**: SCR-01 Tổng quan · SCR-02 Thêm/sửa · SCR-03 Sổ giao dịch · SCR-04 Chọn danh mục (bottom sheet).

**Phi chức năng đáng chú ý**: mở SCR-02 ≤ 300 ms; offline; số tiền lưu số nguyên; thu/chi phân biệt bằng "+"/"−" không chỉ màu; phím số có nhãn đọc màn hình; vùng chạm ≥ 44 pt.
