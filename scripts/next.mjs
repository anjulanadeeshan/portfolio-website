// Runs the Next CLI. If this machine cannot load Next's native compiler (for example
// Windows Application Control blocks it), falls back to the WebAssembly build.
// Where the native compiler loads (CI, Vercel), this changes nothing.
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname } from "node:path";

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);
const env = { ...process.env };

function nativeBlocked() {
  if (process.platform !== "win32") return false;
  try {
    require(`@next/swc-win32-${process.arch}-msvc`);
    return false;
  } catch {
    return true;
  }
}

if (nativeBlocked()) {
  env.NEXT_TEST_WASM_DIR = dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
  // Turbopack needs the native compiler.
  if (args[0] === "dev" || args[0] === "build") args.push("--webpack");
  console.log("Native compiler unavailable, using the WebAssembly fallback (slower).");
}

const next = require.resolve("next/dist/bin/next");
const result = spawnSync(process.execPath, [next, ...args], { stdio: "inherit", env });
process.exit(result.status ?? 1);
