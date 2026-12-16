// Bản tham khảo Mobbin + component-gallery. Luồng, rule, MSG theo doc/ba/srs/srs-tn02.md (dùng chung ../data.js với bản Figma).
// Nguồn UI từng màn: README-mobbin.md
import React, { useEffect, useReducer, useState } from 'react';
import { App as AntApp, Button, Drawer, Input, Modal, Segmented, Switch } from 'antd';
import {
  CFG, GROUPS, ICONS, LABEL, NOW, TODAY_S, addM, aiSuggest, bgOf, budgetOf, cat, catsIn, contrast, daysLeftMonth, dim, dmy,
  isExp, limitOf, mLabel, randColor, spent, spentM, status, store, userCount, userMax, vnd, weekLimit, weekRange,
} from '../data.js';

const PALETTE = ['#1890FF', '#2F54EB', '#722ED1', '#EB2F96', '#F5222D', '#FA541C', '#FA8C16', '#D48806', '#389E0D', '#08979C', '#3F6600', '#595959', '#9E1068', '#0050B3']
  .filter(c => contrast(c) >= CFG.minContrast).slice(0, 12);
const STROKE = { BINH_THUONG: '#4f6ef7', SAP_VUOT: '#d46b08', DA_VUOT: '#d4380d' };
const TXT = { BINH_THUONG: 'Tốt', SAP_VUOT: 'Sắp vượt', DA_VUOT: 'Đã vượt' }; // BR-18
const phone = () => document.querySelector('.phone');

// ===== Dùng chung =====
const SB = () => <div className="sb"><span>9:41</span><span aria-hidden>▮▮▮ ◠ ▭</span></div>;
const Nav = ({ title, onBack, right, backLabel = '←' }) => (
  <div className="nav"><button className="ic" onClick={onBack} disabled={!onBack} aria-label="Quay lại">{onBack ? backLabel : ''}</button><h1>{title}</h1><span style={{ textAlign: 'right' }}>{right}</span></div>
);
const CatIcon = ({ c, size = 44 }) => <span className="cic" style={{ width: size, height: size, background: bgOf(c.color) }}><i style={{ '--m': `url(${c.icon})`, background: c.color }} /></span>;
// Vòng tiến độ quanh icon (Rocket Money add-budget:6, Copilot monthly-spending:1). Vượt: vòng đầy + chấm "!" (Rocket Money add-budget:1)
const Ring = ({ c, p, st, size = 52 }) => {
  const r = size / 2 - 3, L = 2 * Math.PI * r;
  return <span className="ring" style={{ width: size, height: size }} role="img" aria-label={`${c.name}: đã dùng ${Math.round(p * 100)}%, ${TXT[st]}`}>
    <svg width={size} height={size}><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#ececec" strokeWidth="4" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={STROKE[st]} strokeWidth="4" strokeLinecap="round" strokeDasharray={`${Math.min(1, p) * L} ${L}`} /></svg>
    <span style={{ position: 'absolute', inset: 7 }}><CatIcon c={c} size={size - 14} /></span>
    {st !== 'BINH_THUONG' && <span className={`dot ${st === 'DA_VUOT' ? 'over' : ''}`} aria-hidden>!</span>}
  </span>;
};
const Sheet = ({ open, onClose, title, children }) => (
  <Drawer open={open} onClose={onClose} placement="bottom" closable={false} size="auto" getContainer={phone} rootStyle={{ position: 'absolute' }}
    styles={{ wrapper: { borderRadius: '28px 28px 0 0', overflow: 'hidden', maxHeight: '88%' }, header: { display: 'none' }, body: { padding: '20px 16px 40px' } }}>
    <div className="grab" /><div className="sheet-h"><b>{title}</b><Button type="text" shape="circle" onClick={onClose} aria-label="Đóng">✕</Button></div>{children}
  </Drawer>
);
// Popup iOS-style, nút huỷ rõ nghĩa (report modal)
const Confirm = ({ open, title, children, onCancel, actions }) => (
  <Modal open={open} centered closable={false} width={320} footer={null} getContainer={phone} onCancel={onCancel}
    styles={{ container: { borderRadius: 24, padding: 22 }, mask: { position: 'absolute' }, wrapper: { position: 'absolute' } }}>
    <b style={{ fontSize: 17, display: 'block', marginBottom: 8 }}>{title}</b><div style={{ fontSize: 15, lineHeight: '22px', color: '#374151' }}>{children}</div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 18 }}>{actions}</div>
  </Modal>
);

