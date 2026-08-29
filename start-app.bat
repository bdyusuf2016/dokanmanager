@echo off
title Dokan Manager SaaS ERP Server
color 0A
echo ===================================================
echo     Dokan Manager - Shop ERP Platform Launcher
echo ===================================================
echo.

cd /d "%~dp0"

IF NOT EXIST node_modules (
    echo [INFO] First time setup: Installing dependencies...
    call npm install
    echo [INFO] Dependencies installed successfully!
    echo.
)

IF NOT EXIST .env (
    echo [INFO] Creating .env file from .env.example...
    copy .env.example .env
    echo.
)

echo [INFO] Starting Dokan Manager Server on Port 5000...
echo [INFO] Access URL: http://localhost:5000
echo.
start http://localhost:5000
node server.js

pause
