# Handoff TN02 · token, component và prototype

Trang handoff tính năng Danh mục & ngân sách, dựng theo Figma "PX 19 - design". Mở xong vào http://localhost:5174 sẽ thấy menu 7 tầng: Tổng quan, Foundation, Token, DS component, Snowflake, Template, Screen & Flow (prototype).

| Tầng | Code | Ghi chú |
|---|---|---|
| Token | `src/tokens/tokens.css` | Sinh từ `figma-variables.json`: `python3 src/tokens/build_tokens.py` (thêm `--test` để tự kiểm) |
| DS component | `src/ds/index.jsx` + `ds.css` | Chỉ dùng token Semantic |
| Snowflake | `src/snowflakes/index.jsx` | Gắn rule TN02 (BR-18, BR-20…) |
| Template | `src/templates/index.jsx` | Form page, Action sheet, Picker sheet, Content page |
| Screen | `src/prototype/screens.jsx` | Màn = Template + nội dung slot |
| Flow | `src/prototype/flows.js` | 4 flow + danh sách màn còn thiếu |

Bản tham khảo Mobbin (antd) vẫn ở `/mobbin.html`.

File HTML đơn (không cần server): `python3 build_single.py` → `TN02-handoff.html` ở gốc repo. Ảnh được nhúng vào file; ảnh ghép tên lúc chạy đọc qua `asset()` trong `src/data.js`.

## Cách mở prototype

> Không bấm đúp mở `index.html`, sẽ chỉ thấy trang trắng. Prototype phải chạy qua lệnh `npm run dev` rồi mở bằng địa chỉ `http://localhost:5174`.

### Bước 1 · Cài Node.js (chỉ làm một lần trên mỗi máy)

1. Vào https://nodejs.org, tải bản **LTS** (từ bản 20 trở lên), cài như phần mềm bình thường.
2. Kiểm tra: mở Terminal (macOS) hoặc PowerShell (Windows), gõ `node -v`. Hiện ra số phiên bản, ví dụ `v24.x.x`, là được.

### Bước 2 · Mở Terminal tại thư mục prototype

- **macOS:** mở Terminal, gõ `cd ` (có dấu cách), kéo thả thư mục `design/prototype-react` vào cửa sổ Terminal, rồi bấm Enter.
- **Windows:** mở thư mục `design\prototype-react` trong File Explorer, gõ `powershell` vào thanh địa chỉ, rồi bấm Enter.

### Bước 3 · Cài thư viện (chỉ lần đầu, cần mạng)

```bash
npm install
```

Chờ khoảng 1 phút. Lệnh này tạo thư mục `node_modules`.

### Bước 4 · Chạy prototype

```bash
npm run dev
```

Khi Terminal hiện dòng `Local: http://localhost:5174/`, mở trình duyệt (nên dùng Chrome) vào:

**http://localhost:5174**

Giữ cửa sổ Terminal mở trong lúc xem. Muốn tắt prototype thì bấm `Ctrl + C` trong Terminal.

### Những lần sau

Chỉ cần làm Bước 2 và Bước 4.

## Dùng prototype

- Bên trái là khung điện thoại, bấm thử như dùng app thật.
- Bên phải là **bảng điều khiển**. Bảng này không thuộc design, chỉ dùng để thử:
  - **Đi tới màn:** nhảy nhanh tới SCR-05, 06, 07, 08.
  - **Nạp mẫu:** dữ liệu có đủ 3 trạng thái thẻ Tốt / Sắp vượt / Đã vượt.
  - **Như mới cài:** chưa có ngân sách, để xem màn trống và gợi ý AI.
  - **Tạo đủ 18 danh mục:** để xem trạng thái đủ giới hạn.
  - **Thu nhập onboarding:** đổi số này thì mức gợi ý AI đổi theo.
  - **Chưa phân loại:** gán lại giao dịch của danh mục đã xoá.
- Dữ liệu lưu trong trình duyệt (localStorage). Tải lại trang vẫn còn. Muốn làm lại từ đầu thì bấm "Nạp mẫu".

## Lỗi hay gặp

| Hiện tượng | Cách xử lý |
|---|---|
| `command not found: npm` hoặc `npm is not recognized` | Chưa cài Node.js, hoặc cài xong chưa mở lại Terminal. Làm lại Bước 1 rồi mở Terminal mới |
| `Found another Vite dev process … localhost:5174` | Prototype đang chạy sẵn ở một cửa sổ khác. Mở luôn http://localhost:5174, hoặc tắt cửa sổ kia (`Ctrl + C`) rồi chạy lại |
| `Port 5174 is in use` | Có chương trình khác dùng cổng này. Terminal sẽ hiện cổng mới, mở theo địa chỉ đó |
| `npm install` báo lỗi mạng | Kiểm tra kết nối mạng rồi chạy lại lệnh |
| Mở trang thấy trắng | Kiểm tra Terminal còn chạy `npm run dev` không, và địa chỉ có đúng `http://localhost:5174` không |
| Chữ không phải font Roboto | Máy không có mạng để tải font. Bố cục vẫn đúng, chỉ khác font |

## Gửi prototype cho người khác

Nén cả repo nhưng **bỏ thư mục `node_modules`** (khoảng 180 MB, người nhận tự tạo lại ở Bước 3). Trên macOS, mở Terminal tại thư mục chứa repo rồi chạy:

```bash
zip -r du-an-tn02.zip du-an-tn02 -x "*/node_modules/*" "*/.git/*" "*.DS_Store"
```

Người nhận làm theo mục **Cách mở prototype** ở trên.

## Cấu trúc (cho người sửa code)

| File | Chứa gì |
|---|---|
| `index.html` | Trang vỏ, Vite dùng làm điểm vào. Không mở trực tiếp |
| `src/main.jsx` | Nạp token, mở trang handoff (`src/site/Site.jsx`) |
| `src/tokens/` | Token từ Figma: `figma-variables.json` → `build_tokens.py` → `tokens.css` |
| `src/ds/`, `src/snowflakes/`, `src/templates/` | Component theo 3 tầng |
| `src/prototype/screens.jsx` | Các màn SCR-05, 06, 07, 08, 12 cùng các sheet và popup |
| `src/prototype/flows.js` | 4 flow ở menu trang Screen & Flow + bảng màn còn thiếu |
| `src/data.js` | Dữ liệu mẫu và rule nghiệp vụ theo SRS (BR-11 đến BR-42), dùng chung với bản Mobbin |
| `src/mobbin/`, `mobbin.html` | Bản tham khảo Mobbin (luồng research, dùng Ant Design) |
| `public/assets/` | Icon, mascot, robot tải từ Figma |

Phần đang giả lập vì SRS còn `[THIẾU]`: công thức gợi ý AI, câu nhắn Rolly ở màn chi tiết, cách làm tròn hạn mức tuần.
