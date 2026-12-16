# UXW — platform viết UX writing

Viết cho người. Agent đọc `CLAUDE.md`, không đọc file này.

## Vấn đề nó giải

Mỗi lần nhờ AI viết UX writing lại phải dặn lại từ đầu: sản phẩm là gì, giọng thế nào, format ra sao.
Ở đây dặn **một lần**, lưu thành file, mọi task sau tự đọc.

## Cây thư mục

```
uxw/
├── CLAUDE.md              # agent đọc đầu tiên: hai tầng luật, bảng định tuyến, quy trình
├── core/                  # LUẬT CHUNG — áp cho mọi sản phẩm
│   ├── RULES.md           #   luật viết, mục [KHOÁ] không ghi đè được
│   ├── PATTERNS.md        #   khung 10 pattern UI: lỗi, màn trống, xác nhận, push…
│   └── CHECKLIST.md       #   checklist tự soát trước khi trả bài
├── products/
│   ├── registry.md        #   danh sách sản phẩm
│   ├── rolly/             #   LUẬT RIÊNG từng sản phẩm
│   └── bao-an/
├── _template/             # khung file rỗng, onboarding copy sang
├── demo/                  # bản chạy thử
└── check.py               # kiểm hồ sơ sản phẩm có đủ và sạch không
```

## Ba việc làm được

### 1. Thêm sản phẩm mới

```bash
claude
```

rồi gõ `/uxw-onboard`. Agent phỏng vấn 6 vòng (sản phẩm là gì → khung giọng → giọng nền → persona → từ điển → rule & pháp lý → research), rồi tự ghi file vào `uxw/products/<slug>/` và thêm dòng vào `registry.md`.

Không biết trả lời câu nào thì nói không biết. Agent ghi `[THIẾU: …]` và đi tiếp.

### 2. Nhờ viết copy

Gõ `/uxw-write` rồi tả màn cần viết. Hoặc nói thẳng "viết push nhắc cho Rolly" — agent tự nhận ra.

Agent tự làm: chọn sản phẩm → chọn lớp giọng → đọc đúng file → viết → tự soát → trả chữ.
Không phải dặn giọng, không phải dán context.

### 3. Research luật viết

Gõ `/uxw-research`. Agent tìm voice & tone guide công khai + sản phẩm cùng ngành, rút thành luật **có nguồn**, ghi vào `products/<slug>/RESEARCH.md`, rồi hỏi duyệt trước khi sửa `VOICE.md`.

## Hai tầng luật

| | Ở đâu | Ai sửa được |
|---|---|---|
| Chung | `core/` | Sửa là ảnh hưởng **mọi** sản phẩm. Mục `[KHOÁ]` thì sản phẩm không ghi đè được. |
| Riêng | `products/<slug>/` | Chỉ ảnh hưởng sản phẩm đó. Được siết chặt hơn core, không được nới ra. |

Ví dụ: core để title 40 ký tự; Bảo An siết còn 35 vì người dùng lớn tuổi để cỡ chữ lớn. Hợp lệ.
Nếu Bảo An muốn nới lên 60 — không được, core là trần.

## Kiểm

```bash
python3 uxw/check.py
```

Bắt: thiếu file bắt buộc, còn placeholder `<…>` chưa điền, sản phẩm chưa có trong `registry.md`.

## Sản phẩm đang có

Xem `products/registry.md`. Bản chạy thử hai sản phẩm: `demo/cung-mot-man-2-san-pham.md`.
