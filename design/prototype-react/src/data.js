// Dữ liệu + rule nghiệp vụ theo doc/ba/srs/srs-tn02.md. Lưu localStorage.
export const CFG = { maxTotal: 40, warn: 0.8, over: 1, roundTo: 50000, minContrast: 3 };
// Ảnh ghép tên lúc chạy: bản HTML đơn (build_single.py) nhúng sẵn vào window.__ASSETS
export const asset = f => globalThis.__ASSETS?.[f] || `/assets/${f}`;
const A = n => asset(`cat-${n}.svg`);

export const GROUPS = [
  ['inc', 'Các khoản thu nhập'], ['live', 'Chi tiêu sinh hoạt'], ['adhoc', 'Chi phí phát sinh'],
  ['fixed', 'Chi phí cố định'], ['save', 'Đầu tư tiết kiệm'], ['debt', 'Quản lý nợ và cho vay'],
];
export const groupName = g => g === 'unc' ? 'Chưa phân loại' : GROUPS.find(x => x[0] === g)?.[1];

// BR-11: danh mục hệ thống, icon + màu lấy từ Figma PX 19 (frame 343:13435)
const SYS = {
  inc: [['Thu nhập', 'thu-nhap', '#389E0D'], ['Lương', 'luong', '#FA541C'], ['Thưởng', 'thuong', '#2F54EB']],
  live: [['Ăn uống', 'an-uong', '#1890FF'], ['Di chuyển', 'di-chuyen', '#FA8C16'], ['Đi chợ', 'di-cho', '#3F6600']],
  adhoc: [['Mua sắm', 'mua-sam', '#2F54EB'], ['Giải trí', 'giai-tri', '#F5222D'], ['Làm đẹp', 'lam-dep', '#722ED1'], ['Du lịch', 'du-lich', '#389E0D'],
    ['Thể thao', 'the-thao', '#1890FF'], ['Sức khoẻ', 'suc-khoe', '#13C2C2'], ['Học tập', 'hoc-tap', '#FA541C'], ['Từ thiện', 'tu-thien', '#EB2F96']],
  fixed: [['Sinh hoạt', 'sinh-hoat', '#722ED1'], ['Nhà cửa', 'nha-cua', '#2F54EB'], ['Người thân', 'con-cai', '#FA8C16']],
  save: [['TK mua xe', 'tk-mua-xe', '#13C2C2'], ['Tiết kiệm', 'tiet-kiem', '#FA541C'], ['Đầu tư', 'dau-tu', '#389E0D']],
  debt: [['Nợ visa', 'no-visa', '#EB2F96'], ['Cho vay', 'cho-vay', '#722ED1']],
};
export const ICONS = ['thu-nhap', 'luong', 'thuong', 'lai-nh', 'an-uong', 'di-chuyen', 'di-cho', 'con-cai', 'mua-sam', 'giai-tri', 'lam-dep', 'du-lich',
  'the-thao', 'suc-khoe', 'hoc-tap', 'tu-thien', 'sinh-hoat', 'nha-cua', 'tk-mua-xe', 'tiet-kiem', 'dau-tu', 'no-visa', 'cho-vay', 'thu-cung'].map(A);