// Sheet chọn danh mục (SCR-08 #1): có tìm kiếm, đã có ngân sách thì disabled kèm lý do (report toggle: disabled phải nói lý do)
function CatPicker({ open, onClose, onPick, selected }) {
  const [q, setQ] = useState('');
  const list = store.db.cats.filter(c => isExp(c) && c.name.toLowerCase().includes(q.toLowerCase()));
  return <Sheet open={open} onClose={onClose} title="Chọn danh mục">
    <Input allowClear placeholder="Tìm danh mục" value={q} onChange={e => setQ(e.target.value)} style={{ borderRadius: 14, background: '#f4f4f5', border: 0 }} />
    <div className="grid" style={{ padding: '12px 0 0' }}>{list.map(c => { const d = !!budgetOf(c.id);
      return <button key={c.id} className="tile" aria-disabled={d} aria-pressed={selected === c.id} onClick={() => !d && onPick(c)}>
        <CatIcon c={c} /><span>{c.name}</span>{d && <span className="muted" style={{ fontSize: 11 }}>Đã có ngân sách</span>}</button>; })}</div>
    {!list.length && <p className="muted" style={{ textAlign: 'center' }}>Không có danh mục khớp "{q}"</p>}
  </Sheet>;
}

// ===== SCR-07 Ngân sách =====
function Budget({ nav, month, setMonth, toast }) {
  const [more, setMore] = useState(null);
  const [ai, setAi] = useState(null);
  const [, force] = useReducer(x => x + 1, 0);
  const m = month, ro = m !== NOW;
  const rows = store.db.budgets.filter(b => b.start <= m).map(b => { const s = spentM(b.catId, m), l = limitOf(b, m); return { b, c: cat(b.catId), s, l, p: s / l, st: status(s / l) }; }).sort((a, b) => b.p - a.p);
  const canAdd = !ro && store.db.cats.filter(isExp).some(c => !budgetOf(c.id)); // SCR-07 #3
  const sug = ro ? [] : aiSuggest();
  const empty = !store.db.budgets.length;
  const totS = rows.reduce((a, r) => a + r.s, 0), totL = rows.reduce((a, r) => a + r.l, 0);
  const warn = rows.filter(r => r.st !== 'BINH_THUONG').length;

  return <div className="scroll">
    <SB /><Nav title="Ngân sách" right={<Button type="text" onClick={() => nav('cats')} aria-label="Quản lý danh mục">☰</Button>} />
    {/* SCR-07 #1: chọn tháng (Rocket Money add-budget:3 "This Month < >") */}
    <div className="month">
      <div style={{ flex: 1 }}><b>{mLabel(m)}</b><div className="muted">{ro ? 'Tháng đã qua · chỉ xem' : `Còn ${daysLeftMonth()} ngày`}</div></div>
      <button className="nb" onClick={() => setMonth(addM(m, -1))} aria-label="Tháng trước">‹</button>
      <button className="nb" disabled={!ro} onClick={() => setMonth(addM(m, 1))} aria-label="Tháng sau">›</button>
    </div>

    {empty && !ro ? <>
      {/* SCR-07 #4 MSG-13 (report empty-state: 1 CTA) */}
      <div className="card" style={{ marginTop: 16 }}>
        <div className="empty"><img src="/assets/robot-full.png" alt="" /><p>Đặt Ngân sách giúp tiết kiệm nhiều hơn. Không lo chi vượt, nhắc nhở kịp lúc</p></div>
        <div style={{ padding: '16px 18px 20px' }}><Button type="primary" shape="round" size="large" block onClick={() => nav('setBudget', {})}>Đặt ngân sách đầu tiên</Button></div>
      </div>
    </> : rows.length > 0 && (
      // Tổng quan (Copilot monthly-spending:1 "$577 left out of $2,927 budgeted") — Gợi ý (không phải từ nguồn): chỉ là tổng hiển thị, không phải ngân sách tổng (PRD 3.2 loại ngân sách tổng)
      <div className="card" style={{ marginTop: 12, padding: '16px 18px' }}>
        <div className="muted">Đã chi trên các danh mục có ngân sách</div>
        <div style={{ font: '700 26px/34px Inter', marginTop: 2 }}>{vnd(totS)} <span className="muted" style={{ fontSize: 15, fontWeight: 500 }}>/ {vnd(totL)}</span></div>
        <div style={{ fontSize: 14, marginTop: 4, color: warn ? '#ad2102' : '#237804' }}>{warn ? `${warn} danh mục cần chú ý` : 'Mọi danh mục đang trong hạn mức'}</div>
      </div>
    )}

    {(rows.length > 0 || ro) && <>
      <div className="sec-h"><span>Ngân sách theo danh mục</span>{!ro && <button className="lnk" disabled={!canAdd} onClick={() => nav('setBudget', {})} title={canAdd ? '' : 'Mọi danh mục chi đã có ngân sách'}>Tạo mới</button>}</div>
      {/* SCR-07 #2 (Rocket Money add-budget:6): "$559 left to spend" / "$104 over" bằng chữ */}
      <div className="card">
        {rows.map(({ b, c, s, l, p, st }) => <div key={c.id} style={{ display: 'flex', alignItems: 'center' }}>
          <button className="row" onClick={() => nav('detail', { catId: c.id })} style={{ flex: 1, borderTop: 0 }}>
            <Ring c={c} p={p} st={st} />
            <span style={{ flex: 1, minWidth: 0 }}><span className="t" style={{ display: 'block' }}>{c.name}</span>
              <span className="s" style={{ display: 'block', color: st === 'DA_VUOT' ? '#ad2102' : undefined }}>{s > l ? `Vượt: ${vnd(s - l)}` : `Còn lại: ${vnd(l - s)}`}</span>
              <span className="muted">Hạn mức: {vnd(l)}</span></span>
            <span className={`badge ${st}`}>{TXT[st]}</span>
          </button>
          {!ro && <Button type="text" shape="circle" onClick={() => setMore(c)} aria-label={`Thao tác cho ${c.name}`} style={{ marginRight: 8 }}>⋯</Button>}
        </div>)}
        {store.db.budgets.filter(b => b.start > m).map(b => { const c = cat(b.catId); return <div className="row" key={c.id} style={{ cursor: 'default' }}><CatIcon c={c} /><span><span className="t" style={{ display: 'block' }}>{c.name}</span><span className="s">Chưa đặt ngân sách trong tháng này</span></span></div>; })}
        {ro && !rows.length && <div className="row muted" style={{ cursor: 'default' }}>Không có ngân sách trong tháng này.</div>}
      </div>
    </>}

    {/* SCR-07 #5 gợi ý Rolly AI (BR-20) */}
    {sug.length > 0 && <>
      <div className="sec-h"><span>Rolly AI gợi ý theo thu nhập</span><span className="muted" style={{ textTransform: 'none', letterSpacing: 0 }}>{vnd(store.db.income)}/tháng</span></div>
      <div className="hs">{sug.map(s => <div className="ai" key={s.c.id}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}><CatIcon c={s.c} size={36} /><span className="n">{s.c.name}</span></div>
        <span className="a">{vnd(s.amount)}</span>
        <Button shape="round" onClick={() => setAi(s)}>Tạo ngay</Button></div>)}</div>
    </>}
    {empty && !ro && <>
      <div className="sec-h"><span>Tạo ngân sách theo danh mục</span></div>
      <div className="card"><div className="grid">{store.db.cats.filter(isExp).map(c => <button key={c.id} className="tile" onClick={() => nav('setBudget', { catId: c.id })}><CatIcon c={c} /><span>{c.name}</span></button>)}</div></div>
    </>}

    {/* SCR-07 #2: sheet Chọn hành động; BR-41 xoá không xác nhận */}
    <Sheet open={!!more} onClose={() => setMore(null)} title={more ? `Ngân sách ${more.name}` : ''}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Button size="large" shape="round" block onClick={() => { const c = more; setMore(null); nav('setBudget', { catId: c.id, edit: true }); }}>Chỉnh sửa</Button>
        <Button size="large" shape="round" block danger onClick={() => { const c = more; store.db.budgets = store.db.budgets.filter(b => b.catId !== c.id); store.save(); setMore(null); toast(`Đã xoá ngân sách ${c.name}`); force(); }}>Xoá ngân sách</Button>
      </div>
    </Sheet>
    {/* MSG-28 */}
    <Confirm open={!!ai} title="Tạo ngân sách" onCancel={() => setAi(null)} actions={ai && <>
      <Button type="primary" shape="round" size="large" block onClick={() => { store.db.budgets.push({ catId: ai.c.id, amount: ai.amount, start: NOW, over: {} }); store.save(); toast(`Đã tạo ngân sách ${ai.c.name}`); setAi(null); }}>Đồng ý</Button>
      <Button shape="round" size="large" block onClick={() => { const s = ai; setAi(null); nav('setBudget', { catId: s.c.id, amount: s.amount }); }}>Chỉnh sửa</Button></>}>
      {ai && <>Ngân sách <b>{ai.c.name} {vnd(ai.amount)}</b> mỗi tháng đã sẵn sàng. Áp dụng hằng tháng cho tới khi bạn thay đổi.</>}
    </Confirm>
  </div>;
}

