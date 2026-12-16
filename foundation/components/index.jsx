// Tầng DS component: không chứa chữ hay rule nghiệp vụ TN02, dùng lại được cho TN01/TN03.
// Tên component và prop khớp Figma PX 19 › Components › DS Components (id ghi ở từng component).
import React, { useState, useEffect } from 'react';
import './ds.css';

const cx = (...a) => a.filter(Boolean).join(' ');

/** Icon: SVG dùng làm mask, màu theo currentColor. */
export const Icon = ({ src, size = 16, style }) => <i className="ic" style={{ '--m': `url(${src})`, width: size, height: size, ...style }} aria-hidden />;

/** Button 1409:13658. type: primary | secondary | outline | soft | text | link. size: sm | md | lg. */
export const Button = ({ type = 'primary', size = 'md', danger, loading, icon, block, className, children, ...rest }) => (
  <button type="button" className={cx('btn', type, size, danger && 'danger', block && 'block', className)} disabled={rest.disabled || loading} {...rest}>
    {loading ? <span className="spin" /> : icon}{children}
  </button>
);

/** Button icon: nút tròn 44 chứa icon (Header, đóng sheet). Bắt buộc label cho screen reader. */
export const IconButton = ({ icon, label, size = 44, ...rest }) => (
  <button type="button" className="ibtn" aria-label={label} style={{ width: size, height: size }} {...rest}>{icon}</button>
);

/** Input 1410:13115. state: default | error | disabled (focused do :focus-within). onClear = showClearButton. */
export const Input = ({ state = 'default', prefix, suffix, prefixText, suffixText, onClear, className, ...rest }) => (
  <div className={cx('inp', state, className)}>
    {prefix}{prefixText && <span className="affix">{prefixText}</span>}
    <input disabled={state === 'disabled'} aria-invalid={state === 'error' || undefined} {...rest} />
    {suffixText && <span className="affix">{suffixText}</span>}
    {onClear && rest.value ? <button type="button" className="clear" onClick={onClear} aria-label="Xoá nội dung"><Icon src="/assets/ic-clear.svg" size={16} /></button> : null}
    {suffix}
  </div>
);

/** Input dạng select (chạm mở sheet). Cùng khung Input, suffix chevron-down. */
export const SelectInput = ({ value, placeholder = 'Chọn', disabled, onClick }) => (
  <button type="button" className={cx('inp select', disabled && 'disabled')} disabled={disabled} onClick={onClick} style={{ width: '100%' }}>
    <span className={value ? 'val' : 'ph'}>{value || placeholder}</span><Icon src="/assets/ic-chevron-down.svg" size={16} />
  </button>
);

/** Field 1416:25466: nhãn + Input + helperText. status=error đổi màu helperText. */
export const Field = ({ label, required, helperText, status = 'default', children }) => (
  <div className={cx('field', status)}>
    {label && <label>{label}{required && <span className="req"> *</span>}</label>}
    {children}
    {helperText && <span className="help" role={status === 'error' ? 'alert' : undefined}>{helperText}</span>}
  </div>
);

/** Switch 1410:13183. */
export const Switch = ({ checked, onChange, disabled, loading, label }) => (
  <button type="button" role="switch" aria-checked={!!checked} aria-label={label} className="sw" disabled={disabled} onClick={() => onChange?.(!checked)}>
    <span className="knob">{loading && <span className="spin" />}</span>
  </button>
);

/** Avatar 1410:13166. size sm 24 · md 32 · lg 40. type: image | text | icon. */
export const Avatar = ({ size = 'md', src, initials, icon }) => {
  const px = { sm: 24, md: 32, lg: 40 }[size];
  return <span className="av" style={{ width: px, height: px }}>{src ? <img src={src} alt="" /> : initials || icon}</span>;
};

/** Segmented-Group 1429:13412 (2–3 Segmented-Item 1410:13144) + trailing icon. */
export const Segmented = ({ options, value, onChange, trailing }) => (
  <div className="seg" role="group">
    {options.map(o => <button key={o.value} type="button" aria-pressed={o.value === value} disabled={o.disabled} onClick={() => onChange(o.value)}>{o.label}</button>)}
    {trailing}
  </div>
);

/** Status bar (iOS kit, thư viện ngoài). */
export const StatusBar = () => (
  <div className="sb"><b>9:41</b><span><Icon src="/assets/sb-cell.svg" size={19} /><Icon src="/assets/sb-wifi.svg" size={17} /><Icon src="/assets/sb-battery.svg" size={27} /></span></div>
);
export const HomeIndicator = () => <div className="home-ind" />;

/** Header 1425:15990. onBack = showBack, badge = showBadge, actions = showAction1/2. */
export const Header = ({ title, onBack, badge, actions }) => (
  <div className="hdr">
    {onBack && <IconButton label="Quay lại" onClick={onBack} icon={<span style={{ fontSize: 26, lineHeight: 1 }}>‹</span>} />}
    <h1>{title}{badge}</h1>
    {actions && <div className="acts">{actions}</div>}
  </div>
);

