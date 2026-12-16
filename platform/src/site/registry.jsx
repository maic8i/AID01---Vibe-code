// Tài liệu từng component cho trang handoff: demo chạy thật + props + đoạn code dùng.
import React, { useState } from 'react';
import * as D from '@foundation/components/index.jsx';
import * as S from '@tn02/snowflakes/index.jsx';
import * as T from '@foundation/templates/index.jsx';
import { asset } from '@tn02/prototype/data.js';

const cA = { name: 'Ăn uống', icon: '/assets/cat-an-uong.svg', color: '#1890FF' };
const cB = { name: 'Giải trí', icon: '/assets/cat-giai-tri.svg', color: '#F5222D' };
const Box = ({ h = 320, children }) => <div className="demo-phone" style={{ height: h }}>{children}</div>;
const Stateful = ({ init, children }) => { const [v, set] = useState(init); return children(v, set); };

// [prop, kiểu, ghi chú]
export const DS = [
  { name: 'Button', figma: 'Button · 1409:13658', desc: 'Nút hành động. 6 type × 3 size × state × danger.',
    props: [['type', "'primary'|'secondary'|'outline'|'soft'|'text'|'link'", 'mặc định primary'], ['size', "'sm'|'md'|'lg'", '32 / 40 / 48'], ['danger', 'boolean', ''], ['disabled · loading', 'boolean', 'state=disabled / loading'], ['icon', 'ReactNode', 'showIcon + icon'], ['block', 'boolean', 'rộng 100%']],
    demo: <div className="row">{['primary', 'secondary', 'outline', 'soft', 'text', 'link'].map(t => <D.Button key={t} type={t}>{t}</D.Button>)}<D.Button danger>Xoá</D.Button><D.Button disabled>disabled</D.Button><D.Button loading>loading</D.Button><D.Button size="sm">sm</D.Button><D.Button size="lg">lg</D.Button></div>,
    code: `<Button type="primary" size="lg" block onClick={save}>Tạo mới</Button>\n<Button type="secondary" danger>Xoá</Button>` },
  { name: 'IconButton', figma: 'Button icon', desc: 'Nút tròn 44 chứa icon (Header, đóng sheet). label bắt buộc cho screen reader.',
    props: [['icon', 'ReactNode', ''], ['label', 'string', 'aria-label'], ['size', 'number', 'mặc định 44']],
    demo: <D.IconButton label="Trợ giúp" icon={<D.Icon src="/assets/ic-help.svg" size={24} />} />, code: `<IconButton label="Trợ giúp" icon={<Icon src="/assets/ic-help.svg" size={24} />} />` },
  { name: 'Input', figma: 'Input · 1410:13115', desc: 'Ô nhập 1 dòng cao 48. focused tự có khi focus.',
    props: [['state', "'default'|'error'|'disabled'", ''], ['prefix · suffix', 'ReactNode', 'icon'], ['prefixText · suffixText', 'string', ''], ['onClear', '() => void', 'showClearButton'], ['…', 'input props', 'value, onChange, placeholder…']],
    demo: <div className="col"><Stateful init="Ăn sáng">{(v, set) => <D.Input value={v} onChange={e => set(e.target.value)} onClear={() => set('')} prefix={<D.Icon src="/assets/ic-search.svg" />} />}</Stateful><D.Input state="error" defaultValue="Ăn uống" /><D.Input state="disabled" placeholder="Disabled" /></div>,
    code: `<Input value={q} onChange={e => setQ(e.target.value)} onClear={() => setQ('')}\n  prefix={<Icon src="/assets/ic-search.svg" />} placeholder="Tìm kiếm" />` },
  { name: 'SelectInput', figma: 'Input + _icon/chevron-down', desc: 'Khung Input dạng chọn, chạm mở sheet.',
    props: [['value', 'string', ''], ['placeholder', 'string', 'mặc định "Chọn"'], ['onClick', '() => void', '']],
    demo: <D.SelectInput placeholder="Chọn nhóm" />, code: `<SelectInput value={groupName} onClick={() => setSheet('group')} />` },
  { name: 'Field', figma: 'Field · 1416:25466', desc: 'Nhãn + Input + dòng trợ giúp/lỗi.',
    props: [['label', 'string', ''], ['required', 'boolean', ''], ['helperText', 'string', ''], ['status', "'default'|'error'", ''], ['children', 'Input', 'ô nhập']],
    demo: <D.Field label="Tên danh mục" helperText="Đã có danh mục tên này" status="error"><D.Input state="error" defaultValue="Ăn uống" /></D.Field>,
    code: `<Field label="Tên danh mục" helperText={err} status={err ? 'error' : 'default'}>\n  <Input value={name} state={err ? 'error' : 'default'} onChange={…} />\n</Field>` },
  { name: 'Switch', figma: 'Switch · 1410:13183', desc: 'Công tắc 44×22.', props: [['checked', 'boolean', ''], ['onChange', '(v) => void', ''], ['disabled · loading', 'boolean', ''], ['label', 'string', 'aria-label']],
    demo: <div className="row"><Stateful init>{(v, set) => <D.Switch checked={v} onChange={set} label="Bật" />}</Stateful><D.Switch disabled label="tắt" /><D.Switch checked loading label="đang lưu" /></div>, code: `<Switch checked={on} onChange={setOn} label="Lặp lại hàng tháng" />` },
  { name: 'Avatar', figma: 'Avatar · 1410:13166', desc: 'Ảnh đại diện. Chưa dùng ở TN02.', props: [['size', "'sm'|'md'|'lg'", '24 / 32 / 40'], ['src · initials · icon', '', 'type image / text / icon']],
    demo: <div className="row"><D.Avatar initials="MT" size="lg" /><D.Avatar initials="A" /><D.Avatar src="/assets/mascot-ai.png" size="lg" /></div>, code: `<Avatar size="lg" initials="MT" />` },
  { name: 'Segmented', figma: 'Segmented-Group · 1429:13412 + Segmented-Item', desc: 'Chuyển chế độ xem 2–3 mục, có trailing icon.',
    props: [['options', '{label, value, disabled?}[]', '2–3 mục'], ['value · onChange', '', ''], ['trailing', 'ReactNode', 'showTrailing']],
    demo: <Stateful init="m">{(v, set) => <D.Segmented value={v} onChange={set} options={[{ label: 'Tuần này', value: 'w' }, { label: 'Tháng 12', value: 'm' }]} />}</Stateful>,
    code: `<Segmented value={mode} onChange={setMode}\n  options={[{ label: 'Tuần này', value: 'week' }, { label: 'Tháng 12', value: 'month' }]} />` },
  { name: 'Header', figma: 'Header · 1425:15990', desc: 'Thanh tiêu đề đầu màn.', props: [['title', 'string', ''], ['onBack', '() => void', 'showBack'], ['badge', 'ReactNode', 'showBadge'], ['actions', 'ReactNode', 'showAction1/2']],
    demo: <D.Header title="Ăn uống" onBack={() => {}} badge={<D.Badge label="Tốt" />} actions={<D.IconButton label="Trợ giúp" icon={<D.Icon src="/assets/ic-help.svg" size={24} />} />} />,
    code: `<Header title="Ăn uống" onBack={back} badge={<Badge tone="success" label="Tốt" />} actions={<HelpBtn />} />` },
  { name: 'BottomSheet', figma: 'Bottom sheet · 1426:13244 (+ Scrim)', desc: 'Sheet trượt từ dưới, có Scrim, đóng bằng Esc hoặc chạm nền. children = slot content.',
    props: [['open · onClose', '', ''], ['title', 'string', ''], ['description', 'string', 'showDescription'], ['showClose', 'boolean', ''], ['children', 'ReactNode', 'slot content']],
    demo: <Box h={260}><D.BottomSheet open onClose={() => {}} title="Tiêu đề sheet" description="Một đoạn mô tả ngắn."><D.Button block>Nội dung slot</D.Button></D.BottomSheet></Box>,
    code: `<BottomSheet open={open} onClose={() => setOpen(false)} title="Tạo ngân sách">\n  {/* nội dung */}\n</BottomSheet>` },
  { name: 'BottomActionBar', figma: 'Bottom action bar · 1426:13264', desc: 'Thanh nút cuối màn form.', props: [['primary', 'Button props', ''], ['secondary', 'Button props', 'showSecondary']],
    demo: <D.BottomActionBar primary={{ children: 'Lưu thay đổi' }} secondary={{ children: 'Xoá' }} />, code: `<BottomActionBar primary={{ children: 'Lưu', onClick: save, disabled: !ok }} secondary={{ children: 'Xoá', onClick: del }} />` },
  { name: 'ActionListItem', figma: 'Action list item · 1429:13400', desc: 'Lựa chọn dạng nút viền, xếp dọc trong sheet.', props: [['label', 'string', ''], ['selected', 'boolean', 'viền brand'], ['danger', 'boolean', 'chữ đỏ'], ['onClick', '', '']],
    demo: <div className="col"><D.ActionListItem label="Chỉnh sửa" /><D.ActionListItem label="Đang chọn" selected /><D.ActionListItem label="Xoá" danger /></div>, code: `<ActionListItem label="Xoá" danger onClick={remove} />` },
  { name: 'SectionHeader', figma: 'Section header · 1429:13407', desc: 'Tiêu đề nhóm nội dung.', props: [['title', 'string', ''], ['tone', "'default'|'muted'", ''], ['actionLabel · onAction', '', 'showAction']],
    demo: <div className="col"><D.SectionHeader title="Chi tiêu sinh hoạt" actionLabel="Chọn" /><D.SectionHeader title="12/12/2026" tone="muted" /></div>, code: `<SectionHeader title="Chi tiêu sinh hoạt" actionLabel="Chọn" onAction={…} />` },
  { name: 'ListRow', figma: 'List row · 1429:13408', desc: 'Nhãn + Switch.', props: [['label', 'string', ''], ['checked · onChange · disabled', '', 'của Switch']],
    demo: <Stateful init>{(v, set) => <D.ListRow label="Lặp lại hàng tháng cho tới khi thay đổi" checked={v} onChange={set} />}</Stateful>, code: `<ListRow label="Lặp lại hàng tháng cho tới khi thay đổi" checked={repeat} onChange={setRepeat} />` },
  { name: 'Banner', figma: 'Banner · 1429:13492', desc: 'Dải thông báo 1 dòng, có mascot Rolly.', props: [['text', 'string', ''], ['tone', "'ai'|'success'|'warning'|'error'", ''], ['showMascot', 'boolean', 'mặc định true']],
    demo: <div className="col">{['ai', 'success', 'warning', 'error'].map(t => <D.Banner key={t} tone={t} text={`tone=${t}`} />)}</div>, code: `<Banner tone="error" text="Giải trí đã vượt ngân sách tháng 12." />` },
  { name: 'Badge', figma: 'Badge · 1436:17087', desc: 'Nhãn trạng thái ngắn, chữ in hoa.', props: [['label', 'string', ''], ['tone', "'success'|'warning'|'error'", '']],
    demo: <div className="row"><D.Badge label="Tốt" /><D.Badge tone="warning" label="Sắp vượt" /><D.Badge tone="error" label="Đã vượt" /></div>, code: `<Badge tone="warning" label="Sắp vượt" />` },
  { name: 'ProgressRing', figma: 'Progress ring · 1425:15989', desc: 'Vòng tiến độ quanh icon. Đọc "{x} phần trăm" (SRS §10).', props: [['percent', 'number', '0–100+'], ['status', "'success'|'warning'|'error'", ''], ['icon', 'ReactNode', ''], ['size · stroke', 'number', '80 / 12'], ['label', 'string', 'tiền tố cho aria-label']],
    demo: <div className="row"><D.ProgressRing percent={45} /><D.ProgressRing percent={86} status="warning" /><D.ProgressRing percent={120} status="error" /></div>, code: `<ProgressRing percent={86} status="warning" label="Ăn uống" icon={<Icon src={c.icon} size={32} />} />` },
  { name: 'EmptyState', figma: 'Empty state · 1437:20458', desc: 'Trạng thái trống của danh sách.', props: [['title', 'string', ''], ['actionLabel · onAction', '', 'showAction'], ['image', 'string', 'mặc định Rolly']],
    demo: <D.EmptyState title="Chưa có giao dịch được lưu" actionLabel="Ghi chép ngay!" />, code: `<EmptyState title="Chưa có giao dịch được lưu" actionLabel="Ghi chép ngay!" onAction={…} />` },
  { name: 'CategoryIcon', figma: 'Category with bg (section Danh mục)', desc: 'Biểu tượng danh mục: icon màu `color`, nền = color 10% (BR-38).', props: [['icon', 'string', 'đường dẫn svg'], ['color', 'hex', 'màu danh mục (dữ liệu, không phải token)'], ['size', 'number', 'mặc định 48']],
    demo: <div className="row"><D.CategoryIcon {...cA} /><D.CategoryIcon {...cB} size={56} /></div>, code: `<CategoryIcon icon={c.icon} color={c.color} size={56} />` },
  { name: 'Icon', figma: '_icon/*, lucide/*', desc: 'SVG làm mask, màu theo currentColor.', props: [['src', 'string', ''], ['size', 'number', '']],
    demo: <div className="row" style={{ color: 'var(--icon-primary)' }}>{['help', 'history', 'calendar', 'search', 'edit', 'x'].map(i => <D.Icon key={i} src={asset(`ic-${i}.svg`)} size={24} />)}</div>, code: `<Icon src="/assets/ic-help.svg" size={24} />` },
  { name: 'StatusBar · HomeIndicator · Keyboard · Alert', figma: 'iOS kit (thư viện ngoài)', desc: 'Bản code tối thiểu của thư viện ngoài để prototype giống máy. Lên app thật dùng của hệ điều hành.', ext: true,
    props: [['Keyboard.onKey', '(0–9 | "bs") => void', ''], ['Alert', 'open, title, message, actions, onClose', 'popup MSG-11']],
    demo: <Box h={300}><D.Keyboard onKey={() => {}} /><D.Alert open title='Xoá danh mục "Con cái"?' message="Ngân sách của danh mục sẽ bị xoá." actions={<><D.Button type="secondary" danger>Xoá</D.Button><D.Button type="soft">Đóng</D.Button></>} /></Box>,
    code: `<Alert open={del} title={…} message={…} actions={<>…</>} onClose={…} />` },
];

