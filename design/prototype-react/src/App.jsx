import React, { useEffect, useReducer, useState } from 'react';
import { App as AntApp, Button, ColorPicker, Drawer, Input, Modal, Progress, Segmented, Switch } from 'antd';
import {
  CFG, GROUPS, ICONS, LABEL, NOW, TODAY_S, addM, aiSuggest, bgOf, budgetOf, cat, catsIn, contrast, daysLeftMonth, dim, dmy,
  groupName, isExp, limitOf, mLabel, randColor, spent, spentM, status, store, userCount, userMax, vnd, weekLimit, weekRange,
} from './data.js';

// ===== Phần dùng chung =====
const StatusBar = () => (
  <div className="sb"><b>9:41</b><span><img src="/assets/sb-cell.svg" alt="" width="19" /><img src="/assets/sb-wifi.svg" alt="" width="17" /><img src="/assets/sb-battery.svg" alt="" width="27" /></span></div>
);
const Header = ({ title, onBack, right, tag }) => (
  <div className="hdr">
    {onBack && <button className="cbtn back" onClick={onBack} aria-label="Quay lại">‹</button>}
    <h1>{title}{tag}</h1>
    {right}
  </div>
);
const CatIcon = ({ c, size = 48 }) => (
  <span className="cic" style={{ width: size, height: size, background: bgOf(c.color) }}>
    <i style={{ '--m': `url(${c.icon})`, background: c.color }} />
  </span>
);
const Tag = ({ st }) => <span className={`stag ${st}`}>{LABEL[st]}</span>;
const AiBanner = ({ text, bg = '#adc6ff' }) => (
  <div className="aib" style={{ background: bg }}><img src="/assets/mascot-ai-2.png" alt="" /><span>{text}</span></div>
);
// Vòng tiến độ 80px như frame 167:82971 (vòng ngoài 80, dày 12, icon xám #595959 ở giữa)
const Ring = ({ c, pct, st, size = 80 }) => (
  <Progress type="circle" percent={Math.min(100, pct)} size={size} strokeWidth={12}
    strokeColor={st === 'BINH_THUONG' ? '#B7EB8F' : '#FF4D4F'} railColor="#F0F0F0"
    format={() => <i style={{ display: 'block', width: size * .4, height: size * .4, margin: 'auto', background: '#595959', WebkitMask: `url(${c.icon}) center/contain no-repeat`, mask: `url(${c.icon}) center/contain no-repeat` }} />}
    aria-label={`${c.name} ${pct} phần trăm`} />
);
const SheetTitle = ({ children, onClose }) => (
  <div className="sheet-title">{children}<button className="cbtn" onClick={onClose} aria-label="Đóng"><img src="/assets/ic-x.svg" alt="" width="16" /></button></div>
);
const Sheet = ({ open, onClose, title, children, height = 'auto' }) => (
  <Drawer open={open} onClose={onClose} placement="bottom" closable={false} size={height} getContainer={() => document.querySelector('.phone')}
    rootStyle={{ position: 'absolute' }} styles={{ wrapper: { borderRadius: '32px 32px 0 0', overflow: 'hidden', maxHeight: '86%' }, header: { display: 'none' }, body: { padding: '24px 16px 42px' }, mask: { backdropFilter: 'blur(2px)', background: 'rgba(0,0,0,.45)' } }}>
    <SheetTitle onClose={onClose}>{title}</SheetTitle>
    <div style={{ marginTop: 24 }}>{children}</div>
  </Drawer>
);
const SearchBox = props => <Input allowClear prefix={<img src="/assets/ic-search.svg" alt="" width="14" />} placeholder="Tìm kiếm" style={{ borderRadius: 48, flex: 1 }} {...props} />;

// Sheet chọn danh mục (frame 167:83456): lưới, danh mục đã có ngân sách thì xám (SRS SCR-08 #1)
function CatPicker({ open, onClose, onPick, filter = () => true, disabled = () => false, onCreate, selected }) {
  const [q, setQ] = useState('');
  const list = store.db.cats.filter(c => c.id !== 'unc' && filter(c) && c.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <Sheet open={open} onClose={onClose} title="Chọn danh mục">
      <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}><SearchBox value={q} onChange={e => setQ(e.target.value)} />{onCreate && <Button shape="round" style={{ height: 40, width: 114, background: '#fafafa', borderColor: '#bfbfbf' }} onClick={onCreate}>Tạo mới</Button>}</div>
      <div className="grid4">{list.map(c => {
        const d = disabled(c);
        return <button key={c.id} className={`citem ${selected === c.id ? 'sel' : ''}`} aria-disabled={!!d} title={d || undefined} onClick={() => !d && onPick(c)} style={{ width: 'calc(25% - 12px)' }}>
          <CatIcon c={c} /><span>{c.name}</span></button>;
      })}</div>
    </Sheet>
  );
}

