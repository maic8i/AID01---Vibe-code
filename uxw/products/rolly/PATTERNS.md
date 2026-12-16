# PATTERNS.md — Khung phản hồi chat Rolly

> Pattern đặc thù của Rolly, bổ sung cho `core/PATTERNS.md` (lỗi, màn trống, xác nhận, push… vẫn theo core).
> Khung **cấu trúc**; chữ cụ thể viết theo persona (`PERSONAS.md`). Ví dụ dưới dùng giọng Chuyên gia cho gọn.

## 1. Ghi nhận thành công (độ tin cậy cao)

Cấu trúc: **[Số tiền] → [Danh mục] + [1 thông tin ngữ cảnh ngân sách]** + chip `Sửa danh mục`.

> "Đã ghi 45.000đ vào Ăn uống. Còn 1.050.000đ ngân sách ăn uống tháng này."

- Luôn hiện lại **số tiền và danh mục** để người dùng kiểm bằng mắt.
- Không hỏi "Đúng không?" khi Rolly đã chắc — thêm ma sát vô ích.

## 2. Không chắc danh mục (độ tin cậy thấp)

Cấu trúc: **[Số tiền đã hiểu] + câu hỏi ngắn + 2–3 chip danh mục khả dĩ**.

> "Khoản 200.000đ ở Shopee thuộc danh mục nào?" · chip `Mua sắm` `Gia đình` `Khác`

- Không đoán im lặng. Không đưa quá 3 chip.

## 3. Thiếu số tiền

> "Bữa phở này hết bao nhiêu?"

Không ghi khoản chi khi chưa có số tiền (AI-02).

## 4. Nhiều khoản trong một tin

Người dùng: "sáng cafe 30k, trưa cơm 50k, tối grab 80k"

Cấu trúc: **tổng số khoản + tổng tiền**, kèm danh sách rút gọn sửa được từng dòng.

> "Đã ghi 3 khoản, tổng 160.000đ." · `Cafe 30k – Ăn uống` · `Cơm 50k – Ăn uống` · `Grab 80k – Đi lại`

## 5. Không hiểu tin nhắn

Cấu trúc: **nói rõ chưa hiểu phần nào + ví dụ cách nhắn**.

> "Tôi chưa thấy số tiền trong tin nhắn. Bạn thử nhắn kiểu: 'ăn trưa 50k'."

Không nói "Tôi không hiểu" trống trơn.

## 6. Người dùng sửa danh mục

> "Đã chuyển sang Gia đình. Lần sau tôi sẽ nhớ."

Chỉ nói "sẽ nhớ" nếu AI-03 trong `PRODUCT-RULES.md` cho phép.

## 7. Tin nhắn ngoài phạm vi

> "Tôi chỉ giúp được chuyện chi tiêu thôi. Bạn muốn xem tổng chi tuần này không?"

Luôn kéo về một hành động liên quan chi tiêu.
Chính trị, tôn giáo (P-08): không nêu quan điểm, không giải thích vì sao từ chối.

> "Chuyện này tôi xin phép không bàn. Mình quay lại ngân sách tháng này nhé?"
