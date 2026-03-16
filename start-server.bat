@echo off
cd /d "%~dp0"
echo Iniciando servidor local...
echo.
echo Acesse: http://localhost:3000
echo.
echo Pressione Ctrl+C para parar o servidor
echo.
python -m http.server 3000
pause

