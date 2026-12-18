#!/usr/bin/env python3
"""为 public/images 下的位图生成 WebP 同源副本（保留原 JPEG/PNG 作兼容回退）。

用法:
    python3 scripts/optimize-images.py [--quality 78] [--max-width 1200] [--check]

设计要点:
- 只新增 `.webp` 同源文件，**不删除、不覆盖**原始 jpg/png（回退链真实存在，可随时回退）。
- 超过 max-width 的图先等比缩放到 max-width；车间实拍原本就是 800×600（卡片显示尺寸），不缩放。
- `--check` 模式只校验「每个位图都有对应 .webp」，缺失则退出码 1（部署前置自检用）。
"""
import argparse
import os
import sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMAGES = os.path.join(ROOT, "public", "images")


def iter_bitmaps():
    for dirpath, _dirnames, filenames in os.walk(IMAGES):
        for name in sorted(filenames):
            if name.lower().endswith((".jpg", ".jpeg", ".png")):
                yield os.path.join(dirpath, name)


def webp_path(path):
    return os.path.splitext(path)[0] + ".webp"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--quality", type=int, default=62, help="默认质量（产品/项目/其他配图）")
    ap.add_argument("--factory-quality", type=int, default=45, help="车间实拍质量（卡片显示尺寸 800×600）")
    ap.add_argument("--hero-quality", type=int, default=68, help="首屏大图质量")
    ap.add_argument("--max-width", type=int, default=1200)
    ap.add_argument("--hero-max-width", type=int, default=1600)
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--force", action="store_true", help="已有 webp 也重编码")
    args = ap.parse_args()

    files = list(iter_bitmaps())
    if not files:
        print("没有找到位图，退出", file=sys.stderr)
        return 1

    missing = [p for p in files if not os.path.exists(webp_path(p))]
    if args.check:
        print(f"check: {len(files)} 张位图, 缺 webp {len(missing)} 张")
        for p in missing:
            print("  MISSING", os.path.relpath(p, ROOT))
        return 0 if not missing else 1

    before_total = 0
    after_total = 0
    rows = []
    for src in files:
        dst = webp_path(src)
        size_before = os.path.getsize(src)
        before_total += size_before
        if os.path.exists(dst) and not args.force:
            after_total += os.path.getsize(dst)
            rows.append((os.path.relpath(src, ROOT), size_before, os.path.getsize(dst), "skip"))
            continue
        with Image.open(src) as im:
            im = im.convert("RGBA") if im.mode in ("P", "LA", "RGBA") else im.convert("RGB")
            rel = os.path.relpath(src, ROOT)
            if "images/factory/" in rel.replace(os.sep, "/"):
                quality, max_w = args.factory_quality, args.max_width
            elif rel.endswith("hero-factory.jpg"):
                quality, max_w = args.hero_quality, args.hero_max_width
            else:
                quality, max_w = args.quality, args.max_width
            if im.width > max_w:
                h = round(im.height * max_w / im.width)
                im = im.resize((max_w, h), Image.LANCZOS)
            im.save(dst, "WEBP", quality=quality, method=6)
        size_after = os.path.getsize(dst)
        after_total += size_after
        rows.append((os.path.relpath(src, ROOT), size_before, size_after, "new"))

    print(f"{'file':<46}{'before':>10}{'after':>10}{'save%':>8}")
    for rel, b, a, tag in rows:
        pct = (1 - a / b) * 100 if b else 0
        print(f"{rel:<46}{b:>10}{a:>10}{pct:>7.1f}%  {tag}")
    pct = (1 - after_total / before_total) * 100 if before_total else 0
    print(f"\nTOTAL {before_total} -> {after_total} B, 降 {pct:.1f}%  ({len(rows)} 张)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
