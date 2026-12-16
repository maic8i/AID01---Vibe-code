#!/usr/bin/env python3
"""Crawl component.gallery -> JSON. Stdlib only.

robots.txt: use=reference, ai-train=no. Dùng để tra cứu/dẫn nguồn, không gom data để train.

  python3 crawl.py                 # toàn bộ 61 component -> data/gallery/<slug>.json, rồi build data.js
  python3 crawl.py badge chip tabs # chỉ vài cái (alias như chip tự map sang badge); data cũ giữ nguyên
  python3 crawl.py --build         # không crawl, chỉ gom data/ thành data.js (index.html là template cố định)
  python3 crawl.py --test          # self-check parser
"""
import html, json, re, sys, time, urllib.request
from pathlib import Path

BASE = "https://component.gallery"
UA = "component-gallery-reference-crawler/1.0"
HERE = Path(__file__).parent
CACHE = HERE / ".cache"
DATA_DIR = HERE / "data"
DELAY = 1.0  # giây giữa các request thật (cache hit không chờ)


def fetch(path):
    f = CACHE / (path.strip("/").replace("/", "_") or "index")
    if f.exists():
        return f.read_text()
    time.sleep(DELAY)
    req = urllib.request.Request(BASE + path, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        s = r.read().decode()
    CACHE.mkdir(exist_ok=True)
    f.write_text(s)
    return s


def fetch_asset(src, dest):
    """Tải ảnh về dest (bỏ qua nếu đã có). Trả path tương đối cho template."""
    if not dest.exists():
        time.sleep(DELAY)
        req = urllib.request.Request(BASE + src, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=30) as r:
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(r.read())
    return dest.relative_to(HERE).as_posix()


def list_slugs():
    xml = fetch("/sitemap-0.xml")
    return re.findall(r"<loc>https://component\.gallery/components/([^/<]+)/</loc>", xml)


def text(s):
    return html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s))).strip()


def parse_component(slug, s):
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", s, re.S)
    aka = re.search(r"<span data-other-names>(.*?)</span>", s, re.S)
    desc = re.search(r'<div class="body-text[^"]*">(.*?)</div>', s, re.S)
    examples = []
    for card in s.split('<li class="link-card')[1:]:
        a = dict((k, html.unescape(v)) for k, v in re.findall(r'data-([\w-]+)="([^"]*)"', card.split(">", 1)[0]))
        if not a.get("component-url"):
            continue  # card không phải ví dụ (ví dụ card "contribute")
        img = re.search(r'<img src="(/[^"]+)"', card.split("</li>", 1)[0])
        examples.append({
            "image_src": img.group(1) if img else None,
            "name": a.get("component-name"),
            "design_system": a.get("design-system-name"),
            "url": a.get("component-url"),
            "tech": [x for x in a.get("tech", "").split(",") if x],
            "features": [x for x in a.get("features", "").split(",") if x],
        })
    return {
        "slug": slug,
        "name": text(h1.group(1)) if h1 else slug,
        "aliases": [x.strip() for x in text(aka.group(1)).split(",")] if aka else [],
        "description": text(desc.group(1)) if desc else "",
        "url": f"{BASE}/components/{slug}/",
        "examples": examples,
    }


def crawl(wanted=None):
    slugs = list_slugs()
    if not wanted:
        targets = slugs
    else:
        # ponytail: alias lookup phải tải trang để đọc "Also known as"; nếu chưa cache thì tốn tới 61 request.
        targets, missing = [w for w in wanted if w in slugs], [w for w in wanted if w not in slugs]
        for slug in slugs:
            if not missing:
                break
            akas = {x.lower().replace(" ", "-") for x in parse_component(slug, fetch(f"/components/{slug}/"))["aliases"]}
            for m in [m for m in missing if m.lower() in akas]:
                print(f"{m} -> {slug} (alias)", file=sys.stderr)
                targets.append(slug); missing.remove(m)
        for m in missing:
            print(f"không tìm thấy: {m}", file=sys.stderr)
    out = []
    for slug in dict.fromkeys(targets):
        c = parse_component(slug, fetch(f"/components/{slug}/"))
        print(f"{slug}: {len(c['examples'])} examples", file=sys.stderr)
        out.append(c)
    return out


def selftest():
    s = ('<h1 class="x"> Badge </h1><p>Also known as: <span data-other-names>Tag, Chip</span></p>'
         '<div class="body-text body-text--tight"><p>A small label &amp; tag.</p></div>'
         '<li class="link-card a" data-component-name="Lozenge" data-component-url="https://a.b/l" '
         'data-design-system-name="Atlassian" data-tech="React" data-features="Code examples,Accessibility" data-x>')
    c = parse_component("badge", s)
    assert c["name"] == "Badge" and c["aliases"] == ["Tag", "Chip"], c
    assert c["description"] == "A small label & tag.", c
    assert c["examples"] == [{"image_src": None, "name": "Lozenge", "design_system": "Atlassian", "url": "https://a.b/l",
                              "tech": ["React"], "features": ["Code examples", "Accessibility"]}], c
    print("ok")


def build():
    """Gom data/gallery, data/reports, data/mobbin -> data.js (window.DATA). index.html là template cố định, không đụng tới."""
    items = {src: [json.loads(f.read_text()) for f in sorted((DATA_DIR / src).glob("*.json"))]
             for src in ("gallery", "mobbin")}
    for c in items["gallery"]:  # report viết tay để file riêng, crawl lại không mất
        r = DATA_DIR / "reports" / f"{c['slug']}.json"
        c["report"] = json.loads(r.read_text()) if r.exists() else None
    for f in items["mobbin"]:  # report đánh giá flow, viết tay: data/reports-flow/<slug>.json
        r = DATA_DIR / "reports-flow" / f"{f['slug']}.json"
        f["report"] = json.loads(r.read_text()) if r.exists() else None
    # report tổng hợp nhiều flow cùng loại, hiện trên trang chính: data/reports-overview/<loại-flow>.json
    items["overview"] = [json.loads(f.read_text()) for f in sorted((DATA_DIR / "reports-overview").glob("*.json"))]
    # trang tính năng (TN01–TN04): data/features/<slug>.json, gom flow/component/overview theo slug
    items["features"] = [json.loads(f.read_text()) for f in sorted((DATA_DIR / "features").glob("*.json"))]
    items["built_at"] = time.strftime("%Y-%m-%d %H:%M")
    # data.js thay vì data.json: mở index.html bằng file:// thì fetch() bị chặn, <script src> thì không.
    (HERE / "data.js").write_text("window.DATA = " + json.dumps(items, ensure_ascii=False) + ";\n")
    print(f"-> data.js ({len(items['gallery'])} components, {len(items['mobbin'])} mobbin flows, "
          f"{sum(1 for f in items['mobbin'] if f['report'])} flow reports, {len(items['overview'])} overview)", file=sys.stderr)


if __name__ == "__main__":
    args = sys.argv[1:]
    if args == ["--test"]:
        selftest()
        sys.exit()
    if args != ["--build"]:
        (DATA_DIR / "gallery").mkdir(parents=True, exist_ok=True)
        today = time.strftime("%Y-%m-%d")
        for c in crawl(args):
            c["crawled_at"] = today
            for e in c["examples"]:
                src = e.pop("image_src")
                e["image"] = fetch_asset(src, HERE / "assets" / "gallery" / Path(src).name) if src else None
            (DATA_DIR / "gallery" / f"{c['slug']}.json").write_text(json.dumps(c, ensure_ascii=False, indent=2))
    build()
