#!/usr/bin/env python3
"""Lưu 1 flow Mobbin (từ kết quả MCP search_flows) vào data/mobbin + assets/mobbin, rồi build.

Đọc JSON từ stdin:
{ "slug": "fiverr-login", "app": "Fiverr", "flow": "Logging in", "platform": "ios", "query": "login",
  "url": "https://mobbin.com/flows/<id>", "screen_count": 4,
  "screens": [{ "position": 1, "caption": "Sign in",
                "image_url": "https://mobbin.com/api/mcp/short/xxx",   # thử tải full-res trước
                "preview": "/abs/path/mcp-mobbin-blob-....jpg" }] }      # fallback: ảnh preview MCP đã lưu

  python3 save_flow.py < flow.json
  python3 save_flow.py --test
"""
import json, shutil, subprocess, sys, time
from pathlib import Path

HERE = Path(__file__).parent
MAGIC = (b"\xff\xd8\xff", b"\x89PNG", b"RIFF")  # jpg, png, webp


def is_image(p):
    return p.exists() and p.stat().st_size > 1024 and p.read_bytes()[:4].startswith(MAGIC)


def get_image(screen, dest):
    """Thử full-res rồi tới preview. Trả (path tương đối, nguồn) hoặc (None, None)."""
    if screen.get("image_url"):
        tmp = dest.with_suffix(".part")
        subprocess.run(["curl", "-sL", "--max-time", "30", "-o", str(tmp), screen["image_url"]])
        if is_image(tmp):
            tmp.replace(dest)
            return dest.relative_to(HERE).as_posix(), "full"
        tmp.unlink(missing_ok=True)
    if screen.get("preview") and is_image(Path(screen["preview"])):
        shutil.copyfile(screen["preview"], dest)
        return dest.relative_to(HERE).as_posix(), "preview"
    return None, None


def save(flow):
    for k in ("slug", "app", "flow", "url", "screens"):
        assert flow.get(k), f"thiếu {k}"
    assets = HERE / "assets" / "mobbin"
    assets.mkdir(parents=True, exist_ok=True)
    screens, kinds = [], set()
    for s in flow["screens"]:
        img, kind = get_image(s, assets / f"{flow['slug']}-{s['position']}.jpg")
        if not img:
            print(f"  bỏ màn {s['position']}: không lấy được ảnh", file=sys.stderr)
            continue
        kinds.add(kind)
        screens.append({"position": s["position"], "caption": s.get("caption", ""), "image": img})
    out = {k: flow.get(k) for k in ("slug", "app", "flow", "platform", "query", "url", "screen_count")}
    out["crawled_at"] = time.strftime("%Y-%m-%d")
    out["screens"] = screens
    if "preview" in kinds:
        out["note"] = "Có màn dùng ảnh preview MCP (độ phân giải thấp) vì không tải được full-res."
    if len(screens) < (flow.get("screen_count") or len(screens)):
        out["note"] = (out.get("note", "") + f" Chỉ có {len(screens)}/{flow['screen_count']} màn.").strip()
    d = HERE / "data" / "mobbin"
    d.mkdir(parents=True, exist_ok=True)
    (d / f"{flow['slug']}.json").write_text(json.dumps(out, ensure_ascii=False, indent=2))
    print(f"{flow['slug']}: {len(screens)} màn ({', '.join(sorted(kinds)) or 'không ảnh'})", file=sys.stderr)


def selftest():
    import tempfile
    t = Path(tempfile.mkdtemp())
    (t / "a.jpg").write_bytes(b"\xff\xd8\xff" + b"0" * 2000)
    (t / "b.jpg").write_bytes(b"<html>nope</html>")
    assert is_image(t / "a.jpg") and not is_image(t / "b.jpg") and not is_image(t / "c.jpg")
    print("ok")


if __name__ == "__main__":
    if sys.argv[1:] == ["--test"]:
        selftest()
    else:
        save(json.load(sys.stdin))
        subprocess.run([sys.executable, "-I", str(HERE / "crawl.py"), "--build"], check=True)
