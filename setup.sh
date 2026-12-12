#!/data/data/com.termux/files/usr/bin/bash
set -e
pkg update -y
pkg install -y nodejs-lts git ffmpeg python libwebp imagemagick
pip install -U yt-dlp || pkg install -y yt-dlp
cd "$(dirname "$0")"
npm install --no-audit --no-fund
echo ""
echo "Done!  1) nano config.js  (set ownerNumber)   2) bash start.sh"
