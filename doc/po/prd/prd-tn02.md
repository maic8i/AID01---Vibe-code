> **Đọc file này khi** cần mục tiêu, phạm vi, user story, AC của TN02. Nguồn: `sources/TN02-PRD.md`


> **Mã:** DE02-TN02-PRD · **Trạng thái:** đang cập nhật theo design PX 19 (27/11/2026, xem §11) · **Người viết:** Design · **SRS:** [srs-tn02.md](../../ba/srs/srs-tn02.md)

# PRD Danh mục và ngân sách (App theo dõi chi tiêu)

## 1. Bối cảnh và vấn đề

### 1.1 Bối cảnh

Giao dịch ở [TN01](../../../sources/TN01-PRD.md) luôn gắn với một danh mục. Danh mục quyết định báo cáo có đọc được hay không, còn ngân sách biến việc ghi chép thành hành động: người dùng biết mình còn được tiêu bao nhiêu cho từng nhóm trước khi tiêu.

### 1.2 Vấn đề

| **Vấn đề** | **Hệ quả** |
| --- | --- |
| Bộ danh mục có sẵn không khớp thói quen chi tiêu | Nhiều khoản rơi vào "Chưa phân loại", báo cáo vô nghĩa |
| Quá nhiều danh mục khi chọn | Chọn chậm, chọn bừa |
| Chỉ biết đã vượt chi khi xem lại cuối tháng | Không kịp điều chỉnh |
| Đặt ngân sách phải tự ước lượng | Đặt quá cao hoặc quá thấp, bỏ dùng |
| Xoá danh mục làm mất giao dịch cũ | Người dùng sợ chỉnh sửa danh mục |
| Không biết đặt hạn mức bao nhiêu cho hợp với thu nhập | Ngại bắt đầu đặt ngân sách |

### 1.3 Mục tiêu

- ≥ 40% người dùng hoạt động đặt ít nhất 1 ngân sách.
- Người dùng biết mình sắp vượt ngân sách trước khi vượt.
- Tỉ lệ giao dịch rơi vào "Chưa phân loại" ≤ 15%.

## 2. Người dùng

| **Nhóm** | **Nhu cầu với tính năng này** |
| --- | --- |
| Người mới đi làm | Đặt hạn mức ăn uống, mua sắm để không tiêu quá lương |
| Sinh viên | Vài danh mục đơn giản, một hạn mức tổng nhỏ |
| Người quản lý chi tiêu gia đình | Danh mục riêng (học phí, tiền chợ), hạn mức từng nhóm |

## 3. Phạm vi

### 3.1 Trong phạm vi (MVP)

- Bộ danh mục hệ thống cố định, chia theo 7 nhóm; nhóm "Các khoản thu nhập" là Thu, các nhóm còn lại là Chi. Danh mục hệ thống không sửa, không xoá.
- Tạo, sửa, đổi nhóm, xoá, sắp xếp danh mục tự tạo; mỗi danh mục có tên, nhóm, biểu tượng, màu.
- Ngân sách tháng theo từng danh mục chi (kể cả Đầu tư tiết kiệm, Quản lý nợ và cho vay); lặp lại hằng tháng.
- Vòng tiến độ ngân sách; trạng thái sắp vượt (80%) và đã vượt (100%) hiện ngay trên thẻ ngân sách.
- Chi tiết ngân sách theo tháng và theo tuần.
- Gợi ý ngân sách bằng Rolly AI dựa trên thu nhập hằng tháng nhập ở onboarding.

### 3.2 Ngoài phạm vi

- Ẩn danh mục.
- Danh mục con nhiều cấp.
- Lựa chọn "chỉ áp dụng ngân sách cho tháng này".
- Banner cảnh báo bật lên sau khi lưu giao dịch.
- Ngân sách tổng cho cả tháng; đặt ngân sách riêng theo tuần → phase sau. (Xem tiến độ theo tuần của ngân sách tháng thì có ở MVP.)
- Chuyển phần ngân sách dư sang tháng sau.
- Thông báo đẩy khi vượt ngân sách (MVP chỉ cảnh báo trong app).

## 4. Nguyên tắc sản phẩm

### 4.1 Dùng được ngay, chỉnh sau

