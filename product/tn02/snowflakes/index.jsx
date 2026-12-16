// Tầng Snowflake: hình dạng là component nhưng gắn rule/ngữ cảnh TN02 (BR-11, 18, 20, 40, 42…).
// Chỉ ghép từ DS component + token. Tên khớp Figma PX 19 › Snowflakes (id ghi ở từng component).
import React from 'react';
import { Badge, Button, CategoryIcon, Field, Icon, Input, ListRow, ProgressRing, SectionHeader } from '@foundation/components/index.jsx';
import { LABEL, vnd } from '../prototype/data.js';
import './snowflakes.css';

// BR-18: BINH_THUONG < 80% · SAP_VUOT 80–100% · DA_VUOT > 100% → tone của DS
export const TONE = { BINH_THUONG: 'success', SAP_VUOT: 'warning', DA_VUOT: 'error' };
export const StatusBadge = ({ st }) => <Badge tone={TONE[st]} label={LABEL[st]} />;
const RingIcon = ({ c, size }) => <Icon src={c.icon} size={size * .4} style={{ color: 'var(--icon-default)' }} />;

/** Budget card 1432:13001 · SCR-07. status theo BR-18; "…" mở Chọn hành động. */
export const BudgetCard = ({ c, limit, spent, st, onClick, onMore, focus }) => {
  const pct = Math.round(spent / limit * 100), over = spent > limit;
  return (
    <div className={`bcard ${focus ? 'focus' : ''}`} role="button" tabIndex={0} onClick={onClick} onKeyDown={e => e.key === 'Enter' && onClick?.()}>
      <ProgressRing percent={pct} status={TONE[st]} label={c.name} icon={<RingIcon c={c} size={80} />} />
      <div className="body">
        <div className="t1">{c.name}</div>
        <div className="row"><span className="muted">Hạn mức:</span><span>{vnd(limit)}</span></div>
        <div className="row"><span className="muted">{over ? 'Vượt:' : 'Còn lại:'}</span><span className={st === 'BINH_THUONG' ? 'v-ok' : 'v-bad'}>{vnd(Math.abs(limit - spent))}</span></div>
      </div>
      <StatusBadge st={st} />
      {onMore && <button type="button" className="more" aria-label={`Thao tác ${c.name}`} onClick={e => { e.stopPropagation(); onMore(); }}><Icon src="/assets/ic-ellipsis.svg" size={16} /></button>}
    </div>
  );
};
/** Budget card trạng thái "chưa đặt trong tháng này" (trước start_month). [THIẾU trong Figma] */
export const BudgetCardNotYet = ({ c }) => (
  <div className="bcard" style={{ alignItems: 'center', cursor: 'default' }}><CategoryIcon {...c} /><div className="body"><div className="t1">{c.name}</div><div className="muted">Chưa đặt ngân sách trong tháng này</div></div></div>
);

/** Month bar 1432:13009 · showDaysLeft tắt khi xem tháng đã qua (UC-05 A4). */
export const MonthBar = ({ month, daysLeft, onPrev, onNext, nextDisabled, onCreate }) => (
  <div className="mbar">
    <div style={{ flex: 1 }}>
      <div className="mrow"><Button type="text" size="sm" onClick={onPrev} aria-label="Tháng trước">‹</Button><b>{month}</b><Button type="text" size="sm" disabled={nextDisabled} onClick={onNext} aria-label="Tháng sau">›</Button></div>
      <div className="muted" style={{ paddingLeft: 8 }}>{daysLeft}</div>
    </div>
    {onCreate && <Button type="outline" style={{ width: 120 }} onClick={onCreate}>Tạo mới</Button>}
  </div>
);

/** AI suggestion item 1432:13021 · BR-20. */
export const AiSuggestionItem = ({ c, amount, onCreate }) => (
  <div className="aicard">
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><CategoryIcon {...c} size={40} /><div><div className="nm">{c.name}</div><div className="am">{amount.toLocaleString('vi-VN')} đ</div></div></div>
    <Button type="outline" block onClick={onCreate}>Tạo ngay</Button>
  </div>
);

/** AI budget suggestion 1432:13062 · slot items cuộn ngang. */
export const AiBudgetSuggestion = ({ children, headline = 'gợi ý tạo Ngân sách theo mức thu nhập' }) => (
  <div className="ai-strip">
    <div className="lbl"><img src="/assets/mascot-ai-2.png" alt="" /><span><b>Rolly AI</b> {headline}</span></div>
    <div className="hs">{children}</div>
  </div>
);

/** AI budget confirm 1436:17356 · nội dung MSG-28. */
export const AiBudgetConfirm = ({ c, amount, onEdit, onAgree }) => (
  <div>
    <div className="aiconf-art">
      <span className="glow"><img src="/assets/ai-glow.svg" alt="" /><CategoryIcon {...c} size={104} /></span>
      <img src="/assets/robot-full.png" alt="" className="robot" />
    </div>
    <p className="aiconf-msg">Ngân sách <b>{c.name} {vnd(amount)}</b> mỗi tháng đã sẵn sàng. Áp dụng hằng tháng cho tới khi bạn thay đổi.</p>
    <div style={{ display: 'flex', gap: 16 }}><Button type="outline" size="lg" block onClick={onEdit}>Chỉnh sửa</Button><Button size="lg" block onClick={onAgree}>Đồng ý</Button></div>
  </div>
);

