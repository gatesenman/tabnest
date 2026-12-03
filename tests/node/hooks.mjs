// Test-only loader: lets node:test import the repo's TypeScript sources directly (Node strips types
// natively) by resolving extensionless relative specifiers ("./url") to "./url.ts".
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export async function resolve(specifier, context, nextResolve) {
  if (/^\.{1,2}\//.test(specifier) && !/\.[cm]?[jt]s$/.test(specifier) && context.parentURL) {
    for (const ext of ['.ts', '/index.ts']) {
      const u = new URL(specifier + ext, context.parentURL);
      if (u.protocol === 'file:' && existsSync(fileURLToPath(u))) return nextResolve(u.href, context);
    }
  }
  return nextResolve(specifier, context);
}