// ===== SCR-07 Ngân sách =====
function Budget({ nav, month, setMonth, focus }) {
  const { message } = AntApp.useApp();
  const [more, setMore] = useState(null);
  const [ai, setAi] = useState(null);
  const m = month, ro = m !== NOW;
  const act = store.db.budgets.filter(b => b.start <= m).map(b => { const s = spentM(b.catId, m), l = limitOf(b, m), p = s / l; return { ...b, s, l, p, st: status(p) }; }).sort((a, b) => b.p - a.p);
  const notYet = store.db.budgets.filter(b => b.start > m);
  const canAdd = !ro && store.db.cats.filter(isExp).some(c => !budgetOf(c.id));
  const sug = ro ? [] : aiSuggest();
  const worst = act[0]?.st;
  const mo = Number(m.slice(5));
  const bannerText = !act.length ? '' : worst === 'BINH_THUONG' ? `✨Ngân sách tháng ${mo} của bạn đang được kiểm soát tốt!! ✨` : `${cat(act[0].catId).name} ${worst === 'DA_VUOT' ? 'đã vượt' : 'sắp vượt'} ngân sách tháng ${mo}. Cùng xem lại nhé!`;
  useEffect(() => { if (focus) document.getElementById('b-' + focus)?.scrollIntoView({ block: 'center' }); }, [focus]);
  const empty = !store.db.budgets.length && !ro;
  const right = <><button className="cbtn" aria-label="Lịch sử"><img src="/assets/ic-history.svg" alt="" width="24" /></button><button className="cbtn" aria-label="Trợ giúp"><img src="/assets/ic-help.svg" alt="" width="24" /></button></>;

  const aiStrip = sug.length > 0 && (
    <div className="ai-strip">
      <div className="lbl"><img src="/assets/mascot-ai-2.png" alt="" /><span><b style={{ fontWeight: 500 }}>Rolly AI</b> gợi ý tạo Ngân sách theo mức thu nhập</span></div>
      <div className="hs">{sug.map(s => (
        <div className="aicard" key={s.c.id}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><CatIcon c={s.c} size={40} /><div><div className="nm">{s.c.name}</div><div className="am">{s.amount.toLocaleString('vi-VN')} đ</div></div></div>
          <Button shape="round" block style={{ borderColor: '#096dd9', color: '#096dd9' }} onClick={() => setAi(s)}>Tạo ngay</Button>
        </div>))}</div>
    </div>);

  return (
    <div className="phone-scroll">
      <div className="panel">
        <StatusBar />
        <Header title="Ngân sách" onBack={() => {}} right={right} />
        {empty ? <>
          {aiStrip}
          <AiBanner text="Đặt Ngân sách giúp tiết kiệm nhiều hơn. Không lo chi vượt, nhắc nhở kịp lúc" />
        </> : <>
          {bannerText && <AiBanner text={bannerText} bg={worst === 'BINH_THUONG' ? '#adc6ff' : '#ffccc7'} />}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '16px 16px' }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Button type="text" size="small" onClick={() => setMonth(addM(m, -1))} aria-label="Tháng trước">‹</Button>
                <b style={{ font: '500 16px/24px Roboto' }}>{mLabel(m)}</b>
                <Button type="text" size="small" disabled={!ro} onClick={() => setMonth(addM(m, 1))} aria-label="Tháng sau">›</Button>
              </div>
              <div className="muted" style={{ paddingLeft: 8 }}>{ro ? 'Chỉ xem' : `Còn ${daysLeftMonth()} ngày`}</div>
            </div>
            {canAdd && <Button shape="round" style={{ width: 120, borderColor: '#096dd9', color: '#096dd9' }} onClick={() => nav('setBudget', {})}>Tạo mới</Button>}
          </div>
          <div className="stack" style={{ padding: '0 16px', gap: 24 }}>
            {act.map(b => { const c = cat(b.catId), pct = Math.round(b.p * 100);
              return <div key={c.id} id={'b-' + c.id} className={`bcard ${focus === c.id ? 'flash' : ''}`} role="button" tabIndex={0} onClick={() => nav('detail', { catId: c.id })} onKeyDown={e => e.key === 'Enter' && nav('detail', { catId: c.id })}>
                <Ring c={c} pct={pct} st={b.st} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4, alignSelf: 'stretch', justifyContent: 'center' }}>
                  <div className="t1">{c.name}</div>
                  <div className="row"><span className="muted">Hạn mức:</span><span>{vnd(b.l)}</span></div>
                  <div className="row"><span className="muted">{b.s > b.l ? 'Vượt:' : 'Còn lại:'}</span><span className={b.st === 'BINH_THUONG' ? 'v-ok' : 'v-bad'}>{vnd(Math.abs(b.l - b.s))}</span></div>
                </div>
                <Tag st={b.st} />
                {!ro && <button className="more" aria-label="Thao tác" onClick={e => { e.stopPropagation(); setMore(c); }}><img src="/assets/ic-ellipsis.svg" alt="" width="16" /></button>}
              </div>; })}
            {notYet.map(b => { const c = cat(b.catId);
              return <div key={c.id} className="bcard" style={{ alignItems: 'center', cursor: 'default' }}><CatIcon c={c} /><div><div className="t1">{c.name}</div><div className="muted">Chưa đặt ngân sách trong tháng này</div></div></div>; })}
            {ro && !act.length && !notYet.length && <p className="muted">Không có ngân sách trong tháng này.</p>}
          </div>
        </>}
      </div>
      {empty ? (
        <div className="sec" style={{ paddingTop: 24 }}>
          <h3 style={{ fontWeight: 400 }}>Tạo ngân sách theo danh mục</h3>
          <div className="grid4">
            {store.db.cats.filter(isExp).slice(0, 17).map(c => <button key={c.id} className="citem tile" onClick={() => nav('setBudget', { catId: c.id })}><CatIcon c={c} /><span>{c.name}</span></button>)}
            <button className="citem tile add" onClick={() => nav('setBudget', {})}><span className="cic" style={{ width: 40, height: 40, background: '#e8e8e8', fontSize: 24, color: '#595959' }}>+</span><span>Thêm mới</span></button>
          </div>
        </div>
      ) : aiStrip}

      <Sheet open={!!more} onClose={() => setMore(null)} title="Chọn hành động">
        <div className="stack">
          <Button shape="round" size="large" block onClick={() => { const c = more; setMore(null); nav('setBudget', { catId: c.id, edit: true }); }}>Chỉnh sửa</Button>
          <Button shape="round" size="large" block danger onClick={() => { // BR-41: xoá không xác nhận
            store.db.budgets = store.db.budgets.filter(b => b.catId !== more.id); store.save(); message.success(`Đã xoá ngân sách ${more.name}`); setMore(null); }}>Xoá</Button>
        </div>
      </Sheet>

      {/* MSG-28, frame 326:12855 */}
      <Sheet open={!!ai} onClose={() => setAi(null)} title="Tạo ngân sách">
        {ai && <>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }}>
            <span style={{ position: 'relative', width: 120, height: 120, marginRight: -20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src="/assets/ai-glow.svg" alt="" style={{ position: 'absolute', inset: -8, width: 136, height: 136 }} />
              <CatIcon c={ai.c} size={104} />
            </span>
            <img src="/assets/robot-full.png" alt="" style={{ width: 88, height: 88, objectFit: 'contain', objectPosition: 'bottom' }} />
          </div>
          <p style={{ textAlign: 'center', fontSize: 16, lineHeight: '24px', margin: '24px 8px' }}>Ngân sách <b>{ai.c.name} {vnd(ai.amount)}</b> mỗi tháng đã sẵn sàng. Áp dụng hằng tháng cho tới khi bạn thay đổi.</p>
          <div style={{ display: 'flex', gap: 16 }}>
            <Button shape="round" size="large" block style={{ borderColor: '#096dd9', color: '#096dd9' }} onClick={() => { const s = ai; setAi(null); nav('setBudget', { catId: s.c.id, amount: s.amount }); }}>Chỉnh sửa</Button>
            <Button type="primary" shape="round" size="large" block onClick={() => { store.db.budgets.push({ catId: ai.c.id, amount: ai.amount, start: NOW, over: {} }); store.save(); message.success(`Đã tạo ngân sách ${ai.c.name}`); setAi(null); }}>Đồng ý</Button>
          </div>
        </>}
      </Sheet>
    </div>
  );
}

