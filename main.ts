// Entry program for the make.fun bounty "Sum up 3 December's world news
// in one image" (news-image-20261203). Node 22, standard library only.
//
// The entry is the image entry.png at the repository root: a one-page
// newspaper front page summing up Thursday 3 December 2026 in six stories.
// This program only carries that image into the grader's output directory
// so the run has a deterministic, repeatable result: it copies entry.png
// to /output/entry.png and exits 0.
//
// Local run (mirrors the grader's layout):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'entry.png');
const target = join(outputDir, 'entry.png');

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(source, target);
  // Guard against a truncated copy: the output must be byte for byte the
  // repository's entry.png, so the run is repeatable.
  if (statSync(source).size !== statSync(target).size) {
    throw new Error('copied entry.png differs in size from the repository copy');
  }
} catch (error) {
  console.error(`Could not copy entry.png from ${source}: ${(error as Error).message}`);
  process.exit(1);
}
