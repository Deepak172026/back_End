@echo off
cd /d "%~dp0"
echo Starting the portfolio. Open the Local URL shown below.
echo Keep this window open while using the portfolio.
call npm run dev -- --host 127.0.0.1
pause
