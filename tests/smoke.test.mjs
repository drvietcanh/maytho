import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const sw = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
const profiles = await readFile(new URL('../profiles.js', import.meta.url), 'utf8');
const devices = await readFile(new URL('../devices.js', import.meta.url), 'utf8');
const emergency = await readFile(new URL('../emergency.js', import.meta.url), 'utf8');
const ventTools = await readFile(new URL('../vent-tools.js', import.meta.url), 'utf8');
const diagrams = await readFile(new URL('../diagrams.js', import.meta.url), 'utf8');
const buildScript = await readFile(new URL('../scripts/build.mjs', import.meta.url), 'utf8');
const manifest = JSON.parse(await readFile(new URL('../manifest.json', import.meta.url), 'utf8'));
const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));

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
  assert.match(html, /id="toggle-sim-btn"/);
  assert.match(html, /id="sim-banner"/);
  assert.match(html, /loadSimPreset/);
  assert.match(html, /id="m-evidence"/);
  assert.match(html, /Rice TW et al/);
  assert.match(html, /id="open-guide"/);
  assert.match(html, /id="m-guide"/);
  assert.match(html, /id="device-model"/);
  assert.match(html, /id="m-device-compare"/);
  assert.match(devices, /id: 'pb840'/);
  assert.match(devices, /id: 'draeger'/);
  assert.match(devices, /id: 'mindray'/);
  assert.match(devices, /id: 'hamilton'/);
});

