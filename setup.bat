@echo off
echo ============================================
echo 履迹 Resume Trail - 初始化脚本
echo ============================================
echo.

echo [1/5] 安装前端依赖...
cd frontend
call npm install
cd ..

echo.
echo [2/5] 安装后端依赖...
cd backend
call npm install

echo.
echo [3/5] 生成 Prisma Client...
call npm run prisma:generate

echo.
echo [4/5] 数据库迁移...
echo 请确保 PostgreSQL 已启动，并且已创建 resume_trail 数据库
echo 如未创建，请先运行: psql -U postgres -c "CREATE DATABASE resume_trail;"
pause

call npm run prisma:migrate
cd ..

echo.
echo [5/5] 完成！
echo.
echo ============================================
echo 初始化完成！
echo ============================================
echo.
echo 现在可以运行 start.bat 启动项目
echo 或手动启动:
echo   后端: cd backend && npm run dev
echo   前端: cd frontend && npm run dev
echo.
pause
