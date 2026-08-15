/**
 * Lets build scripts import the app's TypeScript modules using the same
 * extensionless specifiers the bundler uses ("../../app/content").
 *
 * Node's native type stripping handles the syntax; it just will not guess the
 * file extension. This hook adds that one missing step so `tsconfig.json` does
 * not need `allowImportingTsExtensions`, which would leak into the app build.
 */
import fs from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const CANDIDATES = [".ts", ".tsx", "/index.ts", "/index.tsx"];

export async function resolve(specifier, context, nextResolve) {
  try {
    return await nextResolve(specifier, context);
  } catch (error) {
    // Only relative specifiers are ours to fix; leave bare packages alone.
    if (!specifier.startsWith(".")) throw error;

    const parentPath = context.parentURL ? fileURLToPath(context.parentURL) : process.cwd();
    const base = new URL(specifier, pathToFileURL(parentPath));

    for (const extension of CANDIDATES) {
      const candidate = new URL(base.href + extension);
      if (fs.existsSync(fileURLToPath(candidate))) {
        // Re-resolve the now-explicit path so Node applies its own TypeScript
        // handling rather than us forcing a format it will not strip.
        return nextResolve(candidate.href, context);
      }
    }
    throw error;
  }
}