// ===== SCR-08 Tạo / chỉnh sửa ngân sách (frame 167:83432, 1368:60079) =====
function SetBudget({ nav, params, back }) {
  const { message } = AntApp.useApp();
  const b = params.edit ? budgetOf(params.catId) : null;
  const [catId, setCatId] = useState(params.catId || null);
  const [amount, setAmount] = useState(b ? limitOf(b, NOW) : params.amount || 0);
  const [repeat, setRepeat] = useState(true);
  const [pick, setPick] = useState(false);
  const c = catId && cat(catId);
  const key = k => setAmount(a => k === 'bs' ? Math.floor(a / 10) : Math.min(999999999999, a * 10 + k));
  const save = () => {
    if (b) { if (repeat) { b.amount = amount; delete b.over[NOW]; } else b.over[NOW] = amount; } // BR-42
    else store.db.budgets.push({ catId, amount, start: NOW, over: {} });
    store.save(); message.success(b ? 'Đã lưu ngân sách' : 'Đã tạo ngân sách'); back();
  };
  return (
    <div className="bg-white" style={{ height: '100%' }}>
      <StatusBar />
      <Header title={b ? 'Chỉnh sửa ngân sách' : 'Tạo ngân sách'} onBack={back} />
      <div className="fcard">
        <button onClick={() => !b && setPick(true)} disabled={!!b} style={{ display: 'flex', gap: 16, alignItems: 'center', border: 0, background: 'none', padding: 0, cursor: b ? 'default' : 'pointer', textAlign: 'left' }} aria-label="Chọn danh mục">
          {c ? <CatIcon c={c} size={56} /> : <span className="cic" style={{ width: 56, height: 56, background: '#f0f0f0' }} />}
          <span><span style={{ color: '#64748b', fontSize: 14 }}>Danh mục</span><br /><b style={{ font: '500 20px/28px Roboto' }}>{c ? c.name : 'Chọn danh mục'}</b>{!b && <img src="/assets/ic-chevron-down.svg" alt="" width="12" style={{ marginLeft: 8 }} />}</span>
        </button>
        <div>
          <div className="fl">Ngân sách chi tiêu trong tháng</div>
          <Input readOnly value={amount ? `đ ${amount.toLocaleString('vi-VN')}` : ''} placeholder="đ 0" style={{ borderRadius: 48, height: 48, fontSize: 16, borderColor: '#40a9ff' }}
            suffix={amount ? <button onClick={() => setAmount(0)} style={{ border: 0, background: 'none', cursor: 'pointer' }} aria-label="Xoá số"><img src="/assets/ic-clear.svg" alt="" width="14" /></button> : null} />
        </div>
        {b ? <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 14 }}>Lặp lại hàng tháng cho tới khi thay đổi<Switch checked={repeat} onChange={setRepeat} /></div>
          : <div className="muted" style={{ fontSize: 14 }}>Áp dụng hằng tháng cho tới khi bạn thay đổi</div>}
      </div>
      <div style={{ padding: '76px 16px 0' }}><Button type="primary" shape="round" size="large" block disabled={!(catId && amount > 0)} onClick={save}>{b ? 'Lưu lại' : 'Tạo mới'}</Button></div>
      <div className="keypad">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => <button key={k} onClick={() => key(k)}>{k}</button>)}
        <button className="blank" tabIndex={-1} /><button onClick={() => key(0)}>0</button><button className="bs" onClick={() => key('bs')} aria-label="Xoá">⌫</button>
      </div>
      <CatPicker open={pick} onClose={() => setPick(false)} selected={catId} filter={isExp} disabled={x => budgetOf(x.id) ? 'Đã có ngân sách' : ''}
        onPick={x => { setCatId(x.id); setPick(false); }} onCreate={() => { setPick(false); nav('editCat', {}); }} />
    </div>
  );
}