test('PWA cache and manifest are versioned and complete', () => {
  assert.match(sw, /CACHE_VERSION = 'v1\.16\.0'/);
  assert.equal(pkg.version, '1.16.0');
  assert.equal(manifest.start_url, './index.html');
  assert.equal(manifest.icons[0].src, 'icon.svg');
  assert.match(sw, /profiles\.js/);
  assert.match(sw, /devices\.js/);
  assert.doesNotMatch(sw, /prognosis\.js/);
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

test('all 14 modal dialogs have required accessibility attributes and IDs', () => {
  const modals = [
    'm-ward-config', 'm-dope', 'm-airway', 'm-evidence', 'm-guide',
    'm-device-compare', 'm-rsi', 'm-drugs', 'm-peep-table', 'm-waveforms',
    'm-transport', 'm-alarms', 'm-weaning', 'm-cycle-sim'
  ];
  for (const m of modals) {
    assert.match(html, new RegExp(`id="${m}"[^>]*class="modal"`));
    assert.match(html, new RegExp(`id="${m}"[^>]*role="dialog"`));
    assert.match(html, new RegExp(`id="${m}"[^>]*aria-modal="true"`));
  }
  const actualModals = html.match(/class="modal"/g) || [];
  assert.equal(actualModals.length, 14);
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
  assert.match(html, /id="in-flow-set"/);
  assert.match(html, /id="resist-value"/);
  assert.match(html, /id="vt-pbw-value"/);
  assert.match(html, /id="cycle-value"/);
  assert.match(html, /id="read-hold-hint"/);
  assert.match(html, /class="wave-svg"/);
  assert.deepEqual(vt.calcAlarmLimits({ vtMl: 360, rr: 15, pmax: 40, peep: 5 }), {
    ve: 5.4, ppeakHigh: 40, ppeakLow: 8, veHigh: 7.5, veLow: 3.5, vteLow: 290, rrHigh: 30, apneaSec: 20
  });
  assert.deepEqual(vt.calcVtPerPbw(500, 47.9), { mlPerKg: 10.4, high: true, low: false });
  assert.deepEqual(vt.calcBreathCycle({ rr: 24, ieDenom: 2, vtMl: 500, flowLMin: 60 }), {
    ttot: 2.5, ti: 0.5, te: 2, ieRatio: 4, inverse: false, shortTe: false, source: 'flow'
  });
  assert.deepEqual(vt.calcRsbi(20, 400), { rsbi: 50, favorable: true });
  assert.deepEqual(vt.calcRsbi(32, 250), { rsbi: 128, favorable: false });
});

test('clinical SVG diagrams and dynamic pressure bar render cleanly', () => {
  const win = {};
  new Function('window', diagrams)(win);
  const dg = win.VENT_DIAGRAMS;
  assert.ok(dg);
  for (const fn of ['pbwMeasureSvg', 'airwayVapSvg', 'dopeGridSvg', 'alarmFlowchartSvg', 'expPauseSvg', 'workflow3StepsSvg', 'weaningSbtSvg']) {
    const svg = dg[fn]();
    assert.match(svg, /^<svg[^>]*viewBox="0 0 360/);
    assert.match(svg, /role="img"/);
    assert.match(svg, /aria-label=/);
  }
  const bar = dg.renderPressureBarSvg({ totalPeep: 8, pplat: 24, ppeak: 38 });
  assert.match(bar, /Total PEEP 8/);
  assert.match(bar, /ΔP 16/);
  assert.match(bar, /Ppeak 38/);
  for (const slot of ['vent-pressure-bar', 'fig-pbw-measure', 'fig-dope', 'fig-airway', 'fig-alarm-flow', 'fig-workflow', 'fig-exp-pause', 'fig-weaning']) {
    assert.match(html, new RegExp(`id="${slot}"`));
  }
});

test('v1.12.1 regression fixes for alarms, pressure bar, isSim, and clinical logic', () => {
  // 1. vent-tools.js: calcAlarmLimits for small PBW and pmax close to peep
  const vWin = {};
  new Function('window', ventTools)(vWin);
  const smallAlarms = vWin.VENT_TOOLS.calcAlarmLimits({ vtMl: 150, rr: 12, pmax: 8, peep: 5 });
  assert.ok(smallAlarms.veLow < smallAlarms.ve);
  assert.ok(smallAlarms.veHigh > smallAlarms.veLow);
  assert.ok(smallAlarms.ppeakLow < smallAlarms.ppeakHigh);

  // 3. diagrams.js: renderPressureBarSvg avoids negative deltaP
  const dWin = {};
  new Function('window', diagrams)(dWin);
  const invBar = dWin.VENT_DIAGRAMS.renderPressureBarSvg({ totalPeep: 12, pplat: 8, ppeak: 20 });
  assert.match(invBar, /ΔP —/);
  assert.doesNotMatch(invBar, /ΔP -4/);
  const negBar = dWin.VENT_DIAGRAMS.renderPressureBarSvg({ totalPeep: -5, pplat: 10, ppeak: 20 });
  assert.match(negBar, /Total PEEP —/);
  assert.match(negBar, /ΔP —/);

  // 3. index.html: isSim preservation, clearSession, S/F >= 97, Ti >= Ttot, shortTe, dynamic vtMlKg, timerExpiredLogged
  assert.match(html, /state\.isSim = Boolean\(state\.isSim\);/);
  assert.match(html, /spo2 >= 97/);
  assert.match(html, /num\('in-spo2'\) >= 97/);
  assert.match(html, /Ti ≥ Ttot \(không đủ thì thở ra\)/);
  assert.match(html, /cycleEval\.shortTe && state\.profile === 'copd'/);
  assert.match(html, /state\.timerExpiredLogged = false;/);

  const clearFnMatch = html.match(/function clearSession\(\) \{[\s\S]*?\n  \}/);
  assert.ok(clearFnMatch);
  assert.match(clearFnMatch[0], /'sim-banner'/);
  assert.match(clearFnMatch[0], /'toggle-sim-btn'/);
  assert.match(clearFnMatch[0], /'tr1'/);
  assert.match(clearFnMatch[0], /'wn1'/);
  assert.match(clearFnMatch[0], /'rsi-shock'/);
  assert.match(clearFnMatch[0], /updateTimer\(\)/);
});

test('v1.12.2 consensus safety, pharmacy, XSS, and build parity checks', () => {
  // 1. Asset parity between sw.js and scripts/build.mjs (without prognosis.js)
  for (const asset of ['index.html', 'manifest.json', 'profiles.js', 'devices.js', 'emergency.js', 'vent-tools.js', 'diagrams.js', 'icon.svg', 'icon-192.png', 'icon-512.png']) {
    assert.match(sw, new RegExp(asset.replace('.', '\\.')));
    assert.match(buildScript, new RegExp(asset.replace('.', '\\.')));
  }
  assert.doesNotMatch(buildScript, /prognosis\.js/);

  // 2. calcAlarmLimits rejects invalid pmax/peep and clamps tiny ve
  const vWin = {};
  new Function('window', ventTools)(vWin);
  assert.equal(vWin.VENT_TOOLS.calcAlarmLimits({ vtMl: 360, rr: 15, pmax: 0, peep: 5 }), null);
  assert.equal(vWin.VENT_TOOLS.calcAlarmLimits({ vtMl: 360, rr: 15, pmax: 40, peep: -1 }), null);
  const tinyVe = vWin.VENT_TOOLS.calcAlarmLimits({ vtMl: 50, rr: 2, pmax: 30, peep: 5 });
  assert.ok(tinyVe.veLow < tinyVe.ve);

  // 3. calcRsiDoses max single-dose caps at 120 kg
  const eWin = {};
  new Function('window', emergency)(eWin);
  const heavyRsi = eWin.EMERGENCY_CALC.calcRsiDoses(120, 60, false);
  assert.match(heavyRsi.find((d) => d.name === 'Midazolam').calcText, /liều trần 10 mg/);
  assert.match(heavyRsi.find((d) => d.name === 'Succinylcholine').calcText, /liều trần 150 mg/);
  assert.match(heavyRsi.find((d) => d.name === 'Fentanyl').calcText, /liều trần 200 mcg/);
  assert.match(heavyRsi.find((d) => d.name === 'Etomidate').calcText, /liều trần 30 mg/);
  const highRate = eWin.EMERGENCY_CALC.calcVasopressorRate({ weightKg: 60, drugMg: 4, volumeMl: 50, doseMcgKgMin: 5 });
  assert.ok(highRate.rateMlPerHour > 50);

  // 4. index.html Ppeak >= 40 red alert and XSS-safe #expert-compare
  assert.match(html, /out\.push\(\['alert-red', 'Ppeak ≥ 40 cmH₂O: kiểm tra DOPE & đo Pplat/);
  const renderModeMatch = html.match(/function renderMode\(\) \{[\s\S]*?\n  \}/);
  assert.ok(renderModeMatch);
  assert.doesNotMatch(renderModeMatch[0], /innerHTML/);
});

test('v1.13.0 guideline updates, sedation cautions, SOFA-2 SpO2 guard, and bedside pearls', () => {
  // 1. profiles.js updated sources while keeping draft & null SpO2
  assert.match(profiles, /id: 'ards'[^}]*status: 'draft'[^}]*spo2Min: null, spo2Max: null[^}]*ATS 2024 \/ ESICM 2023/);
  assert.match(profiles, /id: 'copd'[^}]*GOLD 2025\/2026 COPD report/);

  // 2. emergency.js sedation cautions (Fentanyl, Midazolam, Propofol PRIS/12h)
  const eWin = {};
  new Function('window', emergency)(eWin);
  const sed = eWin.EMERGENCY_CALC.calcSedationGuide(60);
  assert.match(sed.find((s) => s.name.includes('Fentanyl')).caution, /cứng thành ngực/);
  assert.match(sed.find((s) => s.name.includes('Midazolam')).caution, /PADIS 2018\/2025/);
  assert.match(sed.find((s) => s.name.includes('Propofol')).caution, /PRIS.*12 giờ/);

  // 3. index.html updated guideline markers
  assert.match(html, /QĐ 1493\/QĐ-BYT/);
  assert.match(html, /QĐ 3671\/QĐ-BYT/);
  assert.match(html, /QĐ 3916\/QĐ-BYT/);
  assert.match(html, /ESICM 2023/);
  assert.match(html, /ATS 2024/);
  assert.match(html, /SCCM 2023/);
  assert.match(html, /PREOXI/);
  assert.match(html, /DEVICE/);
  assert.match(html, /HMEF/);
  assert.match(html, /Flow starvation/);
});

test('v1.14.0 fast-core UI, calcTitrationPlan, ward hotline, and deferred SW update', () => {
  // 1. calcTitrationPlan clinical safety guards
  const vWin = {};
  new Function('window', ventTools)(vWin);
  const vt = vWin.VENT_TOOLS;
  assert.equal(typeof vt.calcTitrationPlan, 'function');

  // Pplat > 30 with safe RR compensation (no Auto-PEEP, adequate Te)
  const safePlan = vt.calcTitrationPlan({
    pbwKg: 60, vtMl: 480, rr: 14, flowLMin: 60, pplat: 33, peep: 5, autoPeep: 0,
    spo2: 96, fio2: 50, spo2Min: 92, sbp: 120, map: 85, profileId: 'baseline'
  });
  assert.equal(safePlan.hasRecommendations, true);
  const pplatSafeItem = safePlan.items.find((it) => it.id === 'pplat-dp');
  assert.ok(pplatSafeItem);
  assert.equal(pplatSafeItem.guard, null);
  assert.ok(pplatSafeItem.steps.some((s) => /tăng f 14 →/.test(s)));

  // Pplat > 30 with Auto-PEEP > 0 or shortTe -> RR compensation locked
  const lockedRrPlan = vt.calcTitrationPlan({
    pbwKg: 60, vtMl: 480, rr: 22, flowLMin: 60, pplat: 33, peep: 5, autoPeep: 4,
    spo2: 96, fio2: 50, spo2Min: 92, sbp: 120, map: 85, profileId: 'copd'
  });
  const pplatLockedItem = lockedRrPlan.items.find((it) => it.id === 'pplat-dp');
  assert.ok(pplatLockedItem);
  assert.match(pplatLockedItem.guard, /Không tăng f bù/);

  // COPD Auto-PEEP -> 75-80% extrinsic PEEP cap
  const copdApItem = lockedRrPlan.items.find((it) => it.id === 'autopeep');
  assert.ok(copdApItem);
  assert.ok(copdApItem.steps.some((s) => /75–80% Auto-PEEP/.test(s)));

  // Hypoxemia + hypotension -> PEEP increase locked
  const shockPlan = vt.calcTitrationPlan({
    pbwKg: 60, vtMl: 360, rr: 16, flowLMin: 60, pplat: 24, peep: 5, autoPeep: 0,
    spo2: 86, fio2: 50, spo2Min: 92, sbp: 82, map: 58, profileId: 'baseline'
  });
  const hypoxItem = shockPlan.items.find((it) => it.id === 'hypoxemia');
  assert.ok(hypoxItem);
  assert.match(hypoxItem.guard, /KHÔNG tăng PEEP/);

  // 2. index.html U1, F1, U2, O2, O1 structural markers
  assert.match(html, /class="fast-core-grid"/);
  assert.match(html, /id="titration-box"/);
  assert.match(html, /id="grp-mech"[^>]*class="input-group"/);
  assert.match(html, /id="grp-hemo"[^>]*class="input-group"/);
  assert.match(html, /id="grp-mech-badge"/);
  assert.match(html, /id="grp-hemo-badge"/);
  assert.match(html, /class="kpi-grid"/);
  assert.doesNotMatch(html, /<option value="coordinator">/);
  assert.match(html, /if \(state\.mode === 'coordinator'\) state\.mode = 'general';/);
  assert.match(html, /function sanitizePhone\(/);
  assert.match(html, /vent-assist-ward-config-v1/);
  assert.match(html, /id="urgent-call-link"/);
  assert.match(html, /id="hotline-icu-link"/);
  assert.match(html, /id="hotline-esc-link"/);
  assert.match(html, /id="sb-net"/);
  assert.match(html, /id="pwa-update-toast"/);

  // 3. XSS-safe renderTitrationBox (no innerHTML)
  const titFnMatch = html.match(/function renderTitrationBox\(plan\) \{[\s\S]*?\n  \}/);
  assert.ok(titFnMatch);
  assert.doesNotMatch(titFnMatch[0], /innerHTML/);
  assert.match(titFnMatch[0], /textContent/);

  // 4. sw.js deferred SKIP_WAITING (no automatic skipWaiting in install)
  const installMatch = sw.match(/self\.addEventListener\('install',[\s\S]*?\n\}\);/);
  assert.ok(installMatch);
  assert.doesNotMatch(installMatch[0], /skipWaiting/);
  assert.match(sw, /SKIP_WAITING/);
});

test('v1.15.0 cycle simulator (calcCycleSim), clinical light mode, and printable SBAR', () => {
  // 1. calcCycleSim bidirectional math & safety flags
  const vWin = {};
  new Function('window', ventTools)(vWin);
  const vt = vWin.VENT_TOOLS;
  assert.equal(typeof vt.calcCycleSim, 'function');

  // Flow mode (square): VT=400, RR=15 (Ttot=4.0s), Flow=60 -> Ti=0.40s, Te=3.60s, I:E=1:9.00
  const flowSq = vt.calcCycleSim({ vtMl: 400, rr: 15, driveMode: 'flow', flowLMin: 60, waveform: 'square' });
  assert.equal(flowSq.ti, 0.4);
  assert.equal(flowSq.te, 3.6);
  assert.equal(flowSq.ve, 6);
  assert.equal(flowSq.ieRatio, 9);
  assert.equal(flowSq.invalidTi, false);
  assert.equal(flowSq.inverse, false);

  // Flow mode (ramp 0.55): same inputs -> longer Ti (~0.73s)
  const flowRamp = vt.calcCycleSim({ vtMl: 400, rr: 15, driveMode: 'flow', flowLMin: 60, waveform: 'ramp' });
  assert.ok(flowRamp.ti > flowSq.ti);

  // Ti mode: inverse I:E & shortTe
  const tiInv = vt.calcCycleSim({ vtMl: 450, rr: 20, driveMode: 'ti', tiSec: 2.0, waveform: 'square' });
  assert.equal(tiInv.inverse, true);
  assert.equal(tiInv.shortTe, true);
  assert.equal(tiInv.invalidTi, false);

  // I:E mode: lowFlow & invalidTi guard
  const ieLow = vt.calcCycleSim({ vtMl: 300, rr: 10, driveMode: 'ie', ieDenom: 4, waveform: 'square' });
  assert.equal(ieLow.lowFlow, true);
  const tiInvalid = vt.calcCycleSim({ vtMl: 400, rr: 20, driveMode: 'ti', tiSec: 3.5, waveform: 'square' });
  assert.equal(tiInvalid.invalidTi, true);
  assert.equal(vt.calcCycleSim({ vtMl: 0, rr: 15, driveMode: 'ie', ieDenom: 2 }), null);

  // 2. F2 modal & XSS-safe renderCycleSim
  assert.match(html, /id="m-cycle-sim"/);
  assert.match(html, /id="sim-cycle-device"/);
  assert.match(html, /id="cs-vt"/);
  assert.match(html, /id="cs-rr"/);
  assert.match(html, /id="cs-flow"/);
  assert.match(html, /id="cs-ti"/);
  assert.match(html, /id="cs-ie"/);
  assert.match(html, /id="cs-bar-ti"/);
  assert.match(html, /id="cs-badges"/);
  const csFnMatch = html.match(/function renderCycleSim\(\) \{[\s\S]*?\n  \}/);
  assert.ok(csFnMatch);
  assert.doesNotMatch(csFnMatch[0], /innerHTML/);

  // 3. U3a Clinical Light Mode
  assert.match(html, /id="toggle-theme-btn"/);
  assert.match(html, /html\[data-theme="light"\]/);
  assert.match(html, /vent-assist-theme-v1/);

  // 4. U3b Printable SBAR & XSS-safe populateSbarPrintSheet
  assert.match(html, /@media print/);
  assert.match(html, /id="print-sbar"/);
  assert.match(html, /id="sbar-print-sheet"/);
  const printFnMatch = html.match(/function populateSbarPrintSheet\(\) \{[\s\S]*?\n  \}/);
  assert.ok(printFnMatch);
  assert.doesNotMatch(printFnMatch[0], /innerHTML/);

  // 5. Version parity v1.16.0
  assert.match(html, /v1\.16\.0/);
  assert.match(sw, /v1\.16\.0/);
  assert.equal(pkg.version, '1.16.0');
});

test('v1.16.0 layout pruning, merged modals, zero dead references, and legacy session restore', () => {
  // 1. 10 section.card elements across 3 tabs (4 + 2 + 4) and 1-row footer with 3 buttons
  const cards = html.match(/<section class="card"/g) || [];
  assert.equal(cards.length, 10);
  const footerBtns = html.match(/<footer>[\s\S]*?<\/footer>/)[0].match(/class="btn-small"/g) || [];
  assert.equal(footerBtns.length, 3);

  // 2. Retired modals, scripts, and symbols are completely removed
  for (const retired of ['prognosis.js', 'm-prognosis', 'm-summary', 'm-stats', 'm-lemon', 'm-moans', 'm-troubleshoot', 'm-hop', 'lemonMallampatiSvg', 'buildFullSummary', 'STATS_KEY']) {
    assert.doesNotMatch(html, new RegExp(retired));
  }
  assert.doesNotMatch(diagrams, /lemonMallampatiSvg/);

  // 3. Every data-open="id" and $('id') resolves to a real id in index.html
  const idSet = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/data-open="([^"]+)"/g)) {
    assert.ok(idSet.has(m[1]), `Missing modal for data-open="${m[1]}"`);
  }
  const scriptContent = html.slice(html.lastIndexOf('<script>'));
  for (const m of scriptContent.matchAll(/\$\('([^']+)'\)/g)) {
    assert.ok(idSet.has(m[1]), `Missing DOM element for $('${m[1]}')`);
  }

  // 4. Legacy sessionStorage containing prognosis & mode:'coordinator' restores safely without throwing
  const restoreMatch = html.match(/function normalizeRestoredState\(\) \{[\s\S]*?\n  \}[\s\S]*?function restoreSession\(\) \{[\s\S]*?\n  \}/);
  assert.ok(restoreMatch);
  assert.doesNotMatch(html, /'prognosis'/);
  const legacyPayload = JSON.stringify({
    savedAt: Date.now(),
    state: { sex: 'M', height: 170, mode: 'coordinator', prognosis: { sofaScore: 8, apacheScore: 20 } },
    inputs: {}
  });
  let state = { sex: null, height: 165, tab: 0, intubatedAt: null, specAt: null, calledAt: null, callOutcome: null, escalatedAt: null, timerExpiredLogged: false, events: [], measurementAt: {}, snapshots: [], profile: 'baseline', mode: 'general', expertAck: false, expertReason: '', expertSettings: { vtMlKg: 6, rr: 15, peep: 5, fio2: 100, ie: 2, pmax: 40 }, isSim: false, device: 'neumovent' };
  const fakeStorage = { getItem: () => legacyPayload, removeItem: () => {} };
  const fakeEl = { textContent: '', hidden: false, setAttribute: () => {}, style: {} };
  const fn = new Function('window', 'sessionStorage', '$', 'state', 'SESSION_KEY', 'LIMIT_MS', 'updateTimer', 'deadline', 'tickId',
    restoreMatch[0] + '\nreturn { ok: restoreSession(), state: state };'
  );
  const res = fn({ VENT_PROFILES: [], VENT_DEVICES: [] }, fakeStorage, () => fakeEl, state, 'vent-assist-session-v2', 1800000, () => {}, null, null);
  assert.equal(res.ok, true);
  assert.equal(res.state.mode, 'general');
  assert.equal(Object.prototype.hasOwnProperty.call(res.state, 'prognosis'), false);
});
