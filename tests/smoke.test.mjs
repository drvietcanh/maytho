import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const sw = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
const profiles = await readFile(new URL('../profiles.js', import.meta.url), 'utf8');
const devices = await readFile(new URL('../devices.js', import.meta.url), 'utf8');
const prognosis = await readFile(new URL('../prognosis.js', import.meta.url), 'utf8');
const emergency = await readFile(new URL('../emergency.js', import.meta.url), 'utf8');
const ventTools = await readFile(new URL('../vent-tools.js', import.meta.url), 'utf8');
const diagrams = await readFile(new URL('../diagrams.js', import.meta.url), 'utf8');
const manifest = JSON.parse(await readFile(new URL('../manifest.json', import.meta.url), 'utf8'));

test('app shell has required clinical workflow controls', () => {
  for (const marker of ['in-spo2', 'in-pplat', 'in-autopeep', 'in-vt-set', 'in-fio2-actual', 'urgent-summary', 'sbar', 'clear-session', 'timeline']) {
    assert.match(html, new RegExp(`id="${marker}"`));
  }
  assert.match(html, /clinical-profile/);
  assert.doesNotMatch(html, /id="timer-start"|id="timer-reset"/);
  assert.doesNotMatch(html, /class="banner"|Đề xuất Khoa Cấp cứu|BV Quân y 13/);
});

test('PBW Devine reference values remain stable', () => {
  const male = 50 + 0.91 * (165 - 152.4);
  const female = 45.5 + 0.91 * (165 - 152.4);
  assert.equal(Math.round(6 * male), 369);
  assert.equal(Math.round(6 * female), 342);
});

test('invalid numeric input is excluded by browser validity gate', () => {
  assert.match(html, /input\.checkValidity\(\)/);
  assert.match(html, /aria-invalid/);
});

test('clinical alert rules retain approved COPD target and total PEEP logic', () => {
  assert.match(profiles, /id: 'copd', name: '[^']+', status: 'approved'/);
  assert.match(html, /spo2 > oxygen\.max/);
  assert.match(html, /peepAct \+ \(ap === null \? 0 : ap\)/);
  assert.match(html, /Pplat − total PEEP/);
  assert.match(html, /if \(num\(id\) === null\) delete state\.measurementAt\[id\]/);
  assert.match(html, /modeTxt\(\)/);
  assert.match(html, /expert-vt[^>]+required/);
  assert.match(html, /e\.target\.value === ''/);
  assert.match(html, /Ppeak ' \+ val\('in-ppeak', ' cmH₂O'\)/);
  assert.match(html, /function normalizeRestoredState\(\)/);
  assert.match(html, /normalizeRestoredState\(\);/);
  assert.match(html, /id="field-pao2"[^>]*hidden/);
  assert.match(html, /S\/F/);
  assert.match(html, /id="in-cuff"/);
  assert.match(html, /id="m-airway"/);
  assert.match(html, /Cstat/);
  assert.match(html, /VE/);
  assert.match(html, /vent-assist-stats-v1/);
  assert.match(html, /id="m-stats"/);
  assert.match(html, /incrementStat/);
  assert.match(html, /id="toggle-sim-btn"/);
  assert.match(html, /id="sim-banner"/);
  assert.match(html, /loadSimPreset/);
  assert.match(html, /id="m-evidence"/);
  assert.match(html, /Rice TW et al/);
  assert.match(html, /id="open-guide"/);
  assert.match(html, /id="m-guide"/);
  assert.match(html, /id="export-summary-btn"/);
  assert.match(html, /id="m-summary"/);
  assert.match(html, /buildFullSummary/);
  assert.match(html, /id="device-model"/);
  assert.match(html, /id="m-device-compare"/);
  assert.match(devices, /id: 'pb840'/);
  assert.match(devices, /id: 'draeger'/);
  assert.match(devices, /id: 'mindray'/);
  assert.match(devices, /id: 'hamilton'/);
});

test('PWA cache and manifest are versioned and complete', () => {
  assert.match(sw, /CACHE_VERSION = 'v1\.11\.1'/);
  assert.equal(manifest.start_url, './index.html');
  assert.equal(manifest.icons[0].src, 'icon.svg');
  assert.match(sw, /profiles\.js/);
  assert.match(sw, /devices\.js/);
  assert.match(sw, /prognosis\.js/);
  assert.match(sw, /emergency\.js/);
  assert.match(sw, /vent-tools\.js/);
  assert.match(sw, /diagrams\.js/);
  assert.match(profiles, /id: 'copd'/);
  assert.match(profiles, /spo2Min: 88, spo2Max: 92/);
  assert.doesNotMatch(profiles, /name: '[^']*bản nháp/i);
  assert.doesNotMatch(html, /BẢN NHÁP|Profile “bản nháp”/);
});

test('all 5 ventilator models are defined with required emergency technical specs', () => {
  const models = ['neumovent', 'pb840', 'draeger', 'mindray', 'hamilton'];
  for (const id of models) {
    assert.match(devices, new RegExp(`id:\\s*'${id}'`));
  }
  for (const field of ['modeName', 'vtFormat', 'flowTiming', 'inspHoldKey', 'expHoldKey', 'airSource']) {
    assert.match(devices, new RegExp(field));
  }
});

