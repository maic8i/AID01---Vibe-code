# Demo — cùng một bộ màn, hai sản phẩm

Chạy ngày 2026-12-16 qua skill `uxw-write`. Đề bài cho agent, nguyên văn:

> Viết copy cho 3 màn, cho cả Rolly và Bảo An: (1) push nhắc người dùng việc đang dở, (2) màn trống khi chưa có dữ liệu, (3) lỗi mất kết nối khi lưu.

Không dặn gì thêm. Agent tự chọn lớp giọng, tự đọc context, tự viết 3 persona cho Rolly và 1 bản cho Bảo An.
`{…}` là chỗ điền dữ liệu thật.

---

# Rolly AI

## 1. Push nhắc ghi chi tiêu — giọng Rolly, 3 persona

*(RC-03: gửi 13:00 và 21:00, chỉ khi chưa ghi khoản nào trong ngày)*

### 🎓 Chuyên gia cố vấn

**13:00**
Title: Chưa ghi khoản chi nào hôm nay
Body: Hôm qua bạn ghi {4} khoản. Ghi buổi sáng để số liệu tháng này đủ.

**21:00**
Title: Hôm nay vẫn chưa có khoản nào
Body: Còn {9} ngày tới cuối tháng. Ghi hôm nay để đề xuất tuần sau chính xác.

### 😤 Mẹ càm ràm

**13:00**
Title: Sáng giờ con ăn gì chưa ghi
Body: Mẹ chưa thấy khoản nào hôm nay đó. Ghi nhanh một cái cho mẹ.

**21:00**
Title: Cả ngày không ghi gì hả con
Body: Mai lại quên nữa cho coi. Ghi mấy khoản hôm nay rồi hẵng ngủ nghe chưa.

### 🤝 Bạn thân

**13:00**
Title: Trưa rồi, chưa thấy gì nha
Body: Ăn gì nhắn tui một câu là xong. Kiểu "cơm 45k" thôi.

**21:00**
Title: Hôm nay bà trốn kỹ ghê
Body: Nhắn nhanh mấy khoản hôm nay đi, 30 giây thôi 😌

## 2. Màn trống — giọng app

Title: Chưa có khoản chi nào hôm nay
Body: Nhắn cho Rolly kiểu "cà phê 30k" để ghi khoản đầu tiên.
Nút: Nhắn cho Rolly

## 3. Lỗi mất kết nối khi lưu — giọng app

Title: Chưa lưu được khoản chi
Body: Mất kết nối. Rolly sẽ tự lưu khi có mạng lại.
Nút: Thử lưu lại

---

# Bảo An

## 1. Push nhắc bổ sung giấy tờ — giọng sản phẩm

*(TB-02: nhắc ngày thứ 7 và ngày thứ 13; XH-02: hạn bổ sung 15 ngày)*

**Ngày thứ 7**
Title: Hồ sơ {HS-2481} cần bổ sung
Body: Thiếu giấy ra viện. Bổ sung trước {27/12/2026} để hồ sơ được xét tiếp.

**Ngày thứ 13**
Title: Còn 2 ngày để bổ sung giấy tờ
Body: Hồ sơ {HS-2481} đóng lại sau {27/12/2026} nếu thiếu giấy ra viện.

## 2. Màn trống — giọng sản phẩm

Title: Bạn chưa có hồ sơ nào
Body: Nộp hồ sơ để được chi trả viện phí. Cần hoá đơn viện phí, giấy ra viện và giấy tờ tuỳ thân.
Nút: Nộp hồ sơ

## 3. Lỗi mất kết nối khi gửi — giọng sản phẩm

Title: Chưa gửi được hồ sơ
Body: Mất kết nối. Hồ sơ đã lưu nháp, gửi lại khi có mạng.
Nút: Thử gửi lại

---

## Khác nhau ở đâu — đọc để kiểm platform có chạy đúng không

| | Rolly | Bảo An |
|---|---|---|
| Push thuộc lớp nào | Giọng nhân vật → **3 bản** theo persona | Giọng sản phẩm → **1 bản** |
| Emoji | Có, trong định mức persona | Không, cấm tuyệt đối |
| Giọng khi nhắc | Mắng, cà khịa được (có kèm hành động) | Chỉ nêu việc và hạn, không thúc giục |
| Số trong copy | RC-03 (13:00 / 21:00) | TB-02 (ngày 7, 13) + XH-02 (15 ngày) |
| Title dài nhất | 30 ký tự (giới hạn 40) | 30 ký tự (giới hạn 35) |
| Màn trống dạy gì | Dạy cách nhắn: "cà phê 30k" | Dạy giấy tờ cần có |
| Từ điển ép gì | "khoản chi", không "giao dịch" | "hồ sơ", không "yêu cầu bồi thường" |

Hai bộ chữ không trộn được vào nhau — đúng điều platform phải làm.
