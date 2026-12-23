# server (optional)

Placeholder for an API/backend that both the web app and the native apps
talk to. Nothing lives here yet. The client side is ready: `createApiClient`
in `@husky-goals/core`, pointed at `VITE_API_URL` (validated in
`@husky-goals/config/env`).

When it's added, give it a `package.json` named `@husky-goals/server`; it's
already listed in `pnpm-workspace.yaml`.
