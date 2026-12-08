import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals.js";
import nextTs from "eslint-config-next/typescript.js";

// eslint-config-next exports a config object in some versions and an
// array of config objects in others. Normalize both shapes before composing.
const asConfigArray = (value) => (Array.isArray(value) ? value : [value]);

export default defineConfig([
  ...asConfigArray(nextVitals),
  ...asConfigArray(nextTs),
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
