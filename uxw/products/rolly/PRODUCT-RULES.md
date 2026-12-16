# PRODUCT-RULES.md — Business rule Rolly AI

> ⚠️ Bản khởi tạo. Mọi con số dưới đây `[CHƯA DUYỆT]` — là **giả định cần PM xác nhận** trước khi dùng làm nguồn chính thức.
> Nguồn duy nhất cho con số, mốc thời gian, giới hạn. Không có ở đây → không được viết ra.

## AI nhận diện khoản chi

| # | Quy tắc |
|---|---|
| AI-01 | Độ tin cậy ≥ 80%: tự ghi, không hỏi lại. Dưới 80%: hỏi lại bằng chip danh mục. |
| AI-02 | Không có số tiền → **không ghi**, phải hỏi lại. |
| AI-03 | Sửa danh mục cùng một tên quán/từ khoá **2 lần** → Rolly tự áp dụng cho lần sau. |
| AI-04 | Một tin nhắn ghi tối đa **10 khoản**. Quá 10 → yêu cầu tách tin. |
| AI-05 | Khoản chi sửa/xoá được trong **30 ngày**. Sau đó chỉ xem. |

## Ngân sách & cảnh báo

| # | Quy tắc |
|---|---|
| BG-01 | Ngân sách đặt theo tháng, theo từng danh mục hoặc tổng. Tháng bắt đầu từ ngày người dùng chọn (mặc định ngày 1). |
| BG-02 | Cảnh báo ở các mốc **80%** và **100%** ngân sách. Mỗi mốc chỉ báo **1 lần**/danh mục/tháng. |
| BG-03 | Vượt ngân sách không chặn việc ghi khoản chi. |

## Đề xuất & nhắc nhở

| # | Quy tắc |
|---|---|
| RC-01 | Đề xuất chỉ dựa trên dữ liệu đã ghi. Cần tối thiểu **14 ngày** dữ liệu mới đưa đề xuất. |
| RC-02 | Tối đa **1 push đề xuất/ngày**. Tắt được trong Cài đặt. |
| RC-03 | Nhắc ghi chi tiêu: gửi lúc **13:00** và **21:00** theo múi giờ thiết bị, chỉ khi tới thời điểm đó chưa ghi khoản nào trong ngày. Đã ghi rồi thì không gửi. Không tính vào giới hạn RC-02. |
| RC-04 | Không gửi push 22:00–07:00. |

## Persona

| # | Quy tắc |
|---|---|
| PS-01 | Chọn persona **1 lần ở bước setup app**. Bắt buộc chọn, không có mặc định. |
| PS-02 | Mỗi thời điểm chỉ **1 persona** đang bật. Mọi giọng nhân vật đi theo persona đó. |
| PS-03 | Đổi giọng **chỉ trong Cài đặt**. Không đổi được bằng cách nhắn trong chat. |
| PS-04 | Đổi persona miễn phí, không giới hạn số lần, áp dụng từ tin nhắn tiếp theo. |
| PS-05 | Lịch sử chat cũ **giữ nguyên** giọng cũ, không viết lại. |

## Gói Rolly Plus

| # | Quy tắc |
|---|---|
| PL-01 | Bản miễn phí: 2 ví, ghi không giới hạn, đề xuất cơ bản. |
| PL-02 | Plus: không giới hạn ví, liên kết ngân hàng tự đồng bộ, báo cáo xuất file. |
| PL-03 | Huỷ Plus: dùng tiếp tới hết kỳ đã trả. Không hoàn tiền phần còn lại. |

## Còn thiếu

- [THIẾU: giá gói Plus — chưa có, không được viết số tiền trong copy paywall]
- [THIẾU: PM duyệt toàn bộ bảng trên]
