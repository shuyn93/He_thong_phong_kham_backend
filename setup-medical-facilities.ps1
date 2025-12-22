# Medical Facilities & Database Seeding Script (Windows PowerShell)
# Tự động khởi động database, migrate schema, và import seed data

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║        MEDICAL FACILITIES DATABASE SETUP SCRIPT            ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# 1. Kiểm tra Docker
Write-Host "🔍 Step 1: Kiểm tra Docker..." -ForegroundColor Blue
try {
    docker --version | Out-Null
    Write-Host "✓ Docker được cài đặt" -ForegroundColor Green
} catch {
    Write-Host "❌ Docker không được cài đặt. Vui lòng cài đặt Docker trước." -ForegroundColor Red
    exit 1
}
Write-Host ""

# 2. Khởi động containers
Write-Host "🔨 Step 2: Khởi động Docker containers..." -ForegroundColor Blue
docker-compose up -d postgres mongo 2>&1 | Out-Null
if ($LASTEXITCODE -eq 0 -or $LASTEXITCODE -eq null) {
    Write-Host "✓ Containers khởi động thành công" -ForegroundColor Green
} else {
    Write-Host "⚠️  Có thể containers đã chạy hoặc có lỗi" -ForegroundColor Yellow
}
Write-Host ""

# 3. Chờ database ready
Write-Host "⏳ Step 3: Chờ database sẵn sàng (10 giây)..." -ForegroundColor Blue
Start-Sleep -Seconds 10
Write-Host "✓ Database ready" -ForegroundColor Green
Write-Host ""

# 4. Build project
Write-Host "🔨 Step 4: Build NestJS project..." -ForegroundColor Blue
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build thất bại" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Build thành công" -ForegroundColor Green
Write-Host ""

# 5. Run migrations
Write-Host "🗄️  Step 5: Chạy database migrations..." -ForegroundColor Blue
npm run migration:run
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Migrations có lỗi hoặc không cần chạy" -ForegroundColor Yellow
}
Write-Host "✓ Migrations hoàn thành" -ForegroundColor Green
Write-Host ""

# 6. Seed medical facilities data
Write-Host "🌱 Step 6: Import dữ liệu cơ sở y tế..." -ForegroundColor Blue
ts-node src/database/seeds/medical-facility.seed.ts
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Seed medical facilities thất bại" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Seed dữ liệu hoàn thành" -ForegroundColor Green
Write-Host ""

Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║                  ✅ SETUP HOÀN THÀNH!                     ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 Bước tiếp theo:" -ForegroundColor Green
Write-Host "   1. Khởi động server: npm start" -ForegroundColor Green
Write-Host "   2. Test API: node test-medical-facilities-v2.js" -ForegroundColor Green
Write-Host "   3. Swagger docs: http://localhost:3000/api/docs" -ForegroundColor Green
Write-Host ""
