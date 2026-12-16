// Màn TN02 (tầng Screen): mỗi màn = 1 Template + snowflake/DS trong slot, giống page TN-02 trong Figma.
// Rule nghiệp vụ lấy từ doc/ba/srs/srs-tn02.md (BR/MSG ghi cạnh dòng code).
import React, { createContext, useContext, useEffect, useReducer, useState } from 'react';
import { Alert, Banner, BottomSheet, Button, CategoryIcon, EmptyState, Field, HomeIndicator, Icon, IconButton, Input, Segmented, SelectInput, StatusBar, Header, useToast } from '@foundation/components/index.jsx';
import { AiBudgetConfirm, AiBudgetSuggestion, AiSuggestionItem, BudgetCard, BudgetCardNotYet, BudgetChart, BudgetForm, BudgetSummary, CategoryGroup, CategoryIconPicker, CategoryItem, MonthBar, StatusBadge, TransactionCard, TransactionDayGroup } from '../snowflakes/index.jsx';
import { ActionSheet, ContentPage, FormPage, PickerSheet } from '@foundation/templates/index.jsx';
import { CFG, GROUPS, ICONS, NOW, TODAY_S, addM, aiSuggest, budgetOf, cat, catsIn, contrast, daysLeftMonth, dim, dmy, groupName, isExp, limitOf, mLabel, randColor, spent, spentM, status, store, userCount, userMax, vnd, weekLimit, weekRange } from './data.js';
import './prototype.css';

const Ctx = createContext(null);
const useApp = () => useContext(Ctx);
const HelpBtn = () => <IconButton label="Trợ giúp" icon={<Icon src="/assets/ic-help.svg" size={24} />} />;

// Picker sheet mode=single: chọn danh mục theo nhóm (SCR-08 #1, SCR-04)
function CatPicker({ open, onClose, onPick, filter = () => true, disabled = () => '', onCreate, selected }) {
  const [q, setQ] = useState('');
  return (
    <PickerSheet open={open} onClose={onClose} title="Chọn danh mục" search={q} onSearch={setQ} onCreate={onCreate}>
      {GROUPS.map(([g, n]) => {
        const cs = catsIn(g).filter(c => filter(c) && c.name.toLowerCase().includes(q.toLowerCase()));
        return cs.length ? <CategoryGroup key={g} title={n}>{cs.map(c => { const d = disabled(c);
          return <CategoryItem key={c.id} c={c} type={selected === c.id ? 'Selected' : 'Default'} disabled={!!d} title={d || undefined} onClick={() => !d && onPick(c)} />; })}</CategoryGroup> : null;
      })}
    </PickerSheet>
  );
}

