// Copies the legacy Outlaws: Seized campaign pages into static/ before the build,
// so SvelteKit prerendering finds them and the static adapter ships them in build/outlaws.
import { cpSync, writeFileSync, existsSync, rmSync } from 'node:fs';

if (existsSync('outlaws')) {
	rmSync('static/outlaws', { recursive: true, force: true });
	cpSync('outlaws', 'static/outlaws', { recursive: true });
}

writeFileSync('static/.nojekyll', '');
console.log('Copied outlaws/ to static/outlaws');