const months = Array.from({ length: 30 }, (_, i) => [3, 0, 5, 1, 0, 2, 4][i % 7] * 100000);
export const SF = [
  { group: 'SCR-07 · Ngân sách', ctx: 'UC-05. Trạng thái BR-18: Tốt < 80%, Sắp vượt 80–100%, Đã vượt > 100%. Gợi ý AI BR-20 / MSG-28.', items: [
    { name: 'BudgetCard', figma: 'Budget card · 1432:13001', uses: 'ProgressRing, Badge, Icon', props: [['c', '{name, icon, color}', 'danh mục'], ['limit · spent', 'number', 'VND'], ['st', "'BINH_THUONG'|'SAP_VUOT'|'DA_VUOT'", 'status(spent/limit), BR-18'], ['onClick', '', '→ SCR-12'], ['onMore', '', '→ Action sheet; null khi chỉ xem']],
      demo: <div className="col"><S.BudgetCard c={cA} limit={5000000} spent={2100000} st="BINH_THUONG" onMore={() => {}} /><S.BudgetCard c={cB} limit={2500000} spent={3750000} st="DA_VUOT" onMore={() => {}} /></div>, code: `<BudgetCard c={c} limit={l} spent={s} st={status(s / l)} onClick={open} onMore={more} />` },
    { name: 'MonthBar', figma: 'Month bar · 1432:13009', uses: 'Button', props: [['month · daysLeft', 'string', ''], ['onPrev · onNext · nextDisabled', '', ''], ['onCreate', '', 'null = ẩn "Tạo mới" (SCR-07 #3)']],
      demo: <S.MonthBar month="Tháng 12/2026" daysLeft="Còn 19 ngày" onCreate={() => {}} nextDisabled />, code: `<MonthBar month={mLabel(m)} daysLeft="Còn 19 ngày" onPrev={…} onNext={…} onCreate={canAdd ? add : null} />` },
    { name: 'AiBudgetSuggestion · AiSuggestionItem', figma: 'AI budget suggestion 1432:13062 · AI suggestion item 1432:13021', uses: 'CategoryIcon, Button', props: [['children', 'AiSuggestionItem[]', 'slot items'], ['AiSuggestionItem', 'c, amount, onCreate', '"Tạo ngay" → MSG-28']],
      demo: <S.AiBudgetSuggestion><S.AiSuggestionItem c={cA} amount={3000000} /><S.AiSuggestionItem c={cB} amount={750000} /></S.AiBudgetSuggestion>, code: `<AiBudgetSuggestion>{sug.map(s => <AiSuggestionItem key={s.c.id} c={s.c} amount={s.amount} onCreate={…} />)}</AiBudgetSuggestion>` },
    { name: 'AiBudgetConfirm', figma: 'AI budget confirm · 1436:17356', uses: 'CategoryIcon, Button', props: [['c · amount', '', 'nội dung MSG-28'], ['onEdit · onAgree', '', 'Chỉnh sửa → SCR-08 điền sẵn; Đồng ý → lưu']],
      demo: <S.AiBudgetConfirm c={cA} amount={3000000} />, code: `<BottomSheet open title="Tạo ngân sách"><AiBudgetConfirm c={c} amount={a} onEdit={…} onAgree={…} /></BottomSheet>` },
    { name: 'BudgetForm', figma: 'Budget form · 1437:17235', uses: 'CategoryIcon, Field, Input, ListRow', props: [['c', 'danh mục | null', ''], ['categoryEditable', 'boolean', 'false khi sửa (UC-05 A1)'], ['amount · onClearAmount', '', ''], ['showRepeat · repeat · onRepeat', '', 'chỉ khi sửa (BR-42)']],
      demo: <S.BudgetForm c={cA} categoryEditable amount={3000000} />, code: `<BudgetForm c={c} categoryEditable={!edit} amount={a} showRepeat={edit} repeat={r} onRepeat={setR} />` },
  ] },
  { group: 'SCR-12 · Chi tiết ngân sách', ctx: 'UC-06. Tuần / Tháng (BR-40). Đường "Hạn mức trung bình/ngày" [THIẾU công thức].', items: [
    { name: 'BudgetSummary', figma: 'Budget summary · 1432:13173', uses: 'ProgressRing', props: [['c · spent · limit · st · daysLeft', '', '']],
      demo: <S.BudgetSummary c={cA} spent={2100000} limit={5000000} st="BINH_THUONG" daysLeft={19} />, code: `<BudgetSummary c={c} spent={s} limit={l} st={st} daysLeft={n} />` },
    { name: 'BudgetChart', figma: 'Budget chart 1432:13315 + legend 1432:13323', uses: 'token', props: [['values', 'number[]', 'chi theo ngày'], ['avg', 'number', 'hạn mức TB/ngày'], ['labels', 'string[]', 'trục x']],
      demo: <S.BudgetChart values={months} avg={170000} labels={['01', '08', '16', '24', '30']} />, code: `<BudgetChart values={perDay} avg={avg} labels={['01','04',…]} />` },
    { name: 'TransactionDayGroup · TransactionCard', figma: 'Transaction day group 1432:13371 · Card/Log lịch sử GD 98:38934', uses: 'SectionHeader, CategoryIcon, Icon', props: [['date', 'string', ''], ['children', 'TransactionCard[]', 'slot items'], ['TransactionCard', 'c, note, amount', '']],
      demo: <S.TransactionDayGroup date="12/12/2026"><S.TransactionCard c={cA} note="Trà sữa" amount={50000} /></S.TransactionDayGroup>, code: `<TransactionDayGroup date="12/12/2026"><TransactionCard c={c} note="Trà sữa" amount={50000} /></TransactionDayGroup>` },
  ] },
  { group: 'SCR-05/06 · Danh mục', ctx: 'UC-04. 7 nhóm BR-11, danh mục hệ thống chỉ xem (BR-13), tối đa 18 tự tạo (MSG-10).', items: [
    { name: 'CategoryGroup · CategoryItem', figma: 'Category group 1432:13422 · Item Danh mục 130:53700', uses: 'SectionHeader, CategoryIcon', props: [['CategoryGroup.title', 'string', 'tên nhóm BR-11'], ['CategoryItem.type', "'Default'|'Selected'|'Add'", ''], ['removable · onRemove', '', 'danh mục tự tạo'], ['disabled', 'boolean', 'đã có ngân sách (SCR-08 #1)'], ['tile', 'boolean', 'ô lớn 104 ở SCR-07 trống']],
      demo: <S.CategoryGroup title="Chi tiêu sinh hoạt"><S.CategoryItem c={cA} /><S.CategoryItem c={cB} type="Selected" /><S.CategoryItem c={cA} disabled /><S.CategoryItem c={cB} removable onRemove={() => {}} /><S.CategoryItem type="Add" /></S.CategoryGroup>,
      code: `<CategoryGroup title="Chi tiêu sinh hoạt">{cs.map(c => <CategoryItem key={c.id} c={c} onClick={…} />)}</CategoryGroup>` },
    { name: 'CategoryIconPicker', figma: 'Category icon picker · 1432:13429', uses: 'CategoryIcon, Button', props: [['c', '', ''], ['showChange · onChange', '', 'false với danh mục hệ thống (BR-13)']],
      demo: <S.CategoryIconPicker c={cA} showChange />, code: `<CategoryIconPicker c={f} showChange={!sys} onChange={() => setSheet('act')} />` },
    { name: 'StatusBadge', figma: 'Badge (tone theo BR-18)', uses: 'Badge', props: [['st', "'BINH_THUONG'|'SAP_VUOT'|'DA_VUOT'", 'map sang tone + nhãn TỐT / SẮP VƯỢT / ĐÃ VƯỢT']],
      demo: <div className="row"><S.StatusBadge st="BINH_THUONG" /><S.StatusBadge st="SAP_VUOT" /><S.StatusBadge st="DA_VUOT" /></div>, code: `<StatusBadge st={status(spent / limit)} />` },
  ] },
];

