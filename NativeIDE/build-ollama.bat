@echo off
echo Building Native IDE with Ollama...

cl /nologo /O2 src\ollama-ide.cpp /Fe:OllamaIDE.exe kernel32.lib user32.lib wininet.lib

if exist OllamaIDE.exe (
    echo ✅ Ollama IDE built!
    echo.
    echo Features:
    echo   - Ask Ollama button
    echo   - Explain Code button  
    echo   - Generate Code button
    echo   - Local AI via Ollama API
    echo.
    echo Make sure Ollama is running: ollama serve
    start OllamaIDE.exe
) else (
    echo ❌ Build failed
)
pause