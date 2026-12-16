# TN02 Danh mục & ngân sách: đề xuất hướng làm và component list

Trang research: `component-gallery/index.html#/feature/tn02-danh-muc-ngan-sach`, gồm report tổng quan, 6 flow và các component.

**Flow** (ảnh đều là bản full-res)
- `#/flow/bless-new-category`: 7 màn.
- `#/flow/rocket-money-delete-category`: 4 màn.
- `#/flow/rocket-money-add-budget`: 6 màn.
- `#/flow/copilot-monthly-spending`: 2 màn.
- `#/flow/monarch-budget`: 4 màn.
- `#/flow/n26-monthly-budget`: 2 màn.
- `#/flow/brex-budget-alert`: 7 màn (UC3).
- `#/flow/vivid-set-limit`: 7 màn (UC3).

**Nhóm luồng** (`#/group/<slug>`): UC1 Quản lý danh mục (`category-management`), UC2 Ngân sách tháng (`budget`), UC3 Cảnh báo ngân sách (`budget-alert`).

## 1. Nên làm theo hướng nào

**Danh mục: form của Bless, thêm trường màu của Rocket Money, popup xoá viết lại theo MSG-12.**

| Lý do | Nguồn |
|---|---|
| SAVE mờ khi tên rỗng, sáng khi có tên | SRS SCR-06 #7 · bless:2, bless:3 |
| Chọn biểu tượng thì ô xem trước đổi ngay | SCR-06 #2, #4 · bless:4 |
| Có nhóm HIDDEN ở cuối, đúng nhóm "Đã ẩn" | SCR-05 #3, BR-14 · bless:6 |
| Có trường Category Color; Bless không có | BR-13 · rocket-del:2 |
| Xoá: link ở đáy màn sửa, sau đó toast nêu tên và màn trống có nút tạo | SCR-06 #6 · rocket-del:2, rocket-del:4 |
| Popup xoá của Rocket Money trái BR-15: tự trả giao dịch về danh mục gốc, nút huỷ ghi "Got it, thanks". Popup phải có danh mục nhận, nút "Ẩn" và nút Huỷ rõ nghĩa | BR-15, MSG-12 · rocket-del:3 · component modal |

**Ngân sách: flow đặt của Rocket Money, thẻ theo dõi kết hợp Rocket Money và Copilot.**

| Lý do | Nguồn |
|---|---|
| Danh sách chỉ có danh mục chưa có ngân sách, mỗi dòng kèm mức trung bình | US2.1, UC-05 A3 · rocket-budget:2 |
| SCR-08 là sheet riêng (không nhập inline như Monarch), vì cần chỗ cho chip gợi ý, ghi chú lặp và nút Xoá | SCR-08 · rocket-budget:3 · monarch:3 |
| Gợi ý là chip "Tháng trước bạn chi …" chạm để điền, không tự điền như Rocket Money, làm tròn lên bội 50.000 ₫ | BR-20, SCR-08 #3 · rocket-budget:3 · n26:2 |
| Ghi "$X left" / "$X over" bằng chữ, không chỉ dùng màu | BR-18, NFR · rocket-budget:6 · copilot:1 |
| Lưu xong có toast | rocket-budget:5 |

**Cảnh báo (UC3): báo trước ở 80% như Brex, nói trước tại SCR-08 như Vivid; nội dung banner tự thiết kế.**

| Lý do | Nguồn |
|---|---|
| Brex mặc định cảnh báo ở 80%, ghi "Notify at 80%" kèm số tiền tương ứng | US3.1 AC01, BR-18 · brex:3, brex:7 |
| Vivid ghi "You will get notifications if exceeded" ngay trên thẻ đặt hạn mức | US3.1 · vivid:1 |
| Không app nào chụp lúc cảnh báo bật sau khi lưu giao dịch → MSG-15/16 theo report component alert (1 action, không chặn lưu, nhãn chữ) | MSG-15, MSG-16, AC04 · component alert |
| Bỏ slider chỉnh % và nhắc hết hạn của Brex: TN02 mốc cố định 80/100 | BR-18 · brex:4, brex:5 |
| Vivid báo vượt chỉ bằng thanh đỏ, không chữ: tránh | NFR · vivid:7 |

**Không lấy từ app mẫu**
- Ngân sách tổng của N26 và "Left to budget" của Monarch: ngoài phạm vi theo PRD 3.2. (n26:2, monarch:2)
- Biểu đồ cột nhiều tháng và đường hạn mức kéo được: thuộc TN03. (rocket-budget:3, copilot:2)
- Nhập hạn mức bằng nút −/+: SRS yêu cầu ô số. (rocket-budget:4)

**Không app nào có, SRS bắt buộc, phải tự thiết kế:**
- MSG-09 trùng tên, MSG-10 đủ 30 danh mục.
- Kéo thả sắp xếp, có thao tác thay thế "Di chuyển lên/xuống".
- MSG-12: chọn danh mục nhận hoặc Ẩn.
- Nhãn "Sắp vượt" ở 80%.
- Banner MSG-15/16 sau khi lưu giao dịch.
- Ghi chú lặp hằng tháng.
- MSG-14 xoá ngân sách.
- Tháng đã qua chỉ đọc.

## 2. Đối chiếu SRS với app mẫu

