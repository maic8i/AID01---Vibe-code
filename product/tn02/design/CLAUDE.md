# design/ — luồng và prototype (độc lập với doc, lấy PRD/SRS làm đầu vào)

| Làm gì | Đọc | KHÔNG đọc |
|---|---|---|
| Xem design | Figma "PX 19 - design", trang Ver 2 | — |
| Dựng / sửa prototype | `../planning/ke-hoach.md`, `../doc/ba/srs/srs-tn02.md` (§3 BR, §4 trạng thái, §7 màn, §9 MSG) | `../sources/` |
| Hỏi phạm vi | `../doc/po/prd/prd-tn02.md` §3 | — |

Handoff chính ở `../../../platform/` (chạy `npm run dev` trong đó). Code của TN02: `../snowflakes/`, `../prototype/` (màn, flow, data). DS dùng chung ở `../../../foundation/`; không viết hex, dùng `var(--…)` trong `foundation/tokens/tokens.css`.
Bản tham khảo Mobbin: `/mobbin.html` cùng server, code `../prototype/mobbin/`, nguồn UI ở `../prototype/README-mobbin.md`.
