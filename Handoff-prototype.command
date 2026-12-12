#!/bin/bash
# Bấm đúp file này (macOS) để mở trang handoff + prototype TN02.
# Cửa sổ Terminal phải để mở trong lúc xem; tắt bằng Ctrl + C hoặc đóng cửa sổ.
cd "$(dirname "$0")/design/prototype-react" || exit 1
if ! command -v npm >/dev/null; then
  echo "Chưa cài Node.js. Tải bản LTS ở https://nodejs.org, cài xong bấm đúp lại file này."
  read -r -p "Bấm Enter để đóng."; exit 1
fi
[ -d node_modules ] || { echo "Lần đầu: đang cài thư viện (khoảng 1 phút)..."; npm install || { read -r -p "Cài lỗi. Bấm Enter để đóng."; exit 1; }; }
URL="http://localhost:5174/#/flows"
(sleep 3; open "$URL") &
echo "Đang mở $URL"
npm run dev
