import { z } from "zod"

// Environment variables the app reads at build time. Expo inlines only
// EXPO_PUBLIC_-prefixed variables, and only when read as
// process.env.EXPO_PUBLIC_NAME (not by spreading process.env). Validate once
// at startup so a missing or malformed value fails loudly.
export const clientEnvSchema = z.object({
	/** Base URL of the optional API server. Unset = local-only mode. */
	EXPO_PUBLIC_API_URL: z.url().optional(),
})

export type ClientEnv = z.infer<typeof clientEnvSchema>

export function parseClientEnv(env: Record<string, unknown>): ClientEnv {
	const result = clientEnvSchema.safeParse(env)
	if (!result.success) {
		throw new Error(`Invalid environment variables:\n${z.prettifyError(result.error)}`)
	}
	return result.data
}
