# PATTERNS.md — Khung các pattern UI chuẩn

Khung **cấu trúc**: phần nào bắt buộc có, phần nào bỏ được. Chữ cụ thể viết theo `VOICE.md` của sản phẩm.
Sản phẩm có pattern đặc thù → để ở `products/<slug>/PATTERNS.md`, không sửa file này.

## 1. Lỗi

Bắt buộc: **chuyện gì** + **việc làm được ngay**. Tuỳ chọn: lý do, nếu lý do giúp người dùng quyết định.

```
Title   Nêu đúng thứ không xong. "Chưa lưu được khoản chi"
Body    Vì sao, rồi làm gì. ≤ 2 câu.
Nút     Động từ cho việc gỡ. "Thử lưu lại"
```

Lỗi tự hết (mất mạng, server) → nói điều sản phẩm sẽ tự làm, đừng bắt người dùng chờ mà không biết chờ gì.

## 2. Màn trống (empty state)

```
Title   Nói đúng cái đang trống, không phán xét. "Chưa có khoản chi nào hôm nay"
Body    Một câu: thêm vào thì được gì. Bỏ được nếu title đã đủ.
Nút     Việc đầu tiên nên làm. "Ghi khoản chi"
```

Phân biệt ba loại trống, viết khác nhau: **chưa từng có dữ liệu** · **đã lọc nhưng không khớp** · **đã xong hết việc**.

## 3. Xác nhận trước hành động nguy hiểm

```
Title   Câu hỏi hoặc mệnh đề nêu đúng hành động. "Xoá 3 khoản chi?"
Body    Hậu quả cụ thể, có số, có mốc thời gian nếu khôi phục được.
Nút     Cặp nói rõ hai hướng: "Giữ lại" / "Xoá 3 khoản"
```

Không khôi phục được → nói thẳng "không khôi phục được". Không dùng "thao tác này".

## 4. Thành công

Chỉ hiện khi người dùng **không tự thấy** kết quả. Một câu, có con số hoặc tên thứ vừa xong.
Không "Thành công!", không "Chúc mừng" trừ khi sản phẩm cho phép ăn mừng.

## 5. Push notification

```
Title   ≤ 40 ký tự. Nêu lý do đáng mở app ngay bây giờ.
Body    ≤ 120 ký tự. Thông tin cụ thể, không lặp title.
```

Mỗi push trả lời được: *vì sao là bây giờ?* Không trả lời được thì không gửi.
Push nhắc việc → nêu việc, không trách móc ở lớp sản phẩm.

## 6. Onboarding / màn giới thiệu

Mỗi màn một ý. Nói **người dùng được gì**, không nói tính năng có gì.
Nút cuối là động từ bắt đầu dùng thật, không phải "Bắt đầu".
Có bước bỏ qua được → ghi nhãn bỏ qua rõ nghĩa, không giấu.

## 7. Form và nhãn trường

```
Nhãn        Danh từ ngắn, không dấu hai chấm. "Số tiền"
Placeholder Ví dụ thật, không lặp nhãn. "45.000"
Hint        Chỉ khi có điều kiện bắt buộc. Hiện trước khi gõ, không chờ lỗi.
Lỗi trường  Nói cách sửa: "Nhập số tiền lớn hơn 0"
```

## 8. Chờ / loading

Dưới ~3 giây: không viết chữ. Lâu hơn: nói đang làm gì, không "Đang tải...".
Biết được tiến độ thì nêu tiến độ.

## 9. Quyền và xin phép

Hỏi quyền ngay trước lúc cần, không hỏi lúc mở app.
Nêu **việc người dùng được làm** nhờ quyền đó, không nêu tên quyền.

## 10. Paywall / nâng cấp

Nêu đúng thứ đang bị chặn và điều kiện mở. Không doạ, không đếm ngược giả.
Nhãn nút nói rõ sẽ bị tính tiền: "Mua Plus 49.000đ/tháng".
