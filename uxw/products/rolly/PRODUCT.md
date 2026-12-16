# PRODUCT.md — Rolly AI

> Onboard 2026-12-16 · nguồn: hồ sơ UXW-rolly-ai buổi 2, chuyển vào platform

## Một câu

Rolly giúp người đi làm trẻ theo dõi chi tiêu bằng cách nhắn tin như nói chuyện với bạn, không phải điền form.

## Người dùng

| | |
|---|---|
| Chính | 22–35 tuổi, đi làm, tiêu bằng điện thoại, ngại nhìn vào tiền của mình |
| Mức độ rành công nghệ | Cao với app chat, thấp với app tài chính |
| Họ gọi thứ này là gì | "ghi chi tiêu", "app tiền" — không gọi là "quản lý tài chính cá nhân" |

## Nền tảng & ngôn ngữ

iOS + Android · tiếng Việt · chưa đa ngôn ngữ

## Khác biệt ảnh hưởng tới chữ

Không có form, không có ô chọn danh mục. Người dùng nhắn "trưa nay ăn phở 45k", Rolly tự nhận số tiền và danh mục rồi trả lời.
Hệ quả: phần lớn chữ quan trọng nhất của sản phẩm là **lời Rolly nói trong chat**, không phải nhãn trên màn hình.
Người dùng **chọn giọng** cho Rolly ở onboarding, nên cùng một tình huống phải viết được nhiều phiên bản.

## Lớp giọng

| Lớp | Thuộc về | Giọng |
|---|---|---|
| Giọng sản phẩm | Màn hình, nút, form, nhãn, lỗi kỹ thuật, cài đặt, thanh toán, bảo mật, pháp lý, báo cáo | `VOICE.md` — trung tính, **không** persona |
| Giọng nhân vật (Rolly) | Tin nhắn chat, phản hồi ghi khoản chi, đề xuất, nhắc nhở, push do Rolly gửi | `PERSONAS.md` — theo persona người dùng đang bật |

Không chắc → hỏi: "Câu này do Rolly nói, hay do app hiển thị?"

## Giới hạn độ dài — ghi đè `core/RULES.md` mục 2

| | Mặc định core | Rolly |
|---|---|---|
| Title | 40 ký tự | giữ |
| Câu | 20 từ | giữ |
| Nhãn nút | 16 ký tự | giữ |
| Push title / body | 40 / 120 | giữ |
| Bong bóng chat | — | tối đa **3 câu** |

## Checklist riêng

- [ ] Phản hồi ghi khoản chi có hiện lại **số tiền + danh mục** để người dùng kiểm bằng mắt
- [ ] Không mỉa mai khoản thuộc Sức khoẻ, Học tập, Gia đình (P-02)
- [ ] Màn hình và báo cáo chỉ nêu sự thật, khen chê là việc của Rolly trong chat (V-03)
- [ ] Số tiền trong chat viết tắt (45k / 1,2tr); trên màn hình viết đủ (45.000đ)

## Còn thiếu

- [THIẾU: PM xác nhận toàn bộ con số trong `PRODUCT-RULES.md` — bản hiện tại là giả định]
