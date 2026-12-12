# Thêm tầng Template vào DS (A1, B1, B2)

> **CHỈ LÀ LOG.** Không dùng làm nguồn tham chiếu. Nguồn chính: `planning/ke-hoach.md`. Đề xuất đầy đủ: `design/de-xuat-template.md`.

**Bối cảnh**: ngày 12/12/2026. Quét page Ver 2 và TN-02, xem ảnh 11 màn đại diện. Nhiều màn lặp lại cùng một khung (form tạo mới, sheet thao tác, sheet chọn icon), nên đề xuất dựng template ở tầng DS.

**Người dùng chốt**
- Dựng trước 3 template: A1 Form page, B1 Action sheet, B2 Picker sheet.
- Đặt trên page mới **Templates** (giữa Components và Snowflakes), section "DS Templates".

**Claude tự chọn khi dựng, chưa được xác nhận**
- Form page: Status bar → Header → slot `form` → Bottom action bar. Thêm `showKeyboard`; Header và Bottom action bar được exposed.
- Action sheet, Picker sheet: slot `background` để đặt màn gốc bên dưới → Scrim → Bottom sheet (exposed).
- Picker sheet dùng variant `mode` = icon / single / multi, không dùng boolean. Lý do: Figma không cho gắn property vào layer nằm trong slot của Bottom sheet lồng bên trong.
  - icon: chỉ có lưới.
  - single: thêm ô tìm kiếm, Tạo mới và tiêu đề nhóm.
  - multi: thêm Chọn / Bỏ chọn cho mỗi nhóm và đáy Xoá bộ lọc / Áp dụng.
- Nội dung mặc định trong slot dùng component DS (Field, Action list item, Category with bg, Section header). Snowflake chỉ được thả vào ở màn handoff.

**Hệ quả**
- Khi bật `showKeyboard`, home indicator của Bottom action bar vẫn hiện phía trên bàn phím. Cần thêm prop ẩn home indicator ở Bottom action bar.
- Đã swap 14 màn TN-02 sang template (8 Form page, 3 Action sheet, 3 Picker sheet).
- Người dùng yêu cầu dựng A4 + A3. Claude gộp thành 1 template **Content page**, vì 2 loại có cùng khung (chưa xác nhận). Đã swap 5 màn Ngân sách / Chi tiết ngân sách.
- Icon action trên Header đang là swap lồng trong `Button icon`, nên mất khi thay instance. Gợi ý (không phải từ nguồn): thêm prop INSTANCE_SWAP `icon1`, `icon2` cho Header.
- Chuẩn hoá (người dùng yêu cầu, Claude chọn giá trị):
  - Slot content của Bottom sheet đổi padding và gap về 0, theo đúng cách các màn TN-02 đang dùng. Nội dung tự có lề 16. Action sheet bọc các item trong frame `items` có lề 16.
  - Slot form của Form page căn giữa sẵn.
  - Scrim: chuyển độ mờ 45% từ fill sang opacity của layer. Lý do: override fill trên Scrim lồng trong template bị reset mỗi khi template gốc đổi, làm nền đen kịt.

## Flow handoff (12/12/2026)

- Người dùng yêu cầu: dựng flow handoff TN02 và một trang xem cấu trúc 4 phần (token, component base, snowflake, flow).
- Đã làm:
  - Xếp lại page TN-02 thành 4 section theo SRS §5: Flow 1 UC-04, Flow 2 UC-05, Flow 3 UC-06, Flow 4 điểm vào từ SCR-04. Có mũi tên, nhãn thao tác, nhánh A1/A2… ở hàng dưới.
  - Xoá các section cũ.
  - Version "Trước khi xếp flow handoff TN-02".
- Trang cấu trúc: `design/cau-truc-handoff.html` (mở bằng server `tn02-design`, cổng 8771).
- Chưa làm: nối prototype (tương tác bấm được); 8 màn chưa ghép template.

## Handoff bằng code (12/12/2026)
- Người dùng: trang handoff ảnh chưa ổn; cần index các tầng có thêm Foundation, token + component dạng code dev dùng được, flow là prototype bấm được + menu flow + danh sách màn còn thiếu.
- Đã làm trong `design/prototype-react/` (trang chính `http://localhost:5174`):
  - Token: `src/tokens/figma-variables.json` (xuất từ Figma) → `build_tokens.py` → `tokens.css` (252 biến, Light/Dark, 23 class text style).
  - DS component `src/ds/`, Snowflake `src/snowflakes/`, Template `src/templates/`: chỉ dùng token Semantic, tên khớp Figma.
  - Màn `src/prototype/screens.jsx` viết lại trên các tầng trên, bỏ antd (antd chỉ còn ở bản Mobbin). Flow + màn còn thiếu: `src/prototype/flows.js`.
  - Site handoff `src/site/`: Tổng quan 7 tầng, Foundation, Token, DS component, Snowflake, Template, Screen & Flow.
- Gợi ý (không phải từ nguồn): tầng Foundation gồm PRD §4 + SRS §10; phần "Quy tắc thiết kế" đọc từ Figma, chưa ai chốt.
- `design/cau-truc-handoff.html` thay bằng site trên, giữ lại để đối chiếu. `src/App.jsx`, `src/app.css` cũ không còn dùng.
- Người dùng duyệt bản cuối là trang Screen & Flow (`http://localhost:5174/#/flows`). Đã xoá `design/cau-truc-handoff.html`, `src/App.jsx`, `src/app.css`, `ring-an-uong.svg` (lấy lại được từ commit 86eb614). Giữ bản Mobbin (luồng research khác). Thêm file bấm đúp `Handoff-prototype.command` ở gốc repo.
