#!/bin/bash
# 站点B 门禁判据实现（唯一一份；被 verify-production.sh / post-deploy-gate.sh / 自测共用）。
#
# 每个 gate_*_verdict 的契约：
#   入参由调用方给全；命中期望返回 0，否则返回 1 并**打印具体失败原因**（调用方只管打印 ✓/✗）。
#   判据强度按 P1-1 的要求：精确匹配（带收尾引号）+ 反向断言（裸形态命中即失败）+ 计数断言，
#   前缀匹配一律不算通过。
#
# 依赖：scripts/gate-expected.sh 已 source；curl / sha256sum / grep 可用。

# gate_canon_verdict <label> <html> <want>
#   want = 期望的 canonical 绝对 URL（带尾斜杠规范形态）
gate_canon_verdict() {
  local label="$1" html="$2" want="$3" bare="${3%/}" n
  if ! printf '%s' "$html" | grep -qF "rel=\"canonical\" href=\"$want\""; then
    printf '%s canonical 未精确命中（期望 %s；前缀匹配不算通过）\n' "$label" "$want"
    return 1
  fi
  n=$(printf '%s' "$html" | grep -o 'rel="canonical"' | wc -l | tr -d ' ')
  if [ "$n" != "1" ]; then
    printf '%s canonical 出现 %s 次（期望恰好 1 次）\n' "$label" "$n"
    return 1
  fi
  if printf '%s' "$html" | grep -qF "rel=\"canonical\" href=\"$bare\""; then
    printf '%s 命中裸形态 canonical（%s），期望带尾斜杠 %s\n' "$label" "$bare" "$want"
    return 1
  fi
  return 0
}

# gate_og_verdict <label> <html>
#   四件套逐件判定：og:image / og:image:width / og:image:height / twitter:image
gate_og_verdict() {
  local label="$1" html="$2" missing="" url="${GATE_SITE_HOST}${GATE_OG_IMAGE_PATH}"
  printf '%s' "$html" | grep -qF "property=\"og:image\" content=\"$url\"" || missing="$missing og:image"
  printf '%s' "$html" | grep -qF "property=\"og:image:width\" content=\"$GATE_OG_WIDTH\"" || missing="$missing og:image:width"
  printf '%s' "$html" | grep -qF "property=\"og:image:height\" content=\"$GATE_OG_HEIGHT\"" || missing="$missing og:image:height"
  printf '%s' "$html" | grep -qF "name=\"twitter:image\" content=\"$url\"" || missing="$missing twitter:image"
  if [ -n "$missing" ]; then
    printf '%s 分享图四件套缺项：%s（期望 og:image / og:image:width=%s / og:image:height=%s / twitter:image，且 URL = %s）\n' \
      "$label" "$missing" "$GATE_OG_WIDTH" "$GATE_OG_HEIGHT" "$url"
    return 1
  fi
  return 0
}

# gate_http_bytes_verdict <label> <url> <expect_size> <expect_sha256>
#   真的把文件取下来比字节与 sha256：HTTP 200 + 字节数 + sha256 三件全中才算过。
gate_http_bytes_verdict() {
  local label="$1" url="$2" want_size="$3" want_sha="$4"
  local tmp r code size ctype got_sha
  tmp=$(mktemp)
  r=$(curl -sSL -m 30 -o "$tmp" -w '%{http_code}|%{size_download}|%{content_type}' "$url")
  code="${r%%|*}"; r="${r#*|}"; size="${r%%|*}"; ctype="${r#*|}"
  if [ "$code" != "200" ]; then
    printf '%s → HTTP %s（期望 200）；%s\n' "$label" "$code" "$url"
    rm -f "$tmp"; return 1
  fi
  if [ "$size" != "$want_size" ]; then
    printf '%s 字节数 %s（期望 %s）；%s\n' "$label" "$size" "$want_size" "$url"
    rm -f "$tmp"; return 1
  fi
  got_sha=$(sha256sum "$tmp" | cut -d' ' -f1)
  if [ "$got_sha" != "$want_sha" ]; then
    printf '%s sha256 %s（期望 %s）；%s\n' "$label" "$got_sha" "$want_sha" "$url"
    rm -f "$tmp"; return 1
  fi
  printf '      INFO %s content-type=%s size=%s sha256=%s\n' "$label" "$ctype" "$size" "$got_sha"
  rm -f "$tmp"; return 0
}

# gate_sitemap_verdict <label> <sitemap_xml>
#   loc 条数 = 期望、全部带尾斜杠、x-default 条数 = 期望
gate_sitemap_verdict() {
  local label="$1" xml="$2" locs loc_count bad_locs xdef
  locs=$(printf '%s' "$xml" | grep -o '<loc>[^<]*</loc>' | sed 's#<loc>##; s#</loc>##')
  loc_count=$(printf '%s\n' "$locs" | grep -c . | tr -d ' ')
  if [ "$loc_count" != "$GATE_SITEMAP_LOC_COUNT" ]; then
    printf '%s loc 条数 %s（期望 %s）\n' "$label" "$loc_count" "$GATE_SITEMAP_LOC_COUNT"
    return 1
  fi
  bad_locs=$(printf '%s\n' "$locs" | grep -v '/$' | head -3)
  if [ -n "$bad_locs" ]; then
    printf '%s 有 loc 未带尾斜杠：%s\n' "$label" "$(printf '%s' "$bad_locs" | tr '\n' ' ')"
    return 1
  fi
  xdef=$(printf '%s' "$xml" | grep -c 'hreflang="x-default"')
  if [ "$xdef" != "$GATE_SITEMAP_XDEFAULT_COUNT" ]; then
    printf '%s x-default 条数 %s（期望 %s）\n' "$label" "$xdef" "$GATE_SITEMAP_XDEFAULT_COUNT"
    return 1
  fi
  return 0
}

# gate_expect_url <lang> <seg> → 语言化 URL（带尾斜杠）
gate_expect_url() {
  if [ -z "$2" ]; then printf '%s/%s/' "$GATE_SITE_HOST" "$1"; else printf '%s/%s/%s/' "$GATE_SITE_HOST" "$1" "$2"; fi
}

# gate_expect_path <lang> <seg> → 请求路径（带尾斜杠）
gate_expect_path() {
  if [ -z "$2" ]; then printf '/%s/' "$1"; else printf '/%s/%s/' "$1" "$2"; fi
}
