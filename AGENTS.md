# VoiceWeaver Agent Guide

> 🏷 **Product name: 「VoiceWeaver」, official Chinese name 「語織者」** (zh-TW UI shows 語織者; en/ja/ko/ar show VoiceWeaver).
> Repo: `TimChien918/VoiceWeaver` holds the Android app and the web app (`web/`, merged from the old `VoiceWeaver-Web` repo).
> The web app is served by Firebase Hosting at `https://voiceweaver-af4da.web.app/` (`firebase.json`; auto-deploy via `.github/workflows/web-hosting.yml` on push to main).
> Some internal identifiers keep their existing spelling and must not be renamed (doing so would orphan installed apps and user data):
> package/applicationId `com.speakmylife.app`, classes `SpeakMyLifeCore`/`SpeakMyLifeScreen`, `sml_`/`SML_` prefixes, and the existing
> Drive library folder name. Firebase project ID is `voiceweaver-af4da`.

> 📱 **Phone-only app** (2026-12): everything runs on the phone or through cloud APIs the user
> configures (on-device AI, system TTS, cloud TTS/STT/LLM/image providers, Google sign-in, Drive sync).
> Features that needed a computer, Colab or a self-hosted server (GPT-SoVITS voice cloning, the
> computer offload / "voice center", Colab/ngrok tunnel, Ollama / LM Studio, local image/STT servers)
> were removed. Do not add them back.

Purpose: keep AI coding agents fast and focused. Read this file first, then use `rg` from the repo root. The repo has large local model/runtime folders; do not browse them unless the task explicitly asks for model internals.

## Fast Search Rules

- Use `rg` / `rg --files`; `.ignore` is tuned so searches skip generated output, model weights, Conda runtimes, and large assets.
- Do not recursively inspect these by default:
  - `app/src/main/assets/models/`
  - `app/src/main/assets/poi/`
- Open ignored files only when the user specifically asks about model weights or assets.

## Main App Map

- App entry/core:
  - `app/src/main/java/com/speakmylife/app/MainActivity.kt`
  - `app/src/main/java/com/speakmylife/app/ai/SpeakMyLifeCore.kt`
- TTS (system TTS + cloud providers with failover):
  - `app/src/main/java/com/speakmylife/app/ai/TtsModule.kt`
  - `app/src/main/java/com/speakmylife/app/ai/TtsAdapters.kt`
  - `app/src/main/java/com/speakmylife/app/data/TtsApi.kt`
- AAC UI:
  - `app/src/main/java/com/speakmylife/app/ui/AacScreen.kt`
  - `app/src/main/java/com/speakmylife/app/data/AacData.kt`
- Main UI/settings:
  - `app/src/main/java/com/speakmylife/app/ui/SpeakMyLifeScreen.kt`
  - `app/src/main/java/com/speakmylife/app/ui/SettingsScreen.kt`
  - `app/src/main/java/com/speakmylife/app/ui/theme/AppPalette.kt`
- Location/POI:
  - `app/src/main/java/com/speakmylife/app/ai/LocationTracker.kt`
  - `app/src/main/java/com/speakmylife/app/ai/GooglePlacesClient.kt`
  - `app/src/main/java/com/speakmylife/app/ai/OverpassPoiClient.kt`
  - `app/src/main/java/com/speakmylife/app/ai/OfflinePoiIndex.kt`
- Data:
  - `app/src/main/java/com/speakmylife/app/data/AppDatabase.kt`
  - `app/src/main/java/com/speakmylife/app/data/SettingsRepository.kt`

## Build / Install

- Build debug APK: `JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home" ./gradlew :app:assembleDebug`
- Install debug APK: `/Users/timchien/Library/Android/sdk/platform-tools/adb install -r app/build/outputs/apk/debug/app-debug.apk` (package `com.speakmylife.app`)
- Launch: `adb shell am start -n com.speakmylife.app/.MainActivity`; debug test hooks: `./tools/sml-test.sh` (see `docs/TESTING_HOOKS.md`)

## Editing Rules

- Keep changes focused. Do not refactor unrelated app screens while fixing TTS, AAC, location, or settings.
- Safe-to-delete generated files: `app/build/`, root `build/`, `.DS_Store`, `__pycache__/`, `*.pyc`, temporary caches.
- Do not delete model weights unless the user explicitly asks.

## Verification Checklist

- For Android changes: run `./gradlew :app:assembleDebug :app:testDebugUnitTest`; install only if the user needs it on-device.
