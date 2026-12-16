---
name: flow-research
description: Tìm các user flow thật (login, onboarding, checkout, đổi mật khẩu…) trên Mobbin qua Mobbin MCP, lưu ảnh từng màn vào data/mobbin, viết report đánh giá (UX/UI học được gì, cần tránh gì, các bước, states, naming, có bằng chứng từng màn) rồi đổ vào trang HTML template. Dùng khi người dùng bảo "research flow X", "crawl flow login", "các app làm onboarding thế nào", "tìm flow trên Mobbin", hoặc gõ /flow-research.
---

# Flow research

Nguồn: Mobbin, qua MCP `mcp__mobbin__search_flows`. Lưu vào `module/research/component-gallery/` (dùng chung trang tổng với component-research).

```
module/research/component-gallery/
├── index.html                  # TEMPLATE CỐ ĐỊNH, dùng chung với component-research
├── data.js                     # sinh ra từ data/
├── save_flow.py                # lưu 1 flow từ kết quả MCP + build
├── crawl.py                    # build data.js (dùng chung)
├── data/mobbin/<slug>.json
├── data/reports-flow/<slug>.json # report đánh giá từng flow, viết tay
├── data/reports-overview/<loại-flow>.json # report tổng hợp nhiều flow, hiện trên trang chính
├── assets/mobbin/<slug>-<n>.jpg
```

Trang chính `index.html`: tiêu đề → report tổng quan → flows → components.
Trang flow: `index.html#/flow/<slug>` — các màn ở trên, report đánh giá ngay bên dưới.

## Các bước

1. Xác định: flow gì (login, onboarding…), platform (`ios` hoặc `web`, mặc định `ios`), bao nhiêu app (mặc định 2), app cụ thể nếu người dùng nêu.

2. Gọi MCP:
   - `mcp__mobbin__search_flows` với `query` mô tả flow bằng tiếng Anh ngắn gọn (`"login"`, `"banking app onboarding"`; muốn app cụ thể thì `"Duolingo onboarding"`), `platform`, `limit` = số app, `image_format: "jpg"`, `output_destination: "code"`.
   - Kết quả có ảnh preview inline (3 màn/flow), mỗi ảnh kèm dòng `[Image: source: <đường dẫn file>]`. Ghi lại đường dẫn đó cho từng flow (dùng làm fallback).
   - Caption viết sau, khi đã có ảnh đúng từng màn (bước 3). Không đoán từ metadata.

3. Ghép preview với màn: ảnh preview được lấy cách đều từ flow nên **không trùng `position` 1-2-3** (flow 4 màn thì preview thường là màn 1, 2, 4). Đã gặp: gán theo thứ tự làm caption lệch. Cách làm: truyền `image_url` cho mọi màn, `preview` chỉ là fallback; caption tạm `"Màn N"`.

   Sau khi lưu xong, mở ảnh trong `assets/mobbin/<slug>-<n>.jpg` (thu nhỏ trước bằng `sips -Z 500 <ảnh> --out /tmp/<tên>.jpg` cho đỡ tốn), viết caption đúng theo nội dung, sửa trong `data/mobbin/<slug>.json` rồi chạy `python3 module/research/component-gallery/crawl.py --build`.

4. Lưu từng flow (một lệnh cho mỗi flow):
   ```bash
   python3 module/research/component-gallery/save_flow.py <<'EOF'
   {"slug": "<app>-<flow>", "app": "...", "flow": "...", "platform": "ios", "query": "...",
    "url": "<mobbin_url bỏ phần ?utm...>", "screen_count": N,
    "screens": [{"position": 1, "caption": "...", "image_url": "<image_url>", "preview": "<đường dẫn preview hoặc bỏ trống>"}]}
   EOF
   ```
   - `slug`: chữ thường, nối bằng `-`, ví dụ `fiverr-login`. Trùng slug thì ghi đè flow cũ.
   - Script thử tải `image_url` (full-res) trước, kiểm có đúng là ảnh không; không được thì dùng file `preview`; không có cả hai thì bỏ màn đó và ghi chú.
   - Xong tự build lại `data.js`.

