@echo off
cd /d "%~dp0"
uv run --python 3.12 "Benchform\plugins\benchform\skills\benchform\scripts\studio.py" "Penguin" --workshop
if errorlevel 1 pause
