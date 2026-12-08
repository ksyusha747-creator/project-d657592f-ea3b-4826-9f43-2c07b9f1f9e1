// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// The Lovable sandbox builds this project for its own hosting and pins the deploy target itself;
// the GitHub Pages setup below must not interfere with it.
const isLovableSandbox =
  process.env["LOVABLE_SANDBOX"] === "1" || !!process.env["DEV_SERVER__PROJECT_PATH"];

export default defineConfig({
  // GitHub Pages serves the site from a project subpath (https://<user>.github.io/<repo>/),
  // so asset URLs have to stay relative to the HTML document instead of rooted at "/".
  // The GitHub Pages workflow sets PAGES_BASE to "/<repo>/": TanStack Start derives the
  // router basepath from this base, so in-app routes resolve under the repo subpath too.
  // Without it the build falls back to document-relative asset URLs.
  vite: {
    base: process.env["PAGES_BASE"] || "./",
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Outside the Lovable sandbox the build renders every route to HTML up front, so the
    // result is a plain static site that GitHub Pages can serve without a server.
    ...(!isLovableSandbox && { prerender: { enabled: true } }),
  },
  ...(!isLovableSandbox && { nitro: { preset: "cloudflare-module" } }),
});
