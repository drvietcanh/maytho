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

  return {
    ARDSNET_LOWER_PEEP: ARDSNET_LOWER_PEEP,
    matchPeepFio2Row: matchPeepFio2Row,
    calcAirwayResistance: calcAirwayResistance,
    estimateVentO2Flow: estimateVentO2Flow,
    calcOxygenCylinderMinutes: calcOxygenCylinderMinutes
  };
})();
