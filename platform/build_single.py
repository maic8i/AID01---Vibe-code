"""Gói trang handoff (index.html) thành 1 file HTML duy nhất, bấm đúp là mở, không cần server.

Chạy: python3 build_single.py   → platform/TN02-handoff.html
JS, CSS và ảnh trong foundation/public/assets được nhúng thẳng vào file. Bản Mobbin không gói vào.
"""
import base64, mimetypes, pathlib, re, subprocess, sys

HERE = pathlib.Path(__file__).parent
OUT_DIR = HERE / 'dist-single'
TARGET = HERE / 'TN02-handoff.html'
ASSETS = HERE.parent / 'foundation' / 'public' / 'assets'

subprocess.run(['npx', 'vite', 'build', '--config', 'vite.single.config.js'], cwd=HERE, check=True)
html = (OUT_DIR / 'index.html').read_text(encoding='utf-8')

def read(src):
    return (OUT_DIR / src.lstrip('/')).read_text(encoding='utf-8')

# CSS và JS của bundle: thay thẻ link/script bằng nội dung. Dùng hàm thay thế để không hiểu nhầm "\" trong code.
html = re.sub(r'<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>', lambda m: '<style>' + read(m.group(1)) + '</style>', html)
scripts = []
def take_script(m):
    scripts.append(read(m.group(1)).replace('</script', '<\\/script'))
    return ''
html = re.sub(r'<script type="module"[^>]*src="([^"]+)"[^>]*></script>', take_script, html)
assert len(scripts) == 1, f'cần đúng 1 file JS, có {len(scripts)}'
# Đặt script cuối body (sau #root)
# Ảnh ghép tên lúc chạy (cat-*, ic-*): bảng tra window.__ASSETS, đọc qua asset() trong product/tn02/prototype/data.js
dyn = {f.name: f for f in ASSETS.iterdir() if f.name.startswith(('cat-', 'ic-'))}
table = ','.join(f'"{n}":"/assets/{n}"' for n in sorted(dyn))
html = html.replace('</body>', '<script>window.__ASSETS={' + table + '}</script><script type="module">' + scripts[0] + '</script></body>')

# Ảnh: mọi chuỗi "/assets/<file>" → data URI
def data_uri(m):
    f = ASSETS / m.group(1)
    if not f.exists():
        return m.group(0)
    mime = mimetypes.guess_type(f.name)[0] or 'application/octet-stream'
    return f'data:{mime};base64,' + base64.b64encode(f.read_bytes()).decode()
html = re.sub(r'/assets/([\w.-]+\.(?:svg|png|jpg|webp))', data_uri, html)

left = re.findall(r'/assets/[\w.-]+', html)
assert not left, f'còn đường dẫn ảnh chưa nhúng: {left[:5]}'
TARGET.write_text(html, encoding='utf-8')
print(f'Đã ghi {TARGET} ({TARGET.stat().st_size / 1e6:.1f} MB)')