Bảng đầy đủ ở trang tính năng, mục 1. Ký hiệu: — = thấy màn nhưng không có, ? = flow không chụp tới.

| Yêu cầu SRS | Bless | Rocket (xoá) | Monarch | N26 | Rocket (ngân sách) | Copilot |
|---|---|---|---|---|---|---|
| Lưu chỉ bật khi có tên (SCR-06 #7) | màn 2→3 | Name*, màn 2 | | | | |
| Biểu tượng + xem trước | màn 4 | Icon, màn 2 | | | | |
| 12 màu (BR-13) | — | màn 2 | | | | |
| Nhóm Đã ẩn (BR-14) | màn 6 | ? | | | | |
| Xoá có giao dịch: chọn danh mục nhận (MSG-12) | ? | — | | | | |
| Hạn mức theo từng danh mục (BR-17) | | | màn 3 | — | màn 2–4 | màn 1 |
| Gợi ý từ quá khứ (BR-20) | | | ? | màn 2 | màn 2–3 | ? |
| "Vượt {số tiền}" bằng chữ | | | ? | ? | màn 6 | màn 1 |
| Nhãn "Sắp vượt" 80% | | | ? | ? | ? | ? |
| "Còn {n} ngày" | | | ? | ? | màn 5 | ? |
| Màn trống MSG-13 | | | màn 1 | màn 1 | ? | ? |
| Banner MSG-15/16 | | | ? | ? | ? | ? |

UC3 cảnh báo (Brex · Vivid): mốc 80% — cấu hình màn 3, 7 · chỉ "if exceeded" màn 1; mốc 100% — không có · hứa thông báo màn 1; nội dung cảnh báo thực tế — ? · ?; 1 lần/mốc/tháng — ? · ?; nhãn chữ khi vượt — ? · chỉ thanh đỏ màn 7.

## 3. Component dự định build

| Component | Dùng ở | States | Report |
|---|---|---|---|
| SegmentedControl | SCR-05 Chi/Thu | selected, unselected | `#/component/segmented-control` |
| CategoryList | SCR-05 | default, pressed, drag + "Di chuyển lên/xuống", nhóm Đã ẩn, "Khác" khoá | `#/component/list`: Atlassian dùng nút "…" có menu di chuyển làm thay thế cho kéo thả, kèm live region báo vị trí. Handle ≥ 24×24px |
| TextInput | SCR-06 tên | empty, filled, error MSG-09, đếm 30 ký tự | `#/component/text-input` |
| IconGrid | SCR-06 #2 | selected, unselected, mặc định chọn ô đầu | |
| ColorPicker | SCR-06 #3 | selected (có dấu chọn, không chỉ dựa màu) | `#/component/color-picker`: swatch picker; Fluent dùng `radiogroup`/`radio` + `aria-label` tên màu. Không DS nào mô tả dấu chọn → tick + viền là gợi ý |
| Chip | xem trước, gợi ý hạn mức | preview, pressable | `#/component/badge` |
| Toggle | SCR-06 Ẩn | on, off, disabled cho "Khác" | `#/component/toggle`: disabled phải nói lý do (Atlassian, Polaris). Carbon có `read-only` làm phương án khác |
| Button | Lưu, Thêm, Xoá | primary, disabled, destructive | `#/component/button` |
| Dialog | MSG-11, 12, 14 | destructive, 3 nút | `#/component/modal` |
| AmountInput | SCR-08 | empty, prefilled, error ≤ 0 | |
| BudgetCard + ProgressBar | SCR-07 | BINH_THUONG, SAP_VUOT, DA_VUOT kèm nhãn chữ | `#/component/progress-bar` |
| Dòng ghi chú cảnh báo | SCR-08: báo trước sẽ có cảnh báo 80% / 100% | tĩnh | brex-budget-alert:7, vivid-set-limit:1 |
| Banner | MSG-15/16 | warning, danger, tự ẩn 5 giây, nút "Xem ngân sách" | `#/component/alert` |
| EmptyState | MSG-13 | 1 CTA | `#/component/empty-state` |
| MonthSwitcher | SCR-07 | tháng hiện tại, tháng đã qua (chỉ đọc) | |
| Toast | sau khi lưu hoặc xoá | success | `#/component/toast` |

**Ghi chú từ report component** (các DS đọc trong report progress-bar, alert):
- Theo APG và Spectrum, thanh "đã chi trên hạn mức" về nghĩa gần **meter** hơn progress bar.
- Không DS nào nói cách hiển thị khi vượt 100%.
- Gợi ý (không phải từ nguồn): kẹp `aria-valuenow` ở mức max, đưa số thật vào `aria-valuetext`.
- MSG-15/16 tự ẩn và có 1 action, nên về hành vi giống toast/flag hơn banner.
- Mốc 5 giây ngắn: PatternFly khuyên 8 giây, không ẩn khi đang hover. APG khuyên tránh tự ẩn.
- Theo cách Atlassian chia: MSG-15 là warning, MSG-16 là error.

Gợi ý (không phải từ nguồn): dùng lại 6 component của TN01, làm IconGrid, ColorPicker, Toggle, CategoryList, rồi tới AmountInput, ProgressBar, BudgetCard, Banner, MonthSwitcher.