// ===== SCR-12 Chi tiết ngân sách (frame 167:83005 tháng, 167:83247 tuần) =====
function Detail({ params, back, month }) {
  const c = cat(params.catId), b = budgetOf(params.catId);
  const [mode, setMode] = useState('month');
  if (!c || !b) return null;
  const wk = mode === 'week', [ws, we] = weekRange(), m = month;
  const from = wk ? ws : `${m}-01`, to = wk ? we : `${m}-${String(dim(m)).padStart(2, '0')}`;
  const n = wk ? 7 : dim(m), limit = wk ? weekLimit(limitOf(b, NOW), NOW) : limitOf(b, m);
  const s = spent(c.id, from, to), p = s / limit, st = status(p), pct = Math.round(p * 100);
  const left = wk ? Math.max(0, Math.round((new Date(we) - new Date(TODAY_S)) / 864e5)) : m === NOW ? daysLeftMonth() : 0;
  const days = Array.from({ length: n }, (_, i) => { const d = new Date(from); d.setDate(d.getDate() + i); return d.toISOString().slice(0, 10); });
  const per = days.map(d => spent(c.id, d, d)), avg = Math.round(limit / n / 1000) * 1000, max = Math.max(avg * 2.2, ...per);
  const tx = store.db.txns.filter(t => t.catId === c.id && t.date >= from && t.date <= to).sort((a, b) => b.date.localeCompare(a.date));
  const byDay = tx.reduce((g, t) => ((g[t.date] ||= []).push(t), g), {});
  const mo = Number(m.slice(5));
  // [THIẾU: bộ câu Rolly theo trạng thái] — câu tạm
  const msg = { BINH_THUONG: `✨Ngân sách ${wk ? 'tuần này' : 'tháng ' + mo} của bạn đang được kiểm soát tốt!! ✨`, SAP_VUOT: `${c.name} đã dùng ${pct}% ngân sách ${wk ? 'tuần' : 'tháng'}, còn ${vnd(limit - s)} nhé.`,
    DA_VUOT: `${c.name} ${wk ? 'tuần này' : 'tháng này'} vượt ${vnd(s - limit)} rồi. Còn ${left} ngày nữa, mình giữ nhẹ lại nhé?` }[st];
  return (
    <div className="phone-scroll">
      <div className="panel">
        <StatusBar />
        <Header title={c.name} onBack={back} tag={<Tag st={st} />} right={<button className="cbtn" aria-label="Trợ giúp"><img src="/assets/ic-help.svg" alt="" width="24" /></button>} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, margin: '0 16px 16px', background: 'rgba(0,0,0,.06)', borderRadius: 48, padding: 4 }}>
          <Segmented block shape="round" style={{ flex: 1, background: 'transparent', padding: 0 }} value={mode} onChange={setMode} options={[{ label: 'Tuần này', value: 'week' }, { label: `Tháng ${mo}`, value: 'month' }]} />
          <button className="cbtn" style={{ width: 36, height: 36, background: 'none' }} aria-label="Chọn khoảng thời gian"><img src="/assets/ic-calendar.svg" alt="" width="20" /></button>
        </div>
        <AiBanner text={msg} bg={st === 'BINH_THUONG' ? '#d9f7be' : '#ffccc7'} />
        <div className="sum" style={{ marginTop: 16 }}>
          <Ring c={c} pct={pct} st={st} size={72} />
          <div><span className="muted">Đã chi:</span><span style={{ font: '500 16px/24px Roboto' }}>-{vnd(s)}</span><span className="muted" style={{ fontSize: 12 }}>/ {vnd(limit)}</span></div>
          <div><span className="muted">{s > limit ? 'Vượt:' : 'Còn lại:'}</span><span className={st === 'BINH_THUONG' ? 'v-ok' : 'v-bad'}>{s > limit ? '-' : ''}{vnd(Math.abs(limit - s))}</span><span className="muted" style={{ fontSize: 12 }}>tiêu trong {left} ngày tới</span></div>
        </div>
        <div className="chart" style={{ marginTop: 16 }} role="img" aria-label="Biểu đồ chi tiêu theo ngày">
          <div className="bars">{per.map((v, i) => <i key={i} style={{ height: `${v / max * 100}%`, background: v ? '#597ef7' : 'transparent' }} />)}</div>
          <div className="avg" style={{ bottom: 26 + avg / max * 134 }}><b>{vnd(avg)}</b></div>
          <div className="xlab">{(wk ? ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'] : ['01', '04', '08', '12', '16', '20', '24', '28']).map(x => <span key={x}>{x}</span>)}</div>
        </div>
        <div className="legend"><span><i style={{ width: 12, height: 12, borderRadius: 4, background: '#597ef7' }} />Chi tiêu</span><span><i style={{ width: 16, borderTop: '2px dashed #73d13d' }} />Hạn mức trung bình/ngày</span></div>
      </div>
      <div className="txh">{wk ? `Giao dịch từ ${dmy(ws)} - ${dmy(we)}` : `Giao dịch tháng ${mo}/${m.slice(0, 4)}`}</div>
      {tx.length ? Object.entries(byDay).map(([d, ts]) => <div key={d}>
        <div className="txd">{dmy(d)}</div>
        {ts.map(t => <div className="txc" key={t.id}>
          <CatIcon c={c} size={40} />
          <div style={{ flex: 1 }}><div className="n">{t.note}</div><span className="ctag" style={{ background: bgOf(c.color) }}>{c.name}<img src="/assets/ic-chevron-down.svg" alt="" width="8" /></span></div>
          <span className="a">-{vnd(t.amount)}</span><img src="/assets/ic-edit.svg" alt="" width="16" />
        </div>)}
      </div>) : <div style={{ textAlign: 'center', padding: 24 }}><img src="/assets/robot-full.png" alt="" width="80" /><p className="muted">Chưa có giao dịch được lưu</p><a>Ghi chép ngay!</a></div>}
      <div style={{ height: 34 }} />
    </div>
  );
}

