# GitHub Upload & GitHub Pages Setup Guide

> **Important:** GitHub Pages creates a **website link** (which Android users can also install as a PWA via Chrome → "Add to Home screen"). To generate a standalone `.apk` file, follow [`APK_BUILD_GUIDE.md`](APK_BUILD_GUIDE.md).

## Option 1: Upload Directly Using Browser (No Git Needed)

1. Sign in to [GitHub](https://github.com) and click **New repository**.
2. Name the repository `lingo` (choose **Public** for free GitHub Pages).
3. Click **Create repository**.
4. Click **uploading an existing file**.
5. Drag and drop all files and folders from inside your extracted `LINGO/` folder (`index.html`, `manifest.webmanifest`, `sw.js`, `css/`, `js/`, `assets/`, `docs/`, `README.md`, `package.json`, `capacitor.config.json`).
   - Do **not** upload any `.env` file containing real API keys.
6. Click **Commit changes**.

## Option 2: Upload Using Git Commands

```bash
cd LINGO
git init
git add .
git commit -m "Initial commit: LINGO English & German learning app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/lingo.git
git push -u origin main
```

## Enable GitHub Pages (Free Hosting)

1. Open your repository on GitHub.
2. Go to **Settings** → **Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes. Your live app link will appear at:
   ```text
   https://YOUR-USERNAME.github.io/lingo/
   ```

## Install LINGO on Your Android Phone (PWA)

1. Open the GitHub Pages link in **Google Chrome** on Android.
2. Tap the three-dot menu (**⋮**) → **Add to Home screen** / **Install app**.
3. LINGO will appear like a regular app with offline support for cached lessons!
