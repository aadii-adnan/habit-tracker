# Setup and Run Script
Write-Host "Starting Setup..." -ForegroundColor Cyan

# 1. Install Dependencies
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) { Write-Error "npm install failed"; exit 1 }

# 2. Generate Prisma Client
Write-Host "Generating Database Client..." -ForegroundColor Yellow
npx prisma generate
if ($LASTEXITCODE -ne 0) { Write-Error "Prisma generate failed"; exit 1 }

# 3. Push Database Schema
Write-Host "Setting up Database..." -ForegroundColor Yellow
npx prisma db push
if ($LASTEXITCODE -ne 0) { Write-Error "Database push failed"; exit 1 }

# 4. Run Development Server
Write-Host "Starting Development Server..." -ForegroundColor Green
Write-Host "The app will be available at http://localhost:3000" -ForegroundColor Green
npm run dev
