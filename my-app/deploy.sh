#!/usr/bin/env bash
# ──────────────────────────────────────────────
# SkillHub Deploy Script
# Target: jian@deepsky.sh.cn
# Usage:  ./deploy.sh
# ──────────────────────────────────────────────
set -euo pipefail

# ── Config ────────────────────────────────────
REMOTE_USER="jian"
REMOTE_HOST="deepsky.sh.cn"
REMOTE_DIR="/home/jian/skillhub"
APP_NAME="skillhub"
SSH_KEY="$HOME/.ssh/deepsky"
LOCAL_BUILD=".next"

# ── Colors ────────────────────────────────────
GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; NC='\033[0m'
info()    { echo -e "${GREEN}[✓]${NC} $1"; }
warning() { echo -e "${YELLOW}[!]${NC} $1"; }
error()   { echo -e "${RED}[✗]${NC} $1"; exit 1; }

echo ""
echo "  🚀  SkillHub Deployer"
echo "  ─────────────────────────────────────"
echo ""

# ── Pre-flight checks ────────────────────────
[ -f "$SSH_KEY" ] || error "SSH key not found at $SSH_KEY\n  Run: ssh-keygen -t ed25519 -f ~/.ssh/deepsky -C 'skillhub-deploy'"

SSH="ssh -i $SSH_KEY -o StrictHostKeyChecking=accept-new"
RSYNC="rsync -az --delete -e \"ssh -i $SSH_KEY -o StrictHostKeyChecking=accept-new\""

# ── 1. Build locally ─────────────────────────
info "Building Next.js app..."
npm run build
info "Build complete."

# ── 2. Ensure remote dir exists ──────────────
info "Preparing remote directory..."
$SSH ${REMOTE_USER}@${REMOTE_HOST} "mkdir -p ${REMOTE_DIR}"

# ── 3. Sync files ────────────────────────────
info "Syncing files to server..."

# Core app files (public/ is optional)
RSYNC_SOURCES=".next package.json package-lock.json next.config.mjs"
[ -d "public" ] && RSYNC_SOURCES="$RSYNC_SOURCES public"

rsync -az --delete \
  -e "ssh -i $SSH_KEY -o StrictHostKeyChecking=accept-new" \
  --exclude='.git' \
  --exclude='node_modules' \
  --exclude='.env*.local' \
  $RSYNC_SOURCES \
  ${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_DIR}/

info "Files synced."

# ── 4. Install deps & restart on server ──────
info "Installing dependencies and restarting app..."
$SSH ${REMOTE_USER}@${REMOTE_HOST} bash <<'ENDSSH'
  set -e
  export PATH="$HOME/.local/node/bin:$PATH"
  cd /home/jian/skillhub

  # Install Node deps (production only)
  npm install --omit=dev --prefer-offline

  # Install PM2 if missing
  if ! command -v pm2 &>/dev/null; then
    echo "Installing PM2..."
    npm install -g pm2
  fi

  # Start or reload the app
  if pm2 describe skillhub > /dev/null 2>&1; then
    pm2 reload skillhub --update-env
    echo "App reloaded."
  else
    pm2 start npm --name "skillhub" -- start -- -p 3000
    pm2 save
    echo "App started."
  fi

  pm2 status
ENDSSH

echo ""
info "Deployment complete!"
echo ""
echo "  🌐  Your app should be live at:"
echo "      https://${REMOTE_HOST}"
echo ""
echo "  💡  To check logs:  ssh -i ~/.ssh/deepsky ${REMOTE_USER}@${REMOTE_HOST} 'pm2 logs ${APP_NAME}'"
echo "  💡  To check status: ssh -i ~/.ssh/deepsky ${REMOTE_USER}@${REMOTE_HOST} 'pm2 status'"
echo ""