// ===== SCR-08 Đặt / sửa ngân sách (Rocket Money add-budget:3: tên danh mục trên, số lớn giữa, nút đen dưới) =====
function SetBudget({ params, back, nav, toast }) {
  const b = params.edit ? budgetOf(params.catId) : null;
  const [catId, setCatId] = useState(params.catId || null);
  const [amount, setAmount] = useState(b ? limitOf(b, NOW) : params.amount || 0);
  const [repeat, setRepeat] = useState(true);
  const [pick, setPick] = useState(!params.catId);
  const c = catId && cat(catId);
  const prev = c ? spentM(c.id, addM(NOW, -1)) : 0;
  const key = k => setAmount(a => k === 'bs' ? Math.floor(a / 10) : Math.min(999999999999, a * 10 + k));
  const save = () => {
    if (b) { if (repeat) { b.amount = amount; delete b.over[NOW]; } else b.over[NOW] = amount; } // BR-42
    else store.db.budgets.push({ catId, amount, start: NOW, over: {} }); // BR-17
    store.save(); toast(b ? `Đã lưu ngân sách ${c.name}` : `Đã tạo ngân sách ${c.name}`); back(); // toast sau lưu (Rocket Money add-budget:5)
  };
  return <div className="scroll white" style={{ display: 'flex', flexDirection: 'column' }}>
    <SB /><Nav title={b ? 'Sửa ngân sách' : 'Tạo ngân sách'} onBack={back} backLabel="✕" />
    <button onClick={() => !b && setPick(true)} disabled={!!b} aria-label="Chọn danh mục"
      style={{ margin: '20px auto 0', display: 'flex', gap: 10, alignItems: 'center', border: '1px solid #e5e7eb', borderRadius: 99, padding: '6px 16px 6px 6px', background: '#fff', cursor: b ? 'default' : 'pointer', font: '600 17px Inter' }}>
      {c ? <CatIcon c={c} size={36} /> : <span className="cic" style={{ width: 36, height: 36, background: '#f4f4f5' }}>?</span>}{c ? c.name : 'Chọn danh mục'}{!b && <span aria-hidden>▾</span>}
    </button>
    <div className="big" style={{ marginTop: 20 }}>
      <div className="muted" style={{ marginBottom: 6 }}>Ngân sách chi tiêu trong tháng</div>
      <span className={`v ${amount ? '' : 'ph'}`} aria-live="polite">{amount ? amount.toLocaleString('vi-VN') : '0'} ₫</span>
    </div>
    {/* Gợi ý (không phải từ nguồn): chip mức tháng trước chạm để điền, theo hướng Rocket Money add-budget:2 "Average". SRS hiện chỉ có gợi ý AI (BR-20). */}
    <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 12, minHeight: 36 }}>
      {c && prev > 0 && !b && <button className="chip" onClick={() => setAmount(Math.ceil(prev / CFG.roundTo) * CFG.roundTo)}>Tháng trước chi {vnd(prev)}</button>}
      {amount > 0 && <button className="chip" onClick={() => setAmount(0)}>Xoá số</button>}
    </div>
    <div style={{ padding: '10px 20px 0', fontSize: 14 }}>
      {b ? <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>Lặp lại hàng tháng cho tới khi thay đổi<Switch checked={repeat} onChange={setRepeat} /></label>
        : <div className="muted" style={{ textAlign: 'center' }}>Áp dụng hằng tháng cho tới khi bạn thay đổi</div>}
      {b && !repeat && <div className="muted" style={{ marginTop: 4 }}>Mức mới chỉ cho {mLabel(NOW)}, tháng sau quay về {vnd(b.amount)}.</div>}
    </div>
    <div style={{ flex: 1 }} />
    <div className="keypad">{[1, 2, 3, 4, 5, 6, 7, 8, 9, '000', 0, 'bs'].map(k =>
      <button key={k} aria-label={k === 'bs' ? 'Xoá một số' : String(k)} onClick={() => k === '000' ? setAmount(a => Math.min(999999999999, a * 1000)) : key(k)}>{k === 'bs' ? '⌫' : k}</button>)}</div>
    <div style={{ padding: '12px 16px 0' }}><Button type="primary" shape="round" size="large" block disabled={!(catId && amount > 0)} onClick={save}>{b ? 'Lưu' : 'Tạo mới'}</Button></div>
    <CatPicker open={pick} selected={catId} onClose={() => { setPick(false); if (!catId) back(); }} onPick={x => { setCatId(x.id); setPick(false); }} />
  </div>;
}

