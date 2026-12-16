# PRODUCT.md — Bảo An

> Onboard 2026-12-16 · người trả lời: giả lập trong phiên dựng platform. Mọi con số đều `[CHƯA DUYỆT]`.

## Một câu

Bảo An giúp người có bảo hiểm sức khoẻ nộp hồ sơ bồi thường bằng điện thoại và biết hồ sơ đang ở đâu, không phải gọi tổng đài hỏi.

## Người dùng

| | |
|---|---|
| Chính | 30–60 tuổi, mua bảo hiểm qua công ty hoặc tự mua. Mở app lúc vừa đi viện về, đang mệt và đang lo tiền |
| Mức độ rành công nghệ | Thấp tới vừa. Nhiều người chụp ảnh giấy tờ là thao tác khó nhất họ làm trên điện thoại |
| Họ gọi thứ này là gì | "đòi tiền bảo hiểm", "nộp giấy tờ" — không gọi là "yêu cầu bồi thường" |

## Nền tảng & ngôn ngữ

iOS + Android · tiếng Việt · chưa đa ngôn ngữ

## Khác biệt ảnh hưởng tới chữ

Người dùng mở app ở **lúc tệ nhất trong tháng của họ**: vừa ốm, vừa mất tiền, đang chờ được trả lại.
Hệ quả: không đùa, không ăn mừng, không thúc giục. Mỗi màn trả lời đúng hai câu hỏi — **hồ sơ đang ở đâu** và **tôi phải làm gì tiếp**.
Thuật ngữ bảo hiểm là rào cản lớn nhất. Mọi từ chuyên ngành phải dịch sang lời người dùng tự nói, hoặc giải thích ngay tại chỗ.

## Lớp giọng

| Lớp | Thuộc về | Giọng |
|---|---|---|
| Giọng sản phẩm | Toàn bộ sản phẩm | `VOICE.md` |
| Giọng nhân vật | **Không có.** Bảo An không có AI, trợ lý hay nhân vật nào nói với người dùng | — |

Không có `PERSONAS.md`. Mọi câu đều là giọng sản phẩm.

## Giới hạn độ dài — ghi đè `core/RULES.md` mục 2

| | Mặc định core | Bảo An |
|---|---|---|
| Title | 40 ký tự | **35 ký tự** (người dùng lớn tuổi, cỡ chữ hệ thống thường để lớn) |
| Câu | 20 từ | **16 từ** |
| Nhãn nút | 16 ký tự | giữ |
| Push title / body | 40 / 120 | giữ |

## Checklist riêng

- [ ] Mọi màn trả lời được: hồ sơ đang ở đâu, tôi làm gì tiếp
- [ ] Không có thuật ngữ bảo hiểm nào chưa được giải thích tại chỗ
- [ ] Không có chữ nào mừng rỡ, đùa, hay thúc giục
- [ ] Nói về số tiền sẽ nhận: luôn kèm điều kiện, không hứa chắc
- [ ] Trạng thái hồ sơ viết đúng 5 tên trong `GLOSSARY.md`, không tự chế tên khác

## Còn thiếu

- [THIẾU: bộ phận pháp chế duyệt các chuỗi trong `LEGAL.md`]
- [THIẾU: thời gian xử lý thực tế từng loại hồ sơ — bản hiện tại là giả định]
