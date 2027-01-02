#!/bin/bash
# make.sh job.json out.jpg : draws one 1080x1350 Dhumketu picture. Needs Chrome or Chromium; the fonts are in this folder.
set -e; K=$(cd "$(dirname "$0")" && pwd); W=$(mktemp -d); cp -r "$K"/. "$W"/; { printf 'const JOB='; cat "$1"; } > "$W/job.js"
B=$(command -v google-chrome chromium chromium-browser | head -1); [ -n "$B" ] || B=$(ls /opt/pw-browsers/chromium*/chrome-linux*/chrome | head -1)
"$B" --headless --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files --window-size=1080,1350 --virtual-time-budget=4000 --screenshot="$W/o.png" "file://$W/card.html" >/dev/null 2>&1
python3 -c "import PIL" 2>/dev/null || pip install -q pillow
python3 -c "import sys;from PIL import Image;m=Image.open(sys.argv[1]).convert('RGB');assert m.size==(1080,1350),m.size;m.save(sys.argv[2],quality=92)" "$W/o.png" "$2"; rm -rf "$W"
