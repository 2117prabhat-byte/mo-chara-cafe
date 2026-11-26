@echo off
title Mo Chara Cafe - Local Server
cd /d "%~dp0"
echo Starting Mo Chara Cafe on http://localhost:8000 ...
echo.
echo Close this window to stop the server.
echo.

:: Try python first (most likely installed), then python3, then py
python -m http.server 8000 2>nul || python3 -m http.server 8000 2>nul || py -m http.server 8000 2>nul || (
    echo.
    echo Python not found. Opening index.html directly instead...
    echo.
    start "" "index.html"
    pause
)

:: If python worked, open browser after a moment
timeout /t 2 /nobreak >nul
start "" "http://localhost:8000"

:: Keep window open so server stays running
pause