5. Viết report đánh giá cho **từng flow** (mặc định làm luôn, trừ khi người dùng chỉ muốn kéo về). Report nằm trong trang của chính flow đó, ngay dưới các màn, nên chỉ nói về app đó, không so sánh với app khác.
   - Mở từng ảnh full-res (thu nhỏ bằng `sips -Z 500` như bước 3) và **chỉ ghi điều thấy trong ảnh**. Thứ không chụp tới (màn lỗi, loading, 2FA…) ghi `?` trong `states` và nói trong `not_covered`, không suy đoán.
   - Mọi ý trong `learn`, `avoid`, `patterns`, `a11y` phải có `ev` (bằng chứng):
     - `"<flow-slug>:<số màn>"` → ảnh nhỏ màn đó, bấm thì cuộn tới màn đó trong trang. Chỉ trỏ màn của chính flow này.
     - `"component:<slug>"` → link sang report component (ví dụ `text-input` cho lỗi placeholder thay label).
     - `"ref:<key>"` → link ngoài, khai trong `sources`.
   - `learn` = làm tốt, nên học; `avoid` = cần tránh, nói rõ hậu quả và cách đúng. Ý của mình (không có bằng chứng trực tiếp) ghi "Gợi ý … (không phải từ nguồn)".
   - Ghi vào `module/research/component-gallery/data/reports-flow/<flow-slug>.json` (cùng slug với `data/mobbin/<flow-slug>.json`) rồi `python3 module/research/component-gallery/crawl.py --build`. Thẻ flow trên trang chính hiện nhãn "Có report" và câu `summary`.
   - Mẫu đầy đủ: `module/research/component-gallery/data/reports-flow/insight-timer-login.json`. Schema:
     ```json
     { "slug", "updated", "purpose", "summary",
       "steps": [{ "step", "screen": N, "note" }],
       "states": [{ "state", "value": "<số màn> | — | ?" }], "states_legend",
       "patterns": [{ "name", "value", "ev": [] }],
       "learn": [{ "text", "ev": [] }], "avoid": [{ "text", "ev": [] }],
       "naming": [{ "concept", "value" }], "naming_note",
       "a11y": [{ "text", "ev": [] }],
       "sources": { "<key>": { "name", "url" } }, "not_covered" }
     ```

6. Viết / cập nhật report tổng quan cho **loại flow** (khi có từ 2 flow cùng loại trở lên). Report này hiện ở đầu trang chính, trước danh sách flows và components.
   - Dựa trên các report từng flow (bước 5) và ảnh; không thêm điều không thấy trong ảnh.
   - `common_good` / `common_bad`: điều **mọi** app trong `flows` cùng làm tốt / cùng mắc. Chỉ một app thì không đưa vào đây.
   - `differences`: mỗi khía cạnh app làm khác nhau; `better` = slug app làm tốt hơn, `null` nếu không bên nào hơn.
   - `recommendations`: khuyến nghị khi tự thiết kế, ghi `recommendations_note` nói rõ là tổng hợp của mình.
   - Mọi ý có `ev` như bước 5; trên trang chính, ảnh bằng chứng bấm vào sẽ sang trang flow đó.
   - Kéo thêm app cho loại flow đã có report thì thêm slug vào `flows` và cập nhật các mục.
   - Ghi vào `module/research/component-gallery/data/reports-overview/<loại-flow>.json` (ví dụ `login`) rồi `python3 module/research/component-gallery/crawl.py --build`.
   - Mẫu: `module/research/component-gallery/data/reports-overview/login.json`. Schema:
     ```json
     { "slug", "flow", "platform", "updated", "flows": ["<flow-slug>", ...], "summary",
       "common_good": [{ "text", "ev": [] }], "common_bad": [{ "text", "ev": [] }],
       "differences": [{ "aspect", "better": "<flow-slug> | null", "text", "ev": [] }],
       "recommendations": [{ "text", "ev": [] }], "recommendations_note", "not_covered" }
     ```

7. Báo người dùng:
   - Link [module/research/component-gallery/index.html](module/research/component-gallery/index.html), trang flow (kèm report) là `index.html#/flow/<slug>`.
   - Tóm tắt từ report tổng quan: điểm chung tốt/xấu và app nào làm tốt hơn ở đâu.
   - Mỗi flow: app, số màn lấy được / tổng, ảnh full-res hay preview, link Mobbin (`mobbin_url`) dạng markdown.
   - Lệnh mở bằng trình duyệt: `open "<đường dẫn tuyệt đối>/component-gallery/index.html"`.

## Giới hạn đã biết

- Link `image_url` (`mobbin.com/api/mcp/short/...`) redirect sang CDN, thường tải được full-res (khoảng 1179×2676), nhưng có lúc chỉ nhận về vài chục byte thay vì ảnh. Khi đó chỉ có ảnh preview (khoảng 300px, đủ để xem bố cục, không đủ để đo chi tiết). Nói rõ với người dùng khi xảy ra.
- `image_url` hết hạn sau 30 ngày, nên luôn lưu ảnh về `assets/`, không link thẳng.
- Ảnh Mobbin chỉ dùng tham khảo nội bộ; khi trích dẫn thì link về `mobbin_url`.
- Mobbin MCP cần tài khoản đã kết nối. Nếu tool báo lỗi xác thực, dừng và báo người dùng kết nối lại.

## Data format (`data/mobbin/<slug>.json`)

```json
{ "slug", "app", "flow", "platform", "query", "url", "screen_count", "crawled_at", "note"?,
  "screens": [{ "position", "caption", "image": "assets/mobbin/<slug>-<n>.jpg" }] }
```
