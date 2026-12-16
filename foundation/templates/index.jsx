// Tầng Template: khung màn lặp ≥ 3 lần, không gắn nghiệp vụ. Nội dung (snowflake / DS) thả vào slot = children / props.
// Khớp Figma PX 19 › Templates › DS Templates.
import React from 'react';
import { ActionListItem, BottomActionBar, BottomSheet, Button, Header, Icon, Input, Keyboard, SectionHeader, StatusBar } from '../components/index.jsx';
import './templates.css';

/** Form page 1443:17089: Status bar → Header → slot form → Bottom action bar → Keyboard (showKeyboard). */
export const FormPage = ({ header, children, actions, keyboard, overlay }) => (
  <div className="t-form">
    <StatusBar /><Header {...header} />
    <div className="slot-form">{children}</div>
    {actions && <BottomActionBar {...actions} />}
    {keyboard && <Keyboard onKey={keyboard} />}
    {overlay}
  </div>
);

/** Action sheet 1443:17300: Bottom sheet + danh sách Action list item (đặt trên nền là màn đang đứng). */
export const ActionSheet = ({ open, onClose, title, items }) => (
  <BottomSheet open={open} onClose={onClose} title={title}>
    <div className="t-items">{items.map(i => <ActionListItem key={i.label} {...i} />)}</div>
  </BottomSheet>
);

/** Picker sheet 1443:17684. mode: icon | single | multi. search/onCreate = hàng tìm kiếm; multi có footer. */
export const PickerSheet = ({ open, onClose, title, mode = 'single', search, onSearch, onCreate, onClear, onApply, children }) => (
  <BottomSheet open={open} onClose={onClose} title={title}>
    {mode !== 'icon' && <div className="t-search">
      <Input value={search} onChange={e => onSearch?.(e.target.value)} placeholder="Tìm kiếm" prefix={<Icon src="/assets/ic-search.svg" size={16} />} onClear={() => onSearch?.('')} aria-label="Tìm kiếm" />
      {onCreate && <Button type="soft" onClick={onCreate} style={{ width: 114, height: 48 }}>Tạo mới</Button>}
    </div>}
    <div className={mode === 'icon' ? 't-icongrid' : 't-groups'}>{children}</div>
    {mode === 'multi' && <div className="t-foot"><Button type="secondary" size="lg" block onClick={onClear}>Xoá bộ lọc</Button><Button size="lg" block onClick={onApply}>Áp dụng</Button></div>}
  </BottomSheet>
);

/** Content page 1448:14176: Status bar, Header, slot top (nền trắng), Section header (tuỳ chọn), slot list (nền xám). */
export const ContentPage = ({ header, top, sectionHeader, list, after, overlay }) => (
  <div className="t-content">
    <div className="t-top-wrap"><StatusBar /><Header {...header} /><div className="slot-top">{top}</div></div>
    {sectionHeader && <div className="t-lh"><SectionHeader {...sectionHeader} /></div>}
    {list && <div className="slot-list">{list}</div>}
    {after}
    {overlay}
  </div>
);
