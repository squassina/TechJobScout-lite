// Syntax-checks every application module. Entry points come from index.html;
// everything else is discovered under src/, scripts/ and e2e/.
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const roots = ['src', 'scripts', 'e2e'];
const files = ['app.js', 'llm-ui.js'];
for (const dir of roots) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (statSync(p).isDirectory()) {
        for (const f of readdirSync(p)) if (/\.(js|mjs)$/.test(f)) files.push(join(p, f));
      }
    } else if (/\.(js|mjs)$/.test(entry.name)) files.push(p);
  }
}
let failed = 0;
for (const f of files.sort()) {
  try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }); }
  catch (e) { failed++; console.error(e.stderr || e.message); }
}
if (failed) { console.error(`${failed} file(s) failed node --check`); process.exit(1); }
console.log(`Syntax OK: ${files.length} files`);
