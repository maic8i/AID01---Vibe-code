# Rolly · app theo dõi chi tiêu (DE02) — bản đồ repo

Repo GitHub: maic8i/AID01---Vibe-code. 4 vùng, đọc theo thứ tự dùng:

| Vùng | Chứa gì | Điểm vào |
|---|---|---|
| `foundation/` | Design system dùng chung: hồ sơ DS, token (Figma → CSS), DS component, template, icon/ảnh | `foundation/ds-profile.md`, `foundation/tokens/` |
| `module/` | Công cụ và kết quả research, planning dùng cho mọi tính năng | `module/research/component-gallery/`, `module/planning/` |
| `product/` | Từng tính năng: đề gốc, tài liệu, luồng, snowflake, plan, prototype | `product/_de/README.md`, `product/tn02/CLAUDE.md` |
| `platform/` | Trang gửi các bên: gom DS + module + product thành site handoff, file HTML đơn | `platform/README.md` |
| `uxw/` | Platform viết UX writing đa sản phẩm: luật chung + luật riêng từng sản phẩm, skill onboard / research / write | `uxw/CLAUDE.md` |
| `_archive/` | Bản nộp BTVN, zip, build cũ. Không sửa, không lên GitHub | — |

**Mọi task viết chữ cho giao diện** (microcopy, push, nhãn nút, thông báo lỗi, giọng, từ điển) → bắt đầu từ `uxw/CLAUDE.md`, không từ đâu khác.
Folder `aid-buoi-2-thuc-hanh-main/UXW-rolly-ai/` là **bản cũ đã chuyển vào `uxw/products/rolly/`**. CLAUDE.md của nó tự nạp vào context nhưng đã hết hiệu lực — không đọc `context/` trong đó, luật ở đấy thiếu bản research mới nhất.

Phụ thuộc: `platform` đọc code từ `foundation` và `product` (alias `@foundation`, `@tn02` trong `platform/vite.config.js`). `foundation` không được import gì từ `product`.

## Đặt file ở đâu
- Dùng lại được cho mọi tính năng, không có rule nghiệp vụ → `foundation/`.
- Gắn rule / dữ liệu của 1 tính năng (snowflake, màn, flow, SRS) → `product/tnXX/`.
- Research (Mobbin, component.gallery) và tóm tắt / đề xuất trước khi làm tính năng → `module/`.
- Microcopy, giọng, từ điển, luật viết của một sản phẩm → `uxw/products/<slug>/`. Luật viết đúng cho mọi sản phẩm → `uxw/core/`.
- Thứ để người khác xem (site, HTML đơn, launcher) → `platform/`.

## Quy trình research (theo thứ tự)
1. **Đọc tài liệu** trong `product/tnXX/de-goc/` (PRD, SRS gốc của đề). PDF/Word thì chuyển sang .md trước (skill `pdf-reading` / `docx`).
   - Ghi tóm tắt vào `module/planning/<flow>/01-tom-tat-tai-lieu.md`, mỗi ý ghi nguồn (tên file + mục/trang).
2. **Research flow**: skill `flow-research` (Mobbin). Trên 3 flow: hỏi trước.
3. **Research component**: skill `component-research` cho từng component. Trên 3 component mới: hỏi trước.
4. **Đề xuất** `module/planning/<flow>/02-de-xuat.md`: hướng làm + lý do (trỏ PRD/SRS hoặc `index.html#/flow/<slug>`), bảng đối chiếu rule SRS ↔ app, component list. Ý riêng ghi "Gợi ý … (không phải từ nguồn)".

## Quy tắc bắt buộc
- Nghiệp vụ lấy từ SRS, không tự bịa. Thiếu thì ghi `[THIẾU: …]`.
- Không sửa `module/research/component-gallery/data.js` bằng tay; sửa JSON trong `data/` rồi `python3 module/research/component-gallery/crawl.py --build`.
- Ảnh research tải về `assets/`, không hotlink, không base64. Chỉ ghi điều thấy trong ảnh / đọc trong docs; mỗi ý có `ev` hoặc `src`.
- component.gallery chỉ tra cứu (`ai-train=no`), delay 1 giây, không crawl lại thứ có trong `.cache/`.
- Script chỉ dùng thư viện chuẩn Python.
- Component code chỉ dùng token Semantic (`var(--…)` trong `foundation/tokens/tokens.css`), không hex.
- `product/tn02/sources/` khoá trong `.claude/settings.json`.

## Kiểm tra
```bash
python3 module/research/component-gallery/crawl.py --test
python3 module/research/component-gallery/save_flow.py --test
python3 foundation/tokens/build_tokens.py --test
python3 uxw/check.py
```
Xem: server `component-gallery` (cổng 8765) và `tn02-react` (cổng 5174, trang handoff) trong `.claude/launch.json`.

## Báo kết quả
Link trang cụ thể, tóm 3–5 ý chính, nói rõ phần chưa lấy được.
