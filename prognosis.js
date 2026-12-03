/* Prognostic Scoring Systems for Critical Care & Emergency:
 * SOFA (Sequential Organ Failure Assessment), SOFA-2 bedside adaptations,
 * and APACHE II with estimated mortality rates for family counseling.
 */

window.PROGNOSIS = (function () {
  'use strict';

  // Mortality by initial SOFA score (Vincent JL, Moreno R, Takala J, et al. Intensive Care Med 1996; Ferreira FL et al. JAMA 2001)
  function getSofaMortality(score) {
    var s = Number(score) || 0;
    if (s <= 1) return { rate: '< 3.3%', text: 'Tỷ lệ tử vong ước tính < 3.3% (nguy cơ thấp)', level: 'low' };
    if (s <= 3) return { rate: '~6.4%', text: 'Tỷ lệ tử vong ước tính ~6.4% (nguy cơ nhẹ–vừa)', level: 'low-moderate' };
    if (s <= 5) return { rate: '~20%', text: 'Tỷ lệ tử vong ước tính ~20.2% (bắt đầu suy đa tạng)', level: 'moderate' };
    if (s <= 7) return { rate: '~21.5%', text: 'Tỷ lệ tử vong ước tính ~21.5% (tiên lượng nặng)', level: 'moderate' };
    if (s <= 9) return { rate: '~33.3%', text: 'Tỷ lệ tử vong ước tính ~33.3% (tiên lượng rất nặng)', level: 'high' };
    if (s <= 11) return { rate: '~50%', text: 'Tỷ lệ tử vong ước tính ~50% (nguy cơ tử vong cao)', level: 'high' };
    if (s <= 14) return { rate: '~70%', text: 'Tỷ lệ tử vong ước tính ~70% (nguy cơ tử vong rất cao)', level: 'critical' };
    return { rate: '> 85–95%', text: 'Tỷ lệ tử vong ước tính > 85–95% (cực kỳ nguy kịch, đe dọa tính mạng)', level: 'critical' };
  }

  // Mortality by APACHE II score (Knaus WA et al. Crit Care Med 1985)
  function getApacheMortality(score) {
    var s = Number(score) || 0;
    if (s <= 4) return { rate: '~4%', text: 'Tử vong nội viện ước tính ~4% (nguy cơ thấp)', level: 'low' };
    if (s <= 9) return { rate: '~8%', text: 'Tử vong nội viện ước tính ~8% (nguy cơ nhẹ)', level: 'low' };
    if (s <= 14) return { rate: '~15%', text: 'Tử vong nội viện ước tính ~15% (tiên lượng trung bình)', level: 'moderate' };
    if (s <= 19) return { rate: '~25%', text: 'Tử vong nội viện ước tính ~25% (tiên lượng nặng)', level: 'moderate' };
    if (s <= 24) return { rate: '~40%', text: 'Tử vong nội viện ước tính ~40% (nguy cơ tử vong cao)', level: 'high' };
    if (s <= 29) return { rate: '~55%', text: 'Tử vong nội viện ước tính ~55% (tiên lượng rất nặng)', level: 'high' };
    if (s <= 34) return { rate: '~73%', text: 'Tử vong nội viện ước tính ~73% (nguy kịch đe dọa tử vong)', level: 'critical' };
    return { rate: '> 85%', text: 'Tử vong nội viện ước tính > 85% (cực kỳ nguy kịch)', level: 'critical' };
  }

  function generateCounselingGuide(data) {
    var sofa = Number(data.sofaScore) || 0;
    var apache = Number(data.apacheScore) || 0;
    var sofaVariant = data.sofaVariant === 'sofa2' ? 'SOFA-2 (cập nhật 2025)' : 'SOFA (1996)';
    var sofaMort = getSofaMortality(sofa);
    var apacheMort = getApacheMortality(apache);

    var level = (sofa >= 12 || apache >= 30) ? 'CỰC KỲ NGUY KỊCH (ĐE DỌA TỬ VONG)'
      : (sofa >= 8 || apache >= 20) ? 'RẤT NẶNG (NGUY CƠ TỬ VONG CAO)'
      : (sofa >= 4 || apache >= 15) ? 'NẶNG (SUY ĐA TẠNG, CẦN HỒI SỨC TÍCH CỰC)'
      : 'CẦN THỞ MÁY HỖ TRỢ & THEO DÕI SÁT';

    var lines = [
      '================================================================',
      '        TƯ VẤN TIÊN LƯỢNG MỨC ĐỘ NẶNG CHO GIA ĐÌNH BỆNH NHÂN',
      '================================================================',
      'Thời điểm tư vấn: ' + new Date().toLocaleString('vi-VN'),
      'Chẩn đoán/Can thiệp: Bệnh nhân suy hô hấp cấp, đang được thở máy xâm nhập qua ống nội khí quản.',
      '',
      '1. ĐÁNH GIÁ MỨC ĐỘ NẶNG THEO CÁC THANG ĐIỂM CHUẨN QUỐC TẾ:',
      '   - Thang điểm suy đa tạng ' + sofaVariant + ': ' + sofa + '/24 điểm -> ' + sofaMort.text + '.',
      '   - Thang điểm sinh lý cấp APACHE II: ' + apache + '/71 điểm -> ' + apacheMort.text + '.',
      '   - Phân tầng nguy cơ: ' + level + '.',
      '',
      '2. LỜI BÁC SĨ GIẢI THÍCH TRỰC TIẾP VỚI THÂN NHÂN (Mẫu chuẩn y đức):',
      '   "Thưa gia đình, hiện tại bệnh nhân đang trong tình trạng rất nặng, không thể tự thở được và bắt buộc phải thở máy xâm nhập qua ống nội khí quản.',
      '   Theo đánh giá khách quan bằng các thang điểm chuyên khoa Hồi sức cấp cứu (SOFA và APACHE II), người bệnh đang có tổn thương đa cơ quan, với tỷ lệ tử vong dự báo theo thống kê y học khoảng ' + (sofaMort.rate || apacheMort.rate) + '.',
      '   Bác sĩ và kíp trực đang nỗ lực tối đa: cài đặt máy thở bảo vệ phổi, dùng thuốc hỗ trợ hô hấp, theo dõi sát huyết động và phối hợp chặt chẽ với khoa Hồi sức tích cực.',
      '   Tuy nhiên, do bệnh cảnh diễn biến phức tạp, người bệnh có thể xuất hiện các biến chứng nguy hiểm bất kỳ lúc nào như tụt huyết áp, sốc, suy thêm các tạng khác hoặc ngừng tim.',
      '   Bệnh viện giải thích trung thực để gia đình nắm rõ tình trạng thực tế của bệnh nhân, phối hợp cùng nhân viên y tế và chuẩn bị sẵn sàng tâm lý trước mọi tình huống."',
      '',
      '3. KẾ HOẠCH HỒI SỨC & THEO DÕI:',
      '   - Duy trì thông khí bảo vệ phổi (VT thấp 6 mL/kg PBW, khống chế áp lực phế nang).',
      '   - Theo dõi sát oxy hóa máu, khí máu động mạch và các xét nghiệm chức năng tạng.',
      '   - Bàn giao / chuyển khoa Hồi sức tích cực (ICU) khi có giường tiếp nhận.'
    ];

    return lines.join('\n');
  }

  return {
    getSofaMortality: getSofaMortality,
    getApacheMortality: getApacheMortality,
    generateCounselingGuide: generateCounselingGuide
  };
})();
