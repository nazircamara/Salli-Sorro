# Salli Sorro - Holy Quran App 📖

An offline mobile application for reading and listening to the Holy Quran with beautiful UI and bilingual support (Arabic & English).

## Features ✨

- 📱 **Offline Access** - Read the Quran anytime, anywhere without internet
- 🎵 **Audio Support** - Listen to Surahs with verse-by-verse audio
- 🌍 **Bilingual** - Full support for Arabic and English
- 🎨 **Beautiful UI** - Clean, modern interface optimized for mobile
- 📱 **Cross-Platform** - Built with Capacitor for easy Android/iOS deployment
- 🔙 **Smooth Navigation** - Physical back button support

## Available Surahs

1. **Surah Al-Fatiha** - The Opening
2. **Surah An-Nas** - The People
3. **Surah Al-Falaq** - The Daybreak
4. **Surah Al-Ikhlas** - The Sincerity

*More Surahs can be easily added to expand the app*

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Mobile Framework**: Capacitor 8.2.0
- **Android**: Gradle 8.14.3, API Level 35
- **Build Tools**: Node.js, npm

## Installation

### From Source

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/quran-app.git
   cd quran-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Sync to Android**
   ```bash
   npm run sync:android
   ```

4. **Build APK**
   ```bash
   npm run build:android
   ```

### From Pre-built APK

Download the latest `app-debug.apk` from the releases section and install directly on your Android device.

## Project Structure

```
quran-app/
├── www/                    # Web assets (source)
│   ├── index.html         # Main app HTML
│   ├── app.js             # App logic with bilingual support
│   ├── style.css          # Styling
│   ├── fonts/             # Arabic fonts
│   ├── icons/             # App icons
│   └── audios/            # Quran audio files
├── android/               # Android native project
│   ├── app/               # Main app module
│   └── gradle/            # Gradle wrapper
├── capacitor.config.json  # Capacitor configuration
├── package.json           # NPM dependencies
└── README.md              # This file
```

## Development

### Local Development

To test the web version locally:

1. Open `www/index.html` in a browser
2. Ensure audio files are accessible

### Android Development

1. **Setup Android Studio**
   - Download Android Studio
   - Install required SDK components

2. **Open Android Project**
   ```bash
   npm run open:android
   ```

3. **Build and test**
   - Use Android Studio's emulator or physical device
   - Version: 1.2 (versionCode 3)

## Features Implemented

### ✅ Version 1.2
- Physical back button navigation
- Capacitor App plugin integration
- Adaptive icons for Android 8+
- Bilingual footer text
- Error handling for audio playback
- Smooth transitions between Surahs

### ✅ Version 1.1
- Initial Capacitor conversion
- Offline audio bundling
- Icon optimization
- Bilingual support

## API Configuration

The app uses Capacitor's App plugin for:
- **Back button handling** - Navigate within app, exit from home
- **Device detection** - Responsive design

## Building for Production

### Debug APK (Current)
```bash
cd android
gradlew assembleDebug
```

### Release APK (For Publishing)
```bash
cd android
gradlew assembleRelease
```

## Audio Files

Audio files are organized by Surah:
```
audios/quran/
├── fatiha/
├── ikhlas/
├── nas/
└── falaq/
```

Each folder contains:
- Individual word audio files
- Full Surah audio file

## Icon Configuration

App icons are set in:
- `android/app/src/main/AndroidManifest.xml`
- `android/app/src/main/res/mipmap-*/ic_launcher.png`
- `android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml`

## Requirements

- **Android SDK**: API Level 24+ (minSdk), API Level 35 (compileSdk)
- **Java**: JDK 11 or higher
- **Node.js**: v14 or higher
- **npm**: v6 or higher

## Contributing

Contributions are welcome! Please feel free to:
- Add more Surahs
- Improve the UI
- Add new features
- Report bugs
- Suggest improvements

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Holy Quran audio files
- Capacitor team for the excellent framework
- Android development community

---

**Made with ❤️ for reading the Holy Quran offline**

For issues or questions, please create an issue on GitHub.
