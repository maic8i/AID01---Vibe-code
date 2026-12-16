---
name: uxw-write
description: Nhận một task viết microcopy cho sản phẩm đã onboard trong uxw/products/ — tự chọn đúng sản phẩm, đúng lớp giọng, đọc đúng file context, viết nháp rồi tự soát checklist trước khi trả. Dùng khi người dùng bảo "viết copy cho màn X", "viết push notification", "viết thông báo lỗi", "viết empty state", "viết cho flow Y", hoặc gõ /uxw-write.
---

# Viết microcopy

Đọc `uxw/CLAUDE.md` trước — bảng định tuyến ở đó là nguồn chính. Skill này là trình tự chạy.

## 1. Chốt sản phẩm

Đề bài nêu rõ → dùng. Không nêu → đọc `uxw/products/registry.md`:
một sản phẩm thì dùng luôn; nhiều hơn thì hỏi một câu, liệt kê tên.
Đề bài nói "viết cho cả hai" → viết **tách hẳn** hai mục, mỗi mục một bộ luật, không trộn giọng.

## 2. Chốt lớp giọng

Đọc `products/<slug>/PRODUCT.md` mục "Lớp giọng".
Không chắc → hỏi đúng một câu: "Câu này do sản phẩm hiển thị, hay do <tên nhân vật> nói với người dùng?"

Luôn thuộc lớp sản phẩm, không hỏi: lỗi kỹ thuật, bảo mật, thanh toán, pháp lý, cài đặt.

## 3. Đọc context

Theo bảng định tuyến trong `uxw/CLAUDE.md`. **Không đọc file ngoài bảng** — đọc thừa làm loãng giọng.
Tối thiểu luôn có: `core/RULES.md`, `PRODUCT.md`, `VOICE.md`.

## 4. Viết nháp

- Task lớp nhân vật mà đề **không nói persona** → viết **đủ mọi persona** sản phẩm có.
- Mỗi màn liệt kê đủ phần đề bài yêu cầu (title / body / nhãn nút / chip…), không tự thêm phần.
- Thiếu rule hoặc con số → `[THIẾU: …]` tại chỗ, viết tiếp phần còn lại.
- Pattern chuẩn (lỗi, màn trống, xác nhận, push…) → theo khung `core/PATTERNS.md`.

## 5. Tự soát

Chạy `core/CHECKLIST.md` + mục "Checklist riêng" trong `PRODUCT.md`. Mục nào chưa đạt thì sửa rồi soát lại.
Soát hai vòng vẫn không đạt → đọc `products/<slug>/EXAMPLES.md` để đối chiếu giọng.

## 6. Trả bản cuối

**Chỉ nội dung chữ.** Không giải thích, không kèm checklist, không kể quy trình.
Ngoại lệ duy nhất: dòng `[THIẾU: …]` và — nếu có — một dòng cuối nêu lựa chọn khiến người đọc hiểu sai nếu không nói.

Người dùng hỏi "vì sao viết vậy" → lúc đó mới trỏ mã luật (V-02, E-02, P-05…).
