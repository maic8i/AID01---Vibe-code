# UXW — platform viết UX writing đa sản phẩm

Vùng này chứa mọi thứ để agent viết microcopy mà người dùng **không phải dặn lại từ đầu**.

Hai tầng luật:

| Tầng | Ở đâu | Áp cho |
|---|---|---|
| **Chung** | `uxw/core/` | Mọi sản phẩm. Không sản phẩm nào được ghi đè, chỉ được siết chặt hơn. |
| **Riêng** | `uxw/products/<slug>/` | Một sản phẩm. Giọng, từ điển, rule nghiệp vụ, pháp lý của riêng nó. |

Xung đột → **luật riêng thắng**, trừ các mục đánh dấu `[KHOÁ]` trong `core/RULES.md`.

## Sản phẩm đang có

Đọc `uxw/products/registry.md`. Chưa có sản phẩm cần viết → chạy skill `uxw-onboard`.

## Quy trình bắt buộc cho mỗi task viết

1. **Xác định sản phẩm.** Đề bài không nói → hỏi một câu, kèm danh sách trong `registry.md`. Chỉ có 1 sản phẩm thì dùng luôn.
2. **Xác định lớp giọng.** Đọc `products/<slug>/PRODUCT.md` mục "Lớp giọng". Không chắc → hỏi: "Câu này do ai nói — sản phẩm hiển thị, hay nhân vật AI nói với người dùng?"
3. **Đọc context theo bảng định tuyến dưới.** Không đọc file ngoài bảng.
4. Viết nháp → tự soát `core/CHECKLIST.md` + checklist riêng trong `PRODUCT.md` → sửa mục chưa đạt.
5. Trả bản cuối: **chỉ nội dung chữ**. Không giải thích, không kèm checklist.

## Bảng định tuyến — đọc đúng file, không đọc thừa

| File | Đọc khi |
|---|---|
| `core/RULES.md` | **Luôn luôn** |
| `products/<slug>/PRODUCT.md` | **Luôn luôn** |
| `products/<slug>/VOICE.md` | **Luôn luôn** |
| `core/PATTERNS.md` | Output là một pattern UI chuẩn: lỗi, màn trống, xác nhận, push, onboarding, form, loading, paywall |
| `products/<slug>/GLOSSARY.md` | Output có danh từ sản phẩm, số tiền, ngày giờ, đơn vị |
| `products/<slug>/PERSONAS.md` | Task thuộc lớp giọng AI, hoặc cần nhiều phiên bản theo persona (file chỉ tồn tại nếu sản phẩm có persona) |
| `products/<slug>/PATTERNS.md` | Task là pattern đặc thù của sản phẩm đó (file chỉ tồn tại nếu sản phẩm khai) |
| `products/<slug>/PRODUCT-RULES.md` | Task dính con số, mốc thời gian, giới hạn, gói trả phí, quyền hạn |
| `products/<slug>/LEGAL.md` | Task dính pháp lý, tiền, dữ liệu cá nhân, xoá tài khoản, liên kết bên thứ ba |
| `products/<slug>/EXAMPLES.md` | **Chỉ khi** nháp không pass checklist và cần đối chiếu giọng |
| `products/<slug>/RESEARCH.md` | Chỉ khi cần biết luật này từ đâu ra. Không dùng làm nguồn khi viết. |

`README.md` viết cho người, không đọc khi làm task.

## Skill

| Skill | Dùng khi |
|---|---|
| `uxw-onboard` | Thêm sản phẩm mới, hoặc cập nhật hồ sơ sản phẩm đã có |
| `uxw-research` | Cần bộ luật viết dựa trên sản phẩm cùng ngành, không viết theo cảm tính |
| `uxw-write` | Nhận task viết copy. Lo phần định tuyến + tự soát ở trên |

## Quy tắc bắt buộc

- Không bịa rule nghiệp vụ, con số, mốc thời gian ngoài `PRODUCT-RULES.md`. Thiếu thì ghi `[THIẾU: …]` và viết tiếp phần còn lại.
- Chuỗi trong `LEGAL.md` copy **nguyên văn**, cấm sửa một chữ.
- Luật rút từ research phải ghi nguồn trong `RESEARCH.md`. Ý tự nghĩ ghi rõ "Gợi ý (không phải từ nguồn)".
- Mỗi sản phẩm một thư mục. Không nhét hai sản phẩm vào một file.
