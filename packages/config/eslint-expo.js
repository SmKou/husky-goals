// ESLint flat config for React Native / Expo packages:
//   import config from "@husky-goals/config/eslint-expo"
//   export default config
import { defineConfig } from "eslint/config"
import expoConfig from "eslint-config-expo/flat.js"

export default defineConfig([
	expoConfig,
	{ ignores: ["dist", ".expo", "android", "ios", "node_modules", "expo-env.d.ts"] },
])
