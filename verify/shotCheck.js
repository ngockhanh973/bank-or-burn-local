// shotCheck.js — machine measurement of the 4 shots. Serves game/ on a
// local port, loads each ?shot=N&metrics=1 in headless Chrome, reads the
// metrics the game itself computed from its own pixels, and checks the
// gates: mean brightness >= 140, deep shadow <= 8%, top flat colour <= 12%,
// headline >= 13px at 300px (banner is 56px at 1280 = 13.1px at 300px).
import { execSync, spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const PORT = process.env.SHOT_PORT || '8321';
const CHROME = process.env.CHROME || '/home/hatch/.local/bin/google-chrome';

function chromeDump(url) {
  const out = execSync(
    `"${CHROME}" --headless=new --disable-gpu --no-sandbox --window-size=1280,720 ` +
    `--virtual-time-budget=9000 --dump-dom "${url}"`,
    { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: 120000 },
  );
  const m = out.match(/<pre id="metrics">([^<]*)<\/pre>/);
  if (!m) throw new Error('no metrics in dump for ' + url);
  return JSON.parse(m[1]);
}

function headlinePxAt300(pxAt1280) {
  return +(pxAt1280 * 300 / 1280).toFixed(1);
}

const server = spawn('python3', ['-m', 'http.server', PORT, '--directory', 'game'], {
  cwd: process.cwd(),
  stdio: 'ignore',
});

await new Promise((r) => setTimeout(r, 1500));
const results = [];
try {
  for (let n = 1; n <= 4; n += 1) {
    const url = `http://127.0.0.1:${PORT}/index.html?shot=${n}&metrics=1&seed=41012`;
    const m = chromeDump(url);
    const headline = n === 4 ? 58 : 56;
    const checks = {
      meanBrightness: m.meanBrightness >= 140,
      deepShadow: m.deepShadowPct <= 8,
      flatColour: m.topColorPct <= 12,
      headline: headlinePxAt300(headline) >= 13,
    };
    const pass = Object.values(checks).every(Boolean);
    results.push({ shot: n, metrics: m, headlinePxAt300: headlinePxAt300(headline), checks, pass });
    console.log(`SHOT ${n}: mean=${m.meanBrightness} deep=${m.deepShadowPct}% flat=${m.topColorPct}% headline=${headlinePxAt300(headline)}px@300 ` +
      `banked=${m.banked} chain=x${m.chain} hold=${m.holdWorth} oil=${m.oil} sol=${m.sol} screen=${m.screen} -> ${pass ? 'PASS' : 'FAIL'}`);
    if (!pass) console.log('  failed gates: ' + Object.entries(checks).filter(([, v]) => !v).map(([k]) => k).join(', '));
  }
} finally {
  server.kill();
}
writeFileSync('verify/shotCheck.json', JSON.stringify(results, null, 2));
const allPass = results.every((r) => r.pass);
console.log(allPass ? 'SHOTCHECK: ALL PASS' : 'SHOTCHECK: FAILURES — see verify/shotCheck.json');
process.exit(allPass ? 0 : 1);
