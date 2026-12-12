// 4 flow handoff (khớp 4 section trên page TN-02 của Figma) + các màn còn thiếu.
// Mỗi bước: label (màn/trạng thái), trigger (thao tác dẫn tới), figma (tên frame trên TN-02), tpl (template), jump (trạng thái prototype).
import { aiSuggest, store } from '../data.js';

const id = n => store.db.cats.find(c => c.name === n)?.id;
const demo = () => store.reset(true);
const empty = () => { store.reset(false); store.db.income = 15000000; store.save(); };
const full = () => { demo(); let i = 1; while (store.db.cats.filter(c => !c.system).length < 18) store.db.cats.push({ id: 'x' + i, group: 'adhoc', name: 'Mục thử ' + i++, icon: '/assets/cat-thu-cung.svg', color: '#13C2C2', system: false, sort: 50 + i }); store.save(); };
const noTx = () => { demo(); store.db.budgets.push({ catId: id('Di chuyển'), amount: 1000000, start: store.db.budgets[0].start, over: {} }); store.save(); };

export const FLOWS = [
  { id: 'f1', title: 'Flow 1 · UC-04 Quản lý danh mục', refs: 'SCR-05, SCR-06 · BR-11, 12, 13, 15, 38 · MSG-09, 10, 11', steps: [
    { label: 'Menu (TN01) · điểm vào', figma: 'Profile & Settings', tpl: null, fake: true, jump: { prep: demo, stack: [['menu']] } },
    { label: 'SCR-05 Quản lý danh mục', trigger: 'Chạm "Quản lý danh mục"', figma: 'Chỉnh sửa danh mục', tpl: null, jump: { prep: demo, stack: [['menu'], ['cats']] } },
    { label: 'SCR-06 Tạo mới · trống', trigger: 'Bấm "Tạo mới"', figma: 'Tạo danh mục', tpl: 'Form page', jump: { prep: demo, stack: [['menu'], ['cats'], ['editCat']] } },
    { label: 'Sheet Chọn nhóm (BR-11)', trigger: 'Chạm "Thuộc nhóm"', figma: 'Chọn nhóm', tpl: 'Action sheet', jump: { prep: demo, stack: [['menu'], ['cats'], ['editCat', { sheet: 'group' }]] } },
    { label: 'Sheet Chọn hành động', trigger: 'Chạm "Thay đổi"', figma: 'Chọn hành động', tpl: 'Action sheet', jump: { prep: demo, stack: [['menu'], ['cats'], ['editCat', { sheet: 'act' }]] } },
    { label: 'Sheet Chọn biểu tượng', trigger: '"Thay đổi biểu tượng"', figma: 'Chọn biểu tượng', tpl: 'Picker sheet · icon', jump: { prep: demo, stack: [['menu'], ['cats'], ['editCat', { sheet: 'icon' }]] } },
    { label: 'Sheet Thay đổi màu (BR-38)', trigger: '"Thay đổi màu"', figma: 'Thay đổi màu', tpl: null, jump: { prep: demo, stack: [['menu'], ['cats'], ['editCat', { sheet: 'color' }]] } },
    { label: 'MSG-09 Trùng tên', trigger: 'Nhập tên đã có, bấm "Tạo mới"', figma: null, tpl: 'Form page', hint: 'Đã điền sẵn "Ăn uống" + nhóm Chi tiêu sinh hoạt. Bấm "Tạo mới" để thấy MSG-09.', jump: { prep: demo, stack: [['menu'], ['cats'], ['editCat', { name: 'Ăn uống', group: 'live' }]] } },
    { label: 'SCR-06 Sửa · tự tạo (A1)', trigger: 'Chạm danh mục tự tạo', figma: 'Thông tin danh mục đã tạo', tpl: 'Form page', jump: { prep: demo, stack: [['menu'], ['cats'], ['editCat', () => ({ id: id('Con cái') })]] } },
    { label: 'MSG-11 Xoá danh mục (BR-15)', trigger: 'Bấm "Xoá" (A4)', figma: 'Xóa danh mục', tpl: null, jump: { prep: demo, stack: [['menu'], ['cats'], ['editCat', () => ({ id: id('Con cái'), del: true })]] } },
    { label: 'SCR-06 Chỉ xem (BR-13)', trigger: 'Chạm danh mục hệ thống (A2)', figma: 'Thông tin danh mục mặc định', tpl: 'Form page', jump: { prep: demo, stack: [['menu'], ['cats'], ['editCat', () => ({ id: id('Ăn uống') })]] } },
    { label: 'MSG-10 Đủ 18 danh mục', trigger: 'Đã tạo đủ (BR-12)', figma: null, tpl: null, jump: { prep: full, stack: [['menu'], ['cats']] } },
  ] },
  { id: 'f2', title: 'Flow 2 · UC-05 Đặt ngân sách', refs: 'SCR-07, SCR-08 · BR-17, 18, 20, 41, 42 · MSG-13, 28', steps: [
    { label: 'SCR-07 trống · MSG-13', figma: 'Ngân sách - Empty', tpl: 'Content page', jump: { prep: empty, stack: [['budget']] } },
    { label: 'SCR-08 Tạo · chưa nhập', trigger: 'Chạm danh mục ở lưới', figma: 'Default chưa nhập', tpl: 'Form page', jump: { prep: empty, stack: [['budget'], ['setBudget', () => ({ catId: id('Ăn uống') })]] } },
    { label: 'Sheet Chọn danh mục', trigger: 'Chạm "Danh mục"', figma: 'Chọn danh mục khác', tpl: 'Picker sheet · single', jump: { prep: demo, stack: [['budget'], ['setBudget', { sheet: 'pick' }]] } },
    { label: 'MSG-28 Tạo ngân sách (BR-20)', trigger: '"Tạo ngay" trên gợi ý AI (A6)', figma: 'Ngân sách - Empty (sheet)', tpl: null, jump: { prep: empty, stack: [['budget', { ai: true }]] } },
    { label: 'SCR-08 Điền sẵn từ AI', trigger: '"Chỉnh sửa" ở MSG-28', figma: null, tpl: 'Form page', jump: { prep: empty, stack: [['budget'], ['setBudget', () => { const s = aiSuggest()[0]; return { catId: s.c.id, amount: s.amount }; }]] } },
    { label: 'SCR-07 có ngân sách (BR-18)', trigger: 'Bấm "Tạo mới" (BR-17)', figma: 'Danh sách Ngân sách', tpl: 'Content page', jump: { prep: demo, stack: [['budget']] } },
    { label: 'Sheet Chọn hành động', trigger: 'Nút "…" trên thẻ', figma: 'Chọn hành động', tpl: 'Action sheet', note: '"Xoá" → xoá ngay, không xác nhận (BR-41)', jump: { prep: demo, stack: [['budget', () => ({ more: id('Giải trí') })]] } },
    { label: 'SCR-08 Sửa (BR-42)', trigger: '"Chỉnh sửa" (A1)', figma: 'Chỉnh sửa ngân sách', tpl: 'Form page', jump: { prep: demo, stack: [['budget'], ['setBudget', () => ({ catId: id('Ăn uống'), edit: true })]] } },
    { label: 'SCR-07 tháng trước · chỉ xem (A4)', trigger: 'Bấm "‹" chọn tháng', figma: null, tpl: 'Content page', jump: { prep: demo, month: -1, stack: [['budget']] } },
  ] },
  { id: 'f3', title: 'Flow 3 · UC-06 Xem chi tiết ngân sách', refs: 'SCR-12 · BR-18, 40', steps: [
    { label: 'SCR-12 · Tháng', trigger: 'Từ SCR-07: chạm thẻ', figma: 'Xem theo tháng', tpl: 'Content page', jump: { prep: demo, stack: [['budget'], ['detail', () => ({ catId: id('Ăn uống') })]] } },
    { label: 'SCR-12 · Tuần này', trigger: 'Chọn "Tuần này"', figma: 'Xem theo tuần', tpl: 'Content page', jump: { prep: demo, stack: [['budget'], ['detail', () => ({ catId: id('Ăn uống'), mode: 'week' })]] } },
    { label: 'SCR-12 · trống', trigger: 'Chưa có giao dịch', figma: 'Empty', tpl: 'Content page', jump: { prep: noTx, stack: [['budget'], ['detail', () => ({ catId: id('Di chuyển') })]] } },
  ] },
  { id: 'f4', title: 'Flow 4 · Điểm vào từ SCR-04 (TN01)', refs: '"Tạo mới" ở sheet chọn danh mục → SCR-06, xong quay lại SCR-04', steps: [
    { label: 'SCR-04 Thêm giao dịch (TN01)', figma: 'Tiết kiệm', tpl: null, fake: true, jump: { prep: demo, stack: [['menu'], ['addTxn']] } },
    { label: 'Sheet Chọn danh mục', trigger: 'Chạm "Danh mục"', figma: 'Chỉnh sửa nhanh danh mục - chọn 1', tpl: 'Picker sheet · single', jump: { prep: demo, stack: [['menu'], ['addTxn', { sheet: 'pick' }]] } },
    { label: 'SCR-06 Tạo mới (từ SCR-04)', trigger: 'Bấm "Tạo mới" trong sheet', figma: 'Tạo danh mục', tpl: 'Form page', note: 'Lưu xong quay về SCR-04', jump: { prep: demo, stack: [['menu'], ['addTxn'], ['editCat']] } },
  ] },
];

