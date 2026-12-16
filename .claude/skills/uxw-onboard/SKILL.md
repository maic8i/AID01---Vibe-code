---
name: uxw-onboard
description: Phỏng vấn để thu thập hồ sơ một sản phẩm (sản phẩm là gì, ai dùng, giọng, từ điển, format, luật nghiệp vụ, pháp lý), rồi xếp vào đúng file trong uxw/products/<slug>/ để agent viết copy mà không phải dặn lại. Dùng khi người dùng bảo "thêm sản phẩm mới", "onboard sản phẩm", "dựng bộ luật viết cho app X", "cập nhật giọng sản phẩm", hoặc gõ /uxw-onboard.
---

# Onboard một sản phẩm vào platform UXW

Kết quả: một thư mục `uxw/products/<slug>/` đủ để agent nhận task viết copy mà người dùng không phải dặn gì thêm.

Đọc `uxw/CLAUDE.md` trước. Khung file lấy từ `uxw/_template/`.

## Nguyên tắc phỏng vấn

- Hỏi theo **vòng**, mỗi vòng tối đa 4 câu. Không đổ hết câu hỏi một lượt.
- Câu đóng (chọn) → dùng `AskUserQuestion`, luôn kèm một phương án **"Chưa biết / để mặc định"**.
- Câu mở (tên, một câu mô tả, từ điển) → hỏi thẳng trong chat, kèm **ví dụ mẫu** để người chưa làm bao giờ biết đường trả lời.
- Người dùng không trả lời được → ghi `[THIẾU: …]` vào file, **đi tiếp**. Không ép.
- Không tự bịa rule nghiệp vụ. Giọng thì gợi ý được, nhưng phải nói rõ là gợi ý và hỏi duyệt.

## Vòng 0 — sản phẩm là gì

Hỏi trong chat, một lượt:

1. Tên sản phẩm, và slug thư mục (gợi ý sẵn từ tên, viết thường không dấu).
2. Một câu: "<Sản phẩm> giúp **ai** **làm được gì** mà không phải **nỗi đau cũ**."
3. Người dùng chính: bao nhiêu tuổi, đang làm gì lúc mở app, rành công nghệ cỡ nào.
4. Có gì ở sản phẩm này làm microcopy **khác** sản phẩm cùng ngành không.

Đã có `uxw/products/<slug>/` → hỏi: cập nhật chồng lên hay đổi slug. Không ghi đè im lặng.

## Vòng 1 — khung giọng (AskUserQuestion)

| Hỏi | Phương án |
|---|---|
| Sản phẩm có **nhân vật** nói trực tiếp với người dùng không (AI, trợ lý, mascot)? | Có, nhiều persona người dùng chọn · Có, một giọng cố định · Không có |
| Mức trang trọng của giọng sản phẩm | Thân mật xưng "bạn" · Lịch sự trung tính · Trang trọng (tiền, pháp lý, doanh nghiệp) |
| Emoji trên màn hình, nút, báo cáo | Cấm hoàn toàn · Cho ở vài chỗ · Thoải mái |
| Nền tảng chính | iOS + Android · Web · Cả hai |

"Không có nhân vật" → bỏ `PERSONAS.md`, bỏ vòng 3.

## Vòng 2 — giọng nền

Hỏi trong chat:

1. Ba tính từ sản phẩm **muốn nghe như**. Mỗi tính từ kèm một tính từ **hay bị nhầm với nó mà ta không muốn**. Mẫu: "thẳng thắn, nhưng không cộc cằn".
2. Sản phẩm gọi người dùng là gì, tự xưng là gì.
3. Cụm từ **cấm** xuất hiện trong giao diện.
4. Giới hạn độ dài có khác mặc định không (title 40 / câu 20 từ / nút 16 / push 40–120).

Người dùng bí ở câu 1 → đề xuất 3 cặp hợp với ngành của họ, nói rõ là gợi ý, hỏi chọn.

## Vòng 3 — persona (bỏ qua nếu không có nhân vật)

