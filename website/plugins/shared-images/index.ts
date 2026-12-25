/**
 * Keeps one copy of the pictures and fonts that all languages share.
 *
 * Docusaurus copies static/ into the folder of every language. With 36
 * languages that alone is about 1.8 GB, and GitHub Pages stops at 1 GB. The
 * pages of a translated language load shared pictures from the site root
 * (src/hooks/useImage), so after each translated build this plugin deletes the
 * copies under SHARED. Pictures a language has of its own, in
 * i18n/<path>/static/, stay.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';

/** Folders in static/ whose files are only ever linked through useImage() or from the site root. */
const SHARED = ['img/flags', 'img/home', 'img/mavcraft', 'img/screenshots', 'img/uavcast-pro', 'fonts'];

export default function sharedImagesPlugin(context: LoadContext, options: {localeImages: string[]}): Plugin {
  return {
    name: 'uavmatrix-shared-images',
    async postBuild({outDir}) {
      const {i18n, siteDir} = context;
      if (i18n.currentLocale === i18n.defaultLocale) return;
      const own = new Set(options.localeImages);
      let removed = 0;
      for (const dir of SHARED) {
        const files = await fs.readdir(path.join(siteDir, 'static', dir), {recursive: true, withFileTypes: true});
        for (const f of files) {
          if (!f.isFile()) continue;
          const rel = path.relative(path.join(siteDir, 'static'), path.join(f.parentPath, f.name)).split(path.sep).join('/');
          if (own.has(`/${rel}`)) continue;
          await fs.rm(path.join(outDir, rel), {force: true});
          removed += 1;
        }
      }
      console.log(`[shared-images] ${i18n.currentLocale}: ${removed} shared files left to the site root, ${own.size} own pictures`);
    },
  };
}