// ===== Ngày tháng, tiền =====
const pad = n => String(n).padStart(2, '0');
export const dstr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const TODAY = new Date();
export const TODAY_S = dstr(TODAY);
export const NOW = TODAY_S.slice(0, 7);
export const addM = (m, n) => { const [y, mo] = m.split('-').map(Number); const d = new Date(y, mo - 1 + n, 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; };
export const dim = m => { const [y, mo] = m.split('-').map(Number); return new Date(y, mo, 0).getDate(); };
export const mLabel = m => `Tháng ${Number(m.slice(5))}/${m.slice(0, 4)}`;
export const vnd = n => `${Math.round(n).toLocaleString('vi-VN')}đ`;
export const dmy = s => s.split('-').reverse().join('/');
export const daysLeftMonth = () => dim(NOW) - TODAY.getDate();
export function weekRange() { // BR-40: tuần theo lịch, bắt đầu thứ Hai
  const d = new Date(TODAY); d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  const to = new Date(d); to.setDate(to.getDate() + 6);
  return [dstr(d), dstr(to)];
}
// BR-40: hạn mức tuần = hạn mức tháng / số tuần của tháng. ponytail: làm tròn nghìn [THIẾU trong SRS]
export const weekLimit = (amount, m) => Math.round(amount / (dim(m) / 7) / 1000) * 1000;

// ===== Màu (BR-38) =====
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const bgOf = h => `rgb(${rgb(h).map(v => Math.round(255 - (255 - v) * 0.1)).join(',')})`; // nền = màu icon 10%
const lum = c => { const l = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
export const contrast = h => { const a = lum(rgb(h)), b = lum(rgb(h).map(v => 255 - (255 - v) * 0.1)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
const hsl = (h, s, l) => { s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return '#' + [f(0), f(8), f(4)].map(x => pad(Math.round(x * 255).toString(16))).join(''); };
export function randColor() { let c; do c = hsl(Math.random() * 360, 60 + Math.random() * 25, 32 + Math.random() * 16); while (contrast(c) < CFG.minContrast); return c; }

// ===== Store =====
function seed(demo) {
  let seq = 0;
  const cats = [{ id: 'unc', group: 'unc', name: 'Chưa phân loại', icon: A('thu-nhap'), color: '#8C8C8C', system: true, sort: 0 }];
  for (const g in SYS) SYS[g].forEach(([name, ic, color], i) => cats.push({ id: 'c' + ++seq, group: g, name, icon: A(ic), color, system: true, sort: i }));
  const db = { cats, txns: [], budgets: [], income: demo ? 15000000 : 0, seq };
  if (!demo) return db;
  const P = addM(NOW, -1), D = TODAY.getDate();
  cats.push({ id: 'c' + ++db.seq, group: 'inc', name: 'Lãi NH', icon: A('lai-nh'), color: '#2F54EB', system: false, sort: 9 },
    { id: 'c' + ++db.seq, group: 'live', name: 'Con cái', icon: A('con-cai'), color: '#FA8C16', system: false, sort: 9 },
    { id: 'c' + ++db.seq, group: 'adhoc', name: 'Thú cưng', icon: A('thu-cung'), color: '#13C2C2', system: false, sort: 9 });
  const id = n => cats.find(c => c.name === n).id;
  const t = (n, note, amount, day, m = NOW) => db.txns.push({ id: 't' + ++db.seq, catId: id(n), note, amount, date: `${m}-${pad(Math.max(1, Math.min(day, m === NOW ? D : 28)))}` });
  [['Trà sữa', 50000, D], ['BBQ', 350000, D], ['Cafe + brunch', 350000, D - 1], ['Ăn lẩu', 450000, D - 2], ['Cafe + ăn trưa', 205000, D - 4],
    ['Mỳ hàn quốc', 240000, D - 6], ['Đi chợ tuần', 800000, D - 9], ['Ăn tối gia đình', 555000, D - 12]].forEach(([n, a, d]) => t('Ăn uống', n, a, d));
  t('Sinh hoạt', 'Tiền điện', 1500000, 2); t('Sinh hoạt', 'Tiền nước', 750000, 5);
  t('Giải trí', 'Concert', 2000000, 2); t('Giải trí', 'Game', 1750000, 4);
  t('Lương', 'Lương tháng', 15000000, 1); t('Ăn uống', 'Tháng trước', 4200000, 10, P);
  db.budgets.push({ catId: id('Ăn uống'), amount: 5000000, start: P, over: {} }, { catId: id('Sinh hoạt'), amount: 2500000, start: NOW, over: {} },
    { catId: id('Giải trí'), amount: 2500000, start: NOW, over: {} });
  return db;
}

const KEY = 'tn02-react-v1';
export const store = {
  db: JSON.parse(localStorage.getItem(KEY) || 'null') || seed(true),
  save() { localStorage.setItem(KEY, JSON.stringify(this.db)); },
  reset(demo) { this.db = seed(demo); this.save(); },
};

export const cat = id => store.db.cats.find(c => c.id === id);
export const isExp = c => c.group !== 'inc' && c.id !== 'unc'; // BR-11
export const catsIn = g => store.db.cats.filter(c => c.group === g).sort((a, b) => a.sort - b.sort);
export const userCount = () => store.db.cats.filter(c => !c.system).length;
export const userMax = () => CFG.maxTotal - store.db.cats.filter(c => c.system && c.id !== 'unc').length; // BR-12: 40 - 22 = 18
export const budgetOf = catId => store.db.budgets.find(b => b.catId === catId);
export const limitOf = (b, m) => b.over?.[m] ?? b.amount; // BR-42
export const spent = (catId, from, to) => store.db.txns.filter(t => t.catId === catId && t.date >= from && t.date <= to).reduce((s, t) => s + t.amount, 0);
export const spentM = (catId, m) => spent(catId, `${m}-01`, `${m}-31`);
export const status = p => p > CFG.over ? 'DA_VUOT' : p >= CFG.warn ? 'SAP_VUOT' : 'BINH_THUONG'; // BR-18
export const LABEL = { BINH_THUONG: 'TỐT', SAP_VUOT: 'SẮP VƯỢT', DA_VUOT: 'ĐÃ VƯỢT' };

// BR-20 [THIẾU công thức AI]. ponytail: tỉ lệ cố định trên thu nhập, làm tròn 50.000; thay bằng API Rolly AI khi có.
const AI_RATE = { 'Ăn uống': 0.2, 'Di chuyển': 0.08, 'Đi chợ': 0.1, 'Sinh hoạt': 0.12, 'Nhà cửa': 0.15, 'Mua sắm': 0.06, 'Giải trí': 0.05, 'Tiết kiệm': 0.1, 'Sức khoẻ': 0.04, 'Học tập': 0.05 };
export const aiSuggest = () => store.db.income > 0
  ? store.db.cats.filter(c => AI_RATE[c.name] && !budgetOf(c.id)).map(c => ({ c, amount: Math.ceil(store.db.income * AI_RATE[c.name] / CFG.roundTo) * CFG.roundTo })).sort((a, b) => b.amount - a.amount)
  : [];

// Tự kiểm
console.assert(Array.from({ length: 40 }).every(() => contrast(randColor()) >= CFG.minContrast), 'BR-38: màu ngẫu nhiên phải đạt tương phản');
console.assert(weekLimit(5000000, '2026-02') === 1250000, 'BR-40: tháng 28 ngày = 4 tuần → 1.250.000đ');
