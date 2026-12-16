# DE02 · TN02 Danh mục & ngân sách — bản đồ

Nằm trong `product/tn02/` của repo. DS dùng chung ở `../../foundation/`, trang handoff ở `../../platform/`.

App theo dõi chi tiêu (iOS/Android). Repo này làm tính năng TN02: danh mục theo 7 nhóm, ngân sách tháng theo danh mục chi, gợi ý AI theo thu nhập, trạng thái 80% / 100% trên thẻ.

| Vùng | Dùng khi | Điểm vào |
|---|---|---|
| `context/` | Mọi việc, đọc trước | `context/tong-quan.md` |
| `context/decisions/` | Chỉ khi người dùng hỏi lại đã chốt gì, khi nào. **Log, không dùng làm nguồn** | `context/decisions/CLAUDE.md` |
| `doc/po/prd/` | Cần biết mục tiêu, phạm vi, AC | `doc/po/prd/prd-tn02.md` |
| `doc/ba/srs/` | Cần rule (BR), trạng thái, MSG, mô tả màn SCR-05–08, SCR-12 | `doc/ba/srs/srs-tn02.md` |
| `design/` | Đề xuất DS / template, ghi chú luồng | `design/CLAUDE.md` |
| `snowflakes/`, `prototype/` | Code snowflake, màn, flow, dữ liệu mẫu của TN02 | `prototype/screens.jsx`, `prototype/flows.js` |
| `de-goc/` | PRD, SRS gốc của đề | không sửa |
| `planning/` | Biết màn nào chưa dựng, cập nhật tiến độ | `planning/ke-hoach.md` |
| `sources/` | Chỉ để đối chiếu với tài liệu gốc | không sửa |
| `scripts/` | Chuyển PDF/Word mới sang .md | `scripts/to_md.py` |

## Quy tắc
- Nghiệp vụ lấy từ SRS, không tự bịa. Thiếu rule thì hỏi, ghi `[THIẾU: …]`.
- PO sửa `doc/po/`, BA sửa `doc/ba/`. Design không sửa doc, chỉ đọc làm đầu vào.
- Prototype: đủ luồng và trạng thái trước, visual sau. Mỗi màn ghi mã SCR, mỗi thông báo dùng đúng mã MSG.
- Dựng xong màn nào → cập nhật `planning/ke-hoach.md`.
- Quyết định mới → ghi log `context/decisions/YYYYMMDD-ten.md`; nội dung chốt phải được cập nhật vào SRS/planning, vì decisions không phải nguồn.
- `sources/` khoá trong `.claude/settings.json`.
- Màn của TN01 (SCR-01–04) ngoài phạm vi repo; prototype chỉ giả lập tối thiểu để thử cảnh báo. Đối chiếu ở `sources/TN01-SRS.md`.
