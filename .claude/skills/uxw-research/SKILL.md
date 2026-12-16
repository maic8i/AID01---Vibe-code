---
name: uxw-research
description: Research cách các sản phẩm cùng ngành và các voice & tone guide công khai viết microcopy, rồi rút thành luật viết cho một sản phẩm trong uxw/products/. Dùng khi người dùng bảo "research luật viết", "app cùng ngành viết thế nào", "bộ luật viết đang theo cảm tính", "tìm voice guide tham khảo", hoặc gõ /uxw-research.
---

# Research luật viết cho một sản phẩm

Mục tiêu: bộ luật trong `VOICE.md` có **nguồn**, không phải cảm tính.
Vào: slug sản phẩm trong `uxw/products/`. Ra: `uxw/products/<slug>/RESEARCH.md` + đề xuất sửa `VOICE.md` (người dùng duyệt mới sửa).

Chưa có `PRODUCT.md` → chạy `uxw-onboard` trước, ít nhất tới vòng 1.

## 1. Chốt phạm vi

Đọc `PRODUCT.md`. Rút ra: ngành, người dùng, mức trang trọng, có nhân vật hay không.
Chọn tối đa **5 nguồn**, chia hai loại:

| Loại | Lấy gì | Ví dụ |
|---|---|---|
| **Voice & tone guide công khai** | Luật viết đã được hệ thống hoá | Mailchimp Content Style Guide, Shopify Polaris, Atlassian Design System, Material Design writing, Apple HIG |
| **Sản phẩm cùng ngành** | Copy thật trên màn thật | đối thủ trực tiếp người dùng nêu, hoặc app cùng bài toán |

Quá 5 nguồn → hỏi trước. Nguồn tiếng Việt ưu tiên khi sản phẩm viết tiếng Việt.

## 2. Thu thập

`WebSearch` + `WebFetch`. Với mỗi nguồn ghi lại:

- Tên, link, ngày xem.
- 3–7 luật **cụ thể, kiểm được** (có con số, có cụm từ cấm, có cấu trúc). Bỏ qua mọi câu kiểu "hãy thân thiện".
- Một ví dụ đúng / sai nếu nguồn có.

Không chép nguyên khối guide của người ta. Rút luật, viết lại bằng chữ của mình, ghi nguồn.
Paywall hoặc chặn → ghi "không lấy được" vào `RESEARCH.md`, đừng đoán nội dung.

## 3. Lọc

Mỗi luật thu được đi qua ba cửa:

1. **Trùng `core/RULES.md`?** → bỏ, đã có.
2. **Mâu thuẫn mục `[KHOÁ]` của core?** → bỏ, ghi vào mục "Cố ý làm khác" lý do vì sao không theo.
3. **Hợp với người dùng của sản phẩm này?** → không hợp thì bỏ. Luật của một design system doanh nghiệp không tự nhiên đúng cho app tiêu dùng.

Qua cả ba cửa mới thành đề xuất.

## 4. Ghi `RESEARCH.md`

Theo khung `uxw/_template/RESEARCH.md`: bảng **Đã xem**, bảng **Rút ra** (mỗi luật trỏ đúng nguồn), bảng **Cố ý làm khác**, mục **Gợi ý (không phải từ nguồn)**.

Mỗi dòng trong "Rút ra" phải có nguồn. Không có nguồn thì nó thuộc mục "Gợi ý", không được trộn.

## 5. Đề xuất sửa — hỏi trước khi sửa

Trình bảng: `luật đề xuất | nguồn | đưa vào file nào`. Hỏi người dùng duyệt từng nhóm.
Duyệt rồi mới ghi vào `VOICE.md` (hoặc `PERSONAS.md`, `core/PATTERNS.md` nếu đúng chỗ hơn), và điền cột "Đã đưa vào" trong `RESEARCH.md`.

Luật đúng cho **mọi** sản phẩm → đề xuất đưa lên `core/RULES.md`, nhưng nói rõ là đổi luật chung, ảnh hưởng mọi sản phẩm, và hỏi riêng.

## Kiểm trước khi báo xong

- [ ] Mỗi dòng "Rút ra" có link và ngày xem
- [ ] Không có luật nào mâu thuẫn mục `[KHOÁ]` mà không nằm ở "Cố ý làm khác"
- [ ] Ý tự nghĩ nằm đúng mục "Gợi ý", không lẫn vào bảng có nguồn
- [ ] Chỉ sửa `VOICE.md` ở phần người dùng đã duyệt

## Báo kết quả

3–5 ý chính học được, số luật đã thêm, nguồn nào không lấy được.
