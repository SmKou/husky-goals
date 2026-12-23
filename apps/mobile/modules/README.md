# Local native modules

Native code the app needs beyond Expo's libraries goes here as local Expo
modules (`npx create-expo-module@latest --local`), e.g.:

- **overlay**: Android overlay service and `SYSTEM_ALERT_WINDOW` permission handling
- **pip**: picture-in-picture on Android and iOS

They're linked automatically and need a development build (`eas build --profile development`); Expo Go can't load custom native code.
