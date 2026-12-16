# RESEARCH.md — Nguồn của bộ luật Bảo An

> Nhật ký research. **Không đọc file này khi viết copy**.
> Chạy lại: skill `uxw-research`.

## Đã xem

| Nguồn | Vì sao chọn | Link | Ngày xem |
|---|---|---|---|
| NAIC / VisibleThread — readability of insurance communications | Số liệu về độ khó đọc của chữ ngành bảo hiểm | https://content.naic.org/sites/default/files/NAIC.VT_Intro.pdf | 2026-12-16 |
| Intechnic — UX writing for digital patient centricity | Đúng bối cảnh: người dùng đang ốm, đang lo | https://www.intechnic.com/blog/ux-writing-for-digital-patient-centricity/ | 2026-12-16 |
| Inclusive Web — accessible UX microcopy | Người dùng lớn tuổi, trình độ đọc khác nhau | https://www.inclusiveweb.co/accessibility-resources/writing-accessible-content-ux-microcopy-that-works-for-all | 2026-12-16 |
| Atlassian Design System — Error messages | Giải phẫu thông báo lỗi | https://atlassian.design/foundations/content/designing-messages/error-messages | 2026-12-16 |

Không lấy được: bộ từ ngữ chuẩn cho **tên trạng thái hồ sơ** (Submitted / In review / Denied / Paid) — không nguồn nào công khai. 5 tên trạng thái trong `GLOSSARY.md` là tự đặt, đánh dấu cần nghiệp vụ duyệt.

## Rút ra

| # | Luật | Từ nguồn nào | Đã đưa vào |
|---|---|---|---|
| R-01 | Bỏ cụm hành chính rỗng nghĩa: "Vui lòng", "Quý khách lưu ý", "Trong trường hợp", "Theo quy định hiện hành". | Inclusive Web; NAIC (56,6% doanh nghiệp bảo hiểm dùng giọng hàn lâm, lạm dụng thể bị động) | `VOICE.md` mục Từ cấm |
| R-02 | Thể chủ động cho mọi câu nói về việc người dùng phải làm. "Chụp lại hoá đơn", không "Hoá đơn cần được chụp lại". | NAIC; Inclusive Web | `VOICE.md` V-07 |
| R-03 | Thuật ngữ chuyên ngành giải thích **ngay tại chỗ**, không bắt người dùng rời màn đi tra. | Intechnic | `VOICE.md` V-02 |
| R-04 | Microcopy trong ngành y tế là vấn đề **an toàn**, không phải trau chuốt. Sai một chữ về điều kiện chi trả là người dùng quyết định sai. | Intechnic | `VOICE.md` V-03 + `LEGAL.md` |
| R-05 | Tông phải khớp trạng thái cảm xúc. Giọng vui ở màn thất bại là tai hoạ. | Intechnic; Atlassian voice & tone | `VOICE.md` V-04 |
| R-06 | Thân lỗi nêu đủ nguyên nhân + việc cần làm; không bịa nguyên nhân khi không biết. | Atlassian, error messages | `core/RULES.md` E-02, E-05 |
| R-07 | Người dùng lớn tuổi thường để cỡ chữ hệ thống lớn → title ngắn hơn mặc định. | Inclusive Web | `PRODUCT.md`, title 35 ký tự |

## Cố ý làm khác

| Thị trường làm | Bảo An làm khác | Vì sao |
|---|---|---|
| Nhiều app bảo hiểm Việt xưng "Quý khách" | Xưng "bạn" | "Quý khách" tạo khoảng cách đúng lúc người dùng cần thấy được giúp. Trang trọng đến từ việc nói chính xác, không từ đại từ. |
| Atlassian: tránh "sorry", tránh "you" | Bảo An vẫn dùng "bạn", vẫn không xin lỗi | Giữ phần không xin lỗi. Bỏ phần tránh "you": tiếng Việt không có "we" trung tính tự nhiên. |
| Ngành hay dùng "Từ chối" cho hồ sơ không được trả | Dùng "Không được chi trả" | "Từ chối" nghe như đánh giá con người. "Không được chi trả" nói đúng việc đã xảy ra. |

## Gợi ý (không phải từ nguồn)

- Nên đo tỉ lệ hồ sơ rơi vào **Cần bổ sung** theo từng loại giấy tờ. Loại nào hay thiếu thì sửa chữ ở màn nộp, không sửa ở màn nhắc.
- 5 tên trạng thái nên test đọc hiểu với người trên 50 tuổi trước khi chốt.
