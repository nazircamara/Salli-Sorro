# Quran App - Android Capacitor Setup Guide

Your Quran app has been successfully converted to an offline Android app using Capacitor!

## Project Structure

```
quran-app/
├── www/                          # Web assets (copied from root)
│   ├── index.html               # Main HTML file
│   ├── app.js                   # JavaScript logic
│   ├── style.css                # Styling
│   ├── fonts/                   # Custom fonts
│   ├── icons/                   # Icons (including quran.png logo)
│   └── audios/                  # Quran audio files
├── android/                      # Native Android project
│   ├── app/src/main/
│   │   ├── java/                # Android Java code
│   │   ├── res/                 # Resources (icons, layouts, values)
│   │   │   └── mipmap-*/        # App icons for different densities
│   │   └── AndroidManifest.xml  # Android configuration
│   └── build.gradle             # Gradle build configuration
├── package.json                  # Node dependencies
├── capacitor.config.json         # Capacitor configuration
└── node_modules/                 # Dependencies
```

## Prerequisites

1. **Android Studio** - Download from https://developer.android.com/studio
2. **Java Development Kit (JDK)** - JDK 11 or higher
3. **Android SDK** - Install via Android Studio SDK Manager
4. **Node.js & npm** - Already installed (v14 or higher)

## Setup Instructions

### 1. Install Android Studio and SDK Tools

If you haven't already:
- Download and install Android Studio
- Open SDK Manager (Tools > SDK Manager)
- Install:
  - Android SDK Build-tools (latest)
  - Android SDK Platform (API 34 or higher)
  - Google Play Services (if needed)

### 2. Set Environment Variables (Windows)

Set the following environment variables:
- `ANDROID_SDK_ROOT`: Path to Android SDK (usually `C:\Users\YourUsername\AppData\Local\Android\Sdk`)
- `JAVA_HOME`: Path to JDK installation

**How to set environment variables on Windows:**
1. Press `Win + X` and select "System"
2. Click "Advanced system settings"
3. Click "Environment Variables"
4. Add `ANDROID_SDK_ROOT` pointing to your Android SDK path
5. Restart your terminal

### 3. Build the App

Navigate to the project directory and run:

```bash
# Sync web assets to Android project
npm run sync:android

# Option A: Open in Android Studio for building/emulation
npm run open:android

# Option B: Build APK directly (requires Android SDK setup)
npm run build:android
```

### 4. Run on Emulator or Device

**Using Android Studio:**
1. Run `npm run open:android` to open the Android project
2. Create a virtual device (AVD) or connect a physical phone
3. Click "Run" button in Android Studio

**Using Command Line:**
```bash
# Sync and run on connected device
npm run sync:android
cd android
./gradlew build
./gradlew installDebug
```

## App Features

- **Offline Support**: All Quran content and audio files are bundled with the app
- **Multi-language**: Supports Arabic and English
- **Audio Playback**: Click on Quranic words or buttons to listen to recitations
- **Four Surahs**: Fatiha, Nas, Falaq, and Ikhlas
- **Responsive Design**: Works on all Android screen sizes
- **Beautiful UI**: Traditional Islamic design with Quran-appropriate colors

## Updating the App

### To add more Surahs:
1. Add audio files to `www/audios/quran/[surah-name]/`
2. Update `app.js` with the new Surah template
3. Rebuild and sync: `npm run sync:android`

### To update the icon:
1. Replace `icons/quran.png` with your new icon
2. Run: `npm run sync:android`

**Note**: For better quality icons at different device densities, create properly sized images:
- mdpi: 48×48px
- hdpi: 72×72px
- xhdpi: 96×96px
- xxhdpi: 144×144px
- xxxhdpi: 192×192px

## Building Release APK

To create a signed release APK for distribution:

```bash
cd android
# The build process will guide you to sign the APK with your keystore
./gradlew build
```

For detailed signing instructions, see: https://developer.android.com/studio/publish/app-signing

## Default Build Information

- **App Name**: Salli Sorro
- **Package ID**: com.quran.app
- **API Level**: 34+ (Android 14+)

## Troubleshooting

### App not building?
- Ensure Android SDK is properly installed
- Check `ANDROID_SDK_ROOT` environment variable is set
- Run `npm run sync:android` before building

### Audio files not playing?
- Verify audio files exist in `www/audios/`
- Check file permissions
- Test on a different device/emulator

### Icon not appearing?
- Icon files are placed in `android/app/src/main/res/mipmap-*/ic_launcher.png`
- Rebuild the app: `npm run sync:android`
- Proper sizing improves quality (see icon dimensions above)

### Permission Issues on Windows?
- Run terminal as Administrator
- Ensure Java and Android SDK paths have no spaces

## Additional Resources

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Android Development Guide](https://developer.android.com/guide)
- [Capacitor Android Guide](https://capacitorjs.com/docs/android)
- [Google Play Publishing](https://developer.android.com/studio/publish)

## App Configuration

Your app is configured for:
- ✅ Offline operation (no internet required)
- ✅ RTL (Right-to-Left) text support for Arabic
- ✅ Local asset loading
- ✅ Audio playback
- ✅ Fast loading with bundled assets

## Next Steps

1. **Test locally**: Run on emulator or device to ensure everything works
2. **Customize**: Update colors, add more Surahs, customize content
3. **Deploy**: Build release APK and upload to Google Play Store
4. **Update**: Use `npm run sync:android` whenever you update web assets

---

**Enjoy your offline Quran app! 📱 القرآن الكريم**