// ===== SCR-05 Quản lý danh mục (frame 343:13435) =====
function Categories({ nav, back }) {
  const [q, setQ] = useState('');
  const [drag, setDrag] = useState(null);
  const [, force] = useReducer(x => x + 1, 0);
  const full = userCount() >= userMax();
  const reorder = (g, ids) => { ids.forEach((id, i) => { cat(id).sort = i; }); store.save(); force(); };
  return (
    <div className="phone-scroll bg-white">
      <StatusBar />
      <Header title="Quản lý danh mục" onBack={back} />
      <div style={{ display: 'flex', gap: 16, padding: '0 16px' }}>
        <SearchBox value={q} onChange={e => setQ(e.target.value)} />
        <Button shape="round" disabled={full} style={{ height: 40, width: 114, background: '#fafafa', borderColor: '#bfbfbf' }} onClick={() => nav('editCat', {})}>Tạo mới</Button>
      </div>
      {full && <p style={{ color: '#cf1322', fontSize: 12, margin: '8px 16px 0' }}>Bạn đã tạo đủ {userMax()} danh mục. Xoá bớt danh mục tự tạo để thêm mới</p>}
      <div style={{ paddingTop: 4 }}>
        {GROUPS.map(([g, n]) => { const cs = catsIn(g).filter(c => c.name.toLowerCase().includes(q.toLowerCase())); if (!cs.length) return null;
          return <div className="sec" key={g}><h3>{n}</h3><div className="grid4">{cs.map((c, i) =>
            <div key={c.id} className="citem" draggable onDragStart={() => setDrag(c.id)} onDragOver={e => e.preventDefault()}
              onDrop={() => { if (!drag || cat(drag).group !== g || drag === c.id) return; const ids = cs.map(x => x.id).filter(x => x !== drag); ids.splice(i, 0, drag); reorder(g, ids); }}
              onClick={() => nav('editCat', { id: c.id })} role="button" tabIndex={0}
              onKeyDown={e => { // A6: thao tác thay thế kéo thả (accessibility)
                if (e.key === 'Enter') nav('editCat', { id: c.id });
                const d = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0; if (!d || !cs[i + d]) return;
                const ids = cs.map(x => x.id); [ids[i], ids[i + d]] = [ids[i + d], ids[i]]; reorder(g, ids); }}
              aria-label={`${c.name}${c.system ? '' : ', tự tạo'}. Mũi tên trái phải để di chuyển`}>
              <CatIcon c={c} /><span>{c.name}</span>
              {!c.system && <button className="xb" aria-label={`Xoá ${c.name}`} onClick={e => { e.stopPropagation(); nav('editCat', { id: c.id, del: true }); }}><img src="/assets/ic-x.svg" alt="" width="12" /></button>}
            </div>)}</div></div>; })}
      </div>
      <div style={{ height: 34 }} />
    </div>
  );
}

