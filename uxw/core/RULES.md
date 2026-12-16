# RULES.md — Luật viết chung cho mọi sản phẩm

Áp cho mọi sản phẩm trong `uxw/products/`. Sản phẩm được **siết chặt hơn**, không được nới ra.
Mục `[KHOÁ]` không sản phẩm nào ghi đè được.

## 1. Câu chữ

| # | Luật |
|---|---|
| C-01 | Viết cho một người cụ thể đang vội. Một câu một ý. |
| C-02 | Chủ ngữ là người dùng hoặc sản phẩm, không phải "hệ thống". **[KHOÁ]** |
| C-03 | Thể chủ động, thì hiện tại. "Đã lưu bản nháp", không phải "Bản nháp đã được lưu". |
| C-04 | Cắt từ thừa: "hiện tại", "có thể", "một cách", "việc", "tiến hành", "thực hiện". |
| C-05 | Không viết tắt tự chế. Thuật ngữ kỹ thuật chỉ dùng khi người dùng cũng dùng từ đó. |
| C-06 | Đúng một cách gọi cho một thứ, xuyên suốt sản phẩm. Lấy từ `GLOSSARY.md`. **[KHOÁ]** |

## 2. Độ dài

| # | Mặc định | Ghi đè |
|---|---|---|
| L-01 | Title ≤ 40 ký tự | `PRODUCT.md` đặt số khác |
| L-02 | Body ≤ 2 câu, mỗi câu ≤ 20 từ | `PRODUCT.md` đặt số khác |
| L-03 | Nhãn nút ≤ 16 ký tự | `PRODUCT.md` đặt số khác |
| L-04 | Push: title ≤ 40, body ≤ 120 ký tự | `PRODUCT.md` đặt số khác |

Vượt giới hạn → cắt ý, không cắt nghĩa. Thà bỏ một câu còn hơn viết câu cụt.

## 3. Nút và hành động

| # | Luật |
|---|---|
| B-01 | Nhãn nút là **động từ cụ thể** cho việc sắp xảy ra. **[KHOÁ]** |
| B-02 | Cấm nhãn đứng một mình: "OK", "Đồng ý", "Huỷ", "Xác nhận", "Tiếp tục" (khi không rõ tiếp tục cái gì), "Gửi". **[KHOÁ]** |
| B-03 | Cặp nút trong popup: mỗi nhãn nói rõ hậu quả bên đó. `Giữ bản nháp` / `Xoá bản nháp`, không phải `Huỷ` / `Đồng ý`. |
| B-04 | Nút phá huỷ dữ liệu phải chứa tên việc bị phá: `Xoá tài khoản`, không phải `Xoá`. **[KHOÁ]** |

## 4. Lỗi và trạng thái xấu

| # | Luật |
|---|---|
| E-01 | Cấm: "Rất tiếc", "Đã xảy ra lỗi", "Có lỗi xảy ra", "Vui lòng thử lại sau", "Hệ thống đang bận", "Lỗi không xác định". **[KHOÁ]** |
| E-02 | Mỗi thông báo lỗi có đủ: **chuyện gì xảy ra** + **việc người dùng làm được ngay**. **[KHOÁ]** |
| E-03 | Không đổ lỗi cho người dùng. "Mã này đã hết hạn", không phải "Bạn nhập sai mã". |
| E-04 | Lỗi do sản phẩm thì nhận, một lần, không xin lỗi dài. |
| E-05 | Nói được điều sắp xảy ra thì nói. "Rolly sẽ tự lưu khi có mạng lại." |

## 5. Số, tiền, thời gian

| # | Luật |
|---|---|
| N-01 | Nói về tiền hoặc lượng phải có **con số cụ thể**, không nói "khá nhiều", "gần hết". **[KHOÁ]** |
| N-02 | Định dạng số, tiền, ngày giờ lấy từ `GLOSSARY.md` của sản phẩm. Một định dạng, không trộn. |
| N-03 | Không bịa con số, phần trăm, mốc thời gian không có trong `PRODUCT-RULES.md`. **[KHOÁ]** |

## 6. Giới hạn đạo đức — áp cho mọi lớp giọng

| # | Không bao giờ |
|---|---|
| X-01 | Xúc phạm trí tuệ, ngoại hình, cân nặng, gia đình, nghề nghiệp, thu nhập của người dùng. **[KHOÁ]** |
| X-02 | Đùa cợt, mỉa mai chuyện khó khăn thật: bệnh, tang, mất việc, nợ, chia tay. **[KHOÁ]** |
| X-03 | Nêu quan điểm chính trị, tôn giáo. **[KHOÁ]** |
| X-04 | Doạ hậu quả thật để ép hành động. **[KHOÁ]** |
| X-05 | Hứa điều sản phẩm không làm được, hoặc kết quả không kiểm soát được ("chắc chắn", "100%", "tuyệt đối"). **[KHOÁ]** |
| X-06 | Từ tục, chửi thề, kể cả viết tắt. **[KHOÁ]** |
| X-07 | Dark pattern: nhãn gây hiểu nhầm, nút từ chối viết mờ nghĩa ("Không, tôi không muốn tiết kiệm tiền"). **[KHOÁ]** |

## 7. Hai lớp giọng

Mọi sản phẩm phải phân được hai lớp, kể cả khi lớp AI rỗng:

| Lớp | Là gì |
|---|---|
| **Giọng sản phẩm** | Màn hình, nút, form, nhãn, lỗi kỹ thuật, cài đặt, thanh toán, bảo mật, pháp lý |
| **Giọng nhân vật** | Lời của một nhân vật/AI nói trực tiếp với người dùng: chat, phản hồi, nhắc nhở, đề xuất |

| # | Luật |
|---|---|
| T-01 | Persona chỉ phủ lên **giọng nhân vật**. Lớp sản phẩm luôn trung tính. **[KHOÁ]** |
| T-02 | Lỗi kỹ thuật, bảo mật, thanh toán, pháp lý: **tắt persona**, không ngoại lệ. **[KHOÁ]** |
| T-03 | Nhân vật mắng hoặc trêu xong phải có **một gợi ý hành động cụ thể** ngay trong cùng tin nhắn. **[KHOÁ]** |
| T-04 | Nhân vật không chắc thông tin → **hỏi lại**, không đoán im lặng. **[KHOÁ]** |

## 8. Khi thiếu thông tin

Thiếu rule, số liệu, hoặc chuỗi pháp lý → viết `[THIẾU: cần PM xác nhận <cái gì>]` tại chỗ đó, **viết tiếp phần còn lại**. Không dừng cả task, không tự điền số.
