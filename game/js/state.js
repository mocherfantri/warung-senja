// Keadaan permainan Warung Senja: satu objek yang dibaca semua modul lain.
// Tidak ada logika teka-teki di sini — hanya bendera keadaan dan preset
// ?shot= untuk screenshot (render asli dari kode game sendiri).

/** Keadaan awal: tungku padam, laci terkunci, surat belum dibaca. */
export function freshState() {
  return {
    fireLit: false,
    drawerOpen: false,
    letterRead: false,
    finished: false,
    selectedItem: null,
  };
}

/** Keadaan yang dipakai permainan; modul lain mengimpor objek ini. */
export const gameState = freshState();

/** Kembalikan permainan ke keadaan awal (tombol Main Lagi). */
export function resetGameState() {
  Object.assign(gameState, freshState());
}

/**
 * Terapkan preset keadaan dari ?shot= untuk screenshot:
 * 1 = awal, 2 = api menyala, 3 = laci terbuka + surat terlihat,
 * 4 = tamat. Nama lain kembali ke keadaan awal.
 */
export function applyShotPreset(shot) {
  Object.assign(gameState, freshState());
  if (shot === '2') {
    gameState.fireLit = true;
  } else if (shot === '3') {
    gameState.fireLit = true;
    gameState.drawerOpen = true;
  } else if (shot === '4') {
    gameState.fireLit = true;
    gameState.drawerOpen = true;
    gameState.letterRead = true;
    gameState.finished = true;
  }
}

/** Daftar tugas yang tampil di rel kanan, beserta sudah-selesainya. */
export function taskStates() {
  return [
    { id: 'fire', done: gameState.fireLit },
    { id: 'drawer', done: gameState.drawerOpen },
    { id: 'letter', done: gameState.letterRead },
  ];
}