// ===== SCR-06 Tạo / thông tin danh mục (frame 135:72091, 343:13518, 343:13571, 343:13543) =====
function EditCat({ params, back }) {
  const { message } = AntApp.useApp();
  const c = params.id ? cat(params.id) : null;
  const sys = c?.system;
  const [f, setF] = useState(() => ({ name: c?.name || '', group: c?.group || '', icon: c?.icon || ICONS[0], color: c?.color || randColor() }));
  const [sheet, setSheet] = useState(null);
  const [err, setErr] = useState('');
  const [del, setDel] = useState(!!params.del);
  const ok = contrast(f.color) >= CFG.minContrast;
  const can = f.name.trim() && f.group && ok;
  const save = () => {
    const name = f.name.trim();
    if (store.db.cats.some(x => x.group === f.group && x.id !== c?.id && x.name.toLowerCase() === name.toLowerCase())) return setErr('Đã có danh mục tên này'); // MSG-09
    if (c) { if (c.group !== f.group) c.sort = catsIn(f.group).length; Object.assign(c, { ...f, name }); }
    else store.db.cats.push({ id: 'c' + ++store.db.seq, ...f, name, system: false, sort: catsIn(f.group).length });
    store.save(); message.success(c ? 'Đã lưu thay đổi' : `Đã tạo danh mục ${name}`); back();
  };
  const n = c ? store.db.txns.filter(t => t.catId === c.id).length : 0;
  const doDelete = () => { // BR-15
    store.db.txns.forEach(t => { if (t.catId === c.id) t.catId = 'unc'; });
    store.db.budgets = store.db.budgets.filter(b => b.catId !== c.id);
    store.db.cats = store.db.cats.filter(x => x.id !== c.id);
    store.save(); message.success(`Đã xoá "${c.name}"${n ? `, ${n} giao dịch sang Chưa phân loại` : ''}`); setDel(false); back();
  };
  return (
    <div className="bg-white" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <Header title={c ? 'Thông tin danh mục' : 'Tạo danh mục'} onBack={back} />
      <div style={{ textAlign: 'center', marginTop: 8 }}>
        <CatIcon c={f} size={56} /><br />
        {!sys && <Button type="link" size="small" onClick={() => setSheet('act')}>Thay đổi</Button>}
      </div>
      {!ok && <p style={{ color: '#cf1322', fontSize: 12, textAlign: 'center' }}>Màu chưa đủ tương phản ({contrast(f.color).toFixed(1)}:1, cần ≥ {CFG.minContrast}:1)</p>}
      <div style={{ padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>
        <div><div className="fl">Tên danh mục</div>
          <Input value={f.name} maxLength={30} disabled={sys} placeholder="Nhập tên" status={err ? 'error' : ''} style={{ borderRadius: 48 }} onChange={e => { setF({ ...f, name: e.target.value }); setErr(''); }} />
          {err && <div style={{ color: '#cf1322', fontSize: 12, marginTop: 4 }}>{err}</div>}</div>
        <div><div className="fl">Thuộc nhóm</div>
          <Button block disabled={sys} onClick={() => setSheet('group')} style={{ borderRadius: 48, height: 40, justifyContent: 'space-between', paddingInline: 20, color: f.group ? '#262626' : 'rgba(0,0,0,.25)' }}>
            {f.group ? groupName(f.group) : 'Chọn'}<img src="/assets/ic-chevron-down.svg" alt="" width="12" /></Button></div>
        {sys && <p className="muted" style={{ fontSize: 12 }}>Danh mục do app tạo sẵn, không chỉnh sửa và không xoá được.</p>}
      </div>
      {!sys && <div style={{ display: 'flex', gap: 16, padding: '16px 16px 42px' }}>
        {c && <Button shape="round" size="large" block onClick={() => setDel(true)}>Xoá</Button>}
        <Button type="primary" shape="round" size="large" block disabled={!can} onClick={save}>{c ? 'Lưu thay đổi' : 'Tạo mới'}</Button>
      </div>}

      <Sheet open={sheet === 'act'} onClose={() => setSheet(null)} title="Chọn hành động">
        <div className="stack"><Button shape="round" size="large" block onClick={() => setSheet('icon')}>Thay đổi biểu tượng</Button><Button shape="round" size="large" block onClick={() => setSheet('color')}>Thay đổi màu</Button></div>
      </Sheet>
      <Sheet open={sheet === 'icon'} onClose={() => setSheet(null)} title="Thay đổi biểu tượng">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 12 }}>{ICONS.map(i =>
          <button key={i} onClick={() => { setF({ ...f, icon: i }); setSheet(null); }} style={{ border: 0, background: 'none', padding: 0, cursor: 'pointer', borderRadius: 999, outline: i === f.icon ? '2px solid #1890ff' : 'none' }} aria-pressed={i === f.icon}>
            <CatIcon c={{ icon: i, color: f.color }} size={48} /></button>)}</div>
      </Sheet>
      <Sheet open={sheet === 'color'} onClose={() => setSheet(null)} title="Thay đổi màu">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <ColorPicker value={f.color} disabledAlpha open getPopupContainer={el => el.parentElement} onChangeComplete={v => setF({ ...f, color: v.toHexString() })} />
          <div style={{ height: 250 }} />
          <div style={{ display: 'flex', gap: 16, width: '100%' }}><Button shape="round" size="large" block onClick={() => setF({ ...f, color: randColor() })}>Ngẫu nhiên</Button><Button type="primary" shape="round" size="large" block onClick={() => setSheet(null)}>Xong</Button></div>
        </div>
      </Sheet>
      <Sheet open={sheet === 'group'} onClose={() => setSheet(null)} title="Chọn nhóm">
        <div className="stack">{GROUPS.map(([g, nm]) => <Button key={g} shape="round" size="large" block type={g === f.group ? 'primary' : 'default'} ghost={g === f.group} onClick={() => { setF({ ...f, group: g }); setSheet(null); }}>{nm}</Button>)}</div>
      </Sheet>
      {/* MSG-11, frame 343:13543 */}
      <Modal open={del && !!c} centered closable={false} width={300} getContainer={() => document.querySelector('.phone')} onCancel={() => setDel(false)} footer={null}
        styles={{ container: { borderRadius: 24, background: '#ffffffeb', backdropFilter: 'blur(20px)' }, mask: { position: 'absolute' }, wrapper: { position: 'absolute' } }}>
        {c && <><b style={{ fontSize: 17 }}>Xoá danh mục "{c.name}"?</b>
          <p style={{ fontSize: 15 }}>{n ? `${n} giao dịch của danh mục này sẽ chuyển sang "Chưa phân loại". ` : ''}Ngân sách của danh mục sẽ bị xoá.</p>
          <div style={{ display: 'flex', gap: 12 }}><Button shape="round" size="large" block danger style={{ background: '#ffccc7', border: 0 }} onClick={doDelete}>Xoá</Button><Button shape="round" size="large" block style={{ background: '#e8e8e8', border: 0 }} onClick={() => setDel(false)}>Đóng</Button></div></>}
      </Modal>
    </div>
  );
}

