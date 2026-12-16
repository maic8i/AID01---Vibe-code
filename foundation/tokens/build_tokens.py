"""Sinh tokens.css từ figma-variables.json (xuất từ Figma PX 19, Local variables).

Chạy: python3 foundation/tokens/build_tokens.py        (sinh lại tokens.css)
      python3 foundation/tokens/build_tokens.py --test (tự kiểm)
Không sửa tokens.css bằng tay. Đổi token trong Figma → xuất lại JSON → chạy script.
"""
import json, re, sys, pathlib

HERE = pathlib.Path(__file__).parent
SRC = HERE / 'figma-variables.json'
OUT = HERE / 'tokens.css'

# Figma name -> CSS var: "bg/bg-default" -> --bg-default ; "neutral/neutral-50" -> --neutral-50 ;
# "utility/tag/pink-bg" -> --tag-pink-bg ; "font/size-14" -> --font-size-14
def css_name(name):
    parts = name.split('/')
    if parts[0] == 'utility':
        return '--' + '-'.join(parts[1:])
    if parts[0] in ('font', 'base'):
        return '--' + '-'.join(parts)
    return '--' + parts[-1]

def px(v):
    return f'{v:g}px' if isinstance(v, (int, float)) else v

WEIGHT = {'Regular': 400, 'Medium': 500, 'SemiBold': 600, 'Bold': 700, 'ExtraBold': 800}

def build(data):
    cols = data['collections']
    def val(raw, typ, unitless):
        if isinstance(raw, str) and raw.startswith('@'):
            return f'var({css_name(raw[1:])})'
        return px(raw) if typ == 'F' and not unitless else raw
    lines = ['/* SINH TỰ ĐỘNG từ figma-variables.json bằng build_tokens.py. Không sửa tay. */', ':root {']
    dark = []
    for cname in ('Primitive', 'Dimension', 'Typography', 'Semantic'):
        c = cols[cname]
        lines.append(f'  /* {cname} ({len(c["vars"])}) */')
        for name, (typ, *vals) in c['vars'].items():
            u = 'weight' in name
            v = vals[0]
            if typ == 'S' and 'family' in name:
                v = f"'{v}', system-ui, sans-serif"
            lines.append(f'  {css_name(name)}: {val(v, typ, u)};')
            if len(vals) > 1 and vals[1] != vals[0]:
                dark.append(f'  {css_name(name)}: {val(vals[1], typ, u)};')
    lines.append('}')
    lines += ['', '/* Semantic mode Dark: đặt data-theme="dark" lên phần tử gốc */', '[data-theme="dark"] {', *dark, '}', '']
    lines.append('/* Text styles (23) → class .ts-<nhóm>-<tên> */')
    for name, fam, style, size, lh, ls in data['textStyles']:
        cls = '.ts-' + name.replace('/', '-')
        family = 'var(--font-family-mono)' if 'Mono' in fam else 'var(--font-family-body)'
        lines.append(f'{cls} {{ font: {WEIGHT[style]} {size}px/{lh}px {family}; }}')
    return '\n'.join(lines) + '\n'

if __name__ == '__main__':
    data = json.loads(SRC.read_text(encoding='utf-8'))
    css = build(data)
    if '--test' in sys.argv:
        assert '--bg-default: var(--base-white);' in css
        assert '--bg-default: var(--neutral-950);' in css.split('[data-theme="dark"]')[1]
        assert '--spacing-4: 16px;' in css and '--font-weight-medium: 500;' in css
        assert '.ts-heading-md { font: 500 20px/28px var(--font-family-body); }' in css
        n = len(re.findall(r'^  --', css.split('[data-theme')[0], re.M))
        assert n == sum(len(c['vars']) for c in data['collections'].values()), n
        print('OK', n, 'biến')
    else:
        OUT.write_text(css, encoding='utf-8')
        print('Đã ghi', OUT)
