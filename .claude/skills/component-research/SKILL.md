---
name: component-research
description: Crawl một hoặc nhiều component từ component.gallery (cách các design system thật đặt tên, làm và tài liệu hoá component đó, kèm ảnh UI), viết report từ docs gốc (dùng làm gì, khác component khác ở đâu, states, naming, nguồn), rồi đổ vào trang HTML template. Dùng khi người dùng bảo "research component X", "crawl component", "các DS khác làm X thế nào", "tìm ví dụ button/tabs/text field", hoặc gõ /component-research.
---

# Component research

Nguồn: https://component.gallery. Mọi thứ nằm trong `module/research/component-gallery/` ở thư mục dự án.

```
module/research/component-gallery/
├── index.html             # TEMPLATE CỐ ĐỊNH (giao diện + router). Build không ghi đè.
├── data.js                # sinh ra: window.DATA = gom toàn bộ data/. Template chỉ đọc file này.
├── crawl.py               # crawler + build data.js (chỉ dùng thư viện chuẩn)
├── data/gallery/<slug>.json   # từ crawl
├── data/reports/<slug>.json   # report viết tay từ docs gốc
├── assets/gallery/*.webp  # ảnh UI của từng ví dụ
└── assets/mobbin/         # (của flow-research)
```

Trang (route trong cùng index.html): `#/` tổng hợp · `#/component/<slug>` · `#/flow/<slug>`.
Muốn đổi giao diện thì sửa thẳng `index.html`; thêm data thì chỉ cần chạy `--build`, không đụng giao diện.

## Điều khoản (đọc trước khi crawl)

robots.txt của site: `Content-Signal: search=yes, ai-train=no, use=reference`.
- Được: tra cứu, tham chiếu, dẫn nguồn khi làm design/audit.
- Không được: gom dữ liệu để train hay fine-tune model AI.
- Crawler đã nghỉ 1 giây giữa các request và cache trang trong `.cache/`. Không giảm delay, không crawl lại cái đã có trừ khi người dùng muốn cập nhật.

## Các bước

1. Đổi tên người dùng nói sang slug của site. Slug là tên trên URL `component.gallery/components/<slug>/`, chữ thường, nối bằng `-`.
   - Một số tên không có trang riêng. Script tự tra alias ("Also known as"): `chip` → `badge`.
   - Nhưng có tên site không khai alias. Đã biết: **text field / textfield / input → `text-input`**. Nếu script báo `không tìm thấy`, xem danh sách slug:
     ```bash
     curl -s https://component.gallery/sitemap-0.xml | grep -o 'components/[^/<]*' | sort -u
     ```
     rồi chọn slug gần nghĩa nhất và nói rõ với người dùng đã map sang slug nào.

2. Crawl (chạy nền nếu nhiều component, mỗi component mất 1–2 phút vì tải ảnh có delay):
   ```bash
   python3 module/research/component-gallery/crawl.py <slug> [<slug> ...]
   ```
   Không truyền slug thì crawl cả 61 component (khá lâu, hỏi người dùng trước).
   Lệnh tự build lại `data.js` khi xong.

3. Kiểm tra: mỗi component in ra `<slug>: N examples`. Kiểm `data/gallery/<slug>.json` có `examples` khác rỗng và phần lớn có `image`.

4. Viết report (mặc định làm luôn, trừ khi người dùng chỉ muốn crawl). Report trả lời: dùng làm gì, khác component khác ở đâu, cấu tạo, states, variants, naming, accessibility, nguồn.
   - Chọn 5–6 DS lớn từ `examples` (ưu tiên có "Usage guidelines"): Carbon, GOV.UK, Material, Primer, Atlassian, Fluent, Polaris, Spectrum… Lấy `url` docs gốc của từng DS.
   - Đọc docs bằng WebFetch, gọi song song. Hỏi cụ thể: when to use / not, so sánh với component gần nghĩa, anatomy, states (tên chính xác), variants/sizes, tên prop, accessibility.
   - Trang không đọc được (404, SPA rỗng như m3.material.io): thử nguồn thay thế (docs trên GitHub của DS, trang `/code`), không được thì ghi vào `not_covered`. **Không điền từ trí nhớ.**
   - Mỗi ý phải có `src` trỏ tới key trong `sources`. Ý của mình (không từ nguồn) ghi rõ "Gợi ý … (không phải từ nguồn)" như trong `naming_props.recommendation`.
   - Ghi vào `module/research/component-gallery/data/reports/<slug>.json` (file riêng, crawl lại không bị ghi đè), rồi `python3 module/research/component-gallery/crawl.py --build`. Report hiện ở đầu trang `index.html#/component/<slug>`.
   - Mẫu đầy đủ: `module/research/component-gallery/data/reports/text-input.json`. Schema:
     ```json
     { "slug", "updated", "summary",
       "use_when": [{ "text", "src": [] }], "dont_use": [{ "text", "src": [] }],
       "vs": [{ "component", "diff", "src": [] }],
       "anatomy": [{ "part", "note", "src": [] }],
       "states": [{ "state", "note", "src": [] }],
       "variants": [{ "name", "values", "note", "src": [] }],
       "naming_props": { "columns": ["<DS>", ...], "rows": [{ "concept", "values": [] }], "recommendation" },
       "a11y": [{ "text", "src": [] }],
       "sources": { "<key>": { "name", "url" } },
       "not_covered" }
     ```

5. Báo người dùng:
   - Link [module/research/component-gallery/index.html](module/research/component-gallery/index.html), trang component là `index.html#/component/<slug>`.
   - Tóm tắt ngắn: số ví dụ, các tên phổ biến các DS đặt cho component này (đếm `examples[].name`), features nổi bật.
   - Lệnh mở bằng trình duyệt: `open "<đường dẫn tuyệt đối>/component-gallery/index.html"` (lệnh `open` không nhận phần `#/...`; mở trang tổng rồi bấm vào thẻ).

## Lệnh khác

- Chỉ build lại data.js (sau khi sửa report, caption…): `python3 module/research/component-gallery/crawl.py --build`
- Self-check parser: `python3 module/research/component-gallery/crawl.py --test`

## Giới hạn cần nói khi liên quan

- Site chỉ có thông tin tóm tắt (tên, DS, tech, features, ảnh). State như `selected`, `disabled` phải theo link `url` sang docs gốc của từng DS.
- Ảnh là screenshot tĩnh, không có dữ liệu bên trong.
- Không có API; site đổi HTML thì phải sửa `parse_component` trong `crawl.py` (chạy `--test` để phát hiện).

## Data format (`data/gallery/<slug>.json`)

```json
{ "slug", "name", "aliases": [], "description", "url", "crawled_at",
  "examples": [{ "image": "assets/gallery/x.webp", "name", "design_system", "url", "tech": [], "features": [] }] }
```
