#!/data/data/com.termux/files/usr/bin/bash
# Keeps the bot running: restarts it after .restart or a crash. .shutdown stops it for good.
cd "$(dirname "$0")"
termux-wake-lock 2>/dev/null
rm -f .stop
while true; do
  node index.js
  if [ -f .stop ]; then rm -f .stop; echo "Bot stopped."; break; fi
  echo "Restarting in 3s... (CTRL+C to quit)"; sleep 3
done
