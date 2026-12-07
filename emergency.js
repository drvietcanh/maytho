/* Emergency Clinical Calculators for Acute Airway, RSI, Hemodynamics,
 * Vasopressor Infusion Pumps, and Post-Intubation Sedation (Vietnam ICU/ER).
 * Pure ES5-compatible functions for offline PWA reliability.
 */
window.EMERGENCY_CALC = (function () {
  'use strict';

  var VASOPRESSORS = {
    noradrenaline: {
      id: 'noradrenaline',
      name: 'Noradrenaline (Norepinephrine)',
      ampoule: 'Ống 4 mg / 4 mL',
      defaultMg: 4,
      presetMgs: [4, 8],
      defaultVol: 50,
      defaultDose: 0.1,
      minDose: 0.02,
      maxDose: 2.0,
      step: 0.01,
      quickDoses: [0.05, 0.1, 0.2, 0.3, 0.5],
      note: 'Ưu tiên số 1 trong sốc nhiễm khuẩn/sốc giãn mạch. Chuẩn độ giữ MAP ≥ 65 mmHg.'
    },
    adrenaline: {
      id: 'adrenaline',
      name: 'Adrenaline (Epinephrine)',
      ampoule: 'Ống 1 mg / 1 mL',
      defaultMg: 4,
      presetMgs: [4, 5],
      defaultVol: 50,
      defaultDose: 0.1,
      minDose: 0.02,
      maxDose: 1.0,
      step: 0.01,
      quickDoses: [0.05, 0.1, 0.2, 0.3, 0.5],
      note: 'Dùng trong sốc phản vệ, nhịp chậm nặng hoặc phối hợp sốc trơ.'
    },
    dobutamine: {
      id: 'dobutamine',
      name: 'Dobutamine',
      ampoule: 'Lọ 250 mg / 20 mL',
      defaultMg: 250,
      presetMgs: [250],
      defaultVol: 50,
      defaultDose: 5,
      minDose: 1,
      maxDose: 20,
      step: 0.5,
      quickDoses: [2.5, 5, 10, 15],
      note: 'Tăng co bóp cơ tim (sốc tim, cung lượng tim thấp). Lưu ý có thể gây giãn mạch/nhịp nhanh.'
    }
  };

  function calcMap(sbp, dbp) {
    var s = Number(sbp);
    var d = Number(dbp);
    if (sbp === null || sbp === '' || dbp === null || dbp === '') return null;
    if (!isFinite(s) || !isFinite(d) || s <= 0 || d <= 0 || d >= s) return null;
    return Math.round((s + 2 * d) / 3);
  }

  function calcShockIndex(hr, sbp) {
    var h = Number(hr);
    var s = Number(sbp);
    if (hr === null || hr === '' || sbp === null || sbp === '') return null;
    if (!isFinite(h) || !isFinite(s) || h <= 0 || s <= 0) return null;
    return Number((h / s).toFixed(2));
  }

  function calcEttGuide(sex, heightCm) {
    var h = Number(heightCm) || 165;
    if (sex === 'M') {
      return {
        size: '7.5–8.0 mm',
        depth: h < 165 ? '21 cm' : (h > 180 ? '23 cm' : '22 cm'),
        range: '21–23 cm'
      };
    }
    if (sex === 'F') {
      return {
        size: '7.0–7.5 mm',
        depth: h < 155 ? '19 cm' : (h > 170 ? '21 cm' : '20 cm'),
        range: '19–21 cm'
      };
    }
    return {
      size: 'Nam 7.5–8.0 / Nữ 7.0–7.5 mm',
      depth: 'Nam 21–23 / Nữ 19–21 cm',
      range: '3 × đường kính trong (ID)'
    };
  }

  function calcRsiDoses(weightKg, pbwKg, shock) {
    var w = Number(weightKg);
    if (!isFinite(w) || w <= 0) w = 60;
    var pbwVal = Number(pbwKg);
    var usePbwForRoc = isFinite(pbwVal) && pbwVal > 0 && w > pbwVal * 1.2;
    var rocWeight = usePbwForRoc ? pbwVal : w;
    var isShock = !!shock;
    var obeseNote = usePbwForRoc ? ' (Béo phì > 120% PBW: cân nhắc chỉnh liều khởi mê theo IBW/AdjBW).' : '';

    function fmtRange(low, high, unit, maxCap) {
      var l = Math.round(low);
      var h = Math.round(high);
      if (maxCap && h > maxCap) {
        l = Math.min(l, maxCap);
        h = maxCap;
        return (l === h ? l + ' ' + unit : l + '–' + h + ' ' + unit) + ' (liều trần ' + maxCap + ' ' + unit + ')';
      }
      return l + '–' + h + ' ' + unit;
    }

    return [
      {
        name: 'Ketamine',
        group: 'Khởi mê',
        doseRange: isShock ? '0.75–1.0 mg/kg' : '1.0–2.0 mg/kg',
        calcText: isShock ? fmtRange(0.75 * w, 1.0 * w, 'mg') : fmtRange(1.0 * w, 2.0 * w, 'mg'),
        priority: 'prefer',
        note: (isShock
          ? 'Ưu tiên hàng đầu khi sốc/tụt HA hoặc co thắt phế quản (giữ trương lực giao cảm).'
          : 'Khởi mê ổn định huyết động, giãn phế quản; thận trọng khi tăng huyết áp/xuất huyết não nặng.') + obeseNote
      },
      {
        name: 'Etomidate',
        group: 'Khởi mê',
        doseRange: '0.2–0.3 mg/kg (tối đa 30 mg)',
        calcText: fmtRange(0.2 * w, 0.3 * w, 'mg', 30),
        priority: 'prefer',
        note: 'Trung tính về huyết động, ưu tiên khi sốc hoặc bệnh mạch vành/tăng áp lực nội sọ.' + obeseNote
      },
      {
        name: 'Midazolam',
        group: 'Khởi mê',
        doseRange: (isShock ? '0.05–0.1 mg/kg (giảm liều)' : '0.1–0.2 mg/kg') + ' (tối đa 10 mg)',
        calcText: isShock ? fmtRange(0.05 * w, 0.1 * w, 'mg', 10) : fmtRange(0.1 * w, 0.2 * w, 'mg', 10),
        priority: isShock ? 'caution' : 'standard',
        note: (isShock
          ? 'Cảnh báo: Gây giãn mạch và hạ huyết áp; giảm liều hoặc tránh nếu có Ketamine/Etomidate.'
          : 'Khởi phát chậm hơn Etomidate/Propofol; theo dõi tụt HA sau tiêm.') + obeseNote
      },
      {
        name: 'Propofol',
        group: 'Khởi mê',
        doseRange: '1.0–1.5 mg/kg',
        calcText: fmtRange(1.0 * w, 1.5 * w, 'mg'),
        priority: isShock ? 'avoid' : 'standard',
        note: (isShock
          ? 'TRÁNH DÙNG khi tụt HA / sốc (gây tụt huyết áp nặng và ức chế cơ tim).'
          : 'Chỉ dùng khi huyết động hoàn toàn ổn định; chuẩn bị sẵn vận mạch/dịch truyền.') + obeseNote
      },
      {
        name: 'Fentanyl',
        group: 'Giảm đau hỗ trợ',
        doseRange: (isShock ? '0.5–1.0 mcg/kg (giảm 50%)' : '1.0–2.0 mcg/kg') + ' (tối đa 200 mcg)',
        calcText: isShock ? fmtRange(0.5 * w, 1.0 * w, 'mcg', 200) : fmtRange(1.0 * w, 2.0 * w, 'mcg', 200),
        priority: isShock ? 'caution' : 'standard',
        note: isShock
          ? 'Cân nhắc giảm 50% liều hoặc bỏ qua khi đang tụt HA/sốc để tránh mất trương lực giao cảm.'
          : 'Tiêm chậm 30–60s trước khởi mê để giảm đáp ứng giao cảm khi đặt ống (nhất là tăng HA/xuất huyết não).'
      },
      {
        name: 'Rocuronium',
        group: 'Giãn cơ (Ưu tiên)',
        doseRange: '1.0–1.2 mg/kg' + (usePbwForRoc ? ' (theo PBW ' + pbwVal.toFixed(0) + ' kg)' : ''),
        calcText: fmtRange(1.0 * rocWeight, 1.2 * rocWeight, 'mg'),
        priority: 'prefer',
        note: 'Tác dụng 45–60 giây, không gây tăng K⁺ máu.' + (usePbwForRoc ? ' Đã tính theo PBW do cân nặng thực tế > 120% PBW.' : '')
      },
      {
        name: 'Succinylcholine',
        group: 'Giãn cơ (Thay thế)',
        doseRange: '1.0–1.5 mg/kg (tối đa 150 mg)',
        calcText: fmtRange(1.0 * w, 1.5 * w, 'mg', 150),
        priority: 'standard',
        note: 'Chống chỉ định: tăng K⁺ máu, bỏng/chấn thương dập nát > 24h, liệt/tổn thương tủy sống, tiền sử tăng thân nhiệt ác tính.'
      }
    ];
  }

  function calcVasopressorRate(params) {
    if (!params) return null;
    var w = Number(params.weightKg);
    var mg = Number(params.drugMg);
    var vol = Number(params.volumeMl);
    var dose = Number(params.doseMcgKgMin);
    if (!isFinite(w) || !isFinite(mg) || !isFinite(vol) || !isFinite(dose)) return null;
    if (w <= 0 || mg <= 0 || vol <= 0 || dose <= 0) return null;

    var concMcgPerMl = (mg * 1000) / vol;
    var mcgPerHour = dose * w * 60;
    var rateMlPerHour = mcgPerHour / concMcgPerMl;

    return {
      concMcgPerMl: Number(concMcgPerMl.toFixed(1)),
      mcgPerHour: Math.round(mcgPerHour),
      rateMlPerHour: Number(rateMlPerHour.toFixed(2))
    };
  }

  function calcSedationGuide(weightKg) {
    var w = Number(weightKg);
    if (!isFinite(w) || w <= 0) w = 60;
    var propMinMlH = (5 * w * 60) / 10000;
    var propMaxMlH = (50 * w * 60) / 10000;

    return [
      {
        name: 'Fentanyl (Giảm đau đầu tiên)',
        mix: '500 mcg / 50 mL NaCl 0.9% (10 mcg/mL)',
        doseRange: '25–100 mcg/giờ (bolus 25–50 mcg)',
        rateRange: '2.5–10.0 mL/giờ',
        caution: 'Ưu tiên giảm đau trước an thần (PADIS); tiêm bolus chậm tránh cứng thành ngực (chest-wall rigidity).'
      },
      {
        name: 'Midazolam (An thần)',
        mix: '50 mg / 50 mL NaCl 0.9% (1 mg/mL)',
        doseRange: '1–5 mg/giờ (0.02–0.1 mg/kg/giờ)',
        rateRange: '1.0–5.0 mL/giờ',
        caution: 'Tránh truyền liên tục thường quy khi có Propofol/Dexmedetomidine (PADIS 2018/2025: tăng mê sảng, kéo dài thở máy); dễ tích lũy ở suy thận.'
      },
      {
        name: 'Propofol 1% (An thần)',
        mix: 'Nguyên chất 10 mg/mL (lọ 50 mL / 20 mL)',
        doseRange: '5–50 mcg/kg/phút (theo ' + Math.round(w) + ' kg)',
        rateRange: propMinMlH.toFixed(1) + '–' + propMaxMlH.toFixed(1) + ' mL/giờ',
        caution: 'CHỈ DÙNG KHI HUYẾT ĐỘNG ỔN ĐỊNH; nguy cơ PRIS (> 50 mcg/kg/phút hoặc > 48 giờ) và thay dây/chai mỗi 12 giờ.'
      }
    ];
  }

  return {
    VASOPRESSORS: VASOPRESSORS,
    calcMap: calcMap,
    calcShockIndex: calcShockIndex,
    calcEttGuide: calcEttGuide,
    calcRsiDoses: calcRsiDoses,
    calcVasopressorRate: calcVasopressorRate,
    calcSedationGuide: calcSedationGuide
  };
})();