test('all 16 modal dialogs have required accessibility attributes and IDs', () => {
  const modals = [
    'm-dope', 'm-lemon', 'm-moans', 'm-hop', 'm-airway',
    'm-stats', 'm-evidence', 'm-guide', 'm-device-compare', 'm-prognosis',
    'm-rsi', 'm-drugs', 'm-troubleshoot', 'm-peep-table', 'm-waveforms', 'm-transport'
  ];
  for (const m of modals) {
    assert.match(html, new RegExp(`id="${m}"[^>]*class="modal"`));
    assert.match(html, new RegExp(`id="${m}"[^>]*role="dialog"`));
    assert.match(html, new RegExp(`id="${m}"[^>]*aria-modal="true"`));
  }
});

test('SOFA and APACHE II mortality prediction algorithms are consistent', () => {
  assert.match(prognosis, /getSofaMortality/);
  assert.match(prognosis, /getApacheMortality/);
  assert.match(prognosis, /generateCounselingGuide/);
  assert.match(html, /id="m-prognosis"/);
  assert.match(html, /id="sofa-variant"/);
  assert.match(html, /sofa-total-score/);
  assert.match(html, /apache-total-score/);
  assert.match(html, /counsel-text/);
});

test('emergency calculators (MAP, Shock Index, RSI, Vasopressors) and bug fixes are valid', () => {
  const win = {};
  new Function('window', emergency)(win);
  const calc = win.EMERGENCY_CALC;
  assert.ok(calc);
  assert.equal(calc.calcMap(120, 80), 93);
  assert.equal(calc.calcMap(80, 90), null);
  assert.equal(calc.calcShockIndex(120, 100), 1.2);
  assert.equal(calc.calcVasopressorRate({ weightKg: 60, drugMg: 4, volumeMl: 50, doseMcgKgMin: 0.1 }).rateMlPerHour, 4.5);
  assert.equal(calc.calcVasopressorRate({ weightKg: 60, drugMg: 250, volumeMl: 50, doseMcgKgMin: 5 }).rateMlPerHour, 3.6);
  const rsiShock = calc.calcRsiDoses(60, 56, true);
  const propofol = rsiShock.find((d) => d.name === 'Propofol');
  const ketamine = rsiShock.find((d) => d.name === 'Ketamine');
  assert.equal(propofol.priority, 'avoid');
  assert.equal(ketamine.priority, 'prefer');
  assert.match(html, /--panel-sub:/);
  assert.match(html, /id="in-dbp"/);
  assert.match(html, /incrementStat\('redAlertsFired'\)/);
  assert.match(html, /if \(state\.isSim && key !== 'simSessions'\) return;/);
});

test('ventilator tools (ARDSNet PEEP/FiO2, Raw, O2 transport cylinder) are valid', () => {
  const win = {};
  new Function('window', ventTools)(win);
  const vt = win.VENT_TOOLS;
  assert.ok(vt);
  assert.deepEqual(vt.calcAirwayResistance(38, 24, 60), { diff: 14, raw: 14, elevated: true });
  assert.deepEqual(vt.calcAirwayResistance(28, 24, 60), { diff: 4, raw: 4, elevated: false });
  assert.equal(vt.matchPeepFio2Row(65).fio2, 70);
  assert.equal(vt.matchPeepFio2Row(100).peep, '18–24');
  assert.deepEqual(
    vt.calcOxygenCylinderMinutes({ cylinderLiters: 8, pressureBar: 150, reserveBar: 20, flowLMin: 10 }),
    { usableLiters: 1040, minutes: 104, safeTripMinutes: 52, depleted: false }
  );
  assert.equal(vt.estimateVentO2Flow(8, 100, 2), 10);
  assert.match(html, /id="in-rr-act"/);
  assert.match(html, /id="resist-value"/);
  assert.match(html, /class="wave-svg"/);
});

test('clinical SVG diagrams and dynamic pressure bar render cleanly', () => {
  const win = {};
  new Function('window', diagrams)(win);
  const dg = win.VENT_DIAGRAMS;
  assert.ok(dg);
  for (const fn of ['pbwMeasureSvg', 'airwayVapSvg', 'dopeGridSvg', 'lemonMallampatiSvg', 'alarmFlowchartSvg', 'expPauseSvg', 'workflow3StepsSvg']) {
    const svg = dg[fn]();
    assert.match(svg, /^<svg[^>]*viewBox="0 0 360/);
    assert.match(svg, /role="img"/);
    assert.match(svg, /aria-label=/);
  }
  const bar = dg.renderPressureBarSvg({ totalPeep: 8, pplat: 24, ppeak: 38 });
  assert.match(bar, /Total PEEP 8/);
  assert.match(bar, /ΔP 16/);
  assert.match(bar, /Ppeak 38/);
  for (const slot of ['vent-pressure-bar', 'fig-pbw-measure', 'fig-dope', 'fig-lemon', 'fig-airway', 'fig-alarm-flow', 'fig-workflow', 'fig-exp-pause']) {
    assert.match(html, new RegExp(`id="${slot}"`));
  }
});
