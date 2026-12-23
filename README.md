# HuskyGoals

A mobile app for completing measurable goals with counters, timers, checklists and notes. Originally a design-thinking course project, now being redesigned and rebuilt.

Built with [Expo](https://expo.dev) (React Native) for **Android** and **iOS** first. The same code also runs on the **web**.

## Structure

```
packages/
  core/      shared TypeScript: API client, state, business logic, types
  ui/        shared React Native components + theme (12-colour palette)
  config/    shared tsconfig, ESLint, Prettier, env schema
apps/
  mobile/    the Expo app (expo-router): Android, iOS and web
    app/       screens (file-based routes)
    modules/   local native modules (overlay service, picture-in-picture)
    eas.json   EAS Build / Submit profiles
server/      optional API/backend (not started)
tools/       icon generation; release automation later
```

Packages are TypeScript source that Metro bundles directly, so `core`, `ui` and `config` have no build step.

Native folders (`apps/mobile/android`, `apps/mobile/ios`) aren't committed. They're generated from `app.config.ts` by `expo prebuild` or EAS Build. Native code goes in local modules and config plugins.

## Requirements

- Node 22+ and pnpm 11 (`corepack enable` picks up the version in `package.json`)
- A phone with **Expo Go** (App Store / Play Store) for quick previews
- Optional: Android Studio for the Android Emulator; a Mac with Xcode for the iOS Simulator
- An [Expo account](https://expo.dev/signup) and `eas-cli` (`pnpm dlx eas-cli`) for cloud builds

## Commands

Run from the repo root:

| Command          | What it does                                                          |
| ---------------- | --------------------------------------------------------------------- |
| `pnpm install`   | Install all workspace dependencies                                    |
| `pnpm dev`       | Start the dev server; scan the QR code with Expo Go or a dev build    |
| `pnpm android`   | Start the dev server and open the app on the Android Emulator/device  |
| `pnpm ios`       | Start the dev server and open the app on the iOS Simulator (Mac only) |
| `pnpm web`       | Start the dev server in the browser                                   |
| `pnpm build`     | Export the web build to `apps/mobile/dist`                            |
| `pnpm typecheck` | Type-check every package                                              |
| `pnpm lint`      | Lint every package                                                    |
| `pnpm format`    | Format with Prettier                                                  |
| `pnpm icons`     | Regenerate app icons and splash from `apps/mobile/assets/husky.png`   |
| `pnpm doctor`    | Check the Expo project for common problems                            |

## Building with EAS

From `apps/mobile`:

```
pnpm dlx eas-cli login
pnpm dlx eas-cli init                                   # links the project to your Expo account
pnpm dlx eas-cli build --profile development --platform android
pnpm dlx eas-cli build --profile development --platform ios     # needs an Apple Developer account
pnpm dlx eas-cli build --profile production --platform all
pnpm dlx eas-cli submit --platform ios                  # to App Store Connect / TestFlight
```

- `development`: a dev build (like Expo Go, but with this app's own native code). Needed once the overlay or picture-in-picture modules exist.
- `development-simulator`: the same, for the iOS Simulator.
- `preview`: an installable test build shared by link.
- `production`: store builds; the version number increments automatically.

Change the bundle ID / package name (`com.huskygoals.app` in `app.config.ts`) before the first store build.
