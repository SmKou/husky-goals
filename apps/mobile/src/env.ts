import { parseClientEnv } from "@husky-goals/config/env"

// Read each variable by name so Expo can inline it at build time.
export const env = parseClientEnv({
	EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL,
})
