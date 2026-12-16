#!/usr/bin/env python3
"""Kiểm hồ sơ sản phẩm trong uxw/products/ có đủ và sạch không.

    python3 uxw/check.py          # kiểm thật
    python3 uxw/check.py --test   # tự kiểm trên dữ liệu giả
"""
import re
import sys
import tempfile
from pathlib import Path

REQUIRED = ["PRODUCT.md", "VOICE.md", "GLOSSARY.md", "PRODUCT-RULES.md", "RESEARCH.md"]
PLACEHOLDER = re.compile(r"<[^<>\n]{2,60}>")


def check(products_dir: Path) -> list[str]:
    bad = []
    registry = products_dir / "registry.md"
    registry_text = registry.read_text(encoding="utf-8") if registry.exists() else ""
    if not registry.exists():
        bad.append("thiếu products/registry.md")

    slugs = sorted(p.name for p in products_dir.iterdir() if p.is_dir())
    if not slugs:
        bad.append("chưa có sản phẩm nào — chạy skill uxw-onboard")

    for slug in slugs:
        for name in REQUIRED:
            f = products_dir / slug / name
            if not f.exists():
                bad.append(f"{slug}: thiếu {name}")
                continue
            for i, line in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
                # `<…>` trong khung template nghĩa là chưa điền. Bỏ qua link và code.
                if line.lstrip().startswith(("http", "|---", "```")) or "`" in line:
                    continue
                m = PLACEHOLDER.search(line)
                if m:
                    bad.append(f"{slug}/{name}:{i}: còn placeholder {m.group()}")
        if f"`{slug}`" not in registry_text:
            bad.append(f"{slug}: chưa có trong registry.md")
    return bad


def selftest() -> None:
    with tempfile.TemporaryDirectory() as d:
        root = Path(d)
        (root / "registry.md").write_text("| `ok` | Tên |", encoding="utf-8")
        good = root / "ok"
        good.mkdir()
        for n in REQUIRED:
            (good / n).write_text("# đủ, không placeholder\n", encoding="utf-8")
        assert check(root) == [], check(root)

        (good / "VOICE.md").write_text("Gọi user là <xưng hô>\n", encoding="utf-8")
        assert any("placeholder" in b for b in check(root)), "không bắt được placeholder"

        (good / "VOICE.md").write_text("# ok\n", encoding="utf-8")
        (good / "LEGAL.md").unlink(missing_ok=True)
        (good / "GLOSSARY.md").unlink()
        assert any("thiếu GLOSSARY.md" in b for b in check(root)), "không bắt được file thiếu"

        missing = root / "chua-dang-ky"
        missing.mkdir()
        for n in REQUIRED:
            (missing / n).write_text("# ok\n", encoding="utf-8")
        assert any("registry" in b for b in check(root)), "không bắt được sản phẩm ngoài registry"
    print("check.py --test: đạt")


if __name__ == "__main__":
    if "--test" in sys.argv:
        selftest()
        raise SystemExit(0)
    problems = check(Path(__file__).parent / "products")
    for p in problems:
        print(p)
    print(f"{len(problems)} vấn đề" if problems else "Hồ sơ sản phẩm đủ và sạch.")
    raise SystemExit(1 if problems else 0)
