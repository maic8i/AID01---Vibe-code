# RESEARCH.md — Nguồn của bộ luật Rolly AI

> Nhật ký research. **Không đọc file này khi viết copy** — luật đã rút vào `VOICE.md` / `core/`.
> Chạy lại: skill `uxw-research`.

## Đã xem

| Nguồn | Vì sao chọn | Link | Ngày xem |
|---|---|---|---|
| Mailchimp Content Style Guide — Voice and Tone | Guide công khai lâu đời nhất về giọng sản phẩm có nhân vật (Freddie) | https://styleguide.mailchimp.com/voice-and-tone/ | 2026-12-16 |
| Atlassian Design System — Error messages | Giải phẫu thông báo lỗi chi tiết nhất trong các DS công khai | https://atlassian.design/foundations/content/designing-messages/error-messages | 2026-12-16 |
| Atlassian Design System — Voice and tone | Tách bạch "voice cố định / tone đổi theo tình huống" | https://atlassian.design/content/voice-and-tone-principles/ | 2026-12-16 |
| UX Writing Hub — Fintech UX writing | Đúng ngành: chữ về tiền | https://uxwritinghub.com/fintech-ux-writing-and-content-design/ | 2026-12-16 |
| Asper — No-judgment budgeting apps | Đúng bài toán Rolly: app tiền không phán xét | https://asper.app/no-judgment-budgeting-apps-stress-free-finance-guide/ | 2026-12-16 |

Không lấy được: Shopify Polaris content guidelines — URL cũ 301 sang trang API, chưa tìm được trang nội dung tương đương.

## Rút ra

| # | Luật | Từ nguồn nào | Đã đưa vào |
|---|---|---|---|
| R-01 | Dịch thuật ngữ tài chính sang lời người dùng tự nói. "Không đủ số dư" → "Tài khoản không đủ tiền cho khoản này". | UX Writing Hub, Fintech UX writing | `VOICE.md` V-05 |
| R-02 | Cảnh báo vượt ngân sách viết thành **lựa chọn**, không phải phán quyết. Kèm việc làm được, không chỉ nêu con số xấu. | Asper, no-judgment budgeting | `VOICE.md` V-06 |
| R-03 | Giọng cố định, **tông đổi theo tình huống** người dùng đang ở. Lỗi và thành công không cùng một tông. | Atlassian, voice & tone principles | Đã có sẵn: tách hai lớp giọng trong `PRODUCT.md` |
| R-04 | Thân lỗi phải nêu đủ: nguyên nhân, việc cần làm, hậu quả nếu không làm. Tối đa 1–2 câu. CTA 1–2 từ, động từ mệnh lệnh. | Atlassian, error messages | `core/RULES.md` E-02 + `core/PATTERNS.md` mục 1 |
| R-05 | Không biết nguyên nhân lỗi thì **không bịa**, chỉ nói đã xảy ra chuyện gì và đưa cách gỡ. | Atlassian, error messages | `core/RULES.md` E-02 |
| R-06 | Tránh "xin lỗi" trong lỗi thường — làm người dùng tưởng nghiêm trọng hơn thực tế. Chỉ xin lỗi khi hậu quả thật sự nặng. | Atlassian, error messages | `core/RULES.md` E-04 |
| R-07 | Không viết lời nhân vật ở chỗ nhân vật không nói. Mailchimp: Freddie không biết nói. | Mailchimp, voice & tone | `core/RULES.md` T-01, T-02 |
| R-08 | Rõ quan trọng hơn vui. Không chắc có đùa được không thì giữ mặt nghiêm. | Mailchimp, voice & tone | `PERSONAS.md`, lằn ranh đỏ P-02 / P-03 |

## Cố ý làm khác

| Thị trường làm | Rolly làm khác | Vì sao |
|---|---|---|
| Atlassian: dùng "we", tránh "you" để không đổ lỗi | Rolly xưng "Rolly", gọi người dùng "bạn" | Tiếng Việt không có "we" trung tính nghe tự nhiên trong app tiêu dùng. Tránh đổ lỗi bằng cách viết lại câu (E-03), không bằng đổi đại từ. |
| Atlassian: tiêu đề lỗi 3–4 từ | Rolly giữ 40 ký tự | Tiếng Việt nhiều từ đơn âm, đếm từ không phản ánh độ dài hiển thị. |
| Fintech chuẩn: giọng trấn an, chuyên nghiệp | Rolly có persona mắng và cà khịa | Là điểm khác biệt sản phẩm, người dùng **tự chọn**. Bù lại bằng lằn ranh đỏ `core/RULES.md` mục 6 + P-02, P-07, P-08. |
| "Shame backfires" — tránh mọi lời chê | Rolly cho phép chê ở lớp nhân vật | Người dùng chủ động bật. Lớp sản phẩm vẫn cấm chê tuyệt đối (V-03). Mỗi lần chê bắt buộc kèm hành động (T-03) và tối đa 2 lần liên tiếp (P-07). |

## Gợi ý (không phải từ nguồn)

- Nên đo tỉ lệ người dùng đổi persona trong 7 ngày đầu. Đổi nhiều nghĩa là giọng mặc định đang sai, không phải người dùng khó tính.
- Con số "68% bớt lo âu khi app không dùng thông báo gây xấu hổ" xuất hiện trong nguồn Asper nhưng **không truy được nghiên cứu gốc** — không dùng làm căn cứ.
