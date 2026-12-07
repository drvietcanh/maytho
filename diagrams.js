/* Clinical Vector Illustrations & Dynamic Bedside Diagrams (SVG, 100% Offline).
 * Pure ES5-compatible functions for Emergency Vent Assist.
 */
window.VENT_DIAGRAMS = (function () {
  'use strict';

  var FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";

  function svgWrap(vb, label, body) {
    return '<svg viewBox="' + vb + '" role="img" aria-label="' + label + '" font-family="' + FONT + '">' + body + '</svg>';
  }

  // 1. Đo chiều cao nằm ngửa (Supine Height) tính PBW
  function pbwMeasureSvg() {
    var body =
      '<rect x="20" y="68" width="320" height="8" rx="3" fill="#1e3a52" stroke="#475569" stroke-width="1"/>' +
      '<line x1="30" y1="76" x2="30" y2="86" stroke="#475569" stroke-width="3"/>' +
      '<line x1="330" y1="76" x2="330" y2="86" stroke="#475569" stroke-width="3"/>' +
      // Bệnh nhân nằm thẳng
      '<circle cx="64" cy="54" r="11" fill="#38bdf8" fill-opacity="0.25" stroke="#38bdf8" stroke-width="1.8"/>' +
      '<rect x="77" y="48" width="96" height="18" rx="6" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-width="1.6"/>' +
      '<line x1="173" y1="57" x2="296" y2="57" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="296" y1="57" x2="296" y2="43" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>' +
      // Vạch gióng Đỉnh đầu & Gót chân
      '<line x1="52" y1="22" x2="52" y2="66" stroke="#22c55e" stroke-dasharray="3 2" stroke-width="1.5"/>' +
      '<line x1="298" y1="22" x2="298" y2="66" stroke="#22c55e" stroke-dasharray="3 2" stroke-width="1.5"/>' +
      // Thước đo song song mặt giường
      '<line x1="52" y1="28" x2="298" y2="28" stroke="#22c55e" stroke-width="2"/>' +
      '<polygon points="52,28 59,24 59,32" fill="#22c55e"/>' +
      '<polygon points="298,28 291,24 291,32" fill="#22c55e"/>' +
      '<rect x="122" y="16" width="106" height="16" rx="4" fill="#06101a"/>' +
      '<text x="175" y="27" text-anchor="middle" fill="#bbf7d0" font-size="9.5" font-weight="700">Chiều cao nằm (cm)</text>' +
      '<text x="52" y="14" text-anchor="middle" fill="#94a3b8" font-size="8.5">Đỉnh đầu</text>' +
      '<text x="298" y="14" text-anchor="middle" fill="#94a3b8" font-size="8.5">Gót chân</text>' +
      '<text x="180" y="103" text-anchor="middle" fill="#f1f5f9" font-size="9">Đo thẳng song song mặt giường · Không đo cong theo bụng</text>' +
      '<text x="180" y="117" text-anchor="middle" fill="#fbbf24" font-size="8.5">PBW tính VT theo chiều cao &amp; giới, KHÔNG dùng cân nặng thực</text>';
    return svgWrap('0 0 360 125', 'Minh họa cách đo chiều cao nằm ngửa từ đỉnh đầu đến gót chân', body);
  }

  // 2. Giải phẫu đường thở, Cuff 20-30, Đầu cao 30-45° & Bẫy nước VAP
  function airwayVapSvg() {
    var body =
      // Nửa trái: Giường nâng 30-45° & Bẫy nước
      '<rect x="10" y="10" width="166" height="155" rx="8" fill="#0b1929" stroke="#38566e" stroke-width="1"/>' +
      '<text x="93" y="25" text-anchor="middle" fill="#67e8f9" font-size="9.5" font-weight="700">Đầu cao 30–45° &amp; Bẫy nước</text>' +
      // Mặt giường nâng
      '<line x1="20" y1="95" x2="105" y2="95" stroke="#475569" stroke-width="2"/>' +
      '<line x1="20" y1="95" x2="88" y2="55" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M 48 95 A 28 28 0 0 0 43 81" fill="none" stroke="#22c55e" stroke-width="1.5"/>' +
      '<text x="72" y="88" fill="#bbf7d0" font-size="9" font-weight="700">30°–45°</text>' +
      '<circle cx="78" cy="46" r="7" fill="#38bdf8" fill-opacity="0.3" stroke="#38bdf8" stroke-width="1.4"/>' +
      // Dây thở võng xuống bẫy nước
      '<path d="M 85 48 C 102 52, 108 118, 124 118 C 140 118, 146 72, 162 72" fill="none" stroke="#38bdf8" stroke-width="2.2"/>' +
      '<rect x="116" y="118" width="16" height="22" rx="3" fill="#0c4a6e" stroke="#67e8f9" stroke-width="1.4"/>' +
      '<rect x="118" y="131" width="12" height="7" fill="#38bdf8" fill-opacity="0.5"/>' +
      '<text x="124" y="152" text-anchor="middle" fill="#94a3b8" font-size="8">Bẫy nước (xả ≤1/2)</text>' +
      '<text x="160" y="66" text-anchor="middle" fill="#94a3b8" font-size="8">Máy</text>' +

      // Nửa phải: Khí quản, Cuff 20-30, Carina 3-5 cm
      '<rect x="184" y="10" width="166" height="155" rx="8" fill="#0b1929" stroke="#38566e" stroke-width="1"/>' +
      '<text x="267" y="25" text-anchor="middle" fill="#67e8f9" font-size="9.5" font-weight="700">Ống NKQ &amp; Áp lực Cuff</text>' +
      // Khí quản & Carina
      '<path d="M 244 36 L 244 125 L 222 152 M 290 36 L 290 125 L 312 152 M 256 152 L 267 134 L 278 152" fill="none" stroke="#64748b" stroke-width="2"/>' +
      // Ống NKQ
      '<rect x="261" y="32" width="12" height="78" fill="#38bdf8" fill-opacity="0.28" stroke="#38bdf8" stroke-width="1.5"/>' +
      // Bóng chèn Cuff
      '<ellipse cx="267" cy="88" rx="20" ry="11" fill="#22c55e" fill-opacity="0.28" stroke="#22c55e" stroke-width="1.6"/>' +
      // Nhãn vạch răng
      '<line x1="252" y1="40" x2="282" y2="40" stroke="#fbbf24" stroke-width="1.5"/>' +
      '<text x="216" y="42" text-anchor="middle" fill="#fde68a" font-size="8">Nam 21–23</text>' +
      '<text x="216" y="51" text-anchor="middle" fill="#fde68a" font-size="8">Nữ 19–21</text>' +
      // Nhãn Cuff 20-30
      '<text x="319" y="84" text-anchor="middle" fill="#bbf7d0" font-size="8.5" font-weight="700">Cuff</text>' +
      '<text x="319" y="94" text-anchor="middle" fill="#bbf7d0" font-size="8.5" font-weight="700">20–30</text>' +
      '<text x="319" y="103" text-anchor="middle" fill="#94a3b8" font-size="7.5">cmH₂O</text>' +
      // Khoảng cách Carina 3-5 cm
      '<line x1="267" y1="110" x2="267" y2="134" stroke="#fbbf24" stroke-dasharray="2 2" stroke-width="1.5"/>' +
      '<text x="220" y="124" text-anchor="middle" fill="#fbbf24" font-size="8">Cách Carina</text>' +
      '<text x="220" y="133" text-anchor="middle" fill="#fbbf24" font-size="8.5" font-weight="700">3–5 cm</text>';
    return svgWrap('0 0 360 175', 'Minh họa tư thế đầu cao 30 đến 45 độ, bẫy nước dây thở, bóng chèn cuff 20 đến 30 cmH2O và vị trí ống nội khí quản cách Carina 3 đến 5 cm', body);
  }

  // 3. Lưới đồ họa 2x2 DOPE
  function dopeGridSvg() {
    var body =
      // D - Displacement
      '<rect x="8" y="8" width="168" height="78" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="1.3"/>' +
      '<text x="20" y="25" fill="#fbbf24" font-size="11" font-weight="800">D – Tuột / Lệch ống</text>' +
      '<path d="M 35 35 L 35 58 L 24 72 M 47 35 L 47 58 L 58 72" fill="none" stroke="#64748b" stroke-width="1.5"/>' +
      '<path d="M 41 34 L 41 56 L 29 68" fill="none" stroke="#f87171" stroke-width="2.5"/>' +
      '<text x="116" y="45" text-anchor="middle" fill="#f1f5f9" font-size="8.5">Tuột lên hầu hoặc</text>' +
      '<text x="116" y="57" text-anchor="middle" fill="#fca5a5" font-size="8.5">vào PQ gốc phải</text>' +
      '<text x="116" y="71" text-anchor="middle" fill="#94a3b8" font-size="8">Nghe phổi 2 bên · Rút nhẹ</text>' +

      // O - Obstruction
      '<rect x="184" y="8" width="168" height="78" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="1.3"/>' +
      '<text x="196" y="25" fill="#fbbf24" font-size="11" font-weight="800">O – Tắc nghẽn</text>' +
      '<rect x="202" y="38" width="12" height="36" rx="2" fill="#38bdf8" fill-opacity="0.25" stroke="#38bdf8" stroke-width="1.3"/>' +
      '<circle cx="208" cy="56" r="5" fill="#f59e0b"/>' +
      '<text x="284" y="45" text-anchor="middle" fill="#f1f5f9" font-size="8.5">Đờm đặc · Gập ống</text>' +
      '<text x="284" y="57" text-anchor="middle" fill="#fde68a" font-size="8.5">Cắn ống NKQ</text>' +
      '<text x="284" y="71" text-anchor="middle" fill="#94a3b8" font-size="8">Hút đờm · Canul chống cắn</text>' +

      // P - Pneumothorax
      '<rect x="8" y="94" width="168" height="78" rx="8" fill="#2b161b" stroke="#f87171" stroke-width="1.5"/>' +
      '<text x="20" y="111" fill="#f87171" font-size="11" font-weight="800">P – Tràn khí MP</text>' +
      '<ellipse cx="32" cy="140" rx="13" ry="18" fill="#7f1d1d" stroke="#f87171" stroke-width="1.3"/>' +
      '<ellipse cx="34" cy="143" rx="6" ry="9" fill="#38bdf8" fill-opacity="0.35"/>' +
      '<line x1="46" y1="140" x2="58" y2="140" stroke="#f87171" stroke-width="2"/>' +
      '<polygon points="58,140 53,137 53,143" fill="#f87171"/>' +
      '<text x="116" y="131" text-anchor="middle" fill="#fecaca" font-size="8.5">Mất rì rào phế nang</text>' +
      '<text x="116" y="143" text-anchor="middle" fill="#f87171" font-size="8.5" font-weight="700">Lệch khí quản · Tụt HA</text>' +
      '<text x="116" y="157" text-anchor="middle" fill="#fde68a" font-size="8">Gọi giải áp khẩn cấp</text>' +

      // E - Equipment
      '<rect x="184" y="94" width="168" height="78" rx="8" fill="#0d2922" stroke="#22c55e" stroke-width="1.5"/>' +
      '<text x="196" y="111" fill="#4ade80" font-size="11" font-weight="800">E – Thiết bị / Nguồn</text>' +
      '<text x="268" y="131" text-anchor="middle" fill="#f1f5f9" font-size="8.5">Hở dây · Mất O₂ · Lỗi máy</text>' +
      '<rect x="194" y="139" width="148" height="24" rx="5" fill="#14532d" stroke="#22c55e" stroke-width="1"/>' +
      '<text x="268" y="154" text-anchor="middle" fill="#bbf7d0" font-size="8.5" font-weight="700">NGẮT MÁY → BÓP AMBU + O₂</text>';
    return svgWrap('0 0 360 180', 'Sơ đồ DOPE xử trí tụt oxy hoặc tăng áp lực đường thở đột ngột', body);
  }

  // 5. Lưu đồ xử trí Báo động áp lực cao (Ppeak >= 40)
  function alarmFlowchartSvg() {
    var body =
      '<rect x="65" y="8" width="230" height="28" rx="6" fill="#7f1d1d" stroke="#f87171" stroke-width="1.5"/>' +
      '<text x="180" y="25" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="800">Ppeak ≥ 40 cmH₂O (KHÔNG tự nâng Pmax)</text>' +
      '<line x1="180" y1="36" x2="180" y2="48" stroke="#67e8f9" stroke-width="1.8"/>' +
      '<polygon points="180,52 176,45 184,45" fill="#67e8f9"/>' +
      '<rect x="55" y="52" width="250" height="28" rx="6" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.4"/>' +
      '<text x="180" y="69" text-anchor="middle" fill="#e0f2fe" font-size="9.5" font-weight="700">Bấm giữ hít vào (Insp Pause) → Đo Pplat</text>' +
      // Nhánh rẽ đôi
      '<path d="M 180 80 L 180 90 L 90 90 L 90 100 M 180 90 L 270 90 L 270 100" fill="none" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<polygon points="90,104 86,97 94,97" fill="#fbbf24"/>' +
      '<polygon points="270,104 266,97 274,97" fill="#f87171"/>' +
      // Nhánh trái: Tăng sức cản
      '<rect x="10" y="104" width="162" height="82" rx="8" fill="#2d1e0c" stroke="#f59e0b" stroke-width="1.4"/>' +
      '<text x="91" y="121" text-anchor="middle" fill="#fde68a" font-size="9" font-weight="800">Pplat ≤ 30 &amp; Chênh ≥ 8</text>' +
      '<text x="91" y="136" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="800">TĂNG SỨC CẢN</text>' +
      '<text x="91" y="151" text-anchor="middle" fill="#f1f5f9" font-size="8.5">• Hút đờm, kiểm tra gập ống</text>' +
      '<text x="91" y="163" text-anchor="middle" fill="#f1f5f9" font-size="8.5">• Đặt canul chống cắn ống</text>' +
      '<text x="91" y="175" text-anchor="middle" fill="#f1f5f9" font-size="8.5">• Giãn phế quản nếu co thắt</text>' +
      // Nhánh phải: Giảm giãn nở
      '<rect x="188" y="104" width="162" height="82" rx="8" fill="#2b161b" stroke="#f87171" stroke-width="1.4"/>' +
      '<text x="269" y="121" text-anchor="middle" fill="#fecaca" font-size="9" font-weight="800">Cả Pplat &gt; 30 &amp; Chênh &lt; 8</text>' +
      '<text x="269" y="136" text-anchor="middle" fill="#f87171" font-size="9.5" font-weight="800">GIẢM GIÃN NỞ PHỔI</text>' +
      '<text x="269" y="151" text-anchor="middle" fill="#f1f5f9" font-size="8.5">• Tràn khí màng phổi / Phù phổi</text>' +
      '<text x="269" y="163" text-anchor="middle" fill="#f1f5f9" font-size="8.5">• Ống vào PQ phải / Auto-PEEP</text>' +
      '<text x="269" y="175" text-anchor="middle" fill="#fca5a5" font-size="8.5" font-weight="700">→ Gọi Hồi sức ngay!</text>';
    return svgWrap('0 0 360 195', 'Lưu đồ xử trí báo động áp lực cao Ppeak ≥ 40 cmH₂O bằng cách đo Pplat', body);
  }

  // 6. Sóng giữ thở ra (Exp Pause) đo Auto-PEEP
  function expPauseSvg() {
    var body =
      '<line x1="28" y1="90" x2="340" y2="90" stroke="#475569" stroke-width="1"/>' +
      '<line x1="28" y1="14" x2="28" y2="94" stroke="#475569" stroke-width="1"/>' +
      // Đường PEEP cài
      '<line x1="28" y1="74" x2="336" y2="74" stroke="#38bdf8" stroke-dasharray="3 3" stroke-width="1.2"/>' +
      '<text x="34" y="85" fill="#67e8f9" font-size="8.5">PEEP cài (vd 5)</text>' +
      // Sóng áp lực khi bấm Exp Pause
      '<path d="M 32 74 L 54 74 L 96 22 L 122 74 L 180 74 L 190 50 L 265 50 L 275 74 L 332 74" fill="none" stroke="#f59e0b" stroke-width="2.5"/>' +
      '<line x1="180" y1="50" x2="275" y2="50" stroke="#f87171" stroke-dasharray="3 2" stroke-width="1.2"/>' +
      // Mũi tên Auto-PEEP
      '<line x1="228" y1="52" x2="228" y2="72" stroke="#f87171" stroke-width="2"/>' +
      '<text x="228" y="42" text-anchor="middle" fill="#fecaca" font-size="9" font-weight="700">Total PEEP (vd 11)</text>' +
      '<text x="234" y="65" text-anchor="start" fill="#f87171" font-size="8.5" font-weight="700">Auto-PEEP = 6</text>' +
      '<text x="180" y="108" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Giữ thở ra (Exp Pause) 3–5 giây cuối thì thở ra → Auto-PEEP = Total PEEP − PEEP cài</text>';
    return svgWrap('0 0 360 118', 'Đồ họa đo Auto-PEEP bằng thao tác giữ thở ra Exp Pause', body);
  }

  // 7. Sơ đồ quy trình 3 bước 30 phút vàng
  function workflow3StepsSvg() {
    var body =
      '<rect x="8" y="12" width="102" height="86" rx="8" fill="#0c2d3e" stroke="#38bdf8" stroke-width="1.4"/>' +
      '<text x="59" y="29" text-anchor="middle" fill="#67e8f9" font-size="9.5" font-weight="800">1. Thiết lập (0–5p)</text>' +
      '<text x="59" y="47" text-anchor="middle" fill="#f1f5f9" font-size="8.5">• Giới + Chiều cao</text>' +
      '<text x="59" y="61" text-anchor="middle" fill="#f1f5f9" font-size="8.5">• PBW → VT 6 mL/kg</text>' +
      '<text x="59" y="75" text-anchor="middle" fill="#f1f5f9" font-size="8.5">• Chọn máy thở</text>' +
      '<text x="59" y="89" text-anchor="middle" fill="#bbf7d0" font-size="8.5">• Checklist 7 bước</text>' +

      '<line x1="112" y1="55" x2="125" y2="55" stroke="#67e8f9" stroke-width="2"/>' +
      '<polygon points="128,55 121,51 121,59" fill="#67e8f9"/>' +

      '<rect x="129" y="12" width="102" height="86" rx="8" fill="#102235" stroke="#22c55e" stroke-width="1.4"/>' +
      '<text x="180" y="29" text-anchor="middle" fill="#4ade80" font-size="9.5" font-weight="800">2. Sau nối (5–15p)</text>' +
      '<text x="180" y="47" text-anchor="middle" fill="#f1f5f9" font-size="8.5">• Ghi giờ đếm 30p</text>' +
      '<text x="180" y="61" text-anchor="middle" fill="#f1f5f9" font-size="8.5">• Nhập Pplat, SpO₂</text>' +
      '<text x="180" y="75" text-anchor="middle" fill="#f1f5f9" font-size="8.5">• MAP, Cuff 20–30</text>' +
      '<text x="180" y="89" text-anchor="middle" fill="#fde68a" font-size="8.5">• Xử trí DOPE/Sốc</text>' +

      '<line x1="233" y1="55" x2="246" y2="55" stroke="#67e8f9" stroke-width="2"/>' +
      '<polygon points="249,55 242,51 242,59" fill="#67e8f9"/>' +

      '<rect x="250" y="12" width="102" height="86" rx="8" fill="#102235" stroke="#f59e0b" stroke-width="1.4"/>' +
      '<text x="301" y="29" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800">3. Bàn giao (≤30p)</text>' +
      '<text x="301" y="47" text-anchor="middle" fill="#f1f5f9" font-size="8.5">• Gọi &amp; Leo thang</text>' +
      '<text x="301" y="61" text-anchor="middle" fill="#f1f5f9" font-size="8.5">• SOFA / APACHE II</text>' +
      '<text x="301" y="75" text-anchor="middle" fill="#f1f5f9" font-size="8.5">• Sao chép SBAR</text>' +
      '<text x="301" y="89" text-anchor="middle" fill="#93c5fd" font-size="8.5">• Chuyển ICU / O₂</text>';
    return svgWrap('0 0 360 112', 'Sơ đồ quy trình 3 bước cấp cứu thở máy trong 30 phút vàng', body);
  }

  // 8. Biểu đồ thanh áp lực phổi động (0 - 50 cmH2O)
  function renderPressureBarSvg(params) {
    var p = params || {};
    var totalPeep = (p.totalPeep !== null && p.totalPeep !== undefined && p.totalPeep !== '' && isFinite(Number(p.totalPeep)) && Number(p.totalPeep) >= 0) ? Number(p.totalPeep) : null;
    var pplat = (p.pplat !== null && p.pplat !== undefined && p.pplat !== '' && isFinite(Number(p.pplat)) && Number(p.pplat) >= 0) ? Number(p.pplat) : null;
    var ppeak = (p.ppeak !== null && p.ppeak !== undefined && p.ppeak !== '' && isFinite(Number(p.ppeak)) && Number(p.ppeak) >= 0) ? Number(p.ppeak) : null;

    if (pplat === null && ppeak === null) {
      return svgWrap('0 0 360 62', 'Biểu đồ áp lực phổi chờ nhập dữ liệu',
        '<rect x="6" y="6" width="348" height="50" rx="6" fill="#0b1929" stroke="#38566e" stroke-dasharray="3 3" stroke-width="1"/>' +
        '<text x="180" y="27" text-anchor="middle" fill="#94a3b8" font-size="10">Nhập PEEP, Pplat và Ppeak ở trên để xem</text>' +
        '<text x="180" y="43" text-anchor="middle" fill="#94a3b8" font-size="10">biểu đồ phân bố áp lực phổi (0–50 cmH₂O)</text>'
      );
    }

    var left = 18;
    var width = 324;
    function toX(v) {
      var clamped = Math.max(0, Math.min(50, Number(v) || 0));
      return left + (clamped / 50) * width;
    }

    var peepVal = totalPeep !== null ? totalPeep : 0;
    var platVal = pplat !== null ? pplat : peepVal;
    var peakVal = ppeak !== null ? ppeak : platVal;

    var x0 = toX(0);
    var xPeep = toX(peepVal);
    var xPlat = toX(Math.max(peepVal, platVal));
    var xPeak = toX(Math.max(platVal, peakVal));

    var dp = (pplat !== null && totalPeep !== null && pplat >= totalPeep) ? (pplat - totalPeep) : null;
    var resist = ppeak !== null && pplat !== null ? ppeak - pplat : null;

    var platColor = (pplat !== null && pplat > 30) ? '#dc2626' : (dp !== null && dp > 15 ? '#d97706' : '#16a34a');
    var peakColor = (resist !== null && resist >= 8) ? '#f59e0b' : '#64748b';

    var x30 = toX(30);
    var x40 = toX(40);

    var body =
      '<text x="18" y="14" fill="#94a3b8" font-size="10" font-weight="700">Thang áp lực đường thở &amp; phế nang (cmH₂O)</text>' +
      // Thanh nền 0-50
      '<rect x="' + left + '" y="38" width="' + width + '" height="22" rx="4" fill="#102235" stroke="#38566e" stroke-width="1"/>' +
      // Đoạn 1: Total PEEP
      (xPeep > x0 ? '<rect x="' + x0 + '" y="38" width="' + (xPeep - x0) + '" height="22" fill="#0284c7"/>' : '') +
      // Đoạn 2: Driving Pressure (Pplat - Total PEEP)
      (pplat !== null && xPlat > xPeep
        ? (totalPeep === null
            ? '<rect x="' + xPeep + '" y="38" width="' + (xPlat - xPeep) + '" height="22" fill="#475569" fill-opacity="0.45" stroke="#94a3b8" stroke-dasharray="3 2" stroke-width="1"/>'
            : '<rect x="' + xPeep + '" y="38" width="' + (xPlat - xPeep) + '" height="22" fill="' + platColor + '"/>')
        : '') +
      // Đoạn 3: Sức cản (Ppeak - Pplat)
      (ppeak !== null && xPeak > xPlat ? '<rect x="' + xPlat + '" y="38" width="' + (xPeak - xPlat) + '" height="22" fill="' + peakColor + '"/>' : '') +
      // Mốc 30 và 40 cmH2O
      '<line x1="' + x30 + '" y1="31" x2="' + x30 + '" y2="68" stroke="#f87171" stroke-dasharray="3 2" stroke-width="1.5"/>' +
      '<text x="' + x30 + '" y="29" text-anchor="middle" fill="#fca5a5" font-size="10" font-weight="700">Pplat ≤ 30</text>' +
      '<line x1="' + x40 + '" y1="31" x2="' + x40 + '" y2="68" stroke="#fbbf24" stroke-dasharray="3 2" stroke-width="1.5"/>' +
      '<text x="' + x40 + '" y="29" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">Pmax 40</text>' +
      // Mốc 0 và 50
      '<text x="' + left + '" y="73" text-anchor="middle" fill="#94a3b8" font-size="10">0</text>' +
      '<text x="' + (left + width) + '" y="73" text-anchor="middle" fill="#94a3b8" font-size="10">50</text>' +
      // Chú giải số liệu
      '<text x="180" y="94" text-anchor="middle" fill="#f1f5f9" font-size="10" font-weight="700">' +
        'Total PEEP ' + (totalPeep !== null ? totalPeep : '—') +
        ' · ΔP ' + (dp !== null ? dp : '—') +
        ' · Pplat ' + (pplat !== null ? pplat : '—') +
        ' · Ppeak ' + (ppeak !== null ? ppeak : '—') + ' cmH₂O' +
      '</text>';

    return svgWrap('0 0 360 104', 'Biểu đồ phân bố áp lực đường thở từ 0 đến 50 cmH2O', body);
  }

  // 9. Sơ đồ 4 bước sàng lọc cai máy & SBT
  function weaningSbtSvg() {
    var body =
      '<rect x="8" y="8" width="164" height="84" rx="7" fill="#0c2d3e" stroke="#38bdf8" stroke-width="1.3"/>' +
      '<text x="90" y="25" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="800">1. Sàng lọc</text>' +
      '<text x="90" y="42" text-anchor="middle" fill="#f1f5f9" font-size="10">FiO₂ ≤ 40–50% · PEEP ≤ 5–8</text>' +
      '<text x="90" y="58" text-anchor="middle" fill="#f1f5f9" font-size="10">Huyết động ổn định</text>' +
      '<text x="90" y="74" text-anchor="middle" fill="#bbf7d0" font-size="10">Có nhịp tự thở</text>' +

      '<line x1="173" y1="50" x2="182" y2="50" stroke="#67e8f9" stroke-width="1.8"/>' +
      '<polygon points="186,50 180,46 180,54" fill="#67e8f9"/>' +

      '<rect x="188" y="8" width="164" height="84" rx="7" fill="#102235" stroke="#38bdf8" stroke-width="1.3"/>' +
      '<text x="270" y="25" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="800">2. SBT 30–120p</text>' +
      '<text x="270" y="42" text-anchor="middle" fill="#f1f5f9" font-size="10">PS 5–8 / PEEP 5</text>' +
      '<text x="270" y="58" text-anchor="middle" fill="#f1f5f9" font-size="10">hoặc T-piece</text>' +
      '<text x="270" y="74" text-anchor="middle" fill="#fde68a" font-size="10">Theo dõi f, SpO₂, HA, HR</text>' +

      '<rect x="8" y="104" width="164" height="84" rx="7" fill="#102235" stroke="#22c55e" stroke-width="1.3"/>' +
      '<text x="90" y="121" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="800">3. RSBI &amp; Cuff</text>' +
      '<text x="90" y="138" text-anchor="middle" fill="#bbf7d0" font-size="10" font-weight="700">RSBI &lt; 105</text>' +
      '<text x="90" y="154" text-anchor="middle" fill="#f1f5f9" font-size="10">Cuff-leak (+)</text>' +
      '<text x="90" y="170" text-anchor="middle" fill="#f1f5f9" font-size="10">Ho khạc tốt · Ít đờm dãi</text>' +

      '<line x1="173" y1="146" x2="182" y2="146" stroke="#67e8f9" stroke-width="1.8"/>' +
      '<polygon points="186,146 180,142 180,150" fill="#67e8f9"/>' +

      '<rect x="188" y="104" width="164" height="84" rx="7" fill="#0d2922" stroke="#22c55e" stroke-width="1.4"/>' +
      '<text x="270" y="121" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="800">4. Rút ống</text>' +
      '<text x="270" y="138" text-anchor="middle" fill="#f1f5f9" font-size="10">Hút sạch, rút ống NKQ</text>' +
      '<text x="270" y="154" text-anchor="middle" fill="#f1f5f9" font-size="10">Thở O₂ hỗ trợ sau rút</text>' +
      '<text x="270" y="170" text-anchor="middle" fill="#fde68a" font-size="10">Theo dõi rít thanh quản 24h</text>';
    return svgWrap('0 0 360 196', 'Sơ đồ 4 bước sàng lọc cai máy thở SBT, chỉ số RSBI và rút ống nội khí quản', body);
  }

  return {
    pbwMeasureSvg: pbwMeasureSvg,
    airwayVapSvg: airwayVapSvg,
    dopeGridSvg: dopeGridSvg,
    alarmFlowchartSvg: alarmFlowchartSvg,
    expPauseSvg: expPauseSvg,
    workflow3StepsSvg: workflow3StepsSvg,
    renderPressureBarSvg: renderPressureBarSvg,
    weaningSbtSvg: weaningSbtSvg
  };
})();
