# Master Chef Global Institute - Mobile App

A cross-platform mobile app built with React + Capacitor for iOS and Android.

## Project Structure

```
├── android/          # Android native project
├── ios/              # iOS native project (Xcode)
├── src/              # React source code
├── dist/             # Built web assets
├── public/           # Static assets (images, icons)
├── capacitor.config.ts  # Capacitor configuration
└── package.json
```

## Features

- **Cross-Platform**: One codebase for iOS & Android
- **Native Feel**: Status bar theming, splash screen
- **Responsive Design**: Works on all screen sizes
- **Offline Ready**: Assets bundled with the app

## Quick Start

### Prerequisites

- **Node.js** (v18+)
- **Android Studio** (for Android builds)
- **Xcode** (for iOS builds - Mac only)

### Install Dependencies

```bash
npm install
```

### Development (Web)

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
```

### Sync to Native Platforms

```bash
npx cap sync
```

---

## Building for Android

### Option 1: Android Studio (Recommended)

1. **Open Android Studio**

2. **Open the Android project:**
   ```bash
   npx cap open android
   ```
   Or manually open the `android/` folder in Android Studio.

3. **Build & Run:**
   - Connect your Android device (enable USB debugging)
   - Or use an emulator
   - Click the **Run** button (▶) in Android Studio

### Option 2: Command Line

```bash
# Build debug APK
cd android
./gradlew assembleDebug

# The APK will be at:
# android/app/build/outputs/apk/debug/app-debug.apk
```

### Install on Device

```bash
# Install via ADB
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

---

## Building for iOS (Mac Only)

### Using Xcode

1. **Open Xcode project:**
   ```bash
   npx cap open ios
   ```

2. **Configure signing:**
   - Select your Apple ID in Xcode
   - Set up provisioning profile

3. **Build & Run:**
   - Connect your iPhone
   - Or use iOS Simulator
   - Click the **Run** button (▶)

---

## Making Changes

### Update Web Code

1. Edit files in `src/`
2. Build: `npm run build`
3. Sync: `npx cap sync`
4. Rebuild in Android Studio/Xcode

### Update App Configuration

Edit `capacitor.config.ts`:
- App name
- App ID
- Splash screen settings
- Status bar colors

Then sync: `npx cap sync`

---

## App Store Deployment

### Google Play Store

1. Generate signed release:
   ```bash
   cd android
   ./gradlew bundleRelease
   ```

2. Find AAB at:
   `android/app/build/outputs/bundle/release/app-release.aab`

3. Upload to [Google Play Console](https://play.google.com/console)

### Apple App Store

1. Archive in Xcode:
   - Product → Archive

2. Upload via:
   - Window → Organizer → Distribute App

3. Manage at [App Store Connect](https://appstoreconnect.apple.com)

---

## Project Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npx cap sync` | Sync web assets to native platforms |
| `npx cap open android` | Open Android Studio |
| `npx cap open ios` | Open Xcode |
| `npx cap run android` | Run on Android device |
| `npx cap run ios` | Run on iOS device |

---

## Troubleshooting

### Android

**Build fails?**
- Update Android Studio
- Check `JAVA_HOME` is set
- Run: `cd android && ./gradlew clean`

**App crashes?**
- Check `adb logcat` for errors
- Ensure `npx cap sync` was run after build

### iOS

**CocoaPods errors?**
```bash
cd ios && pod install --repo-update
```

**Signing issues?**
- Check Apple ID in Xcode preferences
- Ensure device is registered

---

## Resources

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Android Studio](https://developer.android.com/studio)
- [Xcode](https://developer.apple.com/xcode/)

---

## License

MIT License