// ===== SCR-07 Ngân sách · Content page =====
function Budget({ params }) {
  const { nav, toast, month: m, setMonth, refresh } = useApp();
  const [more, setMore] = useState(params.more ? cat(params.more) : null);
  const [ai, setAi] = useState(params.ai ? aiSuggest()[0] || null : null);
  const ro = m !== NOW;
  const act = store.db.budgets.filter(b => b.start <= m).map(b => { const s = spentM(b.catId, m), l = limitOf(b, m); return { ...b, s, l, p: s / l, st: status(s / l) }; }).sort((a, b) => b.p - a.p);
  const notYet = store.db.budgets.filter(b => b.start > m);
  const canAdd = !ro && store.db.cats.filter(isExp).some(c => !budgetOf(c.id)); // SCR-07 #3
  const sug = ro ? [] : aiSuggest();
  const empty = !store.db.budgets.length && !ro;
  const worst = act[0]?.st, mo = Number(m.slice(5));
  const bannerText = !act.length ? '' : worst === 'BINH_THUONG' ? `✨Ngân sách tháng ${mo} của bạn đang được kiểm soát tốt!! ✨` : `${cat(act[0].catId).name} ${worst === 'DA_VUOT' ? 'đã vượt' : 'sắp vượt'} ngân sách tháng ${mo}. Cùng xem lại nhé!`;
  const aiStrip = sug.length > 0 && <AiBudgetSuggestion>{sug.map(s => <AiSuggestionItem key={s.c.id} c={s.c} amount={s.amount} onCreate={() => setAi(s)} />)}</AiBudgetSuggestion>;
  const header = { title: 'Ngân sách', actions: <><IconButton label="Lịch sử" icon={<Icon src="/assets/ic-history.svg" size={24} />} /><HelpBtn /></> };

  const overlay = <>
    <ActionSheet open={!!more} onClose={() => setMore(null)} title="Chọn hành động" items={more ? [
      { label: 'Chỉnh sửa', onClick: () => { setMore(null); nav('setBudget', { catId: more.id, edit: true }); } },
      { label: 'Xoá', danger: true, onClick: () => { // BR-41: xoá ngay, không xác nhận
        store.db.budgets = store.db.budgets.filter(b => b.catId !== more.id); store.save(); toast(`Đã xoá ngân sách ${more.name}`); setMore(null); refresh(); } },
    ] : []} />
    {/* MSG-28 · Bottom sheet + AI budget confirm (chưa có template Confirm sheet) */}
    <BottomSheet open={!!ai} onClose={() => setAi(null)} title="Tạo ngân sách">
      {ai && <AiBudgetConfirm c={ai.c} amount={ai.amount}
        onEdit={() => { const s = ai; setAi(null); nav('setBudget', { catId: s.c.id, amount: s.amount }); }}
        onAgree={() => { store.db.budgets.push({ catId: ai.c.id, amount: ai.amount, start: NOW, over: {} }); store.save(); toast(`Đã tạo ngân sách ${ai.c.name}`); setAi(null); refresh(); }} />}
    </BottomSheet>
  </>;

  if (empty) return ( // SCR-07 #4 màn trống · MSG-13
    <ContentPage header={header} overlay={overlay}
      top={<>{aiStrip}<Banner text="Đặt Ngân sách giúp tiết kiệm nhiều hơn. Không lo chi vượt, nhắc nhở kịp lúc" /></>}
      list={<CategoryGroup title="Tạo ngân sách theo danh mục">
        {store.db.cats.filter(isExp).slice(0, 17).map(c => <CategoryItem key={c.id} tile c={c} onClick={() => nav('setBudget', { catId: c.id })} />)}
        <CategoryItem tile type="Add" onClick={() => nav('setBudget', {})} />
      </CategoryGroup>} />
  );
  return (
    <ContentPage header={header} overlay={overlay}
      top={<>
        {bannerText && <Banner text={bannerText} tone={worst === 'BINH_THUONG' ? 'ai' : 'error'} />}
        <MonthBar month={mLabel(m)} daysLeft={ro ? 'Chỉ xem' : `Còn ${daysLeftMonth()} ngày`} onPrev={() => setMonth(addM(m, -1))} onNext={() => setMonth(addM(m, 1))} nextDisabled={!ro} onCreate={canAdd ? () => nav('setBudget', {}) : null} />
      </>}
      list={<>
        {act.map(b => { const c = cat(b.catId);
          return <BudgetCard key={c.id} c={c} limit={b.l} spent={b.s} st={b.st} focus={params.focus === c.id} onClick={() => nav('detail', { catId: c.id })} onMore={ro ? null : () => setMore(c)} />; })}
        {notYet.map(b => <BudgetCardNotYet key={b.catId} c={cat(b.catId)} />)}
        {ro && !act.length && !notYet.length && <EmptyState title="Không có ngân sách trong tháng này." />}
        {aiStrip}
      </>} />
  );
}

