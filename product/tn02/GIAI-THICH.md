# Vì sao repo được viết như vậy

Bản giải thích cho người. AI không cần đọc file này (CLAUDE.md không trỏ tới).

## Ý tưởng chung

Repo phục vụ hai kiểu người đọc khác nhau:

- **AI (Claude Code)** đọc lại từ đầu mỗi phiên, không nhớ gì. Nó cần một bản đồ ngắn để biết đọc file nào cho việc đang làm. Đọc thừa vừa tốn token vừa dễ nhầm.
- **Người** (PO, BA, Design) cần biết vùng nào của ai, sửa ở đâu.

Vì thế mỗi vùng chỉ làm một việc, mỗi file trả lời một câu hỏi, và luôn có một "cửa vào" chỉ đường.

## Từng file

| File | Viết gì | Vì sao | Tác dụng |
|---|---|---|---|
| `CLAUDE.md` | Một câu mô tả dự án, bảng "Vùng · Dùng khi · Điểm vào", danh sách quy tắc | Claude Code tự nạp file này vào mỗi phiên. Giữ dưới 60 dòng, chỉ chỉ đường, không chép nội dung PRD/SRS để không tốn ngữ cảnh và không lệch bản gốc | AI biết ngay việc nào đọc file nào, việc nào không được làm (bịa rule, sửa `sources/`) |
| `README.md` | Bảng thư mục, ai dùng, cách mở prototype | Người mở repo lần đầu (trên GitHub, Finder) đọc README chứ không đọc CLAUDE.md | Người mới biết repo có gì, vào đâu trong 30 giây |
| `context/tong-quan.md` | Sản phẩm là gì, phạm vi, persona, thuật ngữ, mỗi ý kèm nguồn (PRD §, SRS §) | Mọi vùng đều cần chung một hiểu biết nền. Thuật ngữ như `SAP_VUOT`, `start_month` cần nghĩa thống nhất | AI và người hiểu cùng một từ theo cùng một nghĩa; không phải đọc hết PRD mới bắt đầu |
| `context/decisions/*.md` | Mỗi quyết định một file `YYYYMMDD-ten.md`: Bối cảnh · Quyết định · Hệ quả | Quyết định nằm rải trong chat sẽ mất. Đặt tên theo ngày để biết cái nào mới nhất | Trước khi đổi gì, AI và người xem lại lý do cũ, tránh lật lại điều đã chốt |
| `context/decisions/CLAUDE.md` | Cách ghi quyết định, đọc file nào trước khi đổi | Giữ cùng một khuôn cho mọi quyết định | Sổ quyết định không lộn xộn |
| `doc/po/prd/prd-tn02.md` | Bản PRD gốc, chỉ thêm dòng "Đọc file này khi…" và sửa link | PO sở hữu, nên tách thư mục theo vai trò. Không viết lại để không làm lệch tài liệu đã chốt | Trả lời "làm gì, cho ai, đo bằng gì" |
| `doc/ba/srs/srs-tn02.md` | Bản SRS gốc, chỉ thêm dòng đầu và sửa link | BA sở hữu. Đây là nguồn rule duy nhất (BR, MSG, SCR) | Prototype và review đều đối chiếu theo mã BR/MSG/SCR ở đây |
| `design/CLAUDE.md` | Làm gì → đọc gì → KHÔNG đọc gì | Design đứng độc lập với doc: chỉ đọc, không sửa. Ghi rõ "không đọc `sources/`" để AI không lấy nhầm bản cũ | AI dựng prototype chỉ đọc đúng 2–3 file cần |
| `prototype/` (+ `../../platform/`) | React (bản Mobbin dùng Ant Design), số đo, màu, icon lấy từ Figma PX 19; dữ liệu trong localStorage | Prototype phải giống design để review được. Dùng đúng design system antd của team. Mỗi màn ghi mã SCR, thông báo dùng đúng chữ MSG | Thử được toàn bộ luồng và trạng thái trên giao diện gần như thật |
| `planning/ke-hoach.md` | Bảng "Màn · UC · Trạng thái cần có · Xong chưa", cuối có các `[THIẾU]` | Biến SRS thành checklist làm được. Trạng thái lấy từ SRS chứ không tự nghĩ | Biết còn màn/trạng thái nào chưa dựng; chỗ tài liệu thiếu được nêu ra chứ không bị đoán ngầm |
| `sources/` | File gốc: PRD/SRS TN02, README đề, và PRD/SRS TN01 (chỉ tham chiếu) | Giữ bản gốc để đối chiếu khi bản `.md` bị sửa. TN01 có mặt vì PRD/SRS TN02 trỏ sang phần ghi giao dịch (UC-01, SCR-02, SCR-04, MSG-02); không dựng màn TN01 | Luôn có "sự thật gốc" để so |
| `.claude/settings.json` | `deny` Edit/Write vào `sources/**` | CLAUDE.md chỉ là lời dặn, AI vẫn có thể quên. Quyền mới chặn được thật | AI không thể sửa file gốc |
| `scripts/to_md.py` | Script chuyển PDF/Word sang .md | Đối tác hay gửi PDF/Word. Chuyển bằng script rẻ hơn để AI đọc từng trang | Thêm tài liệu mới vào repo nhanh, ít tốn token |

## Mấy nguyên tắc viết

- **Bản đồ, không chép nội dung.** CLAUDE.md chỉ trỏ tới file. Chép lại thì khi PRD đổi sẽ có hai bản lệch nhau.
- **"KHÔNG đọc" cũng quan trọng như "đọc".** Ít ngữ cảnh thừa thì AI ít nhầm hơn.
- **Mỗi ý có nguồn.** Ghi `PRD §3.1`, `BR-17` để ai cũng kiểm lại được.
- **Thiếu thì nói thiếu.** Dùng `[THIẾU: …]` thay vì đoán. Ví dụ: danh mục đã ẩn có được đặt ngân sách không.
- **Tách theo vai trò.** `doc/po` cho PO, `doc/ba` cho BA, `design` cho Design, để mỗi người sửa trong vùng của mình.

## Đã kiểm tra

- `.claude/settings.json` là JSON hợp lệ.
- Mọi link và đường dẫn nhắc trong CLAUDE.md, README và các CLAUDE.md vùng đều tồn tại.
- Sửa 2 link hỏng trong PRD/SRS (trỏ tới TN01, thư mục không có trong repo). Giờ chúng trỏ về `sources/TN01-PRD.md` và `sources/TN01-SRS.md`.
- Prototype React đã chạy thử trong trình duyệt: 5 màn, các sheet và popup, console không lỗi.
