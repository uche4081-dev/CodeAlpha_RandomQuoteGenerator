# Momentum — Random Quote Generator

Momentum is a calm, sky-inspired random quote and reflection app built with Expo and React Native for the CodeAlpha project.

## Features

- Displays a random quote when the app opens.
- Selects another quote with the New Quote button.
- Filters quotes by category: All, Growth, Life, Discipline, Resilience, Confidence and Love.
- Saves and removes favourite quotes during the current app session.
- Shares quotes using the device's native share menu.
- Displays a reflection prompt.
- Uses a soft blue and white interface.
- Stores the quote collection locally, so no quote API or internet connection is needed for quotes.

## Technology

- Expo SDK 54
- React Native
- JavaScript

## Project structure

```text
CodeAlpha_RandomQuoteGenerator/
├── App.js
├── app.json
├── package.json
├── data/
│   └── quotes.js
├── README.md
└── .gitignore
```

## Requirements

- Node.js LTS
- npm
- Expo Go compatible with the project's Expo SDK, or an Android emulator

## Install and run

From the project folder, install the dependencies and start Expo:

```bash
npm install
npx expo start
```

On Windows PowerShell, if `npm` or `npx` is blocked by the script execution policy, use:

```powershell
npm.cmd install
npx.cmd expo start
```

Scan the QR code with Expo Go to open the app on a compatible device.

### Android Expo Go compatibility

This project uses Expo SDK 54. Expo Go must support SDK 54 to open it. If the Play Store version on your Android phone only supports a newer SDK, use the official Expo Go page to obtain the Android build for SDK 54:

https://expo.dev/go?device=true&platform=android&sdkVersion=54

Only install Expo Go from the official Expo website or Google Play. The `--tunnel` option can help with network connection problems, but it does not fix an SDK-version mismatch.

## How it works

- The quote collection is stored in `data/quotes.js`.
- React state tracks the selected quote, category, favourites and reflection prompt.
- A random quote is selected when the app starts.
- New Quote selects a different quote from the active category where possible.
- Category filters narrow the available quote collection.
- Favourite quotes are held in React state for the current session. They are not permanently stored after the app closes.
- React Native's `Share` API opens the device's native sharing options.

## GitHub

Create a GitHub repository named `CodeAlpha_RandomQuoteGenerator`. Then run these commands from the project folder:

```bash
git init
git add .
git commit -m "Build Momentum random quote app with Expo"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/CodeAlpha_RandomQuoteGenerator.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Make sure `node_modules/` and `.expo/` are excluded by `.gitignore`; do not upload the `node_modules` folder.

## Quote attribution

The quote collection consists of original reflections written for this project and is labelled as such rather than attributed to public figures.

---

Developed as part of the CodeAlpha Random Quote Generator project.
