// Boundary rule:
//  - src/core/* may import nothing from src/ (stdlib/bare specifiers only).
//  - every other src/* file may import only from src/core/.
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

const srcDirs = ['src/core', 'src/jobs', 'src/star', 'src/ats'];
const violations = [];
for (const dir of srcDirs) {
  for (const f of readdirSync(dir)) {
    if (!/\.js$/.test(f)) continue;
    const path = join(dir, f);
    const src = readFileSync(path, 'utf8');
    for (const m of src.matchAll(/import[^'"]*['"]([^'"]+)['"]/g)) {
      const spec = m[1];
      if (!spec.startsWith('.')) continue;
      const resolved = resolve(dirname(path), spec); // file path
      const rel = resolved.slice(process.cwd().length + 1);
      if (dir === 'src/core') {
        if (!rel.startsWith('src/core/')) violations.push(`${path}: core module imports '${spec}' — must stay inside src/core/`);
      } else if (!rel.startsWith('src/core/')) {
        violations.push(`${path}: imports '${spec}' — must be src/core/ only`);
      }
    }
  }
}
if (violations.length) { for (const v of violations) console.error(v); console.error(`\n${violations.length} boundary violation(s)`); process.exit(1); }
console.log('Boundaries OK: src/core/ is src-free; src/* other than core imports src/core/ only');
