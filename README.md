# selfonom-api-client

OpenAPI specification and typed [TanStack Query](https://tanstack.com/query) client for the Selfonom API.

- `openapi.yaml` — source of truth for the HTTP API contract.
- `src/` — React Query hooks and types generated from the spec by [Orval](https://orval.dev), plus a small `customFetch` mutator.

## Use

```jsonc
// package.json of a consumer
"dependencies": {
  "@selfonom/api-client": "github:selfonom/selfonom-api-client"
}
```

```ts
import { setBaseUrl, useGetGithubStatus } from "@selfonom/api-client";
```

The package exports TypeScript source (`src/index.ts`), so the consumer's bundler (Vite, etc.) compiles it. `react` and `@tanstack/react-query` are expected from the consumer.

## Develop

```bash
pnpm install
pnpm run codegen     # regenerate src/generated from openapi.yaml (Orval 8.41.0)
pnpm run typecheck
```

After editing `openapi.yaml`, run `codegen` and commit the regenerated files. The server-side Zod schemas live in [selfonom-api](https://github.com/selfonom/selfonom-api) and are generated from this same spec.

Part of the Selfonom project: `selfonom-api`, `selfonom-api-client`, `selfonom-web-`, `selfonom-app`, `selfonom-agent`, `selfonom-docs`, `selfonom-mockup-sandbox`.

## License

[MIT](LICENSE)