// ===== SCR-08 Tạo / chỉnh sửa ngân sách · Form page =====
function SetBudget({ params }) {
  const { nav, back, toast } = useApp();
  const b = params.edit ? budgetOf(params.catId) : null;
  const [catId, setCatId] = useState(params.catId || null);
  const [amount, setAmount] = useState(b ? limitOf(b, NOW) : params.amount || 0);
  const [repeat, setRepeat] = useState(true);
  const [pick, setPick] = useState(params.sheet === 'pick');
  const key = k => setAmount(a => k === 'bs' ? Math.floor(a / 10) : Math.min(999999999999, a * 10 + k));
  const save = () => {
    if (b) { if (repeat) { b.amount = amount; delete b.over[NOW]; } else b.over[NOW] = amount; } // BR-42
    else store.db.budgets.push({ catId, amount, start: NOW, over: {} }); // BR-17
    store.save(); toast(b ? 'Đã lưu ngân sách' : 'Đã tạo ngân sách'); back();
  };
  return (
    <FormPage header={{ title: b ? 'Chỉnh sửa ngân sách' : 'Tạo ngân sách', onBack: back }} keyboard={key}
      actions={{ primary: { children: b ? 'Lưu lại' : 'Tạo mới', disabled: !(catId && amount > 0), onClick: save } }} // SCR-08 #4
      overlay={<CatPicker open={pick} onClose={() => setPick(false)} selected={catId} filter={isExp} disabled={x => budgetOf(x.id) ? 'Đã có ngân sách' : ''}
        onPick={x => { setCatId(x.id); setPick(false); }} onCreate={() => { setPick(false); nav('editCat', {}); }} />}>
      <BudgetForm c={catId && cat(catId)} categoryEditable={!b} onPickCategory={() => setPick(true)} amount={amount} onClearAmount={() => setAmount(0)} showRepeat={!!b} repeat={repeat} onRepeat={setRepeat} />
    </FormPage>
  );
}

