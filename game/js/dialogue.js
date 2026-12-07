// Kalimat dialog Warung Senja: semua teks Bahasa Indonesia yang tampil
// di bilah dialog, dipilih dari keadaan permainan.

import { gameState } from './state.js';

/** Baris pembuka saat permainan pertama dimuat. */
export const OPENING_LINE = {
  speaker: 'Narator',
  text: 'Senja turun di Warung Senja. Tungku padam, laci terkunci \u2014 dan Pak Haji menunggumu di balik counter.',
};

/** Kalimat Pak Haji, berubah mengikuti apa yang sudah pemain lakukan. */
export function vendorLine() {
  if (gameState.finished) {
    return { speaker: 'Pak Haji', text: 'Resep kopi almarhum bapak\u2026 Warung Senja tetap buka.' };
  }
  if (gameState.drawerOpen) {
    return { speaker: 'Pak Haji', text: 'Surat itu\u2026 baca saja, Nak. Sudah lama ia menunggu.' };
  }
  if (gameState.fireLit) {
    return { speaker: 'Pak Haji', text: 'Api sudah menyala. Kopi sebentar lagi matang. Laci itu\u2026 ah, kuncinya entah di mana.' };
  }
  return { speaker: 'Pak Haji', text: 'Tungku sudah padam, Nak. Nyalakan dulu apinya.' };
}

/** Kalimat saat cerek diklik. */
export function kettleLine() {
  if (gameState.fireLit) {
    return { speaker: 'Narator', text: 'Air mendidih. Aroma kopi memenuhi warung.' };
  }
  if (gameState.selectedItem === 'korek') {
    return { speaker: 'Narator', text: 'Kamu menyalakan tungku dengan korek api. Cerek mulai mendesis, radio tua pun bernyanyi.' };
  }
  return { speaker: 'Kamu', text: 'Tungku ini padam. Butuh api \u2014 korek di tasku mungkin bisa membantu.' };
}

/** Kalimat saat laci diklik. */
export function drawerLine() {
  if (gameState.drawerOpen) {
    return { speaker: 'Narator', text: 'Surat lama itu menunggu dibaca.' };
  }
  if (gameState.selectedItem === 'kunci') {
    return { speaker: 'Narator', text: 'Kunci cocok! Laci terbuka \u2014 ada surat lama di dalamnya.' };
  }
  return { speaker: 'Kamu', text: 'Terkunci. Laci kayu ini butuh kunci kuningan.' };
}

/** Kalimat penutup saat surat dibaca. */
export const CLOSING_LINE = {
  speaker: 'Pak Haji',
  text: 'Resep kopi almarhum bapak\u2026 Warung Senja tetap buka.',
};

/** Tampilkan satu baris dialog di bilah dialog dan pengumuman pembaca layar. */
export function showDialogue(line) {
  const speaker = document.getElementById('dialogue-speaker');
  const text = document.getElementById('dialogue-line');
  const status = document.getElementById('status');
  speaker.textContent = line.speaker;
  text.textContent = line.text;
  status.textContent = line.speaker + ': ' + line.text;
}
