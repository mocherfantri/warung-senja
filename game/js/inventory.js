// Isi tas Warung Senja: dua benda sejak awal — Korek Api dan Kunci
// Kuningan. Modul ini hanya mengurus memilih dan melepas pilihan.

import { gameState } from './state.js';

/** Benda yang ada di tas, sesuai id elemennya di index.html. */
export const INVENTORY_ITEMS = ['korek', 'kunci'];

/**
 * Pilih benda `id` (atau lepas pilihan bila benda itu sudah terpilih).
 * Mengembalikan id benda yang kini terpilih, atau null.
 */
export function toggleItem(id) {
  gameState.selectedItem = gameState.selectedItem === id ? null : id;
  renderInventory();
  return gameState.selectedItem;
}

/** Pilih benda `id` langsung (dipakai tombol keyboard 1 dan 2). */
export function selectItem(id) {
  gameState.selectedItem = id;
  renderInventory();
  return gameState.selectedItem;
}

/** Lepas semua pilihan. */
export function clearSelection() {
  gameState.selectedItem = null;
  renderInventory();
}

/** Samakan tampilan slot tas dengan benda yang terpilih. */
export function renderInventory() {
  for (const id of INVENTORY_ITEMS) {
    const slot = document.getElementById('item-' + id);
    const chosen = gameState.selectedItem === id;
    slot.classList.toggle('selected', chosen);
    slot.setAttribute('aria-pressed', chosen ? 'true' : 'false');
  }
}
