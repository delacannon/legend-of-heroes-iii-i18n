# The Legend of Heroes III EN / ES

3D box viewer for **The Legend of Heroes III: Shiroki Majo** (英雄伝説III 白き魔女, Nihon Falcom, 1994, PC-98), with the soundtrack and the English and Spanish translation patches.

**[Open the site](https://delacannon.github.io/legend-of-heroes-iii-i18n/)**

- 3D box: drag to orbit, wheel to zoom, `Space` to turn it, `L` to switch lighting
- Soundtrack player with a spectrum that reacts to the music
- 63 tracks (PC-9801-86 / YM2608) to download as VGM, ripped by dj.tuBIG/MaliceX (vgmrips.net)
- Translation patch, English or Spanish: drop your own hard-disk image (`.hdi` / `.nhd`, with the `ED3-98` folder) on the page, a patched copy is saved. Nothing is uploaded and your original is not changed

The patch contains no game data: you need your own copy of the game.

## Run it

```sh
pnpm install --ignore-workspace
pnpm dev
```

The built site lives on the `gh-pages` branch.

## Rebuild the patch

From the last Kizuato Studio builds of `~/kizuato-re/project-eiyuu3` (both languages), verified against the original disk:

```sh
pnpm patch:export
```

## Support

If you enjoy these PC-98 translations: [ko-fi.com/alammo](https://ko-fi.com/alammo)
