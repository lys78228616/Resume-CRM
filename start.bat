@echo off
echo ============================================
echo 履迹 Resume Trail - 启动脚本
echo ============================================
echo.

echo [1/2] 启动后端服务器...
start "Resume Trail Backend" cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak >nul

echo [2/2] 启动前端服务器...
start "Resume Trail Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ✓ 服务启动完成！
echo.
echo 前端地址: http://localhost:3000
echo 后端地址: http://localhost:4000
echo.
echo 按任意键关闭此窗口...
pause >nul