// ===== SCR-12 Chi tiết ngân sách (Copilot category-detail:2: SPENT số lớn, "$X over", cột + đường hạn mức, giao dịch theo ngày) =====
function Detail({ params, back, month, nav }) {
  const c = cat(params.catId), b = budgetOf(params.catId);
  const [mode, setMode] = useState('month');
  if (!c || !b) return null;
  const wk = mode === 'week', [ws, we] = weekRange(), m = month;
  const from = wk ? ws : `${m}-01`, to = wk ? we : `${m}-${String(dim(m)).padStart(2, '0')}`;
  const n = wk ? 7 : dim(m), limit = wk ? weekLimit(limitOf(b, NOW), NOW) : limitOf(b, m); // BR-40
  const s = spent(c.id, from, to), p = s / limit, st = status(p);
  const left = wk ? Math.max(0, Math.round((new Date(we) - new Date(TODAY_S)) / 864e5)) : m === NOW ? daysLeftMonth() : 0;
  const days = Array.from({ length: n }, (_, i) => { const d = new Date(from); d.setDate(d.getDate() + i); return d.toISOString().slice(0, 10); });
  const per = days.map(d => spent(c.id, d, d)), avg = Math.round(limit / n / 1000) * 1000, max = Math.max(avg * 2, ...per, 1);
  const tx = store.db.txns.filter(t => t.catId === c.id && t.date >= from && t.date <= to).sort((a, b) => b.date.localeCompare(a.date));
  // [THIẾU: bộ câu Rolly theo trạng thái] — câu tạm, giữ "không phán xét" (PRD §4.4)
  const msg = { BINH_THUONG: 'Bạn đang chi trong hạn mức. Giữ nhịp này nhé!', SAP_VUOT: `Đã dùng ${Math.round(p * 100)}%, còn ${vnd(limit - s)} cho ${left} ngày.`, DA_VUOT: `Đã vượt ${vnd(s - limit)}. Còn ${left} ngày, mình giữ nhẹ lại nhé?` }[st];
  return <div className="scroll">
    <SB /><Nav title={c.name} onBack={back} right={<span className={`badge ${st}`} style={{ marginRight: 12 }}>{TXT[st]}</span>} />
    <div style={{ padding: '12px 16px 0' }}><Segmented block value={mode} onChange={setMode} options={[{ label: 'Tuần này', value: 'week' }, { label: `Tháng ${Number(m.slice(5))}`, value: 'month' }]} /></div>
    <div className="hero" style={{ marginTop: 16 }}>
      <CatIcon c={c} size={52} />
      <div className="cap" style={{ marginTop: 8 }}>Đã chi</div>
      <div className="spent">{vnd(s)}</div>
      <div className="sub" style={{ color: s > limit ? '#ad2102' : undefined }}>{s > limit ? `Vượt ${vnd(s - limit)}` : `Còn lại ${vnd(limit - s)}`} · trên {vnd(limit)}</div>
      <div className="muted" style={{ marginTop: 2 }}>tiêu trong {left} ngày tới</div>
    </div>
    <div className="bars" role="img" aria-label={`Chi tiêu theo ngày, hạn mức trung bình ${vnd(avg)} mỗi ngày`}>
      {per.map((v, i) => <i key={i} title={`${dmy(days[i])}: ${vnd(v)}`} style={{ height: `${v / max * 100}%`, background: v > avg ? '#d4380d' : v ? '#4f6ef7' : '#e5e7eb' }} />)}
      <div className="lim" style={{ bottom: `${avg / max * 100}%` }}><b>{vnd(avg)}/ngày</b></div>
    </div>
    <div className="xl">{wk ? ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(x => <span key={x}>{x}</span>) : ['01', '08', '15', '22', String(n)].map(x => <span key={x}>{x}</span>)}</div>
    <div className="rolly"><img src="/assets/mascot-ai-2.png" alt="" /><span>{msg}</span></div>
    <div className="sec-h"><span>Giao dịch {wk ? `${dmy(ws)} – ${dmy(we)}` : mLabel(m).toLowerCase()}</span></div>
    <div className="card">{tx.length ? tx.map(t => <div className="tx" key={t.id}><span className="d">{dmy(t.date).slice(0, 5)}</span><span>{t.note}</span><b>-{vnd(t.amount)}</b></div>)
      : <div className="empty" style={{ paddingBottom: 20 }}><img src="/assets/robot-full.png" alt="" style={{ width: 64 }} /><p style={{ fontSize: 15 }}>Chưa có giao dịch được lưu</p>
        <Button type="link" onClick={() => nav('tx')}>Ghi chép ngay!</Button></div>}</div>
  </div>;
}