/** Scrim 1436:17080: lớp phủ 45% sau sheet / alert. */
export const Scrim = ({ onClick }) => <div className="scrim" onClick={onClick} />;

/** Bottom sheet 1426:13244 (kèm Scrim). children = slot content. Esc để đóng. */
export const BottomSheet = ({ open, onClose, title, description, showClose = true, children }) => {
  useEffect(() => { if (!open) return; const k = e => e.key === 'Escape' && onClose?.(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [open, onClose]);
  if (!open) return null;
  return <>
    <Scrim onClick={onClose} />
    <div className="sheet" role="dialog" aria-modal="true" aria-label={title}>
      <div className="sh-head"><h2>{title}</h2>{showClose && <IconButton label="Đóng" size={32} onClick={onClose} icon={<Icon src="/assets/ic-x.svg" size={16} />} />}</div>
      {description && <p className="sh-desc">{description}</p>}
      <div className="sh-body">{children}</div>
    </div>
  </>;
};

/** Bottom action bar 1426:13264. primary / secondary là props của Button. */
export const BottomActionBar = ({ primary, secondary }) => (
  <div className="bab">
    {secondary && <Button type="secondary" size="lg" {...secondary} />}
    <Button type="primary" size="lg" {...primary} />
  </div>
);

/** Action list item 1429:13400. */
export const ActionListItem = ({ label, selected, danger, onClick }) => (
  <button type="button" className={cx('ali', danger && 'danger')} aria-pressed={selected || undefined} onClick={onClick}>{label}</button>
);

/** Section header 1429:13407. tone: default | muted. */
export const SectionHeader = ({ title, tone = 'default', actionLabel, onAction }) => (
  <div className={cx('sech', tone)}><h3>{title}</h3>{actionLabel && <Button type="link" onClick={onAction}>{actionLabel}</Button>}</div>
);

/** List row 1429:13408: nhãn + Switch. */
export const ListRow = ({ label, checked, onChange, disabled }) => (
  <div className="lrow"><span>{label}</span><Switch checked={checked} onChange={onChange} disabled={disabled} label={label} /></div>
);

/** Banner 1429:13492. tone: ai | success | warning | error. */
export const Banner = ({ text, tone = 'ai', showMascot = true }) => (
  <div className={cx('banner', tone)} role="status">{showMascot && <img src="/assets/mascot-ai-2.png" alt="" />}<span title={text}>{text}</span></div>
);

/** Badge 1436:17087. tone: success | warning | error. */
export const Badge = ({ label, tone = 'success' }) => <span className={cx('badge', tone)}>{label}</span>;

/** Progress ring 1425:15989. status: success | warning | error. Đọc "{x} phần trăm" (SRS §10). */
export const ProgressRing = ({ percent, status = 'success', icon, size = 80, stroke = 12, label }) => {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, p = Math.max(0, Math.min(100, percent));
  return (
    <span className={cx('ring', status)} style={{ width: size, height: size }} role="img" aria-label={`${label ? label + ' ' : ''}${Math.round(percent)} phần trăm`}>
      <svg width={size} height={size}><circle className="track" cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} />
        <circle className="bar" cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${c * p / 100} ${c}`} /></svg>
      {icon}
    </span>
  );
};

/** Empty state 1437:20458. */
export const EmptyState = ({ title, actionLabel, onAction, image = '/assets/robot-full.png' }) => (
  <div className="empty"><img src={image} alt="" /><p>{title}</p>{actionLabel && <Button type="link" onClick={onAction}>{actionLabel}</Button>}</div>
);

/** Category with bg (Components › Danh mục): icon màu `color`, nền = color 10% (BR-38). */
export const CategoryIcon = ({ icon, color, size = 48 }) => (
  <span className="cic" style={{ width: size, height: size, background: `color-mix(in srgb, ${color} 10%, var(--bg-default))`, color }}><Icon src={icon} size={size * .6} style={{ width: '60%', height: '60%' }} /></span>
);

/** Alert (iOS kit, thư viện ngoài): popup xác nhận. */
export const Alert = ({ open, title, message, actions, onClose }) => !open ? null : <>
  <Scrim onClick={onClose} />
  <div className="alert" role="alertdialog" aria-modal="true" aria-label={title}><b>{title}</b><p>{message}</p><div className="row">{actions}</div></div>
</>;

/** Keyboard số (iOS kit). onKey(0–9 | 'bs'). */
export const Keyboard = ({ onKey }) => (
  <div className="kbd">
    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => <button key={k} type="button" onClick={() => onKey(k)}>{k}</button>)}
    <button type="button" className="blank" tabIndex={-1} aria-hidden /><button type="button" onClick={() => onKey(0)}>0</button>
    <button type="button" className="bs" onClick={() => onKey('bs')} aria-label="Xoá">⌫</button>
  </div>
);

/** Toast: prototype tự thêm, Figma chưa có component. useToast() → [node, show(text)]. */
export function useToast() {
  const [t, setT] = useState(null);
  useEffect(() => { if (!t) return; const id = setTimeout(() => setT(null), 1800); return () => clearTimeout(id); }, [t]);
  return [t && <div className="toast" role="status">{t.text}</div>, text => setT({ text })];
}
