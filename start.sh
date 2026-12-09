#!/bin/bash
# BuildHome BD - Auto Start Script (Linux/Mac)
# This script sets up everything and starts the site
# Usage: ./start.sh

set -e

echo ""
echo "============================================"
echo "   BuildHome BD - Starting Application"
echo "============================================"
echo ""

# Check if node/bun is installed
if command -v bun &> /dev/null; then
    RUNTIME="bun"
    PKG_MGR="bun"
elif command -v npm &> /dev/null; then
    RUNTIME="npx"
    PKG_MGR="npm"
else
    echo "Error: Neither 'bun' nor 'npm' is installed."
    echo "Please install Node.js from https://nodejs.org"
    echo "Or install Bun from https://bun.sh"
    exit 1
fi

echo "[1/5] Checking dependencies..."

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "      Installing dependencies (this may take a few minutes)..."
    $PKG_MGR install
else
    echo "      Dependencies already installed."
fi

echo ""
echo "[2/5] Setting up database..."

# Generate Prisma client
$RUNTIME prisma generate 2>/dev/null || npx prisma generate

# Push database schema
$RUNTIME prisma db push --accept-data-loss 2>/dev/null || npx prisma db push --accept-data-loss

echo ""
echo "[3/5] Seeding database with demo data..."

# Seed database (ignore errors if already seeded)
$RUNTIME tsx prisma/seed.ts 2>/dev/null || npx tsx prisma/seed.ts 2>/dev/null || echo "      Database already seeded (skipping)."

echo ""
echo "[4/5] Generating shadcn/ui components..."

# Check if ui components exist, if not show instructions
if [ ! -f "src/components/ui/button.tsx" ]; then
    echo "      UI components not found. Running shadcn init..."
    npx shadcn@latest init -d 2>/dev/null || true
    npx shadcn@latest add button card input label badge dialog sheet select tabs textarea accordion avatar progress separator skeleton scroll-area dropdown-menu tooltip popover checkbox slider switch table sonner toast carousel collapsible command context-menu hover-card menubar navigation-menu pagination radio-group resizable toggle toggle-group aspect-ratio form input-otp alert alert-dialog calendar 2>/dev/null || echo "      Some components may need manual install."
else
    echo "      UI components already exist."
fi

echo ""
echo "[5/5] Starting development server..."
echo ""
echo "============================================"
echo "   Site is starting on http://localhost:3000"
echo "============================================"
echo ""
echo "   Demo Logins (password: 123456):"
echo "   - User:    customer@buildhome.com"
echo "   - Client:  client@buildhome.com"
echo "   - Admin:   admin@buildhome.com (via Admin Portal)"
echo "   - Engineer:engineer@buildhome.com (via Staff Portal)"
echo "   - Dealer:  dealer@buildhome.com (via Staff Portal)"
echo ""
echo "   Press Ctrl+C to stop the server."
echo "============================================"
echo ""

# Start the dev server (keeps running)
$PKG_MGR run dev