// ===== SCR-05 Quản lý danh mục (Bless new-category:1, :6 lưới; Atlassian list: nút di chuyển thay kéo thả) =====
function Categories({ nav, back }) {
  const [q, setQ] = useState('');
  const [sort, setSort] = useState(false);
  const [drag, setDrag] = useState(null);
  const [live, setLive] = useState('');
  const [, force] = useReducer(x => x + 1, 0);
  const full = userCount() >= userMax();
  const move = (cs, i, d) => { const ids = cs.map(x => x.id); [ids[i], ids[i + d]] = [ids[i + d], ids[i]]; ids.forEach((id, k) => { cat(id).sort = k; }); store.save(); setLive(`${cs[i].name} ở vị trí ${i + d + 1}`); force(); };
  return <div className="scroll">
    <SB /><Nav title="Danh mục" onBack={back} right={<Button type="text" onClick={() => setSort(!sort)} aria-pressed={sort}>{sort ? 'Xong' : 'Sắp xếp'}</Button>} />
    <div style={{ display: 'flex', gap: 10, padding: '14px 16px 0' }}>
      <Input allowClear placeholder="Tìm danh mục" value={q} onChange={e => setQ(e.target.value)} style={{ borderRadius: 14, border: 0 }} />
      <Button type="primary" shape="round" style={{ height: 48 }} disabled={full} onClick={() => nav('editCat', {})}>+ Tạo mới</Button>
    </div>
    {full && <div className="err" style={{ margin: '8px 16px 0' }} role="status">Bạn đã tạo đủ {userMax()} danh mục. Xoá bớt danh mục tự tạo để thêm mới</div>}{/* MSG-10 */}
    {sort && <div className="note">Kéo thả trong cùng nhóm, hoặc dùng nút ‹ › để di chuyển.</div>}
    <div className="sr" aria-live="polite">{live}</div>
    {GROUPS.map(([g, name]) => { const cs = catsIn(g).filter(c => c.name.toLowerCase().includes(q.toLowerCase())); if (!cs.length) return null;
      return <div key={g}><div className="sec-h"><span>{name}</span><span className="muted" style={{ letterSpacing: 0 }}>{cs.length}</span></div>
        <div className="card"><div className="grid">{cs.map((c, i) => <div key={c.id} className={`tile ${drag === c.id ? 'drag' : ''}`} draggable={sort}
          onDragStart={() => setDrag(c.id)} onDragEnd={() => setDrag(null)} onDragOver={e => e.preventDefault()}
          onDrop={() => { const j = cs.findIndex(x => x.id === drag); if (j < 0 || j === i) return; const ids = cs.map(x => x.id); ids.splice(i, 0, ids.splice(j, 1)[0]); ids.forEach((id, k) => { cat(id).sort = k; }); store.save(); force(); }}>
          <button className="tile" style={{ padding: 0 }} onClick={() => !sort && nav('editCat', { id: c.id })} aria-label={`${c.name}${c.system ? ', danh mục hệ thống' : ', tự tạo'}`}>
            <CatIcon c={c} /><span>{c.name}</span></button>
          {!c.system && <span className="own" title="Tự tạo" />}
          {sort && <span className="mv"><button disabled={!i} onClick={() => move(cs, i, -1)} aria-label={`Di chuyển ${c.name} lên`}>‹</button><button disabled={i === cs.length - 1} onClick={() => move(cs, i, 1)} aria-label={`Di chuyển ${c.name} xuống`}>›</button></span>}
        </div>)}</div></div></div>; })}
    <p className="muted" style={{ margin: '16px 20px' }}>● = danh mục tự tạo ({userCount()}/{userMax()})</p>
  </div>;
}

