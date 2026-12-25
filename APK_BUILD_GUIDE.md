# Android APK Build Guide (Capacitor + Android Studio)

> **Clear Distinction:** GitHub Pages gives you a **live website link**. An **Android `.apk` file** is generated separately on your computer using **Capacitor** and **Android Studio**.

## Prerequisites

1. **Node.js** (LTS version, e.g. v20+) — [nodejs.org](https://nodejs.org)
2. **Android Studio** (with Android SDK & Emulator/Build Tools) — [developer.android.com/studio](https://developer.android.com/studio)
3. Extracted `LINGO/` project folder.

## Step-by-Step Build Commands

Open a terminal inside the `LINGO/` folder and run:

```bash
# 1. Install Capacitor dependencies
npm install

# 2. Copy static web files into www/ (configured as webDir in capacitor.config.json)
npm run prepare:www

# 3. Add the Android platform (first time only)
npx cap add android

# 4. Sync web files and Capacitor config into the Android project
npm run android:sync

# 5. Open the Android project in Android Studio
npm run android:open
```

## Generate the APK in Android Studio

1. Wait for **Gradle Sync** to finish (bottom status bar in Android Studio).
2. In the top menu, click **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**.
3. Once complete, click **locate** in the notification popup.
4. Your debug APK will be located at:
   ```text
   android/app/build/outputs/apk/debug/app-debug.apk
   ```
5. Transfer `app-debug.apk` to your Android phone, tap it, allow "Install unknown apps" if prompted, and install **LINGO**.

## Common Errors & Troubleshooting

- **`webDir "www" not found`**: Run `npm run prepare:www` before `npx cap sync android`.
- **Gradle sync fails / SDK missing**: Open Android Studio → **Settings** → **Languages & Frameworks** → **Android SDK**, install the latest Android SDK Platform & Build-Tools, and click **Sync Project with Gradle Files**.
- **Java version error**: Capacitor 6 requires **JDK 17**. In Android Studio → **Settings** → **Build Tools** → **Gradle** → set **Gradle JDK** to **jbr-17**.
- **Microphone / TTS inside Android WebView**: Ensure your Android device has Google Speech Services installed. Users can always type responses in the AI Teacher if voice input is unavailable.
- **After editing HTML/CSS/JS**: Always re-run `npm run android:sync` before rebuilding the APK.

## Optional: Signed Release APK (For Play Store)

1. In Android Studio, click **Build** → **Generate Signed Bundle / APK...**
2. Select **APK** (or **Android App Bundle** for Google Play).
3. Create and safely back up a keystore file (never commit `.jks` files to GitHub).
