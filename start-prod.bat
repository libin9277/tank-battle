@echo off
chcp 65001 >nul
title AIXM - 生产模式
echo ========================================
echo   AIXM - 应用展示平台 (生产模式)
echo   正在构建...
echo ========================================
echo.
cd /d "%~dp0"
call npm run build
echo.
echo ========================================
echo   构建完成，启动服务器...
echo   访问 http://localhost:3000
echo ========================================
echo.
call npm run start
pause