// ===== SCR-06 Tạo / sửa danh mục (Bless new-category:2–4 form + xem trước; Rocket Money delete-category:2 trường màu; xoá ở đáy) =====
function EditCat({ params, back, toast }) {
  const c = params.id ? cat(params.id) : null, sys = !!c?.system;
  const [f, setF] = useState(() => ({ name: c?.name || '', group: c?.group || '', icon: c?.icon || ICONS[0], color: c?.color || randColor() }));
  const [err, setErr] = useState('');
  const [del, setDel] = useState(false);
  const [gp, setGp] = useState(false);
  const can = f.name.trim() && f.group; // SCR-06 #4
  const n = c ? store.db.txns.filter(t => t.catId === c.id).length : 0;
  const save = () => {
    const name = f.name.trim();
    if (store.db.cats.some(x => x.group === f.group && x.id !== c?.id && x.name.toLowerCase() === name.toLowerCase())) return setErr('Đã có danh mục tên này'); // MSG-09
    if (c) { if (c.group !== f.group) c.sort = catsIn(f.group).length; Object.assign(c, { ...f, name }); }
    else store.db.cats.push({ id: 'c' + ++store.db.seq, ...f, name, system: false, sort: catsIn(f.group).length });
    store.save(); toast(c ? 'Đã lưu thay đổi' : `Đã tạo danh mục ${name}`); back();
  };
  const doDelete = () => { // BR-15
    store.db.txns.forEach(t => { if (t.catId === c.id) t.catId = 'unc'; });
    store.db.budgets = store.db.budgets.filter(b => b.catId !== c.id);
    store.db.cats = store.db.cats.filter(x => x.id !== c.id);
    store.save(); toast(`Đã xoá "${c.name}"${n ? `, ${n} giao dịch sang Chưa phân loại` : ''}`); back();
  };
  // Nav kiểu Bless: Huỷ trái, Lưu phải; Lưu mờ khi thiếu (bless:2 → :3)
  return <div className="scroll">
    <SB />
    <div className="nav"><button onClick={back}>Huỷ</button><h1>{sys ? 'Danh mục hệ thống' : c ? 'Sửa danh mục' : 'Danh mục mới'}</h1>{sys ? <span /> : <button disabled={!can} onClick={save} style={{ fontWeight: 700 }}>{c ? 'Lưu' : 'Tạo'}</button>}</div>
    <div className="preview" style={{ background: bgOf(f.color) }} aria-label="Xem trước biểu tượng"><i style={{ '--m': `url(${f.icon})`, background: f.color }} /></div>
    <div style={{ textAlign: 'center' }} className="muted">{f.name.trim() || 'Tên danh mục'}</div>
    {sys && <div className="note">Danh mục do app tạo sẵn: chỉ xem, không sửa hay xoá được.</div>}
    <div className="fld"><label htmlFor="nm">Tên danh mục</label>
      <Input id="nm" value={f.name} maxLength={30} disabled={sys} status={err ? 'error' : ''} placeholder="Ví dụ: Cà phê, Thú cưng, Quà tặng" onChange={e => { setF({ ...f, name: e.target.value }); setErr(''); }} style={{ borderRadius: 14 }} aria-describedby="nm-h" />
      {err ? <div className="err" role="alert">{err}</div> : <div className="help" id="nm-h"><span>Không trùng trong cùng nhóm</span><span>{f.name.length}/30</span></div>}</div>
    {/* SCR-06 #3: chọn 1 qua sheet "Chọn nhóm" */}
    <div className="fld"><span className="lb" id="g-l">Thuộc nhóm</span>
      <Button block size="large" disabled={sys} aria-labelledby="g-l" onClick={() => setGp(true)} style={{ borderRadius: 14, justifyContent: 'space-between', color: f.group ? '#111' : '#9ca3af' }}>
        {f.group ? GROUPS.find(x => x[0] === f.group)[1] : 'Chọn nhóm'}<span aria-hidden>▾</span></Button></div>
    <Sheet open={gp} onClose={() => setGp(false)} title="Chọn nhóm">
      <div className="card" style={{ margin: 0, border: '1px solid #f0f0f0' }} role="radiogroup" aria-label="Nhóm">{GROUPS.map(([g, nm]) =>
        <button key={g} className="row" role="radio" aria-checked={f.group === g} onClick={() => { setF({ ...f, group: g }); setGp(false); }}>
          <span className="t" style={{ flex: 1 }}>{nm}</span>{f.group === g && <span aria-hidden>✓</span>}</button>)}</div>
    </Sheet>
    {!sys && <>
      {/* Report color-picker: swatch dạng radiogroup, có dấu tick (không chỉ dựa màu); chỉ hiện màu đạt tương phản BR-38 */}
      <div className="fld"><span className="lb" id="c-l">Màu</span>
        <div className="sw" role="radiogroup" aria-labelledby="c-l">{PALETTE.map(col => <button key={col} role="radio" aria-checked={f.color.toLowerCase() === col.toLowerCase()} aria-label={col} style={{ background: col }} onClick={() => setF({ ...f, color: col })}>{f.color.toLowerCase() === col.toLowerCase() ? '✓' : ''}</button>)}
          <button role="radio" aria-checked={!PALETTE.some(p => p.toLowerCase() === f.color.toLowerCase())} aria-label="Màu ngẫu nhiên" style={{ background: 'conic-gradient(#f5222d,#fa8c16,#389e0d,#1890ff,#722ed1,#f5222d)' }} onClick={() => setF({ ...f, color: randColor() })}>↻</button></div></div>
      {/* Bless new-category:4: lưới biểu tượng ngay trong form, chọn là xem trước đổi ngay */}
      <div className="fld"><span className="lb" id="i-l">Biểu tượng</span>
        <div className="icons" role="radiogroup" aria-labelledby="i-l">{ICONS.map(i => <button key={i} role="radio" aria-checked={i === f.icon} aria-label={i.split('cat-')[1].replace('.svg', '')} onClick={() => setF({ ...f, icon: i })}><i style={{ '--m': `url(${i})` }} /></button>)}</div></div>
    </>}
    {c && !sys && <button className="del" onClick={() => setDel(true)}>Xoá danh mục</button>}{/* Rocket Money delete-category:2: link xoá ở đáy */}
    <Confirm open={del} title={c ? `Xoá danh mục "${c.name}"?` : ''} onCancel={() => setDel(false)} actions={<>
      <Button danger type="primary" shape="round" size="large" block onClick={doDelete}>Xoá</Button>
      <Button shape="round" size="large" block onClick={() => setDel(false)}>Đóng</Button></>}>
      {/* MSG-11 */}{n ? `${n} giao dịch của danh mục này sẽ chuyển sang "Chưa phân loại". ` : ''}Ngân sách của danh mục sẽ bị xoá.
    </Confirm>
  </div>;
}

