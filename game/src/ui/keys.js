// keys.js — the key legend: every control, its key and its one-line
// description, drawn on the play HUD's bottom-right and on the pause
// screen. Eight keys, no more: the onboarding promise is that the whole
// game fits on one line.
export const KEY_LEGEND = [
  { key: 'W', action: 'THRUST' },
  { key: 'A / D', action: 'TURN' },
  { key: 'S', action: 'BRAKE' },
  { key: 'SPACE', action: 'SCAN' },
  { key: 'F', action: 'DOCK / CAST OFF' },
  { key: 'M', action: 'STAR CHART' },
  { key: '1–4', action: 'BUY REFIT (DOCKED)' },
  { key: 'P', action: 'PAUSE' },
  { key: 'R', action: 'NEW RUN' },
];

export function keyLegendLine() {
  return 'W THRUST · A/D TURN · S BRAKE · SPACE SCAN · F DOCK · M MAP';
}

export function keyLegendFull() {
  return KEY_LEGEND.map((k) => k.key + ' ' + k.action).join(' · ');
}

export function actionForKey(key) {
  const found = KEY_LEGEND.find((k) => k.key === key);
  return found ? found.action : '';
}
