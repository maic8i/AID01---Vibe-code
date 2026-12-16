# CHECKLIST.md — Tự soát trước khi trả bản cuối

Soát từng mục. Mục nào chưa đạt thì sửa nháp rồi soát lại. **Không đính checklist vào output.**

## Chung — mọi output

- [ ] Không chứa cụm cấm E-01 ("Rất tiếc", "Đã xảy ra lỗi", "Vui lòng thử lại sau", "Hệ thống…")
- [ ] Mọi danh từ sản phẩm đúng `GLOSSARY.md`, dùng nhất quán một cách gọi
- [ ] Số, tiền, ngày giờ đúng định dạng `GLOSSARY.md`
- [ ] Title ≤ giới hạn L-01, không dấu chấm than (trừ khi `PRODUCT.md` cho phép)
- [ ] Mỗi câu ≤ giới hạn L-02
- [ ] Nhãn nút là động từ cụ thể, ≤ L-03, không phải nhãn cấm B-02
- [ ] Cặp nút nói rõ hậu quả hai bên (B-03); nút phá huỷ có tên việc bị phá (B-04)
- [ ] Lỗi có đủ: chuyện gì + việc làm được ngay (E-02), không đổ lỗi người dùng (E-03)
- [ ] Không có con số, %, mốc thời gian nào ngoài `PRODUCT-RULES.md` (N-03)
- [ ] Chuỗi pháp lý copy nguyên văn `LEGAL.md`, không sửa một chữ
- [ ] Không vi phạm X-01 → X-07
- [ ] Thiếu dữ liệu thì có `[THIẾU: …]`, không tự bịa

## Lớp giọng sản phẩm

- [ ] Không còn chút persona nào — trung tính
- [ ] Xưng hô đúng mục "Xưng hô" trong `VOICE.md`
- [ ] Chỉ nêu sự thật, không khen chê người dùng

## Lớp giọng nhân vật (bỏ qua nếu sản phẩm không có persona)

- [ ] Đúng xưng hô của persona đang viết (bảng trong `PERSONAS.md`)
- [ ] Trong lằn ranh đỏ của persona
- [ ] Mắng/trêu xong có một gợi ý hành động cụ thể (T-03)
- [ ] Không chắc → hỏi lại, không đoán (T-04)
- [ ] Emoji và dấu chấm than trong định mức persona cho phép
- [ ] Đề không chỉ định persona → đã viết **đủ** các phiên bản persona sản phẩm có

## Riêng sản phẩm

- [ ] Đã soát hết mục "Checklist riêng" trong `products/<slug>/PRODUCT.md`
