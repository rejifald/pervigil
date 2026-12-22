import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    testing: "src/testing.ts",
    metrics: "src/metrics.ts",
    supervisor: "src/supervisor.ts",
  },
  format: ["esm", "cjs"],
  // tsup injects the deprecated `baseUrl` into its declaration build, which
  // TypeScript 6 rejects (TS5101). Silenced here only, so `pnpm run typecheck`
  // still reports deprecated options.
  dts: { compilerOptions: { ignoreDeprecations: "6.0" } },
  clean: true,
  sourcemap: true,
  target: "node20",
});
