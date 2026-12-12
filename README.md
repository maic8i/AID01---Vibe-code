# AID01---Vibe-code
Rolly AI - app quản lý chi tiêu

## TN02 · Danh mục & ngân sách

Repo chuẩn bị vibecode cho tính năng TN02 của đề DE02 (App theo dõi chi tiêu).

| Thư mục | Ai dùng | Chứa gì |
|---|---|---|
| `CLAUDE.md` | AI | Bản đồ dự án |
| `context/` | Mọi người | Tóm tắt sản phẩm, thuật ngữ, persona, sổ quyết định |
| `doc/po/prd/` | PO | PRD |
| `doc/ba/srs/` | BA | SRS (bản đầy đủ; nếu chuyển sang Confluence thì giữ stub + link) |
| `design/prototype-react/` | Design, Dev | Handoff: token, component (DS / Snowflake / Template) bằng code và prototype theo flow, dựng theo Figma PX 19 |
| `planning/` | Cả nhóm | Danh sách màn, tiến độ |
| `sources/` | — | File gốc, không sửa |
| `.claude/`, `scripts/` | AI | Quyền, script chuyển tài liệu |

## Xem handoff + prototype

**Không cần cài gì:** bấm đúp file `TN02-handoff.html` ở thư mục gốc (1 file, gửi được cho người khác). Trang Screen & Flow ở mục "5–6" bên trái. Sửa code xong thì tạo lại file: trong `design/prototype-react/` chạy `python3 build_single.py`.

**Cách nhanh (macOS):** bấm đúp file `Handoff-prototype.command` ở thư mục gốc. Lần đầu nó tự cài thư viện, rồi tự mở trình duyệt vào trang flow http://localhost:5174/#/flows. Giữ cửa sổ Terminal mở trong lúc xem. (Lần đầu macOS có thể chặn: chuột phải vào file → Open → Open.)

Cách thủ công:

Cần cài Node.js, rồi trong thư mục `design/prototype-react/` chạy:

```bash
npm install
npm run dev
```

Mở trình duyệt vào **http://localhost:5174**. Không mở trực tiếp file `index.html` (sẽ ra trang trắng).

Hướng dẫn từng bước, cách xử lý lỗi và cách gửi cho người khác: [design/prototype-react/README.md](design/prototype-react/README.md).
