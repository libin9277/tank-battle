@echo off
chcp 65001 >nul
title AIXM - 开发模式
echo ========================================
echo   AIXM - 应用展示平台 (开发模式)
echo   访问 http://localhost:3000
echo ========================================
echo.
cd /d "%~dp0"
call npm run dev
pause
