#!/usr/bin/env python3
"""本地 Cloudflare Pages 仿真服务（**仅供测试**，不参与部署）。

为什么需要它：drill_check_v4.sh 与 post-deploy-gate.sh 都是「对真实站点发 HTTP 请求」的门禁，
本地要跑通它们、又不许碰线上，就需要一个按 Pages 语义响应本地 dist 目录的服务端。

仿真的三件事（与线上 Pages 行为对齐，且都是门禁断言的依赖）：
  1. `_redirects` 精确规则 → 301 + 绝对 Location（Location 用请求 Host 拼，等价自定义域形态）
  2. 目录路径缺尾斜杠 → 308 到带尾斜杠形态（Pages 的尾斜杠规范化）
  3. 未命中 → 404 状态 + 404.html 内容（真 404，不返回软 200）

不仿真（本地门禁不依赖，跑线上门禁时才生效）：`_headers` 缓存头、CDN 缓存、HTTP/2、Bot 防护。

用法: python3 scripts/tests/pages_emulator.py <dist_dir> <port>
"""
import mimetypes
import os
import re
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote, urlsplit

MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json",
    ".map": "application/json",
    ".svg": "image/svg+xml",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".xml": "application/xml",
    ".txt": "text/plain; charset=utf-8",
}
RULE = re.compile(r"^(\S+)\s+(\S+)\s+(301|302|307|308)$")


def load_rules(dist):
    rules = {}
    path = os.path.join(dist, "_redirects")
    if not os.path.exists(path):
        return rules
    for line in open(path, encoding="utf-8"):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        m = RULE.match(line)
        if m:
            rules[m.group(1)] = (m.group(2), int(m.group(3)))
    return rules


class Handler(BaseHTTPRequestHandler):
    dist = ""
    rules = {}

    def log_message(self, *args):  # 静默：门禁输出里不要混服务端日志
        pass

    def _send(self, code, body=None, ctype="text/html; charset=utf-8", extra=None):
        self.send_response(code)
        if ctype:
            self.send_header("Content-Type", ctype)
        for k, v in (extra or {}).items():
            self.send_header(k, v)
        payload = body if isinstance(body, bytes) else (body or "").encode()
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(payload)

    def _abs(self, target):
        return f"http://{self.headers.get('Host', '127.0.0.1')}{target}"

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        path = unquote(urlsplit(self.path).path)
        rule = self.rules.get(path)
        if rule:
            target, code = rule
            return self._send(code, "", None, {"Location": self._abs(target)})

        fs = os.path.normpath(os.path.join(self.dist, path.lstrip("/")))
        if not fs.startswith(self.dist):
            return self._not_found()

        if path.endswith("/"):
            index = os.path.join(fs, "index.html")
            return self._file(index, 200) if os.path.isfile(index) else self._not_found()

        if os.path.isfile(fs):
            return self._file(fs, 200)

        if os.path.isfile(os.path.join(fs, "index.html")):
            return self._send(308, "", None, {"Location": self._abs(path + "/")})

        return self._not_found()

    def _file(self, full, code):
        ext = os.path.splitext(full)[1].lower()
        ctype = MIME.get(ext) or mimetypes.guess_type(full)[0] or "application/octet-stream"
        with open(full, "rb") as fh:
            self._send(code, fh.read(), ctype)

    def _not_found(self):
        page = os.path.join(self.dist, "404.html")
        body = open(page, encoding="utf-8").read() if os.path.isfile(page) else "404"
        self._send(404, body)


def main():
    if len(sys.argv) < 3:
        sys.exit("usage: pages_emulator.py <dist_dir> <port>")
    dist = os.path.abspath(sys.argv[1])
    port = int(sys.argv[2])
    Handler.dist = dist
    Handler.rules = load_rules(dist)
    srv = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    print(f"pages-emulator: dist={dist} rules={len(Handler.rules)} port={port}", flush=True)
    srv.serve_forever()


if __name__ == "__main__":
    main()
