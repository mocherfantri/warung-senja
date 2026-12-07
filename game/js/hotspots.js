// Teka-teki Warung Senja: apa yang terjadi saat tiap hotspot diklik,
// dan bagaimana tampilan warung mengikuti keadaan permainan.

import { gameState, taskStates } from './state.js';
import { CLOSING_LINE, drawerLine, kettleLine, showDialogue, vendorLine } from './dialogue.js';
import { clearSelection } from './inventory.js';

/** Nyalakan tungku: api, uap, radio, dan lampion ikut hidup. */
function lightFire() {
  gameState.fireLit = true;
  clearSelection();
}

/** Buka laci dengan kunci: surat lama muncul. */
function openDrawer() {
  gameState.drawerOpen = true;
  clearSelection();
}

/** Baca surat: permainan tamat. */
function readLetter() {
  gameState.letterRead = true;
  gameState.finished = true;
}

/** Klik cerek: butuh korek bila tungku masih padam. */
export function onKettleClick() {
  const line = kettleLine();
  if (!gameState.fireLit && gameState.selectedItem === 'korek') lightFire();
  showDialogue(line);
  renderWorld();
}

/** Klik Pak Haji: ia mengingat apa yang sudah pemain lakukan. */
export function onVendorClick() {
  showDialogue(vendorLine());
  renderWorld();
}

/** Klik laci: terkunci, kecuali kunci kuningan sedang terpilih. */
export function onDrawerClick() {
  const line = drawerLine();
  if (!gameState.drawerOpen && gameState.selectedItem === 'kunci') openDrawer();
  showDialogue(line);
  renderWorld();
}

/** Klik surat lama: baca, lalu layar tamat muncul. */
export function onLetterClick() {
  readLetter();
  showDialogue(CLOSING_LINE);
  renderWorld();
}

/** Kembalikan semua tampilan ke keadaan awal permainan. */
export function resetWorld() {
  renderWorld();
}

/**
 * Samakan seluruh tampilan dengan keadaan: api dan uap, laci dan surat,
 * layar tamat, daftar tugas, dan daftar keadaan di rel kanan.
 */
export function renderWorld() {
  const scene = document.getElementById('scene');
  scene.classList.toggle('lit', gameState.fireLit);

  const slot = document.getElementById('drawer-slot');
  const panel = document.getElementById('hotspot-drawer');
  slot.classList.toggle('open', gameState.drawerOpen);
  panel.classList.toggle('open', gameState.drawerOpen);

  const letter = document.getElementById('letter');
  letter.hidden = !gameState.drawerOpen || gameState.finished;

  const overlay = document.getElementById('end-overlay');
  overlay.hidden = !gameState.finished;

  for (const task of taskStates()) {
    const row = document.querySelector('[data-task="' + task.id + '"]');
    if (row) row.classList.toggle('done', task.done);
  }

  document.getElementById('status-fire').textContent = gameState.fireLit ? 'Menyala' : 'Padam';
  document.getElementById('status-drawer').textContent = gameState.drawerOpen ? 'Terbuka' : 'Terkunci';
  document.getElementById('status-radio').textContent = gameState.fireLit ? 'Bernyanyi' : 'Diam';
}
