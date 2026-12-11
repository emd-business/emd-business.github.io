#!/bin/sh
# كل الاختبارات قبل أي رفع: قواعد المكتبة + المحلّل (189 رسالة) + البناء
set -e
H=$(cd "$(dirname "$0")" && pwd)
python3 "$H/tools/fusha.py"
python3 "$H/tools/ux.py"
node "$H/tests/core.test.js"
node "$H/tests/sync.test.js"
(cd "$H/parser" && node run.js | tail -1 | grep -q "TOTAL 189/189" && echo "✅ المحلّل: 189/189" && node sized.js | tail -1 && node books.js | tail -1)
python3 "$H/build.py" "${1:-$H/../stage1}"
