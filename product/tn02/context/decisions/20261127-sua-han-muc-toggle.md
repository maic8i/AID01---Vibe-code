# Sửa hạn mức: toggle lặp lại, khoá danh mục; hạn mức tuần

> **CHỈ LÀ LOG.** Không dùng làm nguồn tham chiếu. Nguồn chính: `doc/ba/srs/srs-tn02.md` §11.

**Bối cảnh**: đối chiếu frame "Chỉnh sửa ngân sách" (1368:60079) và ví dụ hạn mức tuần trên design PX 19, ngày 27/11/2026.

**Quyết định**
- Hạn mức tuần: design đã sửa ví dụ 1.246.000đ thành 1.250.000đ (5.000.000 / 4 tuần).
- Màn sửa ngân sách: không cho đổi danh mục.
- Giữ toggle "Lặp lại hàng tháng cho tới khi thay đổi" ở màn sửa. Bật: mức mới áp dụng tháng đang sửa và các tháng sau. Tắt: chỉ áp dụng tháng đang sửa, tháng sau quay về mức cũ.

**Hệ quả**: SRS thêm BR-42, BR-17 bỏ câu "sửa không lưu lịch sử", dữ liệu thêm BudgetOverride. Mục checklist 2.8 (bỏ toggle) không còn áp dụng cho màn sửa.
