# Tách DS / Snowflake / Handoff cho TN02 trên Figma PX 19

> **CHỈ LÀ LOG.** Không dùng làm nguồn tham chiếu. Nguồn chính: `doc/ba/srs/srs-tn02.md`, `planning/ke-hoach.md`. Chi tiết component xem `design/de-xuat-ds-snowflake.md`.

**Bối cảnh**: ngày 12/12/2026. Clone các luồng TN02 từ trang Ver 2 của file Figma "PX 19 - design" sang page mới **TN-02** để làm file handoff. File chia 3 tầng:
- **DS**: component khái quát.
- **Snowflake**: component gắn với một context cụ thể.
- **Handoff**: màn chỉ dùng instance.

Trước đó DS mới có component base, chưa có tầng snowflake, và các màn có nhiều frame rời.

**Người dùng chốt**
1. Thêm page **Snowflakes** trong file. Mỗi section ghi Context: màn nào, BR/MSG nào.
2. Làm handoff trên page **TN-02**, không sửa trang Ver 2.
3. Thêm vào DS: Header (có badge), Bottom sheet (slot `content`), Bottom action bar, Progress ring, Action list item, Section header, List row, Segmented-Group, Banner, Scrim, Badge, Empty state, `_icon/help`, `_icon/history`.
4. Thêm Snowflake: Budget card, Month bar, AI suggestion item, AI budget suggestion, AI budget confirm, Budget form, Budget summary, Budget chart + legend, Transaction day group, Category group, Category icon picker.
5. Chuyển Item Danh mục, Card/Log lịch sử GD, Card/Log giao dịch, Tag từ page Components sang Snowflakes (section "Dùng chung · Danh mục & giao dịch"). Item Danh mục thêm `removable` và variant `Type=Add`.

**Claude tự chọn khi dựng, chưa được xác nhận**
- Thêm token Semantic `progress/progress-success|warning|error` (alias green-300, orange-300, red-300), vì màu `bg-*` có sẵn đậm hơn design.
- Vòng tiến độ "Sắp vượt" đổi từ đỏ (design gốc) sang cam (warning) cho khớp BR-18.
- Banner gắn màu nền vào `bg-*-subtle` có sẵn, nên nhạt hơn design gốc (#adc6ff, #d9f7be).

**Hệ quả**
- Các màn TN02 trên page TN-02 chỉ còn instance và frame bọc layout. Chưa làm: Profile & Settings, 2 màn TN01 (Tiết kiệm, Đổi danh mục), form chi tiết giao dịch.
- Đã lưu version Figma "Trước khi swap DS nhóm 1 vào TN-02" để quay lại nếu cần.
- **Design cần xác nhận**, vì design đang lệch SRS:
  - "Thông tin danh mục mặc định" vẫn hiện "Thay đổi", trái BR-13. Nếu theo SRS thì tắt `showChange`.
  - "Chỉnh sửa ngân sách" vẫn cho đổi danh mục, trái UC-05 A1. Nếu theo SRS thì tắt `categoryEditable`.
- **BA cần bổ sung SRS**, vì design chưa có:
  - State thẻ ngân sách khi xem tháng cũ (chỉ đọc) và trước `start_month` (BR-17, UC-05 A4).
  - Công thức "Hạn mức trung bình/ngày" ở SCR-12.
- Design không sửa `doc/`, nên các việc trên ghi vào `planning/ke-hoach.md`.
