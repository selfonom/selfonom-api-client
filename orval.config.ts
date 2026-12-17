import { defineConfig, InputTransformerFn } from "orval";
import path from "path";

const src = path.resolve(__dirname, "src");

// Our exports assume the API title is "Api" (generated output is `api.ts`).
const titleTransformer: InputTransformerFn = (config) => {
  config.info ??= {};
  config.info.title = "Api";
  return config;
};

export default defineConfig({
  "api-client-react": {
    input: {
      target: "./openapi.yaml",
      override: { transformer: titleTransformer },
    },
    output: {
      workspace: src,
      target: "generated",
      client: "react-query",
      mode: "split",
      baseUrl: "/api",
      clean: true,
      prettier: true,
      override: {
        query: { version: 5 },
        fetch: { includeHttpResponseReturnType: false },
        mutator: {
          path: path.resolve(src, "custom-fetch.ts"),
          name: "customFetch",
        },
      },
    },
  },
});