App có sẵn bộ danh mục phổ biến theo nhóm, và gợi ý ngân sách theo thu nhập. Người dùng không phải thiết lập gì trước khi ghi giao dịch đầu tiên.

### 4.2 Không bao giờ làm mất giao dịch

Chỉ danh mục tự tạo mới xoá được. Xoá danh mục thì giao dịch của nó chuyển sang "Chưa phân loại", không mất.

### 4.3 Cảnh báo trước khi vượt

Thẻ ngân sách đổi trạng thái ở mốc 80% để người dùng còn kịp điều chỉnh, và ở mốc 100% khi đã vượt. Chạm thẻ để xem chi tiết. MVP không bật banner hay thông báo riêng.

### 4.4 Thông tin, không phán xét

Vượt ngân sách được báo bằng con số và màu cảnh báo, không dùng lời trách móc. App không chặn ghi giao dịch khi đã vượt.

## 5. Quy tắc nghiệp vụ

| **Quy tắc** | **Giá trị** |
| --- | --- |
| Nhóm | Chưa phân loại, Các khoản thu nhập (Thu), Chi tiêu sinh hoạt, Chi phí phát sinh, Chi phí cố định, Đầu tư tiết kiệm, Quản lý nợ và cho vay (Chi) |
| Danh mục hệ thống | Thu nhập, Lương, Thưởng · Ăn uống, Di chuyển, Đi chợ · Mua sắm, Giải trí, Làm đẹp, Du lịch, Thể thao, Sức khoẻ, Học tập, Từ thiện · Sinh hoạt, Nhà cửa, Người thân · TK mua xe, Tiết kiệm, Đầu tư · Nợ visa, Cho vay. Không sửa, không xoá |
| Tên danh mục | 1–30 ký tự, không trùng trong cùng nhóm |
| Số danh mục | Tối đa 40 toàn app, gồm 22 danh mục hệ thống → người dùng tự tạo tối đa 18 |
| Màu danh mục | Màu biểu tượng ngẫu nhiên, đạt chuẩn tương phản; nền = màu biểu tượng 10% |
| Xoá danh mục tự tạo | Hỏi xác nhận; giao dịch chuyển sang "Chưa phân loại" |
| Ngân sách | Số nguyên VND > 0, theo danh mục chi, lặp lại hằng tháng; xoá không cần xác nhận |
| Mốc trạng thái | Dưới 80% "Tốt", từ 80% "Sắp vượt", trên 100% "Đã vượt" |
| Xem theo tuần | Tuần theo lịch, bắt đầu thứ Hai; hạn mức tuần = hạn mức tháng / số tuần của tháng |
| Chưa phân loại | Danh mục ẩn nhận giao dịch của danh mục bị xoá; sửa giao dịch để gán lại |
| Gợi ý mức ngân sách | Rolly AI, dựa trên thu nhập hằng tháng nhập ở onboarding |

- Các giá trị trên là **cấu hình**, không cố định trong code.

## 6. Luồng trải nghiệm

```mermaid
flowchart LR
  A["Dùng bộ danh mục có sẵn"] --> B["Chỉnh danh mục cho hợp thói quen"]
  B --> C["Đặt ngân sách cho danh mục chi"]
  C --> D["Ghi giao dịch hằng ngày"]
  D --> E{"Chi so với ngân sách"}
  E -->|Dưới 80%| F["Thanh tiến độ bình thường"]
  E -->|Từ 80%| G["Cảnh báo sắp vượt"]
  E -->|Trên 100%| H["Cảnh báo đã vượt"]
  F --> I["Đầu tháng: ngân sách lặp lại"]
  G --> I
  H --> I
```

| **Bước** | **Giai đoạn** | **Trải nghiệm** | **Đầu ra** |
| --- | --- | --- | --- |
| 1 | Bắt đầu | Bộ danh mục có sẵn theo nhóm, ghi được giao dịch ngay; thu nhập nhập ở onboarding | Danh mục dùng được |
| 2 | Chỉnh danh mục | Tạo danh mục riêng, xoá danh mục tự tạo không dùng, sắp xếp lại | Bộ danh mục cá nhân |
| 3 | Đặt ngân sách | Vào tab Ngân sách; bấm "Tạo ngay" trên gợi ý AI, hoặc tự chọn danh mục, nhập hạn mức | Ngân sách tháng |
| 4 | Theo dõi | Thẻ từng danh mục: hạn mức, còn lại, số ngày còn lại; chạm thẻ xem chi tiết theo tháng hoặc tuần | Biết còn được tiêu bao nhiêu |
| 5 | Thấy cảnh báo | Thẻ đổi trạng thái "Sắp vượt" ở 80%, "Đã vượt" ở 100% | Kịp điều chỉnh |
| 6 | Sang tháng mới | Ngân sách tự áp dụng lại, tiến độ về 0 | Tháng mới sẵn sàng |

