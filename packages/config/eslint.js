// Shared ESLint flat config. Use from a package's eslint.config.js:
//   import config from "@husky-goals/config/eslint"
//   export default config
import js from "@eslint/js"
import tseslint from "typescript-eslint"
import reactHooks from "eslint-plugin-react-hooks"
import globals from "globals"

export default tseslint.config(
	{ ignores: ["dist", "dev-dist", "node_modules"] },
	js.configs.recommended,
	...tseslint.configs.recommended,
	{
		files: ["**/*.{ts,tsx}"],
		languageOptions: {
			ecmaVersion: 2022,
			globals: { ...globals.browser },
		},
		plugins: { "react-hooks": reactHooks },
		rules: {
			...reactHooks.configs.recommended.rules,
			"@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
		},
	},
	{
		files: ["**/*.{js,mjs,cjs}"],
		languageOptions: { globals: { ...globals.node } },
	},
)
