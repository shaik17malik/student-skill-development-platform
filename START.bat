@echo off
title Student Skill Development Platform
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0start-platform.ps1"
if errorlevel 1 pause
