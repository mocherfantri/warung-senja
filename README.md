# Warung Senja — Point & Click

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/mocherfantri/warung-senja/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/mocherfantri/warung-senja/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

> Repo ini adalah entri untuk bounty make.fun
> "Make the best point and click game".

Game point-and-click 2D berbahasa Indonesia, dibuat dari file statis
(HTML/CSS/JS murni, tanpa library dan tanpa network). Dimainkan di browser
desktop dengan mouse dan keyboard.

## Cerita

Senja turun di Warung Senja, warung kopi di ujung desa. Tungku padam, laci
kayu terkunci — dan Pak Haji, pemilik warung, menunggu di balik counter.

## Cara main

- **Klik Pak Haji** — ia mengingat apa yang sudah kamu lakukan dan memberi petunjuk.
- **Pilih Korek Api** di tas, lalu **klik Cerek** — tungku menyala, uap mengepul, radio tua bernyanyi.
- **Pilih Kunci Kuningan** di tas, lalu **klik Laci** — laci terbuka dan surat lama ditemukan.
- **Klik surat lama** — baca isinya sampai tamat.

Keyboard: `Tab` berpindah antar tempat, `Enter`/`Space` memilih,
tombol `1` dan `2` memilih isi tas, `Esc` menutup dialog.

## Menjalankan

Sajikan folder `game/` dengan server statis apa pun, lalu buka
`http://localhost:8080` di browser desktop:

```sh
python3 -m http.server 8080 --directory game
```

Untuk screenshot, game mendukung `?shot=1|2|3|4` (keadaan awal, api
menyala, laci terbuka, tamat) dan `?hints=1` (tampilkan semua label
hotspot).

## Menyerahkan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `game/` dan `screenshots/` ke direktori output dan
menulis `dossier.json` dengan pustaka `vendor/makefun-game.ts`.

## Struktur

- `game/index.html` — tata letak: scene, rel tugas, dialog, tas
- `game/styles.css` — seluruh tampilan warung
- `game/js/state.js` — keadaan permainan dan preset `?shot=`
- `game/js/dialogue.js` — semua kalimat dialog
- `game/js/inventory.js` — memilih isi tas
- `game/js/hotspots.js` — teka-teki dan tampilan dunia
- `game/js/main.js` — merangkai modul, keyboard, dan parameter halaman
- `game/scene.webp` — lukisan latar warung senja
- `main.ts` — program penyerahan
- `screenshots/` — 4 screenshot render asli dari game

## Lisensi

MIT — lihat `LICENSE`.
