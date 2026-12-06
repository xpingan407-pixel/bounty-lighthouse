import { mkdir, cp, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  await mkdir(out, { recursive: true });
  await cp(path.join(repoRoot, 'game'), path.join(out, 'game'), { recursive: true });
  await cp(path.join(repoRoot, 'screenshots'), path.join(out, 'screenshots'), { recursive: true });

  const contents = buildDossier(out, caps);
  await writeFile(path.join(out, 'dossier.json'), contents);
  console.log(contents.length);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