/** Budget form 1437:17235 · SCR-08. categoryEditable=false khi sửa; showRepeat khi sửa (BR-42). */
export const BudgetForm = ({ c, categoryEditable, onPickCategory, amount, onClearAmount, showRepeat, repeat, onRepeat }) => (
  <div className="fcard">
    <button type="button" className="catpick" onClick={categoryEditable ? onPickCategory : undefined} disabled={!categoryEditable} aria-label="Chọn danh mục">
      {c ? <CategoryIcon {...c} size={56} /> : <span className="cic" style={{ width: 56, height: 56, background: 'var(--bg-muted)' }} />}
      <span><span className="muted">Danh mục</span><br /><b className="ts-heading-md">{c ? c.name : 'Chọn danh mục'}</b>{categoryEditable && <Icon src="/assets/ic-chevron-down.svg" size={12} style={{ marginLeft: 8 }} />}</span>
    </button>
    <Field label="Ngân sách chi tiêu trong tháng">
      <Input readOnly value={amount ? `đ ${amount.toLocaleString('vi-VN')}` : ''} placeholder="đ 0" onClear={onClearAmount} className="focus" />
    </Field>
    {showRepeat ? <ListRow label="Lặp lại hàng tháng cho tới khi thay đổi" checked={repeat} onChange={onRepeat} />
      : <div className="muted">Áp dụng hằng tháng cho tới khi bạn thay đổi</div>}
  </div>
);

/** Budget summary 1432:13173 · SCR-12. */
export const BudgetSummary = ({ c, spent, limit, st, daysLeft }) => {
  const over = spent > limit;
  return (
    <div className="sum">
      <ProgressRing percent={spent / limit * 100} status={TONE[st]} size={72} label={c.name} icon={<RingIcon c={c} size={72} />} />
      <div><span className="muted">Đã chi:</span><span className="ts-heading-sm">-{vnd(spent)}</span><span className="muted ts-body-sm">/ {vnd(limit)}</span></div>
      <div><span className="muted">{over ? 'Vượt:' : 'Còn lại:'}</span><span className={st === 'BINH_THUONG' ? 'v-ok' : 'v-bad'}>{over ? '-' : ''}{vnd(Math.abs(limit - spent))}</span><span className="muted ts-body-sm">tiêu trong {daysLeft} ngày tới</span></div>
    </div>
  );
};

/** Budget chart 1432:13315 + legend 1432:13323 · cột theo ngày + đường hạn mức TB/ngày (BR-40, [THIẾU công thức]). */
export const BudgetChart = ({ values, avg, labels }) => {
  const max = Math.max(avg * 2.2, ...values) || 1;
  return <>
    <div className="chart" role="img" aria-label="Biểu đồ chi tiêu theo ngày">
      <div className="bars">{values.map((v, i) => <i key={i} style={{ height: `${v / max * 100}%`, opacity: v ? 1 : 0 }} />)}</div>
      <div className="avg" style={{ bottom: 26 + avg / max * 134 }}><b>{vnd(avg)}</b></div>
      <div className="xlab">{labels.map(x => <span key={x}>{x}</span>)}</div>
    </div>
    <div className="legend"><span><i className="sw-bar" />Chi tiêu</span><span><i className="sw-avg" />Hạn mức trung bình/ngày</span></div>
  </>;
};

/** Card/Log lịch sử GD 98:38934 (dùng chung TN01) + Tag 98:38467. */
export const TransactionCard = ({ c, note, amount }) => (
  <div className="txc">
    <CategoryIcon {...c} size={40} />
    <div style={{ flex: 1 }}><div className="n">{note}</div><span className="ctag" style={{ background: `color-mix(in srgb, ${c.color} 10%, var(--bg-default))` }}>{c.name}<Icon src="/assets/ic-chevron-down.svg" size={8} /></span></div>
    <span className="a">-{vnd(amount)}</span><Icon src="/assets/ic-edit.svg" size={16} style={{ color: 'var(--icon-secondary)' }} />
  </div>
);

/** Transaction day group 1432:13371 · slot items. */
export const TransactionDayGroup = ({ date, children }) => (
  <div className="txg"><SectionHeader title={date} tone="muted" /><div className="stack">{children}</div></div>
);

/** Item Danh mục 130:53700 · Type Default | Selected | Add · removable · disabled (đã có ngân sách). */
export const CategoryItem = ({ c, type = 'Default', removable, onRemove, disabled, tile, ...rest }) => (
  <div className={`citem ${tile ? 'tile' : ''} ${type === 'Add' ? 'add' : ''}`} role="button" tabIndex={0} aria-pressed={type === 'Selected' || undefined} aria-disabled={disabled || undefined}
    onKeyDown={e => e.key === 'Enter' && rest.onClick?.(e)} {...rest}>
    {type === 'Add' ? <span className="cic addic">+</span> : <CategoryIcon {...c} size={tile ? 48 : 48} />}
    <span className="nm">{type === 'Add' ? 'Thêm mới' : c.name}</span>
    {removable && <button type="button" className="xb" aria-label={`Xoá ${c.name}`} onClick={e => { e.stopPropagation(); onRemove(); }}><Icon src="/assets/ic-x.svg" size={12} /></button>}
  </div>
);

/** Category group 1432:13422 · một nhóm BR-11: Section header + lưới items. */
export const CategoryGroup = ({ title, children }) => (
  <div className="cgroup"><SectionHeader title={title} /><div className="grid4">{children}</div></div>
);

/** Category icon picker 1432:13429 · SCR-06. showChange tắt với danh mục hệ thống (BR-13). */
export const CategoryIconPicker = ({ c, showChange, onChange }) => (
  <div className="cip"><CategoryIcon {...c} size={56} />{showChange && <Button type="link" onClick={onChange}>Thay đổi</Button>}</div>
);
