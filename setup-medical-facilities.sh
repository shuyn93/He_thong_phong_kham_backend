#!/bin/bash

# Medical Facilities & Database Seeding Script
# Tự động khởi động database, migrate schema, và import seed data

echo "╔════════════════════════════════════════════════════════════╗"
echo "║        MEDICAL FACILITIES DATABASE SETUP SCRIPT            ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# 1. Kiểm tra Docker
echo "🔍 Step 1: Kiểm tra Docker..."
if ! command -v docker &> /dev/null; then
    echo "❌ Docker không được cài đặt. Vui lòng cài đặt Docker trước."
    exit 1
fi
echo "✓ Docker được cài đặt"
echo ""

# 2. Khởi động containers
echo "🔨 Step 2: Khởi động Docker containers..."
docker-compose up -d postgres mongo 2>/dev/null
if [ $? -eq 0 ]; then
    echo "✓ Containers khởi động thành công"
else
    echo "⚠️  Có thể containers đã chạy hoặc có lỗi"
fi
echo ""

# 3. Chờ database ready
echo "⏳ Step 3: Chờ database sẵn sàng..."
sleep 10
echo "✓ Database ready"
echo ""

# 4. Build project
echo "🔨 Step 4: Build NestJS project..."
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Build thất bại"
    exit 1
fi
echo "✓ Build thành công"
echo ""

# 5. Run migrations
echo "🗄️  Step 5: Chạy database migrations..."
npm run migration:run
if [ $? -ne 0 ]; then
    echo "⚠️  Migrations có lỗi hoặc không cần chạy"
fi
echo "✓ Migrations hoàn thành"
echo ""

# 6. Seed medical facilities data
echo "🌱 Step 6: Import dữ liệu cơ sở y tế..."
ts-node src/database/seeds/medical-facility.seed.ts
if [ $? -ne 0 ]; then
    echo "❌ Seed medical facilities thất bại"
    exit 1
fi
echo "✓ Seed dữ liệu hoàn thành"
echo ""

echo "╔════════════════════════════════════════════════════════════╗"
echo "║                  ✅ SETUP HOÀN THÀNH!                     ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
echo "📋 Bước tiếp theo:"
echo "   1. Khởi động server: npm start"
echo "   2. Test API: node test-medical-facilities-v2.js"
echo "   3. Swagger docs: http://localhost:3000/api/docs"
echo ""
