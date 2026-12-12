<p align="center"><img src="assets/logo.jpg" width="320" alt="AZAZEL MD"></p>

<h1 align="center">AZAZEL MD</h1>
<p align="center">DEMON EDITION V1 - WhatsApp bot with sub-bot system, powered by PAVAN</p>

## Termux
    pkg install git -y
    git clone https://github.com/<you>/<repo> && cd <repo>
    bash setup.sh
    nano config.js        # ownerNumber = your number
    bash start.sh         # enter your number -> pairing code

No terminal prompt? Open http://localhost:3000 in your phone browser and get the code there.

## Sub-bots (max 5, owner only)
`.pair 94771234567` -> code -> that person enters it in WhatsApp > Linked devices.
`.sessionlist`, `.sessioninfo <number>`, `.unpair <number>`.
Every bot reconnects automatically after restarts.

## AI commands
Get a free key at https://aistudio.google.com/apikey and set `GEMINI_API_KEY` (Termux: `export GEMINI_API_KEY=xxxx` before `bash start.sh`, or put it in config.js).

## Railway
Dockerfile is detected automatically. Variables: `OWNER_NUMBER`, `PAIR_PASSWORD`, `SESSIONS_DIR=/data/sessions` (+ a Volume on `/data`), optional `GEMINI_API_KEY`.
Note: YouTube blocks Railway IPs, so `.song`/`.video` work best on Termux.
Never run the same session on Termux and Railway at the same time.
