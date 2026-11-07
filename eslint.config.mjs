import { defineConfig, globalIgnores } from "eslint/config";
import vitals from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";

export default defineConfig([
  ...vitals,
  ...ts,
  // Internal links are plain anchors on purpose: the page-change curtain (components/PageTransition.tsx) runs a full page load.
  { rules: { "@typescript-eslint/no-explicit-any": "error", "@next/next/no-html-link-for-pages": "off" } },
  globalIgnores([".next/**", "node_modules/**", "next-env.d.ts", "brag-output/**"]),
]);
