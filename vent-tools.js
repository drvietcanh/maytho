/* Specialized Mechanical Ventilation & Emergency Respiratory Tools (Vietnam ER/ICU).
 * Pure ES5-compatible functions for offline PWA reliability.
 */
window.VENT_TOOLS = (function () {
  'use strict';

  // NIH/NHLBI ARDSNet Lower PEEP / Higher FiO2 Table
  var ARDSNET_LOWER_PEEP = [
    { fio2: 30, peep: '5', minPeep: 5, maxPeep: 5 },
    { fio2: 40, peep: '5–8', minPeep: 5, maxPeep: 8 },
    { fio2: 50, peep: '8–10', minPeep: 8, maxPeep: 10 },
    { fio2: 60, peep: '10', minPeep: 10, maxPeep: 10 },
    { fio2: 70, peep: '10–14', minPeep: 10, maxPeep: 14 },
    { fio2: 80, peep: '14', minPeep: 14, maxPeep: 14 },
    { fio2: 90, peep: '14–18', minPeep: 14, maxPeep: 18 },
    { fio2: 100, peep: '18–24', minPeep: 18, maxPeep: 24 }
  ];

  function matchPeepFio2Row(fio2Pct) {
    if (fio2Pct === null || fio2Pct === undefined || fio2Pct === '') return null;
    var f = Number(fio2Pct);
    if (!isFinite(f) || f < 21 || f > 100) return null;
    var target = Math.min(100, Math.max(30, Math.ceil(f / 10) * 10));
    for (var i = 0; i < ARDSNET_LOWER_PEEP.length; i++) {
      if (ARDSNET_LOWER_PEEP[i].fio2 === target) {
        return ARDSNET_LOWER_PEEP[i];
      }
    }
    return ARDSNET_LOWER_PEEP[ARDSNET_LOWER_PEEP.length - 1];
  }

  function calcAirwayResistance(ppeak, pplat, flowLMin) {
    if (ppeak === null || ppeak === undefined || ppeak === '' ||
        pplat === null || pplat === undefined || pplat === '') {
      return null;
    }
    var pk = Number(ppeak);
    var pl = Number(pplat);
    if (!isFinite(pk) || !isFinite(pl) || pl > pk) return null;
    var diff = Number((pk - pl).toFixed(1));
    var flow = Number(flowLMin);
    var raw = (flowLMin !== null && flowLMin !== undefined && flowLMin !== '' && isFinite(flow) && flow > 0)
      ? Number((diff / (flow / 60)).toFixed(1))
      : null;
    return {
      diff: diff,
      raw: raw,
      elevated: diff >= 8
    };
  }

  function estimateVentO2Flow(veLMin, fio2Pct, biasFlowLMin) {
    if (veLMin === null || veLMin === undefined || veLMin === '' ||
        fio2Pct === null || fio2Pct === undefined || fio2Pct === '') {
      return null;
    }
    var ve = Number(veLMin);
    var fio2 = Number(fio2Pct);
    var bias = (biasFlowLMin !== null && biasFlowLMin !== undefined && biasFlowLMin !== '' && isFinite(Number(biasFlowLMin)))
      ? Number(biasFlowLMin)
      : 2;
    if (!isFinite(ve) || ve <= 0 || !isFinite(fio2) || fio2 < 21 || fio2 > 100) return null;
    var o2 = ve * ((fio2 - 21) / 79) + bias;
    return Number(Math.max(1, o2).toFixed(1));
  }

  function calcOxygenCylinderMinutes(params) {
    if (!params) return null;
    var cyl = Number(params.cylinderLiters);
    var bar = Number(params.pressureBar);
    var flow = Number(params.flowLMin);
    var reserve = (params.reserveBar !== undefined && params.reserveBar !== null && params.reserveBar !== '')
      ? Number(params.reserveBar)
      : 20;
    if (!isFinite(cyl) || !isFinite(bar) || !isFinite(flow) || !isFinite(reserve)) return null;
    if (cyl <= 0 || bar < 0 || flow <= 0 || reserve < 0) return null;

    var usablePressure = bar - reserve;
    if (usablePressure <= 0) {
      return {
        usableLiters: 0,
        minutes: 0,
        safeTripMinutes: 0,
        depleted: true
      };
    }
    var usableLiters = Math.round(cyl * usablePressure);
    var minutes = Math.floor(usableLiters / flow);
    var safeTripMinutes = Math.floor(minutes / 2);

    return {
      usableLiters: usableLiters,
      minutes: minutes,
      safeTripMinutes: safeTripMinutes,
      depleted: false
    };
  }

  function calcAlarmLimits(params) {
    if (!params) return null;
    var vtMl = Number(params.vtMl);
    var rr = Number(params.rr);
    var pmax = (params.pmax !== undefined && params.pmax !== null && params.pmax !== '' && isFinite(Number(params.pmax)))
      ? Number(params.pmax) : 40;
    var peep = (params.peep !== undefined && params.peep !== null && params.peep !== '' && isFinite(Number(params.peep)))
      ? Number(params.peep) : 5;
    if (!isFinite(vtMl) || !isFinite(rr) || vtMl <= 0 || rr <= 0 || !isFinite(pmax) || pmax <= 0 || !isFinite(peep) || peep < 0) return null;

    var ve = (vtMl * rr) / 1000;
    var ppeakHigh = pmax;
    var ppeakLow = Math.max(5, Math.round(peep + 3));
    if (ppeakLow >= ppeakHigh) {
      ppeakLow = Math.max(1, ppeakHigh - 2);
    }
    var veHigh = Number((Math.ceil((ve * 1.3) * 2) / 2).toFixed(1));
    var veLow = Number(Math.max(2, Math.floor((ve * 0.7) * 2) / 2).toFixed(1));
    if (ve <= 0.1) {
      veLow = Number((ve * 0.8).toFixed(2));
    } else if (veLow >= ve) {
      veLow = Math.min(veLow, Math.max(0.5, Number((ve * 0.8).toFixed(1))));
      if (veLow >= ve) {
        veLow = Number(Math.max(0.1, ve - 0.1).toFixed(1));
      }
    }
    if (veHigh <= veLow) {
      veHigh = Number((veLow + 0.5).toFixed(1));
    }
    var vteLow = Math.round((vtMl * 0.8) / 10) * 10;
    var rrHigh = Math.max(30, Math.min(35, Math.round(rr + 15)));

    return {
      ve: Number(ve.toFixed(1)),
      ppeakHigh: ppeakHigh,
      ppeakLow: ppeakLow,
      veHigh: veHigh,
      veLow: veLow,
      vteLow: vteLow,
      rrHigh: rrHigh,
      apneaSec: 20
    };
  }

  function calcVtPerPbw(vtMl, pbwKg) {
    if (vtMl === null || vtMl === undefined || vtMl === '' ||
        pbwKg === null || pbwKg === undefined || pbwKg === '') return null;
    var vt = Number(vtMl);
    var w = Number(pbwKg);
    if (!isFinite(vt) || !isFinite(w) || vt <= 0 || w <= 0) return null;
    var mlPerKg = Number((vt / w).toFixed(1));
    return {
      mlPerKg: mlPerKg,
      high: mlPerKg > 8.0,
      low: mlPerKg < 4.0
    };
  }

  function calcBreathCycle(params) {
    if (!params) return null;
    var rr = Number(params.rr);
    if (!isFinite(rr) || rr <= 0) return null;
    var ttot = 60 / rr;
    var flow = Number(params.flowLMin);
    var vt = Number(params.vtMl);
    var ieDenom = Number(params.ieDenom);
    var ti = null;
    var source = 'ie';

    if (params.flowLMin !== null && params.flowLMin !== undefined && params.flowLMin !== '' &&
        isFinite(flow) && flow > 0 && isFinite(vt) && vt > 0) {
      ti = (vt / 1000) / (flow / 60);
      source = 'flow';
    } else if (isFinite(ieDenom) && ieDenom > 0) {
      ti = ttot / (1 + ieDenom);
      source = 'ie';
    } else {
      return null;
    }

    var te = ttot - ti;
    var inverse = te < ti;
    var ieRatio = te <= 0 ? 0 : Number((te / ti).toFixed(2));

    return {
      ttot: Number(ttot.toFixed(2)),
      ti: Number(ti.toFixed(2)),
      te: Number(Math.max(0, te).toFixed(2)),
      ieRatio: ieRatio,
      inverse: inverse,
      shortTe: te < 1.5,
      source: source
    };
  }

  function calcRsbi(rrSbt, vtSbtMl) {
    if (rrSbt === null || rrSbt === undefined || rrSbt === '' ||
        vtSbtMl === null || vtSbtMl === undefined || vtSbtMl === '') return null;
    var f = Number(rrSbt);
    var vt = Number(vtSbtMl);
    if (!isFinite(f) || !isFinite(vt) || f <= 0 || vt <= 0) return null;
    var rsbi = Math.round(f / (vt / 1000));
    return {
      rsbi: rsbi,
      favorable: rsbi < 105
    };
  }

  function toFiniteNum(v) {
    if (v === null || v === undefined || v === '') return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }

  function calcTitrationPlan(params) {
    var p = params || {};
    var pbwKg = toFiniteNum(p.pbwKg);
    var vtMl = toFiniteNum(p.vtMl);
    var rr = toFiniteNum(p.rr);
    var flowLMin = toFiniteNum(p.flowLMin);
    var pplat = toFiniteNum(p.pplat);
    var peep = toFiniteNum(p.peep);
    var autoPeep = toFiniteNum(p.autoPeep);
    var spo2 = toFiniteNum(p.spo2);
    var fio2 = toFiniteNum(p.fio2);
    var spo2Min = toFiniteNum(p.spo2Min);
    var sbp = toFiniteNum(p.sbp);
    var map = toFiniteNum(p.map);
    var profileId = p.profileId ? String(p.profileId) : '';
    var deviceFlowTiming = p.deviceFlowTiming ? String(p.deviceFlowTiming) : '';

    var items = [];
    var safeAutoPeep = (autoPeep !== null && autoPeep > 0) ? autoPeep : 0;
    var dp = (pplat !== null && peep !== null) ? Number((pplat - (peep + safeAutoPeep)).toFixed(1)) : null;

    // 1. Pplat > 30 hoặc Driving Pressure > 15
    if ((pplat !== null && pplat > 30) || (dp !== null && dp > 15)) {
      var pplatSteps = [];
      var pplatGuard = null;
      var pplatTitleParts = [];
      if (pplat !== null && pplat > 30) pplatTitleParts.push('Pplat ' + pplat);
      if (dp !== null && dp > 15) pplatTitleParts.push('ΔP ' + dp);

      if (pbwKg !== null && pbwKg > 0 && vtMl !== null && vtMl > 0) {
        var stepMl = Math.round(pbwKg);
        var floorMl = Math.round(pbwKg * 4);
        var nextVtMl = Math.max(floorMl, Math.round(vtMl - stepMl));

        if (vtMl > floorMl) {
          pplatSteps.push('Giảm VT 1 mL/kg PBW: ' + Math.round(vtMl) + ' → ' + nextVtMl + ' mL (sàn 4 mL/kg PBW = ' + floorMl + ' mL).');
          if (rr !== null && rr > 0) {
            var ve = (vtMl * rr) / 1000;
            var compRr = Math.min(35, Math.round((ve * 1000) / nextVtMl));
            var cycle = calcBreathCycle({
              rr: compRr,
              vtMl: nextVtMl,
              flowLMin: (flowLMin !== null && flowLMin > 0) ? flowLMin : 60,
              ieDenom: 2
            });
            if (cycle) {
              if ((autoPeep !== null && autoPeep > 0) || cycle.inverse || cycle.shortTe) {
                pplatGuard = 'Không tăng f bù (Te ước tính ' + cycle.te + 's / nguy cơ bẫy khí); cân nhắc tăng Peak Flow 60–80 L/phút hoặc gọi Hồi sức.';
              } else {
                pplatSteps.push('Giữ VE ~' + ve.toFixed(1) + ' L/p: cân nhắc tăng f ' + rr + ' → ' + compRr + ' l/p (Te ước tính ' + cycle.te + 's, I:E 1:' + cycle.ieRatio + ')');
              }
            }
          }
        } else {
          pplatSteps.push('VT hiện tại (' + Math.round(vtMl) + ' mL) đã ở mức sàn 4 mL/kg PBW (' + floorMl + ' mL) — không giảm thêm VT.');
          pplatSteps.push('Gọi Hồi sức để đánh giá lại PEEP, cân nhắc thông khí nằm sấp hoặc tăng an thần/giãn cơ.');
        }
      } else {
        pplatSteps.push('Kiểm tra PBW và VT cài đặt; giảm VT từng bước 1 mL/kg PBW (không dưới 4 mL/kg) và loại trừ nguyên nhân ngoài phổi.');
      }

      items.push({
        id: 'pplat-dp',
        severity: (pplat !== null && pplat > 30) ? 'danger' : 'warning',
        title: 'Giảm áp lực phế nang (' + pplatTitleParts.join(', ') + ' cmH₂O)',
        steps: pplatSteps,
        guard: pplatGuard
      });
    }

    // 2. Auto-PEEP > 0
    if (autoPeep !== null && autoPeep > 0) {
      var autoSteps = [];
      var autoGuard = null;
      var useFlow = (flowLMin !== null && flowLMin > 0) ? flowLMin : 60;
      var useVt = (vtMl !== null && vtMl > 0) ? vtMl : (pbwKg !== null && pbwKg > 0 ? Math.round(pbwKg * 6) : 450);

      if (rr !== null && rr > 10) {
        var reducedRr = Math.max(10, rr - Math.min(4, Math.max(2, rr - 10)));
        var curCycle = calcBreathCycle({ rr: rr, vtMl: useVt, flowLMin: useFlow, ieDenom: 2 });
        var newCycle = calcBreathCycle({ rr: reducedRr, vtMl: useVt, flowLMin: useFlow, ieDenom: 2 });
        var fastCycle = calcBreathCycle({ rr: reducedRr, vtMl: useVt, flowLMin: Math.max(60, Math.min(80, useFlow + 15)), ieDenom: 2 });

        if (curCycle && newCycle) {
          var teGain = Number((newCycle.te - curCycle.te).toFixed(2));
          autoSteps.push('Giảm f ' + rr + ' → ' + reducedRr + ' l/p để tăng Te (' + curCycle.te + 's → ' + newCycle.te + 's, +' + teGain + 's).');
        } else {
          autoSteps.push('Giảm f ' + rr + ' → ' + reducedRr + ' l/p để kéo dài thì thở ra Te.');
        }
        if (fastCycle) {
          autoSteps.push('Tăng Peak Flow 60–80 L/phút để cải thiện I:E (ước tính 1:' + fastCycle.ieRatio + ', Te ' + fastCycle.te + 's).' + (deviceFlowTiming ? ' (' + deviceFlowTiming + ')' : ''));
        } else {
          autoSteps.push('Tăng Peak Flow 60–80 L/phút để cải thiện tỉ lệ I:E cho thì thở ra.' + (deviceFlowTiming ? ' (' + deviceFlowTiming + ')' : ''));
        }
      } else {
        autoSteps.push('Tăng Peak Flow 60–80 L/phút (hoặc rút ngắn Ti) để kéo dài Te và cải thiện tỉ lệ I:E.' + (deviceFlowTiming ? ' (' + deviceFlowTiming + ')' : ''));
      }

      if (profileId === 'copd') {
        var peepCapLow = Math.round(autoPeep * 0.75);
        var peepCapHigh = Math.round(autoPeep * 0.8);
        autoSteps.push('COPD: Có thể cài PEEP ngoài ' + peepCapLow + '–' + peepCapHigh + ' cmH₂O (≤ 75–80% Auto-PEEP khi BN tự kích hoạt; không vượt Auto-PEEP).');
      }
      if (profileId === 'asthma') {
        autoGuard = 'Hen phế quản: Giữ PEEP thấp (0–5 cmH₂O khi thở máy thụ động) và ưu tiên f thấp + Peak Flow cao.';
      }

      items.push({
        id: 'autopeep',
        severity: autoPeep >= 5 ? 'danger' : 'warning',
        title: 'Xử trí bẫy khí / Auto-PEEP (' + autoPeep + ' cmH₂O)',
        steps: autoSteps,
        guard: autoGuard
      });
    }

    // 3. Hạ oxy máu (SpO2 < ngưỡng mục tiêu)
    if (spo2 !== null && spo2Min !== null && spo2 < spo2Min) {
      var curFio2 = (fio2 !== null && fio2 >= 21 && fio2 <= 100) ? fio2 : 40;
      var nextFio2 = spo2 < 88 ? 100 : Math.min(100, Math.round(curFio2 + 15));
      var row = matchPeepFio2Row(nextFio2);
      var hypSteps = [];
      hypSteps.push('Tăng FiO₂ lên ' + nextFio2 + '% (kiểm tra nguồn O₂, ống NKQ theo DOPE).' + (row ? ' Bảng ARDSNet Lower PEEP: PEEP tham chiếu ' + row.peep + ' cmH₂O.' : ''));

      var hypGuard = null;
      if ((sbp !== null && sbp < 90) || (map !== null && map < 65) || (autoPeep !== null && autoPeep > 0)) {
        hypGuard = 'KHÔNG tăng PEEP trước khi ổn định huyết áp / xả khí bẫy / loại trừ tràn khí màng phổi.';
      } else if (row) {
        hypSteps.push('Nếu huyết động ổn và không bẫy khí, cân nhắc chuẩn độ PEEP theo mức tham chiếu ' + row.peep + ' cmH₂O.');
      }

      items.push({
        id: 'hypoxemia',
        severity: spo2 < 88 ? 'danger' : 'warning',
        title: 'Xử trí giảm oxy máu (SpO₂ ' + spo2 + '% < ' + spo2Min + '%)',
        steps: hypSteps,
        guard: hypGuard
      });
    }

    return {
      hasRecommendations: items.length > 0,
      items: items
    };
  }

  function calcCycleSim(params) {
    if (!params || typeof params !== 'object') return null;
    var vtMl = toFiniteNum(params.vtMl);
    var rr = toFiniteNum(params.rr);
    if (vtMl === null || rr === null || vtMl <= 0 || rr <= 0) return null;

    var driveMode = params.driveMode;
    var wf = (params.waveform === 'ramp') ? 'ramp' : 'square';
    var factor = (wf === 'ramp') ? 0.55 : 1;
    var ttot = 60 / rr;
    var ve = (vtMl * rr) / 1000;
    var ti = 0;
    var eqFlow = 0;

    if (driveMode === 'flow') {
      var flowLMin = toFiniteNum(params.flowLMin);
      if (flowLMin === null || flowLMin <= 0) return null;
      ti = (vtMl / 1000) / ((flowLMin * factor) / 60);
      eqFlow = flowLMin;
    } else if (driveMode === 'ti') {
      var tiSec = toFiniteNum(params.tiSec);
      if (tiSec === null || tiSec <= 0) return null;
      ti = tiSec;
      eqFlow = ((vtMl / 1000) / (ti / 60)) / factor;
    } else if (driveMode === 'ie') {
      var ieDenom = toFiniteNum(params.ieDenom);
      if (ieDenom === null || ieDenom <= 0) return null;
      ti = ttot / (1 + ieDenom);
      eqFlow = ((vtMl / 1000) / (ti / 60)) / factor;
    } else {
      return null;
    }

    var teRaw = ttot - ti;
    var invalidTi = teRaw <= 0;
    var te = Math.max(0, teRaw);
    var inverse = teRaw < ti;
    var shortTe = teRaw < 1.5;
    var ieRatio = invalidTi ? 0 : Number((teRaw / ti).toFixed(2));

    return {
      ttot: Number(ttot.toFixed(2)),
      ti: Number(ti.toFixed(2)),
      te: Number(te.toFixed(2)),
      ve: Number(ve.toFixed(1)),
      flowLMin: Number(eqFlow.toFixed(1)),
      ieRatio: ieRatio,
      invalidTi: invalidTi,
      inverse: inverse,
      shortTe: shortTe,
      lowFlow: eqFlow < 30,
      highFlow: eqFlow > 100,
      driveMode: driveMode,
      waveform: wf
    };
  }

  return {
    ARDSNET_LOWER_PEEP: ARDSNET_LOWER_PEEP,
    matchPeepFio2Row: matchPeepFio2Row,
    calcAirwayResistance: calcAirwayResistance,
    estimateVentO2Flow: estimateVentO2Flow,
    calcOxygenCylinderMinutes: calcOxygenCylinderMinutes,
    calcAlarmLimits: calcAlarmLimits,
    calcVtPerPbw: calcVtPerPbw,
    calcBreathCycle: calcBreathCycle,
    calcCycleSim: calcCycleSim,
    calcRsbi: calcRsbi,
    calcTitrationPlan: calcTitrationPlan
  };
})();
