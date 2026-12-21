#!/bin/bash

# Vai nella cartella del progetto
cd "$(dirname "$0")" || exit 1

# Assicura che Node/npm (Homebrew, nvm, /usr/local) siano nel PATH quando avviato dal Finder
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.nvm/versions/node/$(ls -1 "$HOME/.nvm/versions/node" 2>/dev/null | tail -n 1)/bin:$PATH"

clear
echo "=================================================="
echo "  MOV3 Website — Avvio Server Locale"
echo "=================================================="
echo ""

if ! command -v npm >/dev/null 2>&1; then
  echo "[ERRORE] npm non trovato nel PATH."
  echo "Assicurati che Node.js sia installato e riprova."
  read -p "Premi INVIO per chiudere..."
  exit 1
fi

# Installa le dipendenze se mancanti
if [ ! -d "node_modules" ]; then
  echo "Dipendenze mancanti: esecuzione di npm install..."
  npm install
  echo ""
fi

# Se il server è già attivo sulla porta 3000, apri direttamente il browser
if lsof -iTCP:3000 -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Il sito MOV3 è già in esecuzione su http://localhost:3000"
  open "http://localhost:3000"
  echo ""
  read -p "Premi INVIO per chiudere questa finestra..."
  exit 0
fi

echo "Avvio di Next.js su http://localhost:3000 ..."
echo "Per fermare il server, premi CTRL + C oppure chiudi questa finestra."
echo ""

# Apri automaticamente il browser appena la porta 3000 risponde
(
  for i in {1..30}; do
    if lsof -iTCP:3000 -sTCP:LISTEN >/dev/null 2>&1; then
      open "http://localhost:3000"
      break
    fi
    sleep 0.5
  done
) &

npm run dev
