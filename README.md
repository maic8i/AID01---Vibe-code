# AID01---Vibe-code
Rolly AI - app quản lý chi tiêu (đề DE02, 4 tính năng TN01–TN04).

## Xem nhanh (gửi các bên)

| Muốn | Làm |
|---|---|
| Xem handoff + prototype, không cài gì | Bấm đúp `platform/TN02-handoff.html`. Trang flow ở mục "5–6 · Screen & Flow" bên trái |
| Chạy bản đầy đủ (có bản Mobbin) trên Mac | Bấm đúp `platform/Handoff-prototype.command` (lần đầu macOS chặn: chuột phải → Open → Open) |
| Xem research Mobbin / component.gallery | Mở `module/research/component-gallery/index.html` |
| Xem platform viết UX writing (2 sản phẩm, 3 skill) | Đọc [uxw/README.md](uxw/README.md), bản chạy thử ở [uxw/demo/](uxw/demo/cung-mot-man-2-san-pham.md) |

## Cấu trúc

```
foundation/   Design system dùng chung
  ds-profile.md      hồ sơ DS (Figma PX 19)
  tokens/            figma-variables.json → build_tokens.py → tokens.css
  components/        DS component (React): Button, Input, Header, Bottom sheet…
  templates/         Form page, Action sheet, Picker sheet, Content page
  public/assets/     icon, mascot, ảnh danh mục
module/       Research và planning
  research/component-gallery/   kho research component.gallery + Mobbin
  planning/TNxx-…/              tóm tắt tài liệu + đề xuất cho từng tính năng
product/      Tính năng
  _de/README.md      đề gốc DE02
  tn01/ tn03/ tn04/  de-goc/ (PRD, SRS gốc)
  tn02/              doc/, context/, planning/, design/, snowflakes/, prototype/, sources/
platform/     Trang gửi các bên (Vite + React)
  src/site/          trang handoff 7 tầng
  TN02-handoff.html  bản 1 file
  Handoff-prototype.command
uxw/          Platform viết UX writing đa sản phẩm
  core/              luật viết chung cho mọi sản phẩm + checklist tự soát
  products/          luật riêng từng sản phẩm: rolly, bao-an
  _template/         khung file rỗng, onboarding copy sang
  demo/              bản chạy thử: cùng 3 màn, viết cho cả 2 sản phẩm
  check.py           kiểm hồ sơ sản phẩm đủ và sạch
_archive/     bản nộp BTVN, zip, build cũ (không lên GitHub)
```

Skill cho UX writing: `/uxw-onboard` (thêm sản phẩm), `/uxw-research` (rút luật viết từ sản phẩm cùng ngành), `/uxw-write` (nhận task viết copy).

Hướng dẫn chạy, xử lý lỗi, tạo lại file HTML: [platform/README.md](platform/README.md). Quy ước cho AI: [CLAUDE.md](CLAUDE.md).
