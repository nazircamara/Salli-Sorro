@echo off
REM Quick Start Script for Quran App - Capacitor

echo.
echo ================================
echo  Salli Sorro - Android Builder
echo ================================
echo.

if "%1"=="" (
    echo Usage: build.bat [command]
    echo.
    echo Available commands:
    echo   sync      - Sync web assets to Android
    echo   open      - Open project in Android Studio
    echo   build     - Build APK
    echo   clean     - Clean build files
    echo   help      - Show this help message
    echo.
    echo Example: build.bat sync
    goto :end
)

if "%1"=="sync" (
    echo Syncing web assets...
    call npm run sync:android
    goto :end
)

if "%1"=="open" (
    echo Opening Android Studio...
    call npm run open:android
    goto :end
)

if "%1"=="build" (
    echo Building Android APK...
    call npm run build:android
    goto :end
)

if "%1"=="clean" (
    echo Cleaning build files...
    cd android
    call gradlew clean
    cd ..
    goto :end
)

if "%1"=="help" (
    echo Quick Start Guide:
    echo.
    echo 1. sync   - Synchronize web assets with Android project
    echo 2. open   - Open the project in Android Studio
    echo 3. build  - Build the APK file
    echo.
    echo Typical workflow:
    echo   build.bat sync
    echo   build.bat open
    echo   [Use Android Studio to run emulator or connect device]
    goto :end
)

echo Unknown command: %1
echo Run "build.bat help" for usage information.

:end
echo.