export const TPL = [
  { name: 'FormPage', figma: 'Form page · 1443:17089', used: 'SCR-06 ×5, SCR-08 ×3', slots: 'children = slot form (padding 24/16, gap 24)', props: [['header', 'Header props', ''], ['actions', 'BottomActionBar props | null', 'null = ẩn (BR-13 chỉ xem)'], ['keyboard', '(key) => void', 'showKeyboard'], ['overlay', 'ReactNode', 'sheet / alert của màn']],
    demo: <Box h={360}><T.FormPage header={{ title: 'Tạo danh mục', onBack: () => {} }} actions={{ primary: { children: 'Tạo mới' } }}><D.Field label="Tên danh mục"><D.Input placeholder="Nhập tên" /></D.Field></T.FormPage></Box>,
    code: `<FormPage header={{ title: 'Tạo danh mục', onBack: back }} actions={{ primary: { children: 'Tạo mới', onClick: save } }}>\n  <CategoryIconPicker … /><Field …><Input … /></Field>\n</FormPage>` },
  { name: 'ActionSheet', figma: 'Action sheet · 1443:17300', used: 'Chọn hành động ×2, Chọn nhóm', slots: 'items → Action list item', props: [['open · onClose · title', '', ''], ['items', '{label, danger?, selected?, onClick}[]', '']],
    demo: <Box h={260}><T.ActionSheet open onClose={() => {}} title="Chọn hành động" items={[{ label: 'Chỉnh sửa' }, { label: 'Xoá', danger: true }]} /></Box>,
    code: `<ActionSheet open={!!more} onClose={close} title="Chọn hành động"\n  items={[{ label: 'Chỉnh sửa', onClick: edit }, { label: 'Xoá', danger: true, onClick: remove }]} />` },
  { name: 'PickerSheet', figma: 'Picker sheet · 1443:17684 (mode icon / single / multi)', used: 'Chọn biểu tượng, Chọn danh mục ×2', slots: 'children = nhóm / lưới', props: [['mode', "'icon'|'single'|'multi'", ''], ['search · onSearch', '', 'hàng tìm kiếm (single, multi)'], ['onCreate', '', 'nút "Tạo mới"'], ['onClear · onApply', '', 'footer của multi']],
    demo: <Box h={360}><T.PickerSheet open onClose={() => {}} title="Chọn danh mục" onCreate={() => {}}><S.CategoryGroup title="Chi tiêu sinh hoạt"><S.CategoryItem c={cA} /><S.CategoryItem c={cB} /></S.CategoryGroup></T.PickerSheet></Box>,
    code: `<PickerSheet open title="Chọn danh mục" search={q} onSearch={setQ} onCreate={…}>\n  <CategoryGroup …>…</CategoryGroup>\n</PickerSheet>` },
  { name: 'ContentPage', figma: 'Content page · 1448:14176 (gộp A3 + A4, chờ chốt)', used: 'SCR-07 ×2, SCR-12 ×3', slots: 'top (nền trắng), list (nền xám)', props: [['header', 'Header props', ''], ['top', 'ReactNode', 'slot top'], ['sectionHeader', 'SectionHeader props', 'showSectionHeader'], ['list', 'ReactNode', 'slot list'], ['overlay', 'ReactNode', '']],
    demo: <Box h={360}><T.ContentPage header={{ title: 'Ngân sách' }} top={<S.MonthBar month="Tháng 12/2026" daysLeft="Còn 19 ngày" />} list={<S.BudgetCard c={cA} limit={5000000} spent={2100000} st="BINH_THUONG" />} /></Box>,
    code: `<ContentPage header={{ title: 'Ngân sách' }} top={<MonthBar … />}\n  list={budgets.map(b => <BudgetCard … />)} />` },
];