// ===== Bảng điều khiển ngoài điện thoại (không thuộc design) =====
function DevPanel({ nav, refresh }) {
  const { message } = AntApp.useApp();
  const [inc, setInc] = useState(store.db.income);
  const unc = store.db.txns.filter(t => t.catId === 'unc');
  return (
    <div className="dev">
      <b>Điều khiển prototype</b><span className="muted"> (không thuộc design)</span>
      <h4>Đi tới màn</h4>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        <Button size="small" onClick={() => nav('budget')}>SCR-07 Ngân sách</Button>
        <Button size="small" onClick={() => nav('setBudget', {})}>SCR-08 Tạo NS</Button>
        <Button size="small" onClick={() => nav('cats')}>SCR-05 Danh mục</Button>
        <Button size="small" onClick={() => nav('editCat', {})}>SCR-06 Tạo DM</Button>
      </div>
      <h4>Dữ liệu</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Button size="small" onClick={() => { store.reset(true); refresh(); nav('budget'); message.info('Đã nạp dữ liệu mẫu'); }}>Nạp mẫu (Tốt / Sắp vượt / Đã vượt)</Button>
        <Button size="small" onClick={() => { store.reset(false); refresh(); nav('budget'); message.info('Như mới cài app'); }}>Như mới cài (chưa ngân sách)</Button>
        <Button size="small" onClick={() => { let i = 1; while (userCount() < userMax()) store.db.cats.push({ id: 'c' + ++store.db.seq, group: 'adhoc', name: 'Mục thử ' + i++, icon: ICONS[i % ICONS.length], color: randColor(), system: false, sort: 50 + i }); store.save(); refresh(); nav('cats'); }}>Tạo đủ {userMax()} danh mục (MSG-10)</Button>
      </div>
      <h4>Thu nhập onboarding (BR-39)</h4>
      <div style={{ display: 'flex', gap: 6 }}><Input size="small" value={inc ? inc.toLocaleString('vi-VN') : ''} placeholder="0 = chưa nhập" onChange={e => setInc(Number(e.target.value.replace(/\D/g, '')) || 0)} />
        <Button size="small" onClick={() => { store.db.income = inc; store.save(); refresh(); }}>Lưu</Button></div>
      <h4>Chưa phân loại ({unc.length})</h4>
      {unc.length ? unc.map(t => <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 6, marginBottom: 4 }}><span>{t.note} · {vnd(t.amount)}</span>
        <Button size="small" onClick={() => { t.catId = store.db.cats.find(c => c.name === 'Ăn uống').id; store.save(); refresh(); }}>Gán Ăn uống</Button></div>)
        : <span className="muted">Không có. Xoá một danh mục tự tạo có giao dịch để thử.</span>}
      <div className="note" style={{ marginTop: 12 }}>Giả lập vì SRS còn [THIẾU]: công thức AI (tỉ lệ cố định trên thu nhập), câu Rolly ở màn chi tiết, làm tròn hạn mức tuần (tới nghìn). Sửa giao dịch là màn TN01, ở đây chỉ có nút "Gán".</div>
    </div>
  );
}

// ===== Router đơn giản: stack màn =====
export default function App() {
  const [stack, setStack] = useState([{ name: 'budget', params: {} }]);
  const [month, setMonth] = useState(NOW);
  const [, refresh] = useReducer(x => x + 1, 0);
  const top = stack[stack.length - 1];
  const nav = (name, params = {}) => setStack(s => name === 'budget' || name === 'cats' ? [{ name, params }] : [...s, { name, params }]);
  const back = () => setStack(s => s.length > 1 ? s.slice(0, -1) : s);
  const screens = {
    budget: <Budget nav={nav} month={month} setMonth={setMonth} focus={top.params.focus} />,
    setBudget: <SetBudget key={JSON.stringify(top.params)} nav={nav} params={top.params} back={back} />,
    detail: <Detail params={top.params} back={back} month={month} />,
    cats: <Categories nav={nav} back={back} />,
    editCat: <EditCat key={JSON.stringify(top.params) + stack.length} params={top.params} back={back} />,
  };
  return (
    <div className="stage">
      <div className="phone">{screens[top.name]}<div className="home-ind" /></div>
      <DevPanel nav={nav} refresh={refresh} />
    </div>
  );
}