// Màn / trạng thái còn thiếu. figma: có trên TN-02 chưa · code: prototype có chưa · src: nguồn yêu cầu.
export const MISSING = [
  { what: 'MSG-09 Trùng tên danh mục', figma: false, code: true, src: 'SRS §9 MSG-09, SCR-06 #2', todo: 'Design: thêm màn SCR-06 trạng thái lỗi (Field status=error).' },
  { what: 'MSG-10 Đủ 18 danh mục', figma: false, code: true, src: 'SRS §9 MSG-10, BR-12', todo: 'Design: thêm SCR-05 với nút "Tạo mới" disabled + dòng lỗi.' },
  { what: 'SCR-05 đang kéo thả / di chuyển bằng phím', figma: false, code: true, src: 'SRS SCR-05 #3, §10 Accessibility', todo: 'Design: trạng thái ô đang kéo, thao tác thay thế "Di chuyển lên, xuống".' },
  { what: 'SCR-07 tháng trước (chỉ xem) và tháng trước start_month', figma: false, code: true, src: 'UC-05 A4, BR-17', todo: 'BA: thêm state vào SRS. Design: thẻ chỉ xem, ẩn "…" và "Tạo mới".' },
  { what: 'SCR-08 điền sẵn từ MSG-28', figma: false, code: true, src: 'SRS SCR-08 #5', todo: 'Design: thêm màn Form page có danh mục + số gợi ý.' },
  { what: 'Toast sau Tạo / Lưu / Xoá', figma: false, code: true, src: '[THIẾU] SRS không có MSG', todo: 'BA: chốt có báo hay không, câu chữ. Design: thêm component Toast vào DS.' },
  { what: 'Màn / thông báo mất mạng', figma: false, code: false, src: 'SRS §10 Mạng [THIẾU]', todo: 'BA chốt nội dung, Design dựng 1 Empty state hoặc Banner.' },
  { what: 'Câu Rolly ở SCR-12 theo trạng thái', figma: false, code: 'tạm', src: 'SRS SCR-12 #3 [THIẾU]', todo: 'PO/BA: bộ câu cho 3 trạng thái, giữ "không phán xét" (PRD §4.4).' },
  { what: 'Đích của nút Lịch sử, Trợ giúp (SCR-07), Chọn khoảng thời gian (SCR-12)', figma: false, code: false, src: 'Icon có trong Figma, SRS không mô tả', todo: 'PO: giữ hay bỏ các nút này trong MVP.' },
  { what: '"Ghi chép ngay!" ở SCR-12 trống', figma: 'TN01', code: false, src: 'SRS SCR-12 #7', todo: 'Nối sang TN01 khi có.' },
  { what: 'Template Confirm sheet (MSG-28), sheet Thay đổi màu, SCR-05, MSG-11', figma: 'chưa template', code: true, src: 'design/de-xuat-template.md', todo: 'Design: 8 màn trên TN-02 còn ghép tay.' },
  { what: 'Prototype nối màn trong Figma', figma: false, code: true, src: '—', todo: 'Dùng prototype code ở trang này; Figma chưa nối interaction.' },
  { what: 'Nav - Bottom TabBar bằng code', figma: true, code: false, src: 'DS Components', todo: 'Dev: viết khi ghép vào app thật (TN01 có tab bar).' },
];
