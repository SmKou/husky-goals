# @husky-goals/config

Shared tooling config:

- `tsconfig.base.json`: strict TypeScript for any package
- `tsconfig.react-native.json`: adds JSX and React Native module resolution
- `eslint`: flat config for plain TypeScript packages
- `eslint-expo`: flat config for React Native / Expo packages (`eslint-config-expo`)
- `prettier`: tabs, no semicolons (used by the root `package.json`)
- `env`: zod schema for the app's `EXPO_PUBLIC_*` variables
