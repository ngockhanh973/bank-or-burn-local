// main.ts — BANK OR BURN, the entrypoint the make.fun grader runs.
//
// The job is small and must be exact: copy this repo's game/ and
// screenshots/ into the output directory, then ask the kit's
// buildDossier to write dossier.json from what landed there. The
// dossier is the entry: the game source, the four screenshots, and
// the caps this bounty holds them to. Nothing is generated, nothing
// is fetched, nothing is deleted — the output directory is only
// ever added to, so a second run produces byte-identical output.
//
// Node 22, stdlib only. Paths resolve from this file's own
// directory (never from the working directory), and the output
// directory is MAKEFUN_OUTPUT_DIR when set, /output otherwise.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

// The bounty gate, in the kit's own names. Source text is capped at
// 160 KiB; at most 4 screenshots, each at most 256 KiB; game/ holds
// at most 993 entries and 48 MiB, and no path inside it is longer
// than 1000 bytes. buildDossier enforces all of them and refuses
// the entry if any is breached — that refusal is the verdict, and
// this file reports it instead of hiding it.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

// ------------------------------------------------------------------ copy

// Copy one tree (game/ or screenshots/) into the output directory.
// The copy is recursive and preserves file bytes exactly; symlinks
// are never followed (an entry that is a link is refused, because
// the grader must see the same bytes this repo holds).
function copyTree(name: string): number {
  const src = join(HERE, name);
  const dst = join(OUT, name);
  if (!existsSync(src)) throw new Error(`missing ${name}/ next to main.ts (${src})`);
  if (!statSync(src).isDirectory()) throw new Error(`${name}/ is not a directory (${src})`);
  mkdirSync(dst, { recursive: true });
  let count = 0;
  const walk = (from: string, to: string): void => {
    for (const entry of readdirSync(from, { withFileTypes: true })) {
      if (entry.isSymbolicLink()) throw new Error(`symlink refused: ${join(from, entry.name)}`);
      const s = join(from, entry.name);
      const d = join(to, entry.name);
      if (entry.isDirectory()) {
        mkdirSync(d, { recursive: true });
        walk(s, d);
      } else if (entry.isFile()) {
        cpSync(s, d);
        count += 1;
      } else {
        throw new Error(`unsupported entry (not a file or directory): ${s}`);
      }
    }
  };
  walk(src, dst);
  return count;
}

// The screenshots the dossier will show: exactly the image files
// under screenshots/, in code-unit name order. The first by name
// is the cover. A non-image file here is a mistake, not an asset.
function listScreenshots(): string[] {
  const dir = join(HERE, 'screenshots');
  const names = readdirSync(dir)
    .filter((n) => statSync(join(dir, n)).isFile())
    .sort();
  const images = names.filter((n) => /\.(png|jpe?g|webp|gif)$/i.test(n));
  if (images.length !== names.length) {
    throw new Error(`screenshots/ holds non-image files: ${names.filter((n) => !images.includes(n)).join(', ')}`);
  }
  if (images.length === 0) throw new Error('screenshots/ is empty — an entry needs at least one screenshot');
  return images;
}

// ------------------------------------------------------------------ run

function main(): void {
  const shots = listScreenshots();
  const gameFiles = copyTree('game');
  const shotFiles = copyTree('screenshots');
  const dossier = buildDossier(OUT, CAPS);
  writeFileSync(join(OUT, 'dossier.json'), dossier);
  console.log(`BANK OR BURN: copied ${gameFiles} game files and ${shotFiles} screenshots (${shots.join(', ')}) to ${OUT}`);
  console.log(`BANK OR BURN: dossier.json written (${dossier.length} bytes)`);
}

// A dossier refusal is not a crash to hide: buildDossier throws a
// DossierError naming the breached cap, and this file prints that
// verdict on stderr and exits non-zero so the failure is visible
// in the run log instead of silently producing a partial output.
try {
  main();
} catch (err) {
  const msg = err instanceof Error ? err.message : String(err);
  const name = err instanceof Error ? err.name : 'Error';
  console.error(`BANK OR BURN refused: [${name}] ${msg}`);
  process.exit(1);
}