## 7. Use Cases, User Stories và Acceptance Criteria

### UC1. Quản lý danh mục

#### US1.1 Thêm và sửa danh mục

User Story: Là người dùng, tôi muốn có danh mục đúng với cách tôi chi tiêu để báo cáo có ý nghĩa.

AC01: Tạo danh mục với tên, biểu tượng, màu; chọn 1 trong 7 nhóm.

AC02: Tên trùng trong cùng loại → báo lỗi, không lưu.

AC03: Danh mục tự tạo sửa được tên, biểu tượng, màu, nhóm; áp dụng cho cả giao dịch cũ. Danh mục hệ thống không sửa được.

AC04: Kéo thả để sắp xếp; thứ tự này dùng ở màn chọn danh mục.

#### US1.2 Xoá danh mục

User Story: Là người dùng, tôi muốn xoá danh mục tự tạo không dùng nữa để chọn danh mục nhanh hơn.

AC01: Chỉ danh mục tự tạo có nút Xoá; danh mục hệ thống không xoá được.

AC02: Xoá → hỏi xác nhận, nêu số giao dịch sẽ chuyển sang "Chưa phân loại".

AC03: Xác nhận → xoá danh mục và ngân sách của nó; giao dịch chuyển sang "Chưa phân loại".

### UC2. Ngân sách

#### US2.1 Đặt ngân sách cho danh mục

User Story: Là người dùng, tôi muốn đặt hạn mức cho từng nhóm chi để không tiêu quá tay.

AC01: Chọn danh mục chi, nhập hạn mức tháng. Danh mục đã có ngân sách vẫn hiện trong danh sách nhưng không chọn được.

AC02: Rolly AI gợi ý danh mục + hạn mức theo thu nhập. Bấm "Tạo ngay" → hỏi lại: "Đồng ý" tạo ngay; "Chỉnh sửa" mở màn tạo ngân sách đã điền sẵn mức gợi ý.

AC03: Ngân sách áp dụng từ tháng đặt ngân sách và lặp lại các tháng sau. Tháng trước đó không có ngân sách; xem lại tháng đã qua kể từ tháng đặt thì dùng hạn mức hiện tại.

AC04: Sửa hoặc xoá ngân sách không ảnh hưởng giao dịch. Xoá ngân sách không cần xác nhận.

#### US2.2 Theo dõi ngân sách

User Story: Là người dùng, tôi muốn thấy đã chi bao nhiêu so với ngân sách để biết còn được tiêu bao nhiêu.

AC01: Mỗi ngân sách hiện đã chi, hạn mức, còn lại, thanh tiến độ.

AC02: Thanh tiến độ đổi trạng thái ở 80% và 100%, kèm nhãn chữ "Sắp vượt", "Đã vượt".

AC03: Vượt ngân sách hiện "Vượt {số tiền}" thay cho "Còn lại".

AC04: Tháng hiện tại hiện thêm "Còn {n} ngày".

AC05: Chạm thẻ ngân sách mở chi tiết: xem theo tháng hoặc "Tuần này", có biểu đồ chi theo ngày và danh sách giao dịch.

### UC3. Cảnh báo

#### US3.1 Thấy danh mục sắp vượt, đã vượt

User Story: Là người dùng, tôi muốn thấy ngay danh mục nào sắp vượt hoặc đã vượt ngân sách để kịp điều chỉnh.

AC01: Danh mục đạt 80% → thẻ ở trạng thái "Sắp vượt", nêu số còn lại.

AC02: Danh mục vượt 100% → thẻ ở trạng thái "Đã vượt", nêu số vượt.

AC03: Chạm thẻ mở chi tiết ngân sách.

AC04: Không chặn việc lưu giao dịch; MVP không bật banner sau khi lưu.

