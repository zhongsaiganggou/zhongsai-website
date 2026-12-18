#!/usr/bin/env python3
"""为 public/images 下的位图生成 WebP 同源副本（保留原 JPEG/PNG 作兼容回退）。

用法:
    python3 scripts/optimize-images.py [--quality 62] [--factory-quality 45] [--force] [--check]

确定性约定（2026-12-18 修）:
- 遍历固定排序（目录名、文件名都排序），产物与文件系统 readdir 顺序无关。
- 同一 webp 目标路径若有多个源（如 logo-zhongsai.png 与 logo-zhongsai.jpg 共用
  logo-zhongsai.webp），按 SOURCE_PRIORITY 显式取一个：png > jpg > jpeg
  （png 是无损源、可能带透明通道；jpg 是降质版本），并在日志里报一次冲突。
  只有被选中的源会写这个 webp——不再出现「谁先/谁后处理谁赢」。
- TOTAL 按「每个 webp 目标各计一次」统计，与磁盘实算一致。

其他设计要点:
- 只新增 `.webp` 同源文件，**不删除、不覆盖**原始 jpg/png（回退链真实存在，可随时回退）。
- 超过 max-width 的图先等比缩放到 max-width；车间实拍原本就是 800×600（卡片显示尺寸），不缩放。
- `--check` 模式只校验「每个 webp 目标都有对应 .webp」，缺失则退出码 1（部署前置自检用）。
- `.webp` 已在 .gitignore 中，干净 checkout 里一定不存在，所以部署链路每次都是全量重编码，
  不存在「沿用上一次产物」的路径。
"""
import argparse
import os
import sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMAGES = os.path.join(ROOT, "public", "images")

# 同一 webp 目标有多个源时的优先级：png（无损、常带透明）> jpg > jpeg
SOURCE_PRIORITY = {".png": 0, ".jpg": 1, ".jpeg": 2}


def iter_bitmaps():
    """按固定顺序遍历位图：目录名与文件名都排序，任何环境下顺序一致。"""
    for dirpath, dirnames, filenames in os.walk(IMAGES):
        dirnames.sort()
        for name in sorted(filenames):
            if name.lower().endswith((".jpg", ".jpeg", ".png")):
                yield os.path.join(dirpath, name)


def webp_path(path):
    return os.path.splitext(path)[0] + ".webp"


def plan():
    """按 webp 目标聚合位图，每个目标只留一个源。

    返回 (chosen, conflicts):
      chosen    [(src, dst)]，顺序按 dst 排序，与遍历顺序无关
      conflicts [(dst, [按优先级排序的源...])]，长度 > 1 才算冲突，用于日志
      n_bitmaps 参与统计的位图张数（同名 stem 冲突时多于 webp 目标数）
    """
    groups = {}
    for path in iter_bitmaps():
        groups.setdefault(webp_path(path), []).append(path)

    chosen, conflicts = [], []
    for dst in sorted(groups):
        srcs = sorted(
            groups[dst],
            key=lambda p: (SOURCE_PRIORITY[os.path.splitext(p)[1].lower()], p),
        )
        if len(srcs) > 1:
            conflicts.append((dst, srcs))
        chosen.append((srcs[0], dst))
    return chosen, conflicts, sum(len(v) for v in groups.values())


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

    chosen, conflicts, n_bitmaps = plan()
    if not chosen:
        print("没有找到位图，退出", file=sys.stderr)
        return 1

    missing = [dst for _src, dst in chosen if not os.path.exists(dst)]
    if args.check:
        print(f"check: {n_bitmaps} 张位图 -> {len(chosen)} 个 webp 目标, 缺 webp {len(missing)} 张")
        for dst in missing:
            print("  MISSING", os.path.relpath(dst, ROOT))
        return 0 if not missing else 1

    for dst, srcs in conflicts:
        winner = srcs[0]
        losers = ", ".join(os.path.relpath(p, ROOT) for p in srcs[1:])
        print(
            f"conflict: {os.path.relpath(dst, ROOT)} 有 {len(srcs)} 个源，"
            f"按 png > jpg 取 {os.path.relpath(winner, ROOT)}，忽略 {losers}"
        )

    before_total = 0
    after_total = 0
    rows = []
    for src, dst in chosen:
        size_before = os.path.getsize(src)
        before_total += size_before
        rel_src = os.path.relpath(src, ROOT)
        if os.path.exists(dst) and not args.force:
            size_after = os.path.getsize(dst)
            after_total += size_after
            rows.append((rel_src, size_before, size_after, "skip(existing)"))
            continue
        with Image.open(src) as im:
            im = im.convert("RGBA") if im.mode in ("P", "LA", "RGBA") else im.convert("RGB")
            rel = rel_src.replace(os.sep, "/")
            if "images/factory/" in rel:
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
        rows.append((rel_src, size_before, size_after, "new"))

    print(f"{'file':<46}{'before':>10}{'after':>10}{'save%':>8}")
    for rel, b, a, tag in rows:
        pct = (1 - a / b) * 100 if b else 0
        print(f"{rel:<46}{b:>10}{a:>10}{pct:>7.1f}%  {tag}")
    pct = (1 - after_total / before_total) * 100 if before_total else 0
    print(f"\nTOTAL {before_total} -> {after_total} B, 降 {pct:.1f}%  ({len(chosen)} 个 webp，按磁盘实算)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
