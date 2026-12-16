// Trang handoff TN02: cấu trúc DS theo tầng + code từng tầng + prototype theo flow.
import React, { useEffect, useState } from 'react';
import tokensJson from '@foundation/tokens/figma-variables.json';
import { DS, SF, TPL } from './registry.jsx';
import { FLOWS, MISSING } from '@tn02/prototype/flows.js';
import { Prototype } from '@tn02/prototype/screens.jsx';
import { store } from '@tn02/prototype/data.js';
import './site.css';

const PAGES = [['', 'Tổng quan'], ['foundation', '0 · Foundation'], ['tokens', '1 · Token'], ['components', '2 · DS component'], ['snowflakes', '3 · Snowflake'], ['templates', '4 · Template'], ['flows', '5–6 · Screen & Flow']];

const TIERS = [
  { k: 'foundation', n: 'Foundation', c: '#64748b', where: 'Trang này › Foundation', code: '—',
    has: 'Nguyên tắc sản phẩm (PRD §4), yêu cầu accessibility (SRS §10), và quy tắc thiết kế suy ra từ đó.',
    from: 'Không lấy từ đâu. Là lý do cho mọi quyết định ở các tầng dưới.',
    why: 'Token và component chỉ trả lời "trông thế nào". Foundation trả lời "vì sao", để tầng dưới đổi được mà không lệch ý.' },
  { k: 'tokens', n: 'Token', c: '#0ea5e9', where: 'Figma › Local variables + Text styles', code: 'foundation/tokens/tokens.css',
    has: '252 biến: Primitive 134, Semantic 71 (Light/Dark), Dimension 23, Typography 24 + 23 text style.',
    from: 'Foundation (vd tương phản ≥ 3:1, trạng thái có chữ).',
    why: 'Một chỗ đổi, cả app đổi. Component chỉ gắn Semantic, không gắn hex hay Primitive, nên đổi theme Dark không phải sửa component.' },
  { k: 'components', n: 'DS component', c: '#6366f1', where: 'Figma › Components › DS Components', code: 'foundation/components/index.jsx',
    has: 'Button, Input, Field, Switch, Segmented, Header, Bottom sheet, Bottom action bar, Progress ring, Banner, Badge, Empty state…',
    from: 'Token + DS component khác (Header lấy IconButton, Badge; Bottom action bar lấy Button).',
    why: 'Không chứa chữ hay rule TN02 nên dùng lại cho TN01, TN03. Có rule nghiệp vụ thì không được ở tầng này.' },
  { k: 'snowflakes', n: 'Snowflake', c: '#f59e0b', where: 'Figma › Snowflakes (4 section có Context)', code: 'product/tn02/snowflakes/index.jsx',
    has: 'Budget card, Month bar, AI suggestion, Budget form, Budget summary, Budget chart, Category group, Item Danh mục…',
    from: 'Instance DS component (Progress ring, Badge, Field…) + token.',
    why: 'Trông như component nhưng gắn rule TN02 (BR-18 trạng thái, BR-20 gợi ý, BR-11 nhóm). Đưa lên DS sẽ kéo nghiệp vụ vào thư viện chung.' },
  { k: 'templates', n: 'Template', c: '#10b981', where: 'Figma › Templates', code: 'foundation/templates/index.jsx',
    has: 'Form page, Action sheet, Picker sheet (icon/single/multi), Content page.',
    from: 'Instance DS component (Header, Bottom sheet, Bottom action bar, Section header) + slot rỗng.',
    why: 'Khung lặp ≥ 3 màn và không gắn nghiệp vụ. Snowflake chỉ được thả vào slot ở tầng Screen.' },
  { k: 'flows', n: 'Screen', c: '#ec4899', where: 'Figma › TN-02 (27 frame)', code: 'product/tn02/prototype/screens.jsx',
    has: 'Một trạng thái của một màn SCR (trống, đã điền, mở sheet, lỗi).',
    from: '1 instance Template, slot chứa Snowflake + DS. 8 màn chưa có template thì ghép thẳng.',
    why: 'Màn chỉ chứa instance, không vẽ tay, để mọi sửa đổi đi từ thư viện xuống.' },
  { k: 'flows', n: 'Flow handoff', c: '#ef4444', where: 'Figma › TN-02 (4 section)', code: 'product/tn02/prototype/flows.js',
    has: '4 flow theo UC-04, UC-05, UC-06 và điểm vào từ SCR-04. Mỗi bước ghi thao tác dẫn tới.',
    from: 'Các Screen, xếp theo bước trong SRS §5, nhánh thay thế A1, A2… tách riêng.',
    why: 'Dev và QA đọc theo use case: bấm gì thì sang đâu, rule nào áp ở bước đó.' },
];

