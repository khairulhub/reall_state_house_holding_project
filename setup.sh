#!/bin/bash
# BuildHome BD - Project Setup Script
# Run this after cloning the repository

echo "=== BuildHome BD Setup ==="

# 1. Install dependencies
echo "\n[1/4] Installing dependencies..."
bun install || npm install

# 2. Generate Prisma client
echo "\n[2/4] Generating Prisma client..."
bunx prisma generate || npx prisma generate

# 3. Push database schema
echo "\n[3/4] Setting up database..."
bun run db:push || npm run db:push

# 4. Seed database
echo "\n[4/4] Seeding database..."
bunx tsx prisma/seed.ts || npx tsx prisma/seed.ts

echo "\n=== Setup Complete! ==="
echo "\nDemo login accounts (password: 123456):"
echo "  admin@buildhome.com    (Super Admin - all access)"
echo "  manager@buildhome.com  (Sales Manager - limited)"
echo "  customer@buildhome.com (Customer)"
echo "  client@buildhome.com   (Project Client)"
echo "  engineer@buildhome.com (Site Engineer)"
echo "  dealer@buildhome.com   (Dealer/Reseller)"
echo "\nTo start the dev server:"
echo "  bun run dev  OR  npm run dev"
echo "  Then open http://localhost:3000"
