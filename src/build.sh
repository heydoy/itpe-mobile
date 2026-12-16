#!/bin/sh
# 사용법: sh src/build.sh   (itpe-mobile 폴더에서 실행)
set -e
T=${TERSER:-/tmp/tt/node_modules/.bin/terser}
mkdir -p dist
# 1) 유저스크립트 (Tampermonkey / Userscripts)
{ cat src/header.txt; cat src/core.js; echo; echo 'itpeMain();'; } > dist/itpe-mobile.user.js
# 2) 페이지에 불러 쓰는 스크립트 (북마크릿 로더가 불러감)
{ cat src/core.js; cat src/shell.js; echo 'itpeShell();'; } > dist/itpe-mobile.js
$T dist/itpe-mobile.js -c -m -o dist/itpe-mobile.min.js
# 3) 통짜 북마크릿 (외부 서버 없이 북마크 하나에 다 들어감)
node -e '
const fs=require("fs");const src=fs.readFileSync("dist/itpe-mobile.min.js","utf8");
fs.writeFileSync("dist/bookmarklet-inline.txt","javascript:"+encodeURIComponent("(function(){"+src+"})();void 0"));
'
true
wc -c dist/*