// ===== (Giả lập TN01, ngoài phạm vi) ghi nhanh 1 khoản chi để thử đổi trạng thái thẻ =====
function QuickTx({ back, toast }) {
  const [catId, setCatId] = useState(null), [a, setA] = useState(0), [pick, setPick] = useState(true);
  const c = catId && cat(catId);
  return <div className="scroll white">
    <SB /><Nav title="Ghi khoản chi (giả lập TN01)" onBack={back} backLabel="✕" />
    <div className="note">Màn TN01 ngoài phạm vi. Chỉ để thử trạng thái thẻ đổi theo BR-18.</div>
    <div className="fld"><Button block size="large" shape="round" onClick={() => setPick(true)}>{c ? c.name : 'Chọn danh mục'}</Button></div>
    <div className="fld"><Input size="large" placeholder="Số tiền" value={a ? a.toLocaleString('vi-VN') : ''} onChange={e => setA(Number(e.target.value.replace(/\D/g, '')) || 0)} suffix="₫" /></div>
    <div className="fld"><Button type="primary" shape="round" size="large" block disabled={!(c && a)} onClick={() => { store.db.txns.push({ id: 't' + ++store.db.seq, catId, note: 'Khoản thử', amount: a, date: TODAY_S }); store.save(); toast('Đã lưu khoản chi'); back(); }}>Lưu</Button></div>
    <Sheet open={pick} onClose={() => setPick(false)} title="Chọn danh mục">
      <div className="grid" style={{ padding: 0 }}>{store.db.cats.filter(isExp).map(x => <button key={x.id} className="tile" onClick={() => { setCatId(x.id); setPick(false); }}><CatIcon c={x} /><span>{x.name}</span></button>)}</div>
    </Sheet>
  </div>;
}

