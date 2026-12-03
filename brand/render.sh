#!/bin/sh
# Re-export every PNG in brand/export from the HTML in brand/src. Needs Google Chrome.
# Usage: sh brand/render.sh
cd "$(dirname "$0")" || exit 1
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
shot() { # name width height
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --default-background-color=00000000 --virtual-time-budget=3000 \
    --window-size="$2,$3" --screenshot="$PWD/export/$1.png" "file://$PWD/src/$1.html" 2>/dev/null
  echo "export/$1.png  $2x$3"
}
mkdir -p export
shot logo-horizontal-light 1560 400
shot logo-horizontal-dark 1560 400
shot logo-stacked-light 1200 1200
shot logo-stacked-dark 1200 1200
shot instagram-profile 1080 1080
shot instagram-intro-post 1080 1350
for h in classes game results questions; do shot highlight-$h 1080 1920; done
shot apple-icon 180 180 && cp export/apple-icon.png ../app/apple-icon.png
