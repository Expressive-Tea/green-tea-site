import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('marks a tagged build as a prerelease only when its version is one', async () => {
  const workflow = await readFile(new URL('../.github/workflows/release.yml', import.meta.url), 'utf8');

  assert.match(
    workflow,
    /uses: softprops\/action-gh-release@v\d+\s*\n\s+with:\s*\n\s+prerelease: \$\{\{ contains\(github\.ref_name, '-'\) \}\}\s*\n\s+files:/,
  );
});