// ===== SCR-12 Chi tiết ngân sách · Content page =====
function Detail({ params }) {
  const { back, month: m } = useApp();
  const c = cat(params.catId), b = budgetOf(params.catId);
  const [mode, setMode] = useState(params.mode || 'month'); // [THIẾU: mặc định Tuần hay Tháng]
  if (!c || !b) return null;
  const wk = mode === 'week', [ws, we] = weekRange();
  const from = wk ? ws : `${m}-01`, to = wk ? we : `${m}-${String(dim(m)).padStart(2, '0')}`;
  const n = wk ? 7 : dim(m), limit = wk ? weekLimit(limitOf(b, NOW), NOW) : limitOf(b, m); // BR-40
  const s = spent(c.id, from, to), st = status(s / limit), pct = Math.round(s / limit * 100);
  const left = wk ? Math.max(0, Math.round((new Date(we) - new Date(TODAY_S)) / 864e5)) : m === NOW ? daysLeftMonth() : 0;
  const days = Array.from({ length: n }, (_, i) => { const d = new Date(from); d.setDate(d.getDate() + i); return d.toISOString().slice(0, 10); });
  const tx = store.db.txns.filter(t => t.catId === c.id && t.date >= from && t.date <= to).sort((a, b) => b.date.localeCompare(a.date));
  const byDay = tx.reduce((g, t) => ((g[t.date] ||= []).push(t), g), {});
  const mo = Number(m.slice(5));
  // [THIẾU: bộ câu Rolly theo trạng thái] — câu tạm, giữ "không phán xét" (PRD §4.4)
  const msg = { BINH_THUONG: `✨Ngân sách ${wk ? 'tuần này' : 'tháng ' + mo} của bạn đang được kiểm soát tốt!! ✨`, SAP_VUOT: `${c.name} đã dùng ${pct}% ngân sách ${wk ? 'tuần' : 'tháng'}, còn ${vnd(limit - s)} nhé.`,
    DA_VUOT: `${c.name} ${wk ? 'tuần này' : 'tháng này'} vượt ${vnd(s - limit)} rồi. Còn ${left} ngày nữa, mình giữ nhẹ lại nhé?` }[st];
  return (
    <ContentPage header={{ title: c.name, onBack: back, badge: <StatusBadge st={st} />, actions: <HelpBtn /> }}
      top={<>
        <Segmented value={mode} onChange={setMode} options={[{ label: 'Tuần này', value: 'week' }, { label: `Tháng ${mo}`, value: 'month' }]}
          trailing={<button type="button" className="trail" aria-label="Chọn khoảng thời gian"><Icon src="/assets/ic-calendar.svg" size={20} /></button>} />
        {tx.length > 0 && <Banner text={msg} tone={st === 'BINH_THUONG' ? 'success' : 'error'} />}
        <BudgetSummary c={c} spent={s} limit={limit} st={st} daysLeft={left} />
        <BudgetChart values={days.map(d => spent(c.id, d, d))} avg={Math.round(limit / n / 1000) * 1000} labels={wk ? ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'] : ['01', '04', '08', '12', '16', '20', '24', '28']} />
      </>}
      sectionHeader={{ title: wk ? `Giao dịch từ ${dmy(ws)} - ${dmy(we)}` : `Giao dịch tháng ${mo}/${m.slice(0, 4)}` }}
      list={tx.length ? Object.entries(byDay).map(([d, ts]) => <TransactionDayGroup key={d} date={dmy(d)}>{ts.map(t => <TransactionCard key={t.id} c={c} note={t.note} amount={t.amount} />)}</TransactionDayGroup>)
        : <EmptyState title="Chưa có giao dịch được lưu" actionLabel="Ghi chép ngay!" />} />
  );
}

// ===== SCR-05 Quản lý danh mục · chưa có template =====
function Categories() {
  const { nav, back } = useApp();
  const [q, setQ] = useState('');
  const [drag, setDrag] = useState(null);
  const [, force] = useReducer(x => x + 1, 0);
  const full = userCount() >= userMax(); // BR-12
  const reorder = ids => { ids.forEach((id, i) => { cat(id).sort = i; }); store.save(); force(); };
  return (
    <div className="page-white">
      <StatusBar /><Header title="Quản lý danh mục" onBack={back} />
      <div className="pad">
        <div className="t-search">
          <Input value={q} onChange={e => setQ(e.target.value)} onClear={() => setQ('')} placeholder="Tìm kiếm" prefix={<Icon src="/assets/ic-search.svg" size={16} />} aria-label="Tìm kiếm" />
          <Button type="soft" disabled={full} style={{ width: 114, height: 48 }} onClick={() => nav('editCat', {})}>Tạo mới</Button>
        </div>
        {full && <p className="err" role="alert">Bạn đã tạo đủ {userMax()} danh mục. Xoá bớt danh mục tự tạo để thêm mới</p> /* MSG-10 */}
        {GROUPS.map(([g, n]) => { const cs = catsIn(g).filter(c => c.name.toLowerCase().includes(q.toLowerCase())); if (!cs.length) return null;
          return <CategoryGroup key={g} title={n}>{cs.map((c, i) =>
            <CategoryItem key={c.id} c={c} removable={!c.system} onRemove={() => nav('editCat', { id: c.id, del: true })}
              draggable onDragStart={() => setDrag(c.id)} onDragOver={e => e.preventDefault()}
              onDrop={() => { if (!drag || cat(drag).group !== g || drag === c.id) return; const ids = cs.map(x => x.id).filter(x => x !== drag); ids.splice(i, 0, drag); reorder(ids); }}
              onClick={() => nav('editCat', { id: c.id })}
              onKeyDown={e => { // thao tác thay thế kéo thả (SRS §10)
                if (e.key === 'Enter') nav('editCat', { id: c.id });
                const d = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0; if (!d || !cs[i + d]) return;
                const ids = cs.map(x => x.id); [ids[i], ids[i + d]] = [ids[i + d], ids[i]]; reorder(ids); }}
              aria-label={`${c.name}${c.system ? '' : ', tự tạo'}. Mũi tên trái phải để di chuyển`} />)}</CategoryGroup>; })}
      </div>
    </div>
  );
}

// ===== SCR-06 Tạo / sửa danh mục · Form page =====
function EditCat({ params }) {
  const { back, toast } = useApp();
  const c = params.id ? cat(params.id) : null;
  const sys = c?.system; // BR-13: hệ thống chỉ xem
  const [f, setF] = useState(() => ({ name: c?.name || params.name || '', group: c?.group || params.group || '', icon: c?.icon || ICONS[0], color: c?.color || randColor() })); // BR-38
  const [sheet, setSheet] = useState(params.sheet || null);
  const [err, setErr] = useState('');
  const [del, setDel] = useState(!!params.del);
  const ok = contrast(f.color) >= CFG.minContrast;
  const can = f.name.trim() && f.group && ok;
  const save = () => {
    const name = f.name.trim();
    if (store.db.cats.some(x => x.group === f.group && x.id !== c?.id && x.name.toLowerCase() === name.toLowerCase())) return setErr('Đã có danh mục tên này'); // MSG-09
    if (c) { if (c.group !== f.group) c.sort = catsIn(f.group).length; Object.assign(c, { ...f, name }); }
    else store.db.cats.push({ id: 'c' + ++store.db.seq, ...f, name, system: false, sort: catsIn(f.group).length });
    store.save(); toast(c ? 'Đã lưu thay đổi' : `Đã tạo danh mục ${name}`); back();
  };
  const n = c ? store.db.txns.filter(t => t.catId === c.id).length : 0;
  const doDelete = () => { // BR-15
    store.db.txns.forEach(t => { if (t.catId === c.id) t.catId = 'unc'; });
    store.db.budgets = store.db.budgets.filter(b => b.catId !== c.id);
    store.db.cats = store.db.cats.filter(x => x.id !== c.id);
    store.save(); toast(`Đã xoá "${c.name}"${n ? `, ${n} giao dịch sang Chưa phân loại` : ''}`); setDel(false); back();
  };
  const close = () => setSheet(null);
  return (
    <FormPage header={{ title: c ? 'Thông tin danh mục' : 'Tạo danh mục', onBack: back }}
      actions={sys ? null : { primary: { children: c ? 'Lưu thay đổi' : 'Tạo mới', disabled: !can, onClick: save }, secondary: c ? { children: 'Xoá', onClick: () => setDel(true) } : null }}
      overlay={<>
        <ActionSheet open={sheet === 'act'} onClose={close} title="Chọn hành động" items={[{ label: 'Thay đổi biểu tượng', onClick: () => setSheet('icon') }, { label: 'Thay đổi màu', onClick: () => setSheet('color') }]} />
        <PickerSheet open={sheet === 'icon'} onClose={close} title="Thay đổi biểu tượng" mode="icon">
          {ICONS.map(i => <button key={i} type="button" className="icpick" aria-pressed={i === f.icon} onClick={() => { setF({ ...f, icon: i }); close(); }}><CategoryIcon icon={i} color={f.color} /></button>)}
        </PickerSheet>
        {/* Thay đổi màu: Figma dùng Color Picker của iOS kit; web dùng input color gốc (iOS hiện đúng picker hệ thống) */}
        <BottomSheet open={sheet === 'color'} onClose={close} title="Thay đổi màu">
          <div className="colorpick"><CategoryIcon icon={f.icon} color={f.color} size={72} /><input type="color" value={f.color} onChange={e => setF({ ...f, color: e.target.value })} aria-label="Chọn màu" />
            <div style={{ display: 'flex', gap: 16, width: '100%' }}><Button type="secondary" size="lg" block onClick={() => setF({ ...f, color: randColor() })}>Ngẫu nhiên</Button><Button size="lg" block onClick={close}>Xong</Button></div></div>
        </BottomSheet>
        <ActionSheet open={sheet === 'group'} onClose={close} title="Chọn nhóm" items={GROUPS.map(([g, nm]) => ({ label: nm, selected: g === f.group, onClick: () => { setF({ ...f, group: g }); setErr(''); close(); } }))} />
        <Alert open={del && !!c} onClose={() => setDel(false)} title={`Xoá danh mục "${c?.name}"?`} /* MSG-11 */
          message={`${n ? `${n} giao dịch của danh mục này sẽ chuyển sang "Chưa phân loại". ` : ''}Ngân sách của danh mục sẽ bị xoá.`}
          actions={<><Button type="secondary" danger size="lg" onClick={doDelete}>Xoá</Button><Button type="soft" size="lg" onClick={() => setDel(false)}>Đóng</Button></>} />
      </>}>
      <CategoryIconPicker c={f} showChange={!sys} onChange={() => setSheet('act')} />
      {!ok && <p className="err" style={{ textAlign: 'center' }}>Màu chưa đủ tương phản ({contrast(f.color).toFixed(1)}:1, cần ≥ {CFG.minContrast}:1)</p>}
      <Field label="Tên danh mục" helperText={err} status={err ? 'error' : 'default'}>
        <Input value={f.name} maxLength={30} state={sys ? 'disabled' : err ? 'error' : 'default'} placeholder="Nhập tên" onChange={e => { setF({ ...f, name: e.target.value }); setErr(''); }} aria-label="Tên danh mục" />
      </Field>
      <Field label="Thuộc nhóm"><SelectInput value={f.group && groupName(f.group)} disabled={sys} onClick={() => setSheet('group')} /></Field>
      {sys && <p className="muted" style={{ margin: 0 }}>Danh mục do app tạo sẵn, không chỉnh sửa và không xoá được.</p>}
    </FormPage>
  );
}

// ===== Giả lập TN01 (ngoài phạm vi): Menu và SCR-04 Thêm giao dịch, chỉ để nối điểm vào =====
function Menu() {
  const { nav } = useApp();
  return <ContentPage header={{ title: 'Cài đặt' }} top={<p className="muted" style={{ margin: 0 }}>Màn TN01 giả lập</p>}
    list={<div className="t-items"><Button type="secondary" size="lg" block onClick={() => nav('cats')}>Quản lý danh mục</Button><Button type="secondary" size="lg" block onClick={() => nav('budget')}>Ngân sách</Button></div>} />;
}
function AddTxn({ params }) {
  const { nav, back, toast } = useApp();
  const [catId, setCatId] = useState(null);
  const [pick, setPick] = useState(params.sheet === 'pick');
  return (
    <FormPage header={{ title: 'Thêm giao dịch', onBack: back }} actions={{ primary: { children: 'Lưu', disabled: !catId, onClick: () => toast('Giả lập TN01, không lưu') } }}
      overlay={<CatPicker open={pick} onClose={() => setPick(false)} selected={catId} filter={c => c.id !== 'unc'} onPick={x => { setCatId(x.id); setPick(false); }} onCreate={() => { setPick(false); nav('editCat', {}); }} />}>
      <p className="muted" style={{ margin: 0 }}>SCR-04 (TN01) giả lập tối thiểu</p>
      <Field label="Danh mục"><SelectInput value={catId && cat(catId).name} onClick={() => setPick(true)} /></Field>
    </FormPage>
  );
}

const SCREENS = { budget: Budget, setBudget: SetBudget, detail: Detail, cats: Categories, editCat: EditCat, menu: Menu, addTxn: AddTxn };
const ROOTS = ['budget', 'menu'];

/** Điện thoại prototype. jump = { prep?, month?, stack: [[tên màn, params | () => params], …] } để nhảy tới 1 bước flow. */
export function Prototype({ jump, theme }) {
  const [stack, setStack] = useState([{ name: 'budget', params: {} }]);
  const [month, setMonth] = useState(NOW);
  const [v, refresh] = useReducer(x => x + 1, 0);
  const [toastNode, toast] = useToast();
  useEffect(() => {
    if (!jump) return;
    jump.prep?.();
    setMonth(jump.month ? addM(NOW, jump.month) : NOW);
    setStack(jump.stack.map(([name, p]) => ({ name, params: (typeof p === 'function' ? p() : p) || {} })));
    refresh();
  }, [jump]);
  const top = stack[stack.length - 1];
  const nav = (name, params = {}) => setStack(s => ROOTS.includes(name) ? [{ name, params }] : [...s, { name, params }]);
  const back = () => setStack(s => s.length > 1 ? s.slice(0, -1) : s);
  const S = SCREENS[top.name];
  return (
    <Ctx.Provider value={{ nav, back, toast, month, setMonth, refresh }}>
      <div className="phone" data-theme={theme}><S key={`${stack.length}-${JSON.stringify(top.params)}-${v}`} params={top.params} />{toastNode}<HomeIndicator /></div>
    </Ctx.Provider>
  );
}
