# design/ — luồng và prototype (độc lập với doc, lấy PRD/SRS làm đầu vào)

| Làm gì | Đọc | KHÔNG đọc |
|---|---|---|
| Xem design | Figma "PX 19 - design", trang Ver 2 | — |
| Dựng / sửa prototype | `../planning/ke-hoach.md`, `../doc/ba/srs/srs-tn02.md` (§3 BR, §4 trạng thái, §7 màn, §9 MSG) | `../sources/` |
| Hỏi phạm vi | `../doc/po/prd/prd-tn02.md` §3 | — |

Handoff chính: `prototype-react/` (token CSS + DS / Snowflake / Template bằng React + prototype theo flow, bám Figma PX 19), chạy `npm run dev`, xem `prototype-react/README.md`. Sửa màn thì dùng component có sẵn ở `src/ds`, `src/snowflakes`, `src/templates`; không viết hex, dùng `var(--…)` trong `src/tokens/tokens.css`.
Bản tham khảo Mobbin: `/mobbin.html` cùng server, nguồn UI ở `prototype-react/README-mobbin.md`.