function useHash() {
  const [h, setH] = useState(location.hash.slice(2));
  useEffect(() => { const f = () => { setH(location.hash.slice(2)); scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  return h;
}
const Code = ({ children }) => {
  const [ok, setOk] = useState(false);
  return <div className="code"><button onClick={() => { navigator.clipboard?.writeText(children); setOk(true); setTimeout(() => setOk(false), 1200); }}>{ok ? 'Đã chép' : 'Chép'}</button><pre>{children}</pre></div>;
};
const Props = ({ rows }) => <table className="props"><thead><tr><th>Prop</th><th>Kiểu</th><th>Ghi chú</th></tr></thead><tbody>{rows.map(r => <tr key={r[0]}><td><code>{r[0]}</code></td><td><code>{r[1]}</code></td><td>{r[2]}</td></tr>)}</tbody></table>;

function Overview() {
  return <>
    <h1>Design system TN02 · cấu trúc handoff</h1>
    <p className="lead">7 tầng, đọc từ trên xuống. Tầng trên cấp instance cho tầng dưới. Mỗi tầng có bản code chạy được: DS ở <code>foundation/</code>, tính năng ở <code>product/tn02/</code>, trang này ở <code>platform/</code>. Tên khớp Figma PX 19.</p>
    <div className="rule"><b>Nguyên tắc đặt tầng:</b> component nằm ở tầng chung nhất mà nó vẫn đúng nghĩa. Càng gắn với một màn hay một rule nghiệp vụ thì càng xuống tầng dưới.</div>
    <div className="tiers">{TIERS.map((t, i) => <React.Fragment key={t.n}>
      <a className="tier" href={`#/${t.k}`} style={{ '--c': t.c }}>
        <div><div className="tn">{t.n}</div><div className="muted">{t.where}</div><code>{t.code}</code></div>
        <div><h4>Chứa gì</h4><p>{t.has}</p></div>
        <div><h4>Lấy instance từ</h4><p>{t.from}</p></div>
        <div><h4>Vì sao ở tầng này</h4><p>{t.why}</p></div>
      </a>{i < TIERS.length - 1 && <div className="down">↓ cấp cho</div>}</React.Fragment>)}</div>
    <h2>Dev dùng code thế nào</h2>
    <Code>{`// 1. Token: import 1 lần ở gốc app
import '@foundation/tokens/tokens.css';   // :root + [data-theme="dark"]

// 2. Component theo tầng
import { Button, Field, Input, BottomSheet } from '@foundation/components/index.jsx';
import { BudgetCard, MonthBar } from '@tn02/snowflakes/index.jsx';
import { FormPage, ContentPage } from '@foundation/templates/index.jsx';

// 3. Ghép màn = Template + nội dung slot
<ContentPage header={{ title: 'Ngân sách' }}
  top={<MonthBar month="Tháng 12/2026" daysLeft="Còn 19 ngày" />}
  list={budgets.map(b => <BudgetCard key={b.id} {...b} />)} />`}</Code>
    <p className="muted">Quy ước: component chỉ dùng biến Semantic (<code>var(--bg-default)</code>…), không hex. Đổi token trong Figma → xuất lại <code>figma-variables.json</code> → <code>python3 foundation/tokens/build_tokens.py</code>.</p>
  </>;
}

function Foundation() {
  const P = [
    ['Dùng được ngay, chỉnh sau', 'PRD §4.1', ['Có sẵn bộ danh mục theo 7 nhóm (BR-11) và gợi ý ngân sách theo thu nhập (BR-20).', 'Màn trống luôn có lối đi tiếp: lưới "Tạo ngân sách theo danh mục" + gợi ý Rolly (SCR-07 #4, #5).']],
    ['Không bao giờ làm mất giao dịch', 'PRD §4.2', ['Xoá danh mục luôn qua popup MSG-11, nói rõ số giao dịch sẽ sang "Chưa phân loại".', 'Danh mục hệ thống chỉ xem: không có nút Lưu/Xoá, mọi trường khoá (BR-13).']],
    ['Cảnh báo trước khi vượt', 'PRD §4.3', ['3 trạng thái BR-18 dùng chung 1 bộ tone: success / warning / error trên Badge, Progress ring, Banner.', 'Thẻ sắp theo tiến độ, thẻ nguy hiểm nhất lên đầu (SCR-07).']],
    ['Thông tin, không phán xét', 'PRD §4.4', ['Báo vượt bằng con số + màu, câu chữ trung tính, không chặn thao tác.', 'Xoá ngân sách không cần xác nhận (BR-41) vì không mất dữ liệu giao dịch.']],
  ];
  const A = [['Trạng thái không chỉ dựa vào màu', 'Badge luôn có chữ TỐT / SẮP VƯỢT / ĐÃ VƯỢT.'], ['Vòng tiến độ đọc thành "{x} phần trăm"', 'ProgressRing có role="img" + aria-label.'], ['Kéo thả có thao tác thay thế', 'SCR-05: phím ← → di chuyển ô danh mục.'], ['Biểu tượng danh mục đạt tương phản', 'BR-38: icon so với nền 10% ≥ 3:1 (gợi ý WCAG 1.4.11, SRS ghi [THIẾU] chuẩn cụ thể); nút Lưu bị chặn khi chưa đạt.']];
  const R = [['Bố cục', 'Màn rộng 402, lề 16. Hành động chính ở đáy màn (Bottom action bar) trong vùng ngón cái.'], ['Bo góc', 'Nút, ô nhập, badge pill: radius-full. Card: radius-xl 16. Sheet: radius-3xl 32 ở trên.'], ['Khoảng cách', 'Bội số 4 (spacing-1 → 16). Giữa khối trong form 24, giữa thẻ 24, trong thẻ 16.'], ['Chữ', 'Roboto. Tiêu đề màn heading/md 20, nội dung body/md 14, số tiền nổi bật amount/*.'], ['Màu', 'Brand cho hành động chính; xanh lá / cam / đỏ chỉ dành cho trạng thái. Màu danh mục là dữ liệu, không phải token.'], ['Theme', 'Mọi component gắn Semantic nên có sẵn Dark mode; bật thử ở trang Flow.']];
  return <>
    <h1>0 · Foundation</h1>
    <p className="lead">Tầng nằm trên token: nguyên tắc và quy tắc thiết kế. Token, component và màn đều phải giải thích được bằng một dòng ở đây.</p>
    <h2>Nguyên tắc sản phẩm → quyết định thiết kế</h2>
    <div className="grid2">{P.map(([t, s, d]) => <div className="card" key={t}><h3>{t} <span className="src">{s}</span></h3><ul>{d.map(x => <li key={x}>{x}</li>)}</ul></div>)}</div>
    <h2>Accessibility <span className="src">SRS §10</span></h2>
    <table className="props"><tbody>{A.map(([a, b]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td></tr>)}</tbody></table>
    <h2>Quy tắc thiết kế <span className="src sug">Gợi ý, đọc từ Figma PX 19 (không phải từ PRD/SRS)</span></h2>
    <table className="props"><tbody>{R.map(([a, b]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td></tr>)}</tbody></table>
  </>;
}

function Tokens() {
  const { collections: C, textStyles } = tokensJson;
  const prim = C.Primitive.vars;
  const hexOf = v => v?.startsWith('@') ? hexOf(prim[v.slice(1)]?.[1]) : v;
  const css = n => { const p = n.split('/'); return '--' + (p[0] === 'utility' ? p.slice(1).join('-') : p[0] === 'font' || p[0] === 'base' ? p.join('-') : p.at(-1)); };
  const ramps = {}; Object.entries(prim).forEach(([n, [, v]]) => { const g = n.split('/')[0]; (ramps[g] ||= []).push([n, v]); });
  const sem = {}; Object.entries(C.Semantic.vars).forEach(([n, v]) => { const g = n.split('/').slice(0, -1).join('/'); (sem[g] ||= []).push([n, v]); });
  return <>
    <h1>1 · Token</h1>
    <p className="lead">Xuất từ Figma Local variables. File code: <code>foundation/tokens/tokens.css</code> (sinh từ <code>figma-variables.json</code> bằng <code>build_tokens.py</code>, có <code>--test</code>).</p>
    <Code>{`.my-card {\n  background: var(--bg-default);      /* Semantic, đổi theo Light/Dark */\n  border: 1px solid var(--border-default);\n  border-radius: var(--radius-xl);    /* 16px */\n  padding: var(--spacing-4);          /* 16px */\n}\n<h2 class="ts-heading-md">…</h2>     /* text style 500 20/28 */\n<html data-theme="dark">              /* bật Dark mode */`}</Code>
    <h2>Semantic · {Object.keys(C.Semantic.vars).length} biến · Light / Dark</h2>
    <p className="muted">Component chỉ được dùng nhóm này.</p>
    {Object.entries(sem).map(([g, vs]) => <details key={g} open={!g.includes('tag')}><summary>{g} ({vs.length})</summary>
      <table className="tok"><thead><tr><th>CSS</th><th>Light</th><th>Dark</th></tr></thead><tbody>{vs.map(([n, [, l, d]]) => <tr key={n}><td><code>{css(n)}</code></td>
        {[l, d].map((x, i) => <td key={i}><span className="swatch" style={{ background: hexOf(x) }} /><code>{x.replace('@', '')}</code> <span className="muted">{hexOf(x)}</span></td>)}</tr>)}</tbody></table></details>)}
    <h2>Primitive · {Object.keys(prim).length} biến</h2>
    <p className="muted">Giá trị thô, ẩn khỏi picker trong Figma. Chỉ Semantic được trỏ tới.</p>
    <div className="ramps">{Object.entries(ramps).map(([g, vs]) => <div key={g} className="ramp"><b>{g}</b><div>{vs.map(([n, v]) => <span key={n} title={`${css(n)} ${v}`} style={{ background: v }}><i>{n.split('-').pop()}</i></span>)}</div></div>)}</div>
    <h2>Dimension · {Object.keys(C.Dimension.vars).length} biến</h2>
    <div className="dims">{Object.entries(C.Dimension.vars).map(([n, [, v]]) => <div key={n}><span className="dimbox" style={n.includes('radius') ? { borderRadius: Math.min(v, 24) } : { width: v }} /><code>{css(n)}</code> {v}px</div>)}</div>
    <h2>Typography · {textStyles.length} text style</h2>
    <table className="tok"><tbody>{textStyles.map(([n, , w, s, lh]) => <tr key={n}><td><code>.ts-{n.replace('/', '-')}</code></td><td className={`ts-${n.replace('/', '-')}`}>Ngân sách 1.250.000đ</td><td className="muted">{w} {s}/{lh}</td></tr>)}</tbody></table>
  </>;
}

const DocItem = ({ it }) => <section className="doc" id={it.name}>
  <h3>{it.name} <span className="figma">Figma: {it.figma}</span>{it.ext && <span className="src">thư viện ngoài</span>}</h3>
  <p>{it.desc || it.slots}{it.uses && <> · <span className="muted">Lấy từ DS: </span>{it.uses.split(', ').map(u => <span key={u} className="pill">{u}</span>)}</>}{it.used && <> · <span className="muted">Dùng ở: {it.used}</span></>}</p>
  <div className="docgrid"><div className="demo">{it.demo}</div><div><Props rows={it.props} /><Code>{it.code}</Code></div></div>
</section>;

const Components = () => <>
  <h1>2 · DS component</h1>
  <p className="lead">File <code>foundation/components/index.jsx</code> + <code>ds.css</code>. {DS.length} mục, mỗi mục là component thật đang chạy, gắn token Semantic. Tên prop khớp property trong Figma.</p>
  <nav className="toc">{DS.map(d => <a key={d.name} href={`#/components`} onClick={e => { e.preventDefault(); document.getElementById(d.name)?.scrollIntoView({ behavior: 'smooth' }); }}>{d.name}</a>)}</nav>
  {DS.map(it => <DocItem key={it.name} it={it} />)}
</>;
const Snowflakes = () => <>
  <h1>3 · Snowflake</h1>
  <p className="lead">File <code>product/tn02/snowflakes/index.jsx</code>. Mỗi nhóm có Context: rule nghiệp vụ khiến component phải ở tầng này.</p>
  {SF.map(g => <div key={g.group}><h2>{g.group}</h2><div className="rule">Context: {g.ctx}</div>{g.items.map(it => <DocItem key={it.name} it={it} />)}</div>)}
</>;
const Templates = () => <>
  <h1>4 · Template</h1>
  <p className="lead">File <code>foundation/templates/index.jsx</code>. Khung màn có slot; màn = 1 template + nội dung slot.</p>
  {TPL.map(it => <DocItem key={it.name} it={it} />)}
</>;

function Flows() {
  const [cur, setCur] = useState(null);
  const [jump, setJump] = useState(null);
  const [theme, setTheme] = useState('light');
  const go = (f, s) => { setCur([f, s]); setJump({ ...FLOWS[f].steps[s].jump }); };
  const step = cur && FLOWS[cur[0]].steps[cur[1]];
  const reset = demo => { store.reset(demo); setJump({ stack: [['budget']] }); setCur(null); };
  return <>
    <h1>5–6 · Screen & Flow · prototype</h1>
    <p className="lead">Prototype dựng từ đúng code các tầng trên. Chọn một bước ở menu để nhảy tới màn đó với dữ liệu phù hợp, hoặc bấm trực tiếp trong điện thoại.</p>
    <div className="flowwrap">
      <aside className="fmenu">{FLOWS.map((f, fi) => <div key={f.id}><h4>{f.title}</h4><div className="muted small">{f.refs}</div>
        <ol>{f.steps.map((s, si) => <li key={si}><button className={cur?.[0] === fi && cur?.[1] === si ? 'on' : ''} onClick={() => go(fi, si)}>
          {s.trigger && <span className="trig">{s.trigger} →</span>}<b>{s.label}</b>
          <span>{s.tpl ? <span className="pill t">{s.tpl}</span> : <span className="pill raw">chưa template</span>}{!s.figma && <span className="pill miss">Figma chưa có</span>}{s.fake && <span className="pill raw">TN01 giả lập</span>}</span>
        </button></li>)}</ol></div>)}</aside>
      <div className="fphone"><Prototype jump={jump} theme={theme} /></div>
      <aside className="finfo">
        {step ? <div className="card"><h3 style={{ marginTop: 0 }}>{step.label}</h3>
          {step.trigger && <p><b>Thao tác:</b> {step.trigger}</p>}
          <p><b>Template:</b> {step.tpl || 'chưa có, màn ghép thẳng'}</p>
          <p><b>Frame Figma (TN-02):</b> {step.figma || <span className="miss-t">chưa có</span>}</p>
          {step.hint && <p className="hint">{step.hint}</p>}{step.note && <p className="muted">{step.note}</p>}</div>
          : <div className="card muted">Chọn một bước bên trái.</div>}
        <div className="card"><h4 style={{ marginTop: 0 }}>Thử nghiệm</h4>
          <label className="lrow2"><input type="checkbox" checked={theme === 'dark'} onChange={e => setTheme(e.target.checked ? 'dark' : 'light')} /> Dark mode (token Semantic)</label>
          <div className="btns"><button onClick={() => reset(true)}>Dữ liệu mẫu (Tốt / Sắp vượt / Đã vượt)</button><button onClick={() => reset(false)}>Như mới cài (chưa thu nhập, chưa ngân sách)</button></div>
          <p className="muted small">Dữ liệu lưu ở localStorage của trình duyệt.</p></div>
      </aside>
    </div>
    <h2 id="missing">Màn và trạng thái còn thiếu ({MISSING.length})</h2>
    <table className="props"><thead><tr><th>Màn / trạng thái</th><th>Figma</th><th>Code</th><th>Nguồn</th><th>Cần làm</th></tr></thead>
      <tbody>{MISSING.map(m => <tr key={m.what}><td><b>{m.what}</b></td><td>{m.figma === true ? '✓' : m.figma === false ? <span className="miss-t">chưa</span> : m.figma}</td><td>{m.code === true ? '✓' : m.code === false ? <span className="miss-t">chưa</span> : m.code}</td><td className="muted">{m.src}</td><td>{m.todo}</td></tr>)}</tbody></table>
  </>;
}

export default function Site() {
  const h = useHash();
  const Page = { '': Overview, foundation: Foundation, tokens: Tokens, components: Components, snowflakes: Snowflakes, templates: Templates, flows: Flows }[h] || Overview;
  return <div className="site">
    <nav className="side"><b className="logo">TN02 · Handoff</b>{PAGES.map(([k, n]) => <a key={k} href={`#/${k}`} className={h === k ? 'on' : ''}>{n}</a>)}
      <p className="muted small">Figma: PX 19 - design<br />Repo: foundation · module · product · platform</p></nav>
    <main><Page /></main>
  </div>;
}
