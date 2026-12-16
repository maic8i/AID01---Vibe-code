# Hồ sơ DS: PX 19

File Figma: https://www.figma.com/design/vJtnjEXmxSib6MuBvOBbbe/PX-19---design
Xuất phát: Ant Design (Color Styles từ library, chưa có Variables local). Mục tiêu: DS riêng, cắt bớt phần không dùng.

## Cấu trúc
- Khung: K1
- Trục: M1
- Trục khác:

## Collection
| Tầng | Tên trong file | Mode |
|---|---|---|
| Primitive | Primitive | Value |
| Semantic | Semantic | Light · Dark |
| Radius, Spacing | Dimension | Value |
| Typography | Typography | Value |

- Typography: `font/family-{body,mono}` = Roboto · Roboto Mono; `font/size-{10,12,14,16,20,22,24,28,30}`; `font/line-height-{16,20,22,24,28,32,36,40}`; `font/weight-{regular,medium,semibold,bold,extrabold}` = 400…800. 23 text style local (`display/`, `amount/`, `heading/`, `body/`, `label/nav`, `caption/`, `overline/xs`, `mono/sm`), mỗi style gắn đủ 4 biến.

- `radius/radius-{none,xs,sm,md,lg,xl,2xl,3xl,full}` = 0·2·4·8·12·16·24·32·9999. Góc ≥ nửa cạnh ngắn → `full`.
- `spacing/spacing-{0-5,1,1-5,2,2-5,3,4,5,6,8,10,12,14,16}` = thang Tailwind (2…64px). Figma không cho dấu chấm trong tên nên `0.5` → `0-5`. Dùng chung cho gap và padding, không có nhóm `padding/` riêng.
- Rule gắn: giá trị lệch thang làm tròn về bậc gần nhất; giữ nguyên Fill/Hug; bỏ qua gap tự động (space-between), giá trị > 64, và instance (gắn ở main component).

## Primitive
- Nguồn: ghép. Tailwind 4.1.11 cho trung tính và trạng thái, tự sinh cho brand
- Thang: 50–950
- Màu brand gốc: `#1890ff` (Ant Primary/6), neo bậc 500
- Họ màu: base · neutral · brand · red · green · orange (core) + pink · cyan · indigo · purple · lime (tag). Info dùng brand.
- Không lấy: biến iOS kit (khung thiết bị), màu alpha của Ant (quyết ở Semantic), màu lẻ 1 lần.

## Đặt tên
- Phân cách nhóm: `/`
- Kiểu tên: kebab, có lặp tiền tố nhóm
- Bộ vai trò màu: bg · text · icon · border
- Tên primitive: `<họ màu>/<họ màu>-<bậc>`

## Lựa chọn
- Màu không đổi theo brand: trỏ thẳng Primitive
- Typography: text style gói biến
- Bo góc đổi theo brand: không
- Khoảng cách: cố định
- Light/Dark mặc định: theo bảng trong `../ds-token-build/m1-light-dark.md`, ghi đè:
  - `text-default` Light neutral-800 (khớp `#262626` Ant).
  - `bg-primary` Dark brand-600, `bg-primary-hover` 700 cả 2 mode (chữ trắng trên brand-500 chỉ 3,24:1).
  - `bg-error-hover` (thêm 2026-12-12 cho Button danger pressed): mỗi mode trỏ bậc red đậm hơn `bg-error` một nấc.
  - `bg-success` green-700, `bg-warning` orange-700 cả 2 mode (chữ trắng ≥ 4,5:1).
  - `text-primary`, `text-error` Light bậc 700 (đạt AA trên nền `-subtle`; audit 2026-12-12).
  - `border/border-surface`: Light white · Dark neutral-950, viền cùng màu nền trang (vòng nút giữa tab bar).
  - `border-strong` giữ neutral-300 (người dùng chọn 2026-12-12, giữ giao diện gần Ant). Chỉ đạt 1,48:1, dưới 3:1 của WCAG 1.4.11 cho viền ô nhập → audit báo thì đây là lựa chọn có chủ ý.

## Utility (không đổi theo brand)
| Nhóm | Dùng cho | Light/Dark |
|---|---|---|
| utility/tag | màu danh mục (Tag, Category with bg) · 10 họ: pink, cyan, indigo, purple, lime, green, red, orange, amber, blue · mỗi họ `-bg` (50/950) `-border` (200/800) `-text` (700/300) | có |

`amber`, `blue` trong Primitive chỉ phục vụ utility/tag (blue tách khỏi brand để màu danh mục không đổi theo brand).

Info dùng brand, không có token `info` riêng. Warning dùng họ orange (file đang dùng Sunset Orange).

## Scope
| Vai trò | Scope |
|---|---|
| `utility/tag/*-bg` | `FRAME_FILL` `SHAPE_FILL` |
| `utility/tag/*-border` | `STROKE_COLOR` |
| `utility/tag/*-text` | `TEXT_FILL` |

## Rule riêng
- R1: Banner (vd. "Bạn đã tiết kiệm 15%…", Inter 14/17.5) là khung template, sau thay bằng ảnh graphic. Không gắn token, không đổi font/line height, audit bỏ qua. (người dùng chốt 2026-12-12)
- R2: Typography giữ đúng cặp cỡ/line height đang có trên UI (12/16, 12/20, 14/20, 14/22, 16/20, 16/24…), không gộp để tránh lệch layout.

## Hạ mức
| Rule | Áp cho | Lý do |
|---|---|---|
