#!/bin/bash
# 测试辅助：本地 Pages 仿真服务的启动/就绪/停止（被 run-local-gate.sh / gate-selftest.sh / negative-control.sh 共用）。
# 只给测试用；不参与部署，也不改任何线上状态。
ROOT_LIB="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"

emu_port() { python3 -c 'import socket;s=socket.socket();s.bind(("127.0.0.1",0));print(s.getsockname()[1]);s.close()'; }

emu_start() { # emu_start <dist_dir> <port> → 后台起服务，返回 pid
  local dist="$1" port="$2"
  python3 "$ROOT_LIB/scripts/tests/pages_emulator.py" "$dist" "$port" > "/tmp/emu-$port.log" 2>&1 &
  EMU_PID=$!
  local i=0
  while [ $i -lt 50 ]; do
    if curl -s -o /dev/null -m 2 "http://127.0.0.1:$port/en/"; then return 0; fi
    i=$((i+1)); sleep 0.2
  done
  echo "❌ 本地仿真服务未就绪（port=$port）: $(cat /tmp/emu-$port.log)"
  return 1
}

emu_stop() { # emu_stop <pid>
  [ -n "${1:-}" ] && kill "$1" 2>/dev/null
  wait "$1" 2>/dev/null
  return 0
}
