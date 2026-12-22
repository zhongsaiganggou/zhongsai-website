#!/usr/bin/env python3
"""生成 dist-pages/_build.json —— 构建 manifest（P1-4③）。

记录：commit sha、提交标题、工作树是否脏、构建时间（UTC）、门禁期望（取自
scripts/gate-expected.sh 这份唯一期望源，三个门禁各发各自真实条数）、产物文件清单（路径 + size + sha256）。

用法:
    python3 scripts/build-manifest.py <dist_dir> [commit_sha]

commit_sha 优先级：命令行参数 > 环境 GITHUB_SHA > git rev-parse HEAD。
manifest 会随产物一起发布（wrangler 部署 dist 目录时自然包含），
部署后由 scripts/post-deploy-gate.sh 组 4 校验它可取且 commit 与期望一致。
"""
import hashlib
import json
import os
import subprocess
import sys
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST_NAME = "_build.json"


def sh(*args, **kw):
    try:
        return subprocess.run(args, capture_output=True, text=True, cwd=ROOT, **kw).stdout.strip()
    except Exception:
        return ""


def resolve_commit(argv_sha):
    if argv_sha:
        return argv_sha
    if os.environ.get("GITHUB_SHA"):
        return os.environ["GITHUB_SHA"]
    return sh("git", "rev-parse", "HEAD") or "unknown"


def gate_expectation():
    """从 gate-expected.sh（唯一期望源）读取期望值，避免 manifest 里再抄一份。

    P2-3（2026-12-22）：三个门禁的断言数并不相同（verify-production 56 / post-deploy-gate 20 /
    drill 34），对外发布的 manifest 必须分别给出各自真实值，不能再用一个 34 冒充「统一期望」。
    这里读到的值同时被 verify-production.sh 与 post-deploy-gate.sh 当真值自检，三方同源。
    """
    out = sh(
        "bash",
        "-c",
        '. scripts/gate-expected.sh; printf "%s|%s|%s|%s|%s\\n" "$GATE_CANON_FORM" '
        '"$GATE_VERIFY_PASS" "$GATE_POST_DEPLOY_PASS" "$GATE_DRILL_PASS" "$GATE_EXPECT_FAIL"',
    )
    canon, vp, pp, dp, f = (out.split("|") + [""] * 5)[:5]

    def as_int(v, name):
        try:
            return int(v)
        except (TypeError, ValueError):
            raise SystemExit(f"gate-expected.sh 里的 {name} 取不到整数: {v!r}")

    return {
        "canonical_form": canon,
        "verify_pass": as_int(vp, "GATE_VERIFY_PASS"),
        "post_deploy_pass": as_int(pp, "GATE_POST_DEPLOY_PASS"),
        "drill_pass": as_int(dp, "GATE_DRILL_PASS"),
        "expect_fail": as_int(f, "GATE_EXPECT_FAIL"),
        "source": "scripts/gate-expected.sh",
    }


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    if len(sys.argv) < 2:
        sys.exit("usage: build-manifest.py <dist_dir> [commit_sha]")
    dist = os.path.abspath(sys.argv[1])
    if not os.path.isdir(dist):
        sys.exit(f"dist 目录不存在: {dist}")
    commit = resolve_commit(sys.argv[2] if len(sys.argv) > 2 else "")

    files = []
    for dp, _dn, fn in os.walk(dist):
        for name in fn:
            full = os.path.join(dp, name)
            rel = "/" + os.path.relpath(full, dist).replace(os.sep, "/")
            if rel == "/" + MANIFEST_NAME or os.path.islink(full):
                continue
            files.append({"path": rel, "size": os.path.getsize(full), "sha256": sha256(full)})
    files.sort(key=lambda f: f["path"])

    dirty_lines = sh("git", "status", "--porcelain", "--untracked-files=no")
    manifest = {
        "site": "zhongsai-website-miaoda",
        "commit": commit,
        "commit_subject": sh("git", "log", "-1", "--format=%s", commit) if commit != "unknown" else "",
        "tree_clean": dirty_lines == "",
        "built_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "built_by": os.environ.get("GITHUB_ACTIONS") and "github-actions" or "local",
        "gate_expected": gate_expectation(),
        "file_count": len(files),
        "total_size": sum(f["size"] for f in files),
        "files": files,
    }
    out = os.path.join(dist, MANIFEST_NAME)
    with open(out, "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=1)
        fh.write("\n")
    print(f"✅ build manifest: {out}  commit={commit}  tree_clean={manifest['tree_clean']}  files={len(files)}")


if __name__ == "__main__":
    main()