Với **từng** persona:

- Tên persona, tính cách một câu.
- Nhân vật xưng gì, gọi người dùng gì.
- Lúc người dùng làm tốt nói kiểu gì; lúc làm sai nói kiểu gì.
- Emoji / dấu chấm than tối đa bao nhiêu.
- **Lằn ranh đỏ riêng**: chuyện gì persona này tuyệt đối không đụng tới.

Luôn nhắc: lằn ranh đỏ chung đã có sẵn ở `core/RULES.md` mục 6, không cần khai lại.
Xin mỗi persona **một câu mẫu thật** — một câu mẫu đáng giá hơn năm tính từ.

## Vòng 4 — từ điển

Xin 5–15 danh từ sản phẩm: cột **dùng** và cột **cấm** (từ nội bộ, từ tiếng Anh, từ đồng nghĩa hay bị lẫn).
Xin thêm: danh sách giá trị cố định (danh mục, trạng thái), định dạng tiền / phần trăm / ngày / giờ, cách viết hoa tên sản phẩm.

Có sẵn file Figma, PRD, hoặc bản copy cũ → xin đường dẫn, tự rút từ điển ra rồi đưa người dùng duyệt, nhanh hơn hỏi tay.

## Vòng 5 — rule nghiệp vụ & pháp lý

1. Con số, mốc thời gian, giới hạn nào copy hay phải nhắc tới? (hạn sửa, mốc cảnh báo, giới hạn gói)
2. Chuỗi nào **bắt buộc nguyên văn** theo pháp lý? Xin dán đúng từng chữ.
3. Chỗ nào cấm nói gì? (lời khuyên đầu tư, cam kết kết quả, y tế…)

Không có nguồn → ghi `[THIẾU: …]` kèm người cần hỏi. Tuyệt đối không tự điền số.

## Vòng 6 — research (hỏi trước, không tự chạy)

Hỏi: "Research sản phẩm cùng ngành để bổ sung luật viết không?"
Có → chạy skill `uxw-research` với slug này, rồi quay lại bước ghi file.
Không → tạo `RESEARCH.md` rỗng với một dòng "chưa research".

## Ghi file

Copy `uxw/_template/*` sang `uxw/products/<slug>/`, điền nội dung đã thu thập, xoá mọi placeholder `<…>` còn sót.

| File | Bỏ khi |
|---|---|
| `PRODUCT.md` | không bao giờ bỏ |
| `VOICE.md` | không bao giờ bỏ |
| `GLOSSARY.md` | không bao giờ bỏ |
| `PERSONAS.md` | sản phẩm không có nhân vật |
| `PRODUCT-RULES.md` | không bao giờ bỏ (rỗng thì ghi `[THIẾU]`) |
| `LEGAL.md` | không có ràng buộc pháp lý nào |
| `EXAMPLES.md` | chưa có ví dụ duyệt — tạo rỗng, điền dần |
| `PATTERNS.md` | sản phẩm không có pattern đặc thù (chỉ tạo khi có) |
| `RESEARCH.md` | không bao giờ bỏ |

Rồi thêm một dòng vào `uxw/products/registry.md`.

## Kiểm trước khi báo xong

- [ ] Không còn placeholder `<…>` trong file nào
- [ ] `PRODUCT.md` phân rõ hai lớp giọng
- [ ] Mỗi persona có ít nhất một câu mẫu thật
- [ ] Mọi con số trong file đều do người dùng đưa, hoặc có `[THIẾU]`
- [ ] `registry.md` đã có dòng mới
- [ ] Không có luật nào mâu thuẫn mục `[KHOÁ]` của `core/RULES.md`

## Báo kết quả

Liệt kê file đã tạo, các `[THIẾU]` còn lại, và **chạy thử ngay một task viết nhỏ** (một màn lỗi hoặc một push) để người dùng thấy hồ sơ dùng được. Rồi hỏi họ có muốn chỉnh giọng không.
