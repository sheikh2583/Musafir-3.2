# Musafir

An offline-first Islamic learning app for Android, built with React Native and Expo. It brings the full Quran, six hadith collections, duas, prayer times and Qibla into one app that keeps working without a connection.

## Features

| Area | What you get |
|---|---|
| **Quran** | All 114 surahs in Arabic, English or both, with Uthmani script, last-read tracking, a daily ayah and verse bookmarks |
| **Library** | Hadith, categorised duas and the 99 Names of Allah, with search and shared bookmarks |
| **Prayer** | Prayer times for your location, a live countdown, an offline calculator and a Qibla compass |
| **Hifz** | Memorisation sessions with recording, word-level results, summaries and revision tracking (in active development) |
| **Home** | Next prayer, daily ayah and hadith, Hifz progress and quick actions |
| **Settings** | Themes, notification preferences, permissions and guided onboarding |

## Offline content

The app ships with a SQLite database and installs it on first launch:

- 114 surahs and 6,236 ayahs
- 33,511 hadiths across six collections
- 70 duas
- 99 Names of Allah

Content updates replace the reference tables and keep each user's bookmarks and Hifz progress.

## How prayer times work

1. The app asks for the device's location.
2. It fetches the day's times from the AlAdhan API and caches them.
3. Without a connection, the `adhan` library calculates the times on the device.
4. The countdown runs locally, and the screen shows which source is in use.

## Stack

Expo SDK 51, React Native 0.74, Expo Router, TypeScript, SQLite, Zustand, MMKV and TanStack Query.

## Quick start

Musafir uses native modules, so it runs in a development build instead of Expo Go.

```sh
npm install
npx expo run:android
```

To reconnect an installed development build over USB:

```sh
adb reverse tcp:8081 tcp:8081
npx expo start --dev-client --localhost
```

You can also build a development APK with the `development` profile in [`eas.json`](eas.json).

### Configuration

[`app.config.js`](app.config.js) reads two optional variables:

```sh
EXPO_PUBLIC_API_BASE_URL=https://your-backend.example.com/v1
EXPO_PUBLIC_AUDIO_BASE_URL=https://your-audio-host.example.com
```

Reading, search and prayer times work without them.

### Checks

```sh
npm run typecheck
npm run lint
npm test
```

## Layout

```text
app/                 Expo Router routes
assets/              content database, Quran font and icons
src/
  features/          Quran, library, bookmarks, prayer, Hifz, home, settings, onboarding
  design-system/     tokens, primitives and reusable UI
  components/        shared components
  services/          API, prayer and storage services
  stores/            shared state
  hooks/  lib/  config/  constants/
```

Each feature exposes its public surface through its own `index.ts`.

## Roadmap

Next up: the hosted Hifz evaluation service, accounts with cloud sync, and recitation audio. See [`IMPLEMENTATION_ROADMAP.md`](IMPLEMENTATION_ROADMAP.md) for the original plan.

## Team

[@Monajir](https://github.com/Monajir), [@sheikh2583](https://github.com/sheikh2583), [@sssatty](https://github.com/sssatty) and [@thesohannur](https://github.com/thesohannur)