// ===== Bảng điều khiển (không thuộc design) =====
function DevPanel({ nav, refresh }) {
  const [inc, setInc] = useState(store.db.income);
  return <div className="dev">
    <b>Bản tham khảo Mobbin</b> <span className="muted">· <a href="/">mở bản Figma</a></span>
    <h4>Đi tới màn</h4>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      <Button size="small" onClick={() => nav('budget')}>SCR-07</Button><Button size="small" onClick={() => nav('setBudget', {})}>SCR-08</Button>
      <Button size="small" onClick={() => nav('cats')}>SCR-05</Button><Button size="small" onClick={() => nav('editCat', {})}>SCR-06</Button>
      <Button size="small" onClick={() => nav('tx')}>+ Khoản chi (TN01)</Button>
    </div>
    <h4>Dữ liệu (dùng chung với bản Figma)</h4>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <Button size="small" onClick={() => { store.reset(true); refresh(); nav('budget'); }}>Nạp mẫu (Tốt / Sắp vượt / Đã vượt)</Button>
      <Button size="small" onClick={() => { store.reset(false); refresh(); nav('budget'); }}>Như mới cài (MSG-13)</Button>
      <Button size="small" onClick={() => { let i = 1; while (userCount() < userMax()) store.db.cats.push({ id: 'c' + ++store.db.seq, group: 'adhoc', name: 'Mục thử ' + i++, icon: ICONS[i % ICONS.length], color: randColor(), system: false, sort: 50 + i }); store.save(); refresh(); nav('cats'); }}>Tạo đủ {userMax()} danh mục (MSG-10)</Button>
    </div>
    <h4>Thu nhập chuẩn (BR-39)</h4>
    <div style={{ display: 'flex', gap: 6 }}><Input size="small" value={inc ? inc.toLocaleString('vi-VN') : ''} placeholder="0 = chưa nhập" onChange={e => setInc(Number(e.target.value.replace(/\D/g, '')) || 0)} />
      <Button size="small" onClick={() => { store.db.income = inc; store.save(); refresh(); }}>Lưu</Button></div>
    <p className="muted" style={{ marginTop: 12 }}>Nguồn UI từng màn: <code>README-mobbin.md</code>.</p>
  </div>;
}

export default function App() {
  const { message } = AntApp.useApp();
  const [stack, setStack] = useState([{ name: 'budget', params: {} }]);
  const [month, setMonth] = useState(NOW);
  const [, refresh] = useReducer(x => x + 1, 0);
  const top = stack[stack.length - 1];
  const nav = (name, params = {}) => setStack(s => name === 'budget' ? [{ name, params }] : [...s, { name, params }]);
  const back = () => setStack(s => s.length > 1 ? s.slice(0, -1) : s);
  const toast = t => message.success(t);
  useEffect(() => { document.querySelector('.scroll')?.scrollTo(0, 0); }, [top]);
  const k = JSON.stringify(top.params) + stack.length;
  const screens = {
    budget: <Budget nav={nav} month={month} setMonth={setMonth} toast={toast} />,
    setBudget: <SetBudget key={k} params={top.params} back={back} nav={nav} toast={toast} />,
    detail: <Detail params={top.params} back={back} month={month} nav={nav} />,
    cats: <Categories nav={nav} back={back} />,
    editCat: <EditCat key={k} params={top.params} back={back} toast={toast} />,
    tx: <QuickTx back={back} toast={toast} />,
  };
  return <div className="stage"><div className="phone">{screens[top.name]}<div className="home-ind" /></div><DevPanel nav={nav} refresh={refresh} /></div>;
}
