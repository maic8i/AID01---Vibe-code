# TN03 Báo cáo tháng: đề xuất hướng làm và component list

Trang research: `component-gallery/index.html#/feature/tn03-bao-cao-thang`.

| Nhóm luồng | Flow (ảnh full-res) |
|---|---|
| UC1 Xem báo cáo tháng `#/group/monthly-report` | `origin-reports` (10 màn), `copilot-category-detail` (3) |
| UC2 Truy chi tiết danh mục `#/group/category-drilldown` | `copilot-category-detail` (3), `origin-category-detail` (2) |
| UC3 Chuyển kỳ `#/group/report-period` | `lloyds-date-range` (4) |

## 1. Nên làm theo hướng nào

**SCR-09 lấy màn Breakdown của Origin, cộng cột ngân sách của Copilot. SCR-10 là sheet. Chuyển tháng theo Lloyds.**

| Lý do | Nguồn |
|---|---|
| Đúng "câu trả lời trước": tổng ở giữa donut, danh sách danh mục giảm dần, mỗi dòng có tiền + "x% of expenses" | PRD 4.1, BR-24, SCR-09 #5–#6 · origin-reports:1 |
| Chi/Thu là tab ở đầu phần cơ cấu | US1.2 AC04, SCR-09 #4 · origin-reports:1 |
| Trạng thái ngân sách nằm ngay trong danh sách. Phải thêm nhãn chữ vì Copilot chỉ dùng màu | BR-27, NFR a11y · copilot-category-detail:1 |
| Chạm danh mục mở sheet. Header có tổng + "over" bằng chữ; phải thêm "{n} giao dịch" và chênh lệch | US2.1, SCR-10 #2–#3 · copilot-category-detail:2 · origin-category-detail:2 |
| Header dạng ‹ tháng ›, nút sau mờ ở tháng hiện tại. So sánh bằng mũi tên + chữ; phải thêm % | US3.1, BR-21, BR-23 · lloyds-date-range:1, :4 |

**Không lấy từ app mẫu**
- Báo cáo 6 tháng, Sankey, Transfers của Origin: ngoài phạm vi PRD 3.2. (origin-reports:4, :10)
- Biểu đồ nhiều tháng và Key metrics năm trong sheet danh mục. (copilot-category-detail:2)
- Donut hơn 10 lát không gom "Còn lại": trái BR-25. (origin-reports:7)
- Sheet chọn kiểu kỳ 7 ngày / 30 ngày / chu kỳ tuỳ chỉnh: TN03 chỉ dùng tháng lịch. (lloyds-date-range:2)

**Không app nào có, SRS bắt buộc, phải tự thiết kế**
- Thẻ tóm tắt thu / chi / còn lại kèm "▲/▼ {tiền} ({x}%) so với tháng {m}".
- MSG-20 "Tháng chưa kết thúc…", so cùng kỳ (BR-23).
- Biểu đồ cột chi theo ngày, đường trung bình, tooltip (US1.3, BR-26).
- Gom 5 lớn nhất + "Còn lại", chạm lát "Còn lại" để tô sáng (BR-25, UC-07 A7).
- Màn trống MSG-17/18/19, skeleton khi tải > 300 ms.
- Quay lại báo cáo sau khi sửa thì số liệu cập nhật (BR-28).

## 2. Đối chiếu SRS với app mẫu

Bảng đầy đủ ở trang tính năng, mục 1 (3 bảng UC1–UC3). Ký hiệu: — = thấy màn nhưng không có, ? = flow không chụp tới.

| Yêu cầu SRS | Origin | Copilot | Lloyds |
|---|---|---|---|
| Tóm tắt thu/chi/còn lại (BR-22) | — chỉ chi | — chi + tổng ngân sách | thu và chi, màn 4 |
| So tháng trước tiền + % (BR-23) | — | — | chỉ tiền, màn 1 |
| Segmented Chi/Thu | tab, màn 1 | — | |
| Danh sách tiền + % | màn 1 | — không % | "{n} transactions", màn 1 |
| 5 lớn nhất + Còn lại (BR-25) | — | ? | |
| Trạng thái ngân sách (BR-27) | tab riêng | thanh, màn 1 | |
| Chi theo ngày + TB (BR-26) | — | — | |
| Sheet chi tiết danh mục (SCR-10) | màn 2 (origin-category-detail) | màn 2 | |
| "{n} giao dịch" + so tháng trước (SCR-10 #2) | — | tổng + over | |
| Nút sau disabled ở tháng hiện tại | | | màn 1, 4 |
| Màn trống MSG-17/18/19 | ? | ? | ? |

## 3. Component dự định build

| Component | Dùng ở | States | Report |
|---|---|---|---|
| MonthSwitcher | SCR-09 #1 + nút Xuất | tháng hiện tại (sau disabled), tháng qua | (dùng lại TN01) |
| SummaryCard + chỉ số so sánh | SCR-09 #2–#3 | tăng, giảm (mũi tên + chữ), ẩn khi không có tháng trước, MSG-20 | `#/component/badge` |
| SegmentedControl | SCR-09 #4 | selected | `#/component/segmented-control`. Không dùng tabs như Origin: Carbon nói nội dung chỉ lọc hoặc đổi dạng trong cùng một màn thì dùng content switcher; tabs dành cho các panel khác nhau (`#/component/tabs`) |
| DonutChart | SCR-09 #5 | 5 lát + Còn lại, lát chọn, bản thay thế dạng danh sách | (không có trên component.gallery) |
| CategoryRow | SCR-09 #6 | thường, tô sáng, có ngân sách; "{n} giao dịch" dưới tên (Lloyds) | `#/component/list`, `#/component/progress-bar` |
| BarChart theo ngày | SCR-09 #7 | ngày chưa đến để trống, cột chọn + nhãn ngày/tiền, đường TB | `#/component/tooltip`: Polaris nói tooltip không chạy trên touch. Chạm để mở / chạm lại để đóng là toggletip (Carbon). Ngày + tiền nên nằm luôn trong accessibilityLabel của cột |
| Skeleton | trạng thái DANG_TAI | loading; `aria-busy` lên vùng đang tải | `#/component/skeleton`: không DS nào nêu ngưỡng 300 ms, đây là rule riêng của SRS |
| EmptyState | MSG-17/18/19 | có CTA, không CTA | `#/component/empty-state` |
| BottomSheet | SCR-10 | có / không ngân sách | `#/component/modal` |
| TransactionRow + DayHeader | SCR-10 #4 | dùng chung TN01 | |

Gợi ý (không phải từ nguồn): dùng lại các component của TN01/TN02, chỉ build mới SummaryCard, DonutChart, BarChart, CategoryRow, Skeleton.
