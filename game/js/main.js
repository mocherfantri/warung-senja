// Titik masuk Warung Senja: merangkai semua modul, memasang tombol dan
// keyboard, lalu menerapkan preset ?shot= untuk screenshot.

import { applyShotPreset, gameState, resetGameState } from './state.js';
import { OPENING_LINE, showDialogue } from './dialogue.js';
import { renderInventory, selectItem, toggleItem } from './inventory.js';
import { onDrawerClick, onKettleClick, onLetterClick, onVendorClick, renderWorld, resetWorld } from './hotspots.js';

/** Kalimat petunjuk yang tampil saat dialog ditutup dengan Esc. */
const HINT_LINE = {
  speaker: 'Narator',
  text: 'Klik Cerek, Pak Haji, atau Laci \u2014 dan pilih dulu benda di tas bila perlu.',
};

/** Mulai ulang permainan dari awal. */
function restartGame() {
  resetGameState();
  renderInventory();
  resetWorld();
  showDialogue(OPENING_LINE);
}

/** Pasang semua pendengar klik dan keyboard. */
function wireUp() {
  document.getElementById('hotspot-kettle').addEventListener('click', onKettleClick);
  document.getElementById('hotspot-vendor').addEventListener('click', onVendorClick);
  document.getElementById('hotspot-drawer').addEventListener('click', onDrawerClick);
  document.getElementById('letter').addEventListener('click', onLetterClick);
  document.getElementById('item-korek').addEventListener('click', () => toggleItem('korek'));
  document.getElementById('item-kunci').addEventListener('click', () => toggleItem('kunci'));
  document.getElementById('reset-button').addEventListener('click', restartGame);
  document.getElementById('end-restart').addEventListener('click', restartGame);

  document.addEventListener('keydown', (event) => {
    if (event.key === '1') selectItem('korek');
    else if (event.key === '2') selectItem('kunci');
    else if (event.key === 'Escape') showDialogue(HINT_LINE);
  });
}

/** Terapkan ?shot= dan ?hints= dari alamat halaman. */
function applyPageParams() {
  const params = new URLSearchParams(window.location.search);
  applyShotPreset(params.get('shot'));
  if (params.get('hints') === '1') document.body.classList.add('show-hints');
  renderInventory();
  renderWorld();
  if (gameState.finished) {
    showDialogue({ speaker: 'Pak Haji', text: 'Resep kopi almarhum bapak\u2026 Warung Senja tetap buka.' });
  } else if (gameState.drawerOpen) {
    showDialogue({ speaker: 'Narator', text: 'Kunci cocok! Laci terbuka \u2014 ada surat lama di dalamnya.' });
  } else if (gameState.fireLit) {
    showDialogue({ speaker: 'Narator', text: 'Kamu menyalakan tungku dengan korek api. Cerek mulai mendesis, radio tua pun bernyanyi.' });
  } else {
    showDialogue(OPENING_LINE);
  }
}

wireUp();
applyPageParams();