## 8. Chỉ số theo dõi

| **Chỉ số** | **Định nghĩa** | **Mục tiêu MVP** |
| --- | --- | --- |
| Tỉ lệ đặt ngân sách | Người dùng có ≥ 1 ngân sách / người dùng hoạt động | ≥ 40% |
| Số ngân sách trung bình | Ngân sách / người dùng có ngân sách | Theo dõi |
| Tỉ lệ dùng gợi ý AI | Ngân sách tạo từ gợi ý AI (Đồng ý hoặc Chỉnh sửa) / tổng ngân sách | Theo dõi |
| Tỉ lệ vượt ngân sách | Ngân sách bị vượt / tổng ngân sách mỗi tháng | Theo dõi |
| Tỉ lệ giao dịch "Chưa phân loại" | Giao dịch ở Chưa phân loại / tổng giao dịch | ≤ 15% |
| Tỉ lệ tuỳ chỉnh danh mục | Người dùng thêm hoặc sửa ≥ 1 danh mục / người dùng hoạt động | Theo dõi |

## 9. Phụ thuộc và rủi ro

| **Mục** | **Mô tả** | **Hướng xử lý** |
| --- | --- | --- |
| Xoá danh mục | Mất liên kết giao dịch cũ | Chuyển giao dịch sang "Chưa phân loại" |
| Cảnh báo gây khó chịu | Giọng trách móc | Chỉ đổi trạng thái thẻ, không bật banner; lời lẽ trung tính |
| Ngân sách không thực tế | Người dùng đặt bừa rồi bỏ | Gợi ý AI theo thu nhập |
| Thu nhập ở onboarding không còn đúng | Gợi ý AI lệch | Cho sửa thu nhập sau onboarding |
| Đổi ngân sách giữa tháng | Tiến độ nhảy đột ngột | Tính lại ngay, không giữ lịch sử mức cũ ở MVP |

## 10. Câu hỏi mở

- Có cần ngân sách tổng cho cả tháng ngay ở MVP không? → **Đã chốt:** Không ở MVP.
- Có xem tiến độ ngân sách theo tuần không? → **Đã chốt (27/11/2026):** Có, ở màn chi tiết ngân sách; vẫn là ngân sách tháng.
- Mốc cảnh báo 80% có cho người dùng tự chỉnh không? → **Đã chốt:** Giữ cảnh báo ngân sách ở mốc cố định 80% và 100%; người dùng không chỉnh mốc.
- Đổi hạn mức giữa tháng có áp dụng cho các tháng đã qua trong báo cáo không? → **Đã chốt:** Không lưu lịch sử hạn mức: mức mới áp dụng cho mọi tháng từ tháng đặt ngân sách (SRS BR-17).
- Danh mục có cần danh mục con (Ăn uống → Cà phê) không? → **Đã chốt:** Không ở MVP.

## 11. Lịch sử thay đổi

| **Ngày** | **Thay đổi** | **Lý do** |
| --- | --- | --- |
| 27/11/2026 | Danh mục theo 7 nhóm, bộ có sẵn theo design; bỏ ẩn danh mục; bỏ "Khác", dùng "Chưa phân loại"; danh mục hệ thống không sửa/xoá; xoá danh mục tự tạo chuyển giao dịch sang Chưa phân loại; tối đa 30 toàn app; màu ngẫu nhiên đạt tương phản | Đối chiếu design PX 19 |
| 27/11/2026 | Gợi ý ngân sách bằng Rolly AI theo thu nhập onboarding, có Đồng ý / Chỉnh sửa; danh mục đã có ngân sách hiện disabled; xoá ngân sách không xác nhận | Đối chiếu design PX 19 |
| 27/11/2026 | Thêm chi tiết ngân sách theo tháng/tuần; bỏ banner cảnh báo, cảnh báo qua trạng thái thẻ; "chỉ áp dụng tháng này" dời phase sau | Đối chiếu design PX 19 |
| 27/11/2026 | Giới hạn 40 danh mục (tự tạo 18); Chưa phân loại là danh mục ẩn; tuần bắt đầu thứ Hai, hạn mức tuần chia theo số tuần của tháng; nhãn Tốt / Sắp vượt / Đã vượt; app luôn cần mạng | Người dùng chốt câu hỏi mở |
