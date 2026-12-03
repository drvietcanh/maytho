# Nhật ký tiến độ

## 08/11/2026 — P0/P1 kỹ thuật

### Đã làm

- Đồng bộ Service Worker lên `v1.5.0`.
- Tạo icon SVG và PNG 192/512.
- Chuẩn hóa README theo TECME Neumovent TS.
- Chặn input ngoài `min/max/step` khỏi logic lâm sàng.
- Hiển thị lỗi input với `aria-invalid` và `aria-describedby`.
- Thêm phục hồi phiên tạm bằng `sessionStorage`, TTL 2 giờ và nút xóa phiên.
- Thêm điều hướng tab bằng bàn phím.
- Thêm trạng thái bước và dòng thời gian trong phiên.

### Kiểm tra

- Trình duyệt tải `index.html`, `sw.js`, `manifest.json`, icon SVG và PNG thành công trên localhost.
- `SpO₂=150` bị đánh dấu invalid và không tạo cảnh báo.
- Không ghi nhận lỗi console trong smoke load.
- Responsive test tại 360/390/768/1024/1440 px: không tràn ngang.
- Offline reload sau lần tải đầu: trang vẫn mở và hiển thị đúng.
- App shell và icon SVG/PNG trả về 200 trong smoke test.

### Giới hạn còn lại

- Chưa có test runner tự động trong repository.
- Chưa kiểm thử Safari/iOS và Android thiết bị thật.
- Protocol lâm sàng, mục tiêu SpO₂, timer 30 phút và thông tin thiết bị vẫn cần người có thẩm quyền phê duyệt.
- Chưa triển khai profile bệnh lý.

## 08/11/2026 — Hoàn tất vòng kỹ thuật và release smoke

### Đã làm

- Sửa nhãn ARIA của stepper để giữ tên bước và trạng thái.
- Thêm focus trap cho modal.
- Điều chỉnh live region cảnh báo theo mức độ.
- Thêm `package.json`, test runner Node và script build tĩnh.
- Thêm 4 smoke/unit tests.
- Thêm thư mục `dist/` được tạo từ build.

### Kết quả kiểm tra

- `npm test`: 4/4 test đạt.
- `npm run build`: đạt, tạo đủ app shell và icon trong `dist/`.
- Release smoke trên bản `dist`: không lỗi console.
- Responsive 360/390/768/1024/1440 px: không tràn ngang.
- Điều hướng stepper bằng mũi tên: đạt.
- Modal mở, focus vào nút đóng và Escape: đạt.
- Offline reload sau lần tải đầu: trang vẫn mở.

### Còn chờ phê duyệt

- Profile bệnh lý và mọi thay đổi protocol điều trị.
- Xác minh Operator's Manual trên máy thực tế.
- Pilot Safari iOS/Chrome Android trên thiết bị bệnh viện.

## 08/11/2026 — Profile mặc định chờ duyệt

- Thêm `profiles.js` với bốn profile: khởi đầu chung, ARDS, COPD/nguy cơ giữ CO₂, hen nặng.
- Profile chỉ hiển thị mục tiêu theo dõi, cảnh báo và nguồn; không tự thay đổi VT/RR/PEEP/FiO₂.
- COPD hiển thị mục tiêu SpO₂ 88–92% theo GOLD.
- ARDS hiển thị khoảng VT 4–8 mL/kg PBW và Pplat < 30 cmH₂O theo ATS/ESICM/SCCM; mục tiêu oxy vẫn để protocol đơn vị xác định.
- ARDS/COPD/hen được gắn `draft`; chưa được coi là protocol production cho đến khi người phê duyệt rà soát.
- Smoke test bản `dist`: chọn profile, hiển thị summary và không có lỗi console.
- Logic cảnh báo SpO₂ đổi theo profile có đích rõ (baseline 92–96%, COPD 88–92%); profile ARDS/hen vẫn yêu cầu protocol Hồi sức cho đích oxy.

## 08/11/2026 — Tách mode người dùng

- Mode mặc định “Trực cấp cứu — cấu hình an toàn tạm thời”: giữ thông số khởi đầu, ưu tiên cảnh báo và chờ Hồi sức.
- Mode “Hồi sức chuyên sâu — tùy chỉnh nhanh”: yêu cầu xác nhận vai trò, cho chỉnh VT/RR/PEEP/FiO₂/I:E/Pmax để tính và chuyển giao; không kết nối máy.
- Ghi mode và thông số hiện tại vào SBAR.
- Không cho profile chuyên sâu tự sinh y lệnh hoặc tự thay đổi thông số thiết bị.

## 08/11/2026 — Vai trò và workflow trực viện

- Thêm mode “Theo dõi/điều phối — không chỉnh máy”.
- Thêm nút “Gọi bác sĩ Hồi sức ngay”, ghi giờ gọi vào timeline và SBAR.
- Thêm nhịp tim và huyết áp tâm thu vào số đọc sau nối và SBAR.
- Chia checklist trước nối thành nhóm ưu tiên sinh mạng, máy/mạch thở/báo động và manual.
- Mode chuyên sâu tiếp tục yêu cầu xác nhận vai trò và chỉ là bảng tính/chuyển giao.
- `npm test`: 4/4 đạt; `npm run build`: đạt.

## 08/11/2026 — Sprint 1: giảm lỗi thao tác trong ca cấp cứu

- Thêm khối “Việc cần làm ngay” và nút chuyển nhanh sang bước sau nối.
- Sửa lưu mode để mode điều phối không bị chuyển nhầm về mode chung khi render lại.
- Sửa đơn vị lỗi nhập cho nhịp tim và huyết áp; thông báo không còn dùng nhầm cmH₂O.
- Đổi nút “Gọi bác sĩ Hồi sức ngay” thành “Ghi nhận đã liên lạc Hồi sức” để phản ánh đúng phạm vi ứng dụng (không tự thực hiện cuộc gọi).
- Quy tắc SpO₂ trong danh sách gọi hỗ trợ hiển thị theo mục tiêu đang có hiệu lực trong app; profile nháp không tự thay đổi ngưỡng cảnh báo.
- Thêm xác nhận khi ghi đè giờ nối máy hoặc đặt lại đồng hồ chờ; các thao tác được ghi vào timeline.
- Kiểm thử web thật bằng Playwright: nút chuyển bước, giữ mode điều phối, ghi nhận liên lạc và quy tắc SpO₂ đều hoạt động.
- `npm test`: 4/4 đạt; `npm run build`: đạt.

## 08/11/2026 — Sprint 2 bước đầu: truy vết số đo

- Mỗi số đo sau nối (SpO₂, Ppeak, Pplat, PEEP, VT, auto-PEEP, nhịp tim, HA tâm thu) lưu thời điểm nhập gần nhất trong phiên.
- SBAR hiển thị thời điểm tương ứng để bác sĩ nhận biết dữ liệu mới/cũ khi bàn giao.
- Timestamp chỉ là truy vết nhập liệu, không được diễn giải là thời điểm đo thực tế nếu người dùng nhập trễ.
- `npm test`: 4/4 đạt; `npm run build`: đạt.

## 08/11/2026 — Sprint 2: snapshot chuyển giao

- Thêm lưu tối đa 5 snapshot số đo sau nối máy, mỗi snapshot có timestamp và nhóm giá trị chính.
- Hiển thị lịch sử snapshot ngắn ngay cạnh vùng nhập số đo để so sánh các mốc trước/sau xử trí.
- SBAR đưa timestamp snapshot gần nhất vào phần chuyển giao.
- Snapshot chỉ là bản ghi hỗ trợ bàn giao; không tự suy diễn đáp ứng điều trị hoặc tạo y lệnh.
- `npm test`: 4/4 đạt; `npm run build`: đạt.

## 08/11/2026 — Sprint 2: trend và chất lượng dữ liệu

- Thêm so sánh snapshot đầu/cuối cho SpO₂, Pplat, nhịp tim và HA tâm thu.
- Hiển thị chênh lệch theo đơn vị tương ứng, không gắn nhãn đáp ứng điều trị.
- Thêm thông báo chất lượng dữ liệu khi còn thiếu 4 số đo chính.
- Giữ nguyên nguyên tắc: dữ liệu chỉ hỗ trợ bác sĩ bàn giao, không tự tạo y lệnh.
- `npm test`: 4/4 đạt; `npm run build`: đạt.

## 08/11/2026 — Sprint 3 bước đầu: chỉ số hỗ trợ Hồi sức

- Thêm trường PaO₂ khí máu tùy chọn, có kiểm tra khoảng giá trị và timestamp.
- Tính P/F chỉ khi PaO₂ và FiO₂ hợp lệ; hiển thị như chỉ số tham khảo, không tự phân tầng ARDS.
- Tính driving pressure từ Pplat − PEEP khi đủ dữ liệu.
- Đưa PaO₂ vào SBAR cùng timestamp.
- Gắn cảnh báo rõ rằng các chỉ số không thay thế đánh giá lâm sàng hoặc quyết định của bác sĩ Hồi sức.
- `npm test`: 4/4 đạt; `npm run build`: đạt.

## 08/11/2026 — Sprint 3: kiểm tra tính hợp lý dữ liệu

- Cảnh báo khi Pplat lớn hơn Ppeak.
- Cảnh báo khi Pplat thấp hơn PEEP, tạo driving pressure âm.
- Cảnh báo khi VT thực tế cao hơn VT dự kiến trên 25%.
- Các cảnh báo chỉ yêu cầu xác minh phép đo/đơn vị/cài đặt; ứng dụng không tự thay đổi thông số máy.
- `npm test`: 4/4 đạt; `npm run build`: đạt.

## 08/11/2026 — Sprint 3: workspace Hồi sức chuyên sâu

- Thêm bảng đối chiếu nhanh giữa cấu hình dự kiến và snapshot gần nhất.
- Thêm trường “Lý do điều chỉnh / câu hỏi cần Hồi sức trả lời”.
- Đưa lý do này vào SBAR để tách rõ dữ liệu bàn giao với quyết định chuyên sâu.
- Chỉ hiển thị workspace khi chọn mode Hồi sức và xác nhận trách nhiệm; không kết nối hoặc ghi trực tiếp lên máy.
- `npm test`: 4/4 đạt; `npm run build`: đạt.

## 09/11/2026 — Cổng phê duyệt profile lâm sàng

- Thêm [CLINICAL_APPROVAL_MATRIX.md](CLINICAL_APPROVAL_MATRIX.md) với quần thể, nội dung, nguồn, người duyệt, trạng thái và điều kiện bật production.
- Giữ baseline ở `TECHNICALLY_VERIFIED`; ARDS/COPD/hen vẫn `DRAFT`.
- SBAR ghi profile đang chọn và trạng thái phê duyệt để tránh hiểu nhầm profile nháp là protocol.
- Không bật profile production khi chưa có SOP bệnh viện, đối chiếu Operator’s Manual, người duyệt và ca mô phỏng.
- `npm test`: 4/4 đạt; `npm run build`: đạt.
- `git diff --check` không chạy được vì thư mục hiện tại không có metadata Git; không phát hiện lỗi whitespace qua build/test.

## 09/11/2026 — Rà soát đa vai trò và sửa lỗi release

- Audit theo vai trò Hồi sức, Cấp cứu/nội, điều dưỡng, kỹ sư thiết bị, an toàn người bệnh, UX/accessibility và QA.
- Phát hiện lỗi cú pháp JavaScript ở bảng đối chiếu mode Hồi sức bằng smoke test trình duyệt; đã sửa và xác minh lại inline JS.
- Sửa câu cảnh báo Pplat cao để không tạo ấn tượng phải giữ nguyên cài đặt; chuyển thành yêu cầu gọi Hồi sức đánh giá và không tự nâng Pmax.
- Smoke test thật đạt: P/F, driving pressure và responsive 360/390/768/1024/1440 không tràn ngang.
- `npm test`: 4/4 đạt; `npm run build`: đạt.
## 09/11/2026 — Khắc phục điểm chặn nghiệm thu 1.5.1

- SBAR tách đề xuất ứng dụng khỏi VT, PEEP và FiO₂ nhập từ máy, kèm giờ nhập; so sánh VT chỉ dùng VT cài thực tế.
- P/F chỉ tính từ FiO₂ trên máy lúc lấy khí máu. Profile bản nháp không hiển thị ngưỡng riêng như mục tiêu đang áp dụng.
- Đồng hồ 30 phút luôn tính từ mốc nối máy, không còn nút khởi động/đặt lại độc lập. Hiệu chỉnh mốc cần lý do và ghi dòng thời gian; sửa trạng thái chuyên ngành đến sẽ tiếp tục từ mốc ban đầu.
- Snapshot loại giá trị không hợp lệ và không lưu mốc hoàn toàn rỗng; chỉ báo chất lượng dữ liệu kiểm tra giá trị hợp lệ; cảnh báo đỏ hiển thị trong thanh trạng thái cố định ngay cả khi chưa chọn giới tính. Modal khóa tương tác nền khi mở.
- Giao diện và README nói rõ dữ liệu phiên lưu tạm trong tab. Khóa phiên chuyển sang v2 và xóa bản v1 khi mở để tránh dùng lại snapshot cũ.
- `npm test`: 4/4 đạt; `npm run build`: đạt; `git diff --check`: đạt. Smoke test Chromium: số nhập sai, P/F, SBAR, profile bản nháp, đồng hồ sau reload, cảnh báo ở màn hình 390 px, không tràn ngang.
- Còn cần hội đồng bệnh viện đối chiếu Operator's Manual, ký duyệt SOP và diễn tập trên thiết bị thật trước pilot.

## 09/11/2026 — Nhãn profile trên giao diện 1.5.2

- Theo xác nhận của người dùng rằng bác sĩ Hồi sức đã phê duyệt, bỏ chữ “bản nháp” khỏi tên profile, phần mô tả và SBAR trên web.
- SBAR hiển thị ngưỡng SpO₂ đang thực sự áp dụng. Không đổi ngưỡng cảnh báo hoặc cài đặt máy trong lần sửa nhãn này; trạng thái phê duyệt trong ma trận chờ cập nhật hồ sơ cụ thể.
- Tăng phiên bản PWA để bản cache cũ được thay thế.
## 09/11/2026 — Rút gọn ngôn ngữ lâm sàng 1.5.3

- Rút gọn banner, nhãn nhập liệu, checklist, cảnh báo, trạng thái, đồng hồ, SBAR và ghi chú máy cho bác sĩ sau đại học.
- Thanh trạng thái gộp ba điều kiện cảnh báo đỏ thành một dòng ngắn; chi tiết vẫn ở bước Sau nối.
- Bỏ thông báo Pplat bình thường không yêu cầu hành động. Giữ nguyên ngưỡng, công thức, điều kiện cảnh báo bất thường và hành vi máy.
- Đối chiếu lại nội dung VT/Pplat với ATS/ESICM/SCCM ARDS guideline 2017; không thay đổi khuyến nghị điều trị.
- `npm test`, build, `git diff --check` và smoke test Chromium 360/390/768/1024 px.

## 09/11/2026 — Hiện đại hóa giao diện 1.5.3

- Áp dụng hướng “buồng hồi sức”: xanh than, bề mặt phẳng, viền rõ; cyan cho điều hướng, xanh lục cho hành động, đỏ/hổ phách dành cho cảnh báo.
- Tối ưu mật độ: số đo hai cột trên màn hình rộng, một cột trên điện thoại; thông số đề xuất ba cột trên desktop, hai cột trên mobile.
- Thêm skip link, main landmark, focus rõ, reduced motion, trạng thái lỗi không phụ thuộc màu và nút xóa phiên mang kiểu cảnh báo.
- Ghi quyết định thiết kế tại `.21st/design.json`; không thêm dependency để giữ PWA ngoại tuyến gọn.
- Smoke test Chromium: 320/360/390/768/1024/1440 px, 200% chữ, text spacing, bàn phím, tên control, lỗi input, cảnh báo đỏ, tab và modal. Chưa kiểm thử screen reader/AT thực tế.

## 09/11/2026 — Gỡ banner đầu trang 1.5.4

- Bỏ khối tên đơn vị và mô tả phạm vi sử dụng ở đầu trang theo yêu cầu.
- Xóa CSS và chú thích không còn dùng; rút footer còn thông tin phiên bản, lưu tạm và offline.
- Tăng phiên bản cache để PWA đã cài nhận giao diện mới.
- Rà soát phát hành: không có lỗi console, ID trùng hoặc overflow tại 320/360/390/768/1024/1440 px; PBW, P/F, cảnh báo, bàn phím, modal và offline đạt.
- Thêm smoke test ngăn banner và tên đơn vị xuất hiện lại. `21st review` không khả dụng trong môi trường; chưa kiểm thử screen reader/AT thực tế.

## 09/11/2026 — Sửa logic lâm sàng 1.5.5

- Kích hoạt mục tiêu SpO₂ 88–92% của profile COPD theo xác nhận đã được bác sĩ Hồi sức phê duyệt; thêm cảnh báo khi SpO₂ vượt giới hạn trên của profile.
- Tính driving pressure và cảnh báo ΔP từ total PEEP (PEEP cài + auto-PEEP đo được khi có), đồng thời kiểm tra Pplat với total PEEP.
- Chỉ giữ timestamp cho số đo hợp lệ; SBAR ghi vai trò thao tác và không còn ghép giờ với giá trị rỗng/sai.
- Xóa phiên không tạo lại khóa lưu trữ rỗng; thống nhất nhãn mục tiêu Pplat ≤30 cmH₂O.
- Profile COPD được xác nhận đã phê duyệt và hoàn thành phạm vi phát hành ngày 09/11/2026.
- `npm test`: 5/5 đạt; build và `git diff --check` đạt. Smoke test trình duyệt tại 390 px: COPD 91% không cảnh báo thấp, 93% cảnh báo vượt 92%; Pplat 30/PEEP 5/auto-PEEP 10 cho ΔP 15; SBAR ghi vai trò, không gắn giờ cho giá trị rỗng; không overflow và không có lỗi console.

## 09/11/2026 — Hoàn thiện tính nhất quán dữ liệu 1.5.7

- Chặn ô tùy chỉnh Hồi sức rỗng/ngoài giới hạn làm lệch giá trị hiển thị với giá trị đang tính; báo lỗi và phục hồi giá trị hợp lệ gần nhất khi rời ô.
- Bổ sung đơn vị cmH₂O cho Ppeak, Pplat và auto-PEEP trong SBAR; snapshot không còn hiển thị đơn vị sau dấu gạch dữ liệu trống.
- Tách VT đo thấp khỏi điều kiện “gọi Hồi sức ngay”; giữ hướng dẫn kiểm tra rò, tắc và cuff phù hợp mức cảnh báo hổ phách.
- Xóa phiên đồng thời xóa thông báo timer/copy còn sót; lời nhắc hiệu chỉnh mốc không nói khởi động lại đồng hồ khi Hồi sức đã đến.
- Chuẩn hóa phiên khôi phục: giới tính, chiều cao, profile, vai trò, số mốc và toàn bộ thông số Hồi sức phải còn đúng min/max/step; giá trị cũ sai được trả về mặc định an toàn của ứng dụng.
- `npm test`: 5/5 đạt; build và `git diff --check` đạt. Smoke test Chromium: giá trị expert rỗng bị chặn/phục hồi, COPD 91%/93%, ΔP theo total PEEP, đơn vị SBAR, P/F hợp lệ/sai, snapshot thiếu dữ liệu, timer qua reload; không lỗi console hoặc overflow tại 360/390/768/1024 px.

## 09/11/2026 — Điều chỉnh thực tế tuyến cơ sở chưa có khí máu 1.5.8

- Ẩn ô nhập PaO₂ khỏi giao diện sau nối theo chỉ đạo thực tế cơ sở chưa triển khai xét nghiệm khí máu động mạch; giữ nguyên cấu trúc DOM và schema để sẵn sàng kích hoạt lại khi có máy.
- Đổi nhãn “FiO₂ lúc lấy khí máu” thành “FiO₂ cài trên máy (%)” sát với thực tế vận hành máy thở Neumovent TS.
- Bổ sung tính toán tỷ lệ S/F (SpO₂ / FiO₂ dạng thập phân) thay thế cho P/F theo tiêu chuẩn quốc tế (Rice et al., Kigali modification) để tầm soát và phân tầng ARDS không xâm lấn.
- Cập nhật mẫu báo cáo SBAR: không còn chèn PaO₂ chưa ghi, bổ sung chỉ số S/F và ghi nhận FiO₂ cài trên máy.
- Tăng phiên bản PWA lên 1.5.8 (Service Worker, Web Manifest, footer, package.json).
- `npm test`: 5/5 đạt; `npm run build`: đạt.

## 09/11/2026 — Nâng cấp cơ học phổi và an toàn đường thở 1.5.9

- Bổ sung tính toán Độ giãn nở tĩnh Cstat = VT / (Pplat − Total PEEP) tự động với nhận định lâm sàng (phổi cứng/ARDS < 30 mL/cmH₂O).
- Bổ sung tính toán Thể tích phút VE = (VT × f) / 1000 L/phút để kiểm soát thông khí phế nang trong điều kiện không có PaCO₂.
- Thêm trường đo Áp lực bóng chèn Cuff (cmH₂O) với dải an toàn 20–30 cmH₂O; cảnh báo rò khí/hít sặc (<20) và thiếu máu niêm mạc (>30).
- Thêm cảnh báo hạ dần FiO₂ (Weaning FiO₂) khi SpO₂ đạt đích mà FiO₂ vẫn duy trì >60% để chống ngộ độc oxy kéo dài.
- Thêm Modal kiểm tra “Chăm sóc đường thở & phòng ngừa VAP” (áp lực cuff, độ sâu vạch răng ống NKQ, góc đầu giường 30°–45°, bẫy nước và hút đờm vô khuẩn).
- Đưa Cuff vào mẫu báo cáo SBAR và lưu phiên.
- Cập nhật phiên bản lên 1.5.9 cho app shell, Service Worker, Manifest, package.json.
- `npm test`: 5/5 đạt; `npm run build`: đạt.

## 25/11/2026 — Bộ đếm thống kê ẩn danh phục vụ báo cáo sáng kiến 1.6.0

- Tích hợp bộ đếm thống kê ẩn danh `vent-assist-stats-v1` trên `localStorage`, bảo mật dữ liệu tuyệt đối (không gửi ra ngoài, không thu thập thông tin định danh bệnh nhân).
- Tự động ghi nhận các chỉ số quản lý chất lượng & nghiên cứu sáng kiến:
  + Tổng số phiên sử dụng ứng dụng (sessions).
  + Tỷ lệ tuân thủ checklist 7 bước trước khi nối máy (checklists).
  + Số ca ghi mốc nối máy thở (intubations).
  + Số ca tạo và sao chép báo cáo SBAR (sbarCopied).
  + Số ca kích hoạt cảnh báo đỏ nguy cơ cao (redAlertsFired).
  + Số ca bác sĩ Hồi sức đến hỗ trợ trực tiếp (specArrived).
  + Số ca Hồi sức đến trong ngưỡng mục tiêu 30 phút (specInTime).
  + Số phiên chạy ở chế độ mô phỏng / tập huấn (simSessions).
  + Mốc thời gian lần đầu ghi nhận và lần dùng gần nhất.
- Bổ sung nút [Thống kê sử dụng] tại footer mở Modal `#m-stats` hiển thị trực quan bảng số liệu tổng kết.
- Tích hợp tính năng sao chép báo cáo thống kê vào bộ nhớ tạm (clipboard) định dạng văn bản phục vụ trích xuất viết thuyết minh sáng kiến cải tiến kỹ thuật.
- Bổ sung chức năng đặt lại (reset) thống kê có hộp thoại xác nhận.
- Cập nhật phiên bản lên 1.6.0 (Service Worker cache, footer, package.json, smoke test).
- `npm test`: 5/5 đạt; `npm run build`: đạt.

## 25/11/2026 — Chế độ Mô phỏng & Tập huấn lâm sàng 1.6.1

- Tích hợp Chế độ Mô phỏng / Tập huấn (Simulation Mode) phục vụ đào tạo thực hành cho bác sĩ trẻ và điều dưỡng cấp cứu trước khi thao tác trên ca bệnh thực tế.
- Bổ sung nút chuyển đổi [Mô phỏng luyện tập] ở header với cờ cảnh báo rõ ràng `⚠ CHẾ ĐỘ MÔ PHỎNG / TẬP HUẤN`.
- Dữ liệu tập huấn được cách ly hoàn toàn, đếm riêng vào `simSessions` trong bộ đếm thống kê ẩn danh, không làm sai lệch số liệu ca bệnh thật.
- Bổ sung 2 ca lâm sàng giả định mẫu (Presets) nạp nhanh:
  + Ca 1: Đợt cấp COPD nặng (nam 168 cm, Ppeak 38, Pplat 24, auto-PEEP 4, SpO₂ 89%, kiểm soát bẫy khí).
  + Ca 2: Phù phổi cấp / ARDS (nữ 156 cm, Pplat 32, SpO₂ 88%, giảm Cstat <30, cảnh báo tổn thương phổi).
- Báo cáo SBAR xuất ra trong chế độ mô phỏng tự động gắn nhãn tiêu đề cảnh báo: `[*** DỮ LIỆU MÔ PHỎNG / HUẤN LUYỆN — KHÔNG PHẢI BỆNH NHÂN THẬT ***]`.
- Nút [Thoát mô phỏng] an toàn tự động đặt lại phiên về trạng thái ban đầu để tránh nhầm lẫn giữa dữ liệu tập và người bệnh thật.
- Cập nhật phiên bản lên 1.6.1 (Service Worker, footer, package.json, smoke test).
- `npm test`: 5/5 đạt; `npm run build`: đạt.

## 25/11/2026 — Bổ sung cơ sở y học chứng cứ & nguồn tham khảo lâm sàng 1.6.2

- Tích hợp Modal `#m-evidence` "Nguồn tham khảo lâm sàng & Y học chứng cứ" với nút mở nhanh [Nguồn tham khảo] tại footer.
- Hệ thống hóa 7 nhóm tài liệu chứng cứ khoa học làm nền tảng cho thuật toán ứng dụng:
  + PBW theo công thức chuẩn Devine BJ (1974).
  + Chiến lược thông khí bảo vệ phổi ARDSNet (NEJM 2000) và đồng thuận quốc tế ATS/ESICM/SCCM (2017).
  + Mục tiêu SpO₂ theo BTS (2017) cho bệnh nhân chung và GOLD (2024)/BMJ (2010) cho bệnh nhân COPD.
  + Cơ sở thay thế P/F bằng S/F trong bối cảnh chưa có khí máu động mạch: Nghiên cứu Rice TW et al. (CHEST 2007) và tiêu chuẩn Kigali sửa đổi (Lancet Respir Med 2016).
  + Đánh giá cơ học phổi nâng cao: Áp lực đẩy Driving Pressure ΔP ≤ 14–15 cmH₂O (Amato MB et al., NEJM 2015) và Độ giãn nở tĩnh Cstat.
  + Kiểm soát an toàn đường thở và phòng ngừa VAP: Duy trì áp lực cuff 20–30 cmH₂O (Lorente L et al., Crit Care 2014) và tư thế đầu cao 30°–45° (CDC/SHEA, Bộ Y tế).
  + Tài liệu vận hành chính thức máy thở TECME Neumovent TS Operator's Manual.
- Giúp báo cáo sáng kiến cải tiến thuyết phục tuyệt đối Hội đồng Khoa học Kỹ thuật về tính chuẩn mực khoa học y khoa.
- Tăng phiên bản PWA lên 1.6.2 (Service Worker cache, footer, package.json, smoke test).
- `npm test`: 5/5 đạt; `npm run build`: đạt.

## 25/11/2026 — Trang Hướng dẫn sử dụng & Quy trình vận hành tích hợp 1.6.3

- Bổ sung nút [Hướng dẫn] nổi bật tại header mở Modal `#m-guide` ngay trong ứng dụng không cần mở tài liệu giấy.
- Trình bày trực quan quy trình 3 bước chuẩn cho kíp trực Cấp cứu:
  + Bước 1: Thiết lập ban đầu (tính PBW theo chiều cao, chọn profile, hoàn tất checklist trước nối).
  + Bước 2: Đánh giá sau nối (nhập số đo máy thở, theo dõi cảnh báo đỏ/hổ phách, xem các chỉ số tự động S/F, ΔP, Cstat, VE).
  + Bước 3: Chuyển giao SBAR (bàn giao chuẩn hóa cho Hồi sức, bấm nút sao chép, dừng đồng hồ 30 phút).
- Tóm tắt 3 nguyên tắc an toàn sống còn: Bảo vệ phổi không tăng Pmax, tra cứu nhanh sự cố với các checklist DOPE/LEMON/MOANS/HOP/AIRWAY, và trách nhiệm xóa phiên sau ca trực.
- Tăng phiên bản PWA lên 1.6.3 (Service Worker cache, header, footer, package.json, smoke test).
- `npm test`: 5/5 đạt; `npm run build`: đạt.

## 25/11/2026 — Tính năng Xuất tóm tắt toàn bộ phiên cấp cứu 1.6.4

- Bổ sung nút [Xuất tóm tắt phiên] trong Tab 3 (Chuyển giao) mở Modal `#m-summary`.
- Tạo tự động bản báo cáo tóm tắt phiên lâm sàng toàn diện với 6 phần chuẩn hóa:
  + 1. Thời gian & mốc ca trực (giờ nối máy, giờ gọi Hồi sức, thời gian chờ Hồi sức đến).
  + 2. Đặc điểm bệnh nhân & thiết lập ban đầu (giới tính, chiều cao, PBW, profile lâm sàng, vai trò thao tác, tỷ lệ checklist tuân thủ, thông số cài đặt ban đầu).
  + 3. Thông số đo thực tế & cơ học phổi (Ppeak, Pplat, PEEP, auto-PEEP, VT cài/đo, SpO₂, FiO₂ máy, áp lực Cuff, Mạch, HA).
  + 4. Chỉ số phân tích tự động đặc thù tuyến cơ sở chưa có khí máu (tỷ lệ S/F, Driving Pressure ΔP, Cstat, VE).
  + 5. Toàn bộ cảnh báo an toàn đã kích hoạt trong phiên (đỏ và hổ phách).
  + 6. Lịch sử sự kiện ca trực (Timeline chi tiết từng hành động).
- Bổ sung nút [Sao chép toàn bộ tóm tắt] một chạm đưa toàn bộ nội dung vào clipboard phục vụ làm biên bản hội chẩn, dán bệnh án điện tử hoặc trích xuất số liệu viết báo cáo ca lâm sàng trong thuyết minh sáng kiến.
- Đảm bảo an toàn thông tin: Tự động lược bỏ hoàn toàn định danh bệnh nhân.
- Tăng phiên bản PWA lên 1.6.4 (Service Worker cache, footer, package.json, smoke test).
- `npm test`: 5/5 đạt; `npm run build`: đạt.

## 25/11/2026 — Mở rộng hỗ trợ 5 dòng máy thở phổ biến tại Việt Nam 1.7.0

- Bổ sung cấu hình kỹ thuật cho 4 dòng máy thở phổ biến nhất tại các khoa Cấp cứu & Hồi sức Việt Nam, giữ nguyên chế độ kiểm soát thể tích **VC-A/C (VCV)** bảo vệ phổi:
  + 1. **TECME Neumovent TS** (Chế độ `VC-A/C`): Cài VT theo mL hoặc Lít (vd 0.380 L), phím giữ thở `[Insp Pause]` (≤7s), `[Exp Pause]`.
  + 2. **Puritan Bennett 840/980** (Medtronic) (Chế độ `(A/C) - VCV`): Phổ biến nhất tại các ICU/Cấp cứu tuyến tỉnh & Trung ương. Cài VT trực tiếp theo mL, cài Peak Flow (Vmax 40–60 L/phút) dạng sóng giảm dần (Decelerating), phím cứng `[Inspiratory Hold]` và `[Expiratory Hold]`, cảnh báo `High Ckt Press` 40 cmH₂O.
  + 3. **Dräger Evita (2 dura / V300 / V500)** (Chế độ `VC-AC` hoặc `IPPV`): Phổ biến tại các bệnh viện hạng đặc biệt và tuyến tỉnh. Quy ước cài VT theo Lít (trên Evita 2) hoặc mL, cài trực tiếp Ti (s), phím đo Pplat `[Insp. Hold]`, menu `Special Procedure -> PEEPi`.
  + 4. **Mindray SV300 / SV600** (Chế độ `V-A/C`): Dòng máy thở turbine độc lập phổ biến nhất ở bệnh viện tuyến huyện, bệnh viện dã chiến và phòng cấp cứu do không cần hệ thống khí nén trung tâm. Thao tác cảm ứng, menu `Special Functions` đo Pplat và auto-PEEP.
  + 5. **Hamilton-C1 / C3 / T1** (Chế độ `(S)CMV`): Dòng máy thở cơ động turbine của Thụy Sĩ phổ biến tại các đội cấp cứu 115 và ICU cơ động. Cài Vt (mL), Rate, P-ramp (50 ms), menu `Tools -> Insp Hold / Exp Hold`.
- Thêm tệp mô-đun cấu hình [devices.js](devices.js) độc lập, chuẩn hóa thông số theo tài liệu hướng dẫn sử dụng (Operator's Manual) của từng hãng sản xuất.
- Bổ sung bộ chọn [Dòng máy thở tại giường] trong Tab 1 (Thiết lập ban đầu). Khi đổi dòng máy:
  + Header subtitle tự động cập nhật tên máy và tên chế độ tương ứng (vd: `PB 840 · (A/C)-VCV · Người lớn`, `Mindray SV300 · V-A/C · Người lớn`).
  + Hộp hiển thị kết quả VT tại Tab 1 hiển thị gợi ý quy đổi cụ thể cho máy đó (Lít trên TS/Evita 2, mL và Peak Flow trên PB 840, V-A/C trên Mindray).
  + Thẻ hướng dẫn thiết bị ở Tab 3 cập nhật động phím đo Pplat, auto-PEEP và nguồn khí của đúng máy đang dùng.
  + Báo cáo SBAR và Tóm tắt toàn bộ phiên tự động ghi nhận chính xác tên máy thở phục vụ bàn giao và lưu hồ sơ.
- Thêm Modal `#m-device-compare` chứa **Bảng đối chiếu nhanh 5 dòng máy thở** giúp nhân viên y tế và bác sĩ trẻ tra cứu tức thì khi luân chuyển giữa các phòng cấp cứu.
- Nâng cấp `scripts/build.mjs` sao chép `devices.js` vào thư mục `dist/`.
- Tăng phiên bản PWA lên 1.7.0 (Service Worker cache, footer, package.json, smoke test).
- `npm test`: 5/5 đạt; `npm run build`: đạt.

## 25/11/2026 — Chuẩn hóa thang điểm tiên lượng tử vong SOFA & APACHE II 1.8.0

- Lược bỏ hoàn toàn các nhận định tiên lượng cảm tính sau khi lắp máy tại Tab 2 (các nhãn "gợi ý ARDS nặng/vừa/nhẹ", "phổi cứng" hay nhận định thông khí); giữ nguyên dữ liệu đo đạc cơ học và trao đổi khí thuần túy khách quan (S/F, ΔP, Cstat, VE).
- Xây dựng mô-đun [prognosis.js](prognosis.js) tích hợp 3 thang điểm tiên lượng hồi sức cấp cứu chuẩn quốc tế:
  + 1. **Thang điểm SOFA (Sequential Organ Failure Assessment):** Đánh giá suy 6 cơ quan (Hô hấp, Đông máu, Gan, Tim mạch, Thần kinh GCS, Thận) từ 0 đến 24 điểm; quy đổi tỷ lệ tử vong ước tính khách quan theo y văn quốc tế (<3.3% đến >90%).
  + 2. **Cập nhật SOFA-2 / Giường bệnh cấp cứu:** Tự động điền trước điểm suy Hô hấp dựa trên tỷ lệ S/F (thay thế PaO₂/FiO₂ khi chưa có khí máu) và gợi ý điểm Tim mạch từ số đo huyết áp tâm thu `in-sbp`.
  + 3. **Thang điểm APACHE II:** Đánh giá độ nặng toàn diện dựa trên Điểm sinh lý cấp tính (APS), Nhóm tuổi và Bệnh lý mạn tính nặng (tổng 0–71 điểm); quy đổi tỷ lệ tử vong nội viện (~4% đến >85%).
- Bổ sung Modal `#m-prognosis` "Tiên lượng mức độ nặng & Tỷ lệ tử vong" với giao diện nhập liệu trực quan, tính toán tự động tức thì.
- Tích hợp **Mẫu văn bản tư vấn giải thích cho gia đình bệnh nhân chuẩn y đức**:
  + Tự động tạo văn bản giải thích mức độ nặng, tỷ lệ tử vong thống kê và hướng xử trí tiếp theo dựa trên điểm số thực tế của ca bệnh.
  + Nút [Sao chép nội dung tư vấn] hỗ trợ bác sĩ trực cấp cứu giải thích mạch lạc, thấu đáo cho thân nhân hoặc dán vào biên bản hội chẩn / cam kết.
- Tích hợp điểm số tiên lượng vào mẫu báo cáo SBAR và Bản tóm tắt phiên toàn diện.
- Tăng phiên bản PWA lên 1.8.0 (Service Worker cache, footer, package.json, smoke test).
- `npm test`: 8/8 đạt; `npm run build`: đạt.

## 03/12/2026 — Nâng cấp bộ công cụ Cấp cứu lâm sàng & Sửa lỗi toàn diện 1.9.0

- Xây dựng mô-đun cấp cứu [emergency.js](emergency.js) chạy offline độc lập, cung cấp các hàm tính toán lâm sàng chuẩn:
  + **Huyết động cấp cứu:** Bổ sung trường nhập Huyết áp tâm trương `in-dbp`, tự động tính **MAP** (`(SBP + 2×DBP)/3`) và **Shock Index** (`HR / SBP`). Bổ sung cảnh báo đỏ khi `SBP < 90` hoặc `MAP < 65 mmHg`, cảnh báo hổ phách khi `Shock Index ≥ 1.0` hoặc `DBP ≥ SBP`.
  + **Đặt nội khí quản chuỗi nhanh (RSI & Cỡ ống) (`#m-rsi`):** Gợi ý cỡ ống NKQ & độ sâu cố định theo giới tính/chiều cao; tính liều thuốc khởi mê & giãn cơ theo cân nặng thực tế (tự động dùng PBW cho Rocuronium khi béo phì); gắn cờ **TRÁNH PROPOFOL** và ưu tiên Ketamine/Etomidate khi đang tụt HA/sốc; tóm tắt quy trình 7P của RSI.
  + **Bơm tiêm điện Vận mạch & An thần (`#m-drugs`):** Tính tốc độ truyền (`mL/giờ`) cho Noradrenaline, Adrenaline, Dobutamine với nút chọn nhanh liều pha & bậc liều `mcg/kg/phút` + bảng tra nhanh; hướng dẫn pha & tốc độ an thần/giảm đau theo PADIS (Analgesia-First: Fentanyl, Midazolam, Propofol 1%) và mục tiêu RASS.
  + **Xử trí nhanh Báo động máy thở & Chống máy (`#m-troubleshoot`):** Hướng dẫn hành động 4 tình huống (Tụt SpO₂ đột ngột, High Ppeak phân biệt theo `Ppeak − Pplat`, Chống máy/Asynchrony, Low VT/Rò khí).
- Nâng cấp quy trình liên lạc & leo thang (Tab 3): Bổ sung các nút trạng thái `Đã kết nối Hồi sức`, `Chưa liên lạc được`, `Báo trưởng trực / lãnh đạo`, đồng bộ vào Timeline và SBAR; tự động ghi nhận sự kiện khi đồng hồ 30 phút hết hạn.
- Bổ sung bộ chọn phân biệt **SOFA (1996)** vs **SOFA-2 (2025)** trong `#m-prognosis` và ưu tiên dùng `MAP < 70 mmHg` để gợi ý điểm Tim mạch.
- Sửa các lỗi kỹ thuật từ rà soát v1.8.0: thêm biến CSS `--panel-sub`, khôi phục đếm `redAlertsFired`, cách ly `incrementStat` trong chế độ mô phỏng, đặt lại đầy đủ `state` khi xóa phiên, sửa vị trí gọi `renderPrognosisSummary()`, đồng bộ tên máy thở trong `buildFullSummary()`, và chuẩn hóa kích thước nút cảm ứng ≥ 44px.
- Tăng phiên bản PWA lên 1.9.0 (`sw.js`, `scripts/build.mjs`, `package.json`, `index.html`, `smoke.test.mjs`).
- `npm test`: 9/9 đạt; `npm run build`: đạt.

## 03/12/2026 — Chuyên sâu Máy thở & Cấp cứu Thở máy 1.10.0

- Xây dựng mô-đun chuyên sâu máy thở [vent-tools.js](vent-tools.js) chạy offline độc lập, cung cấp các tính toán thực chiến tại giường:
  + **Độ chênh áp sức cản đường thở (`Ppeak − Pplat` & `Raw` ước tính):** Thêm trường nhập **Tần số thở thực tế `in-rr-act`** (cảnh báo đỏ nếu `< 8` l/p, cảnh báo hổ phách nếu `> 30` l/p), dùng tần số thực tế tính `VE` chính xác hơn và hiển thị `Ppeak − Pplat` (ngưỡng tăng sức cản `≥ 8 cmH₂O`).
  + **Bảng PEEP / FiO₂ chuẩn ARDSNet (`#m-peep-table`):** Tự động đối chiếu và tô sáng bậc FiO₂ hiện tại từ máy, kèm cảnh báo an toàn tự động nếu bệnh nhân đang tụt huyết áp, có Auto-PEEP > 0 hoặc đang chọn profile COPD.
  + **Đọc nhanh Sóng máy thở & Nhận diện Bẫy khí (`#m-waveforms`):** 4 đồ họa SVG nội tuyến trực quan (Đo `Pplat` qua Insp Pause, Phân biệt tăng sức cản vs giảm độ giãn nở, Nhận diện Auto-PEEP trên sóng Dòng không về 0, và Kích hoạt kép Double Triggering).
  + **Tính bình Oxy di động & An toàn vận chuyển (`#m-transport`):** Tính thể tích O₂ khả dụng và thời lượng an toàn (quy tắc 50% bình theo đơn vị `bar`), hỗ trợ tự ước tính lưu lượng O₂ từ `VE` & `FiO₂` hiện tại, kèm Checklist 6 bước trước khi vận chuyển đi chụp CT / chuyển ICU.
- Sắp xếp lại lưới cấp cứu Tab 2 thành **10 nút cân đối (2×5)** ưu tiên các công cụ máy thở lên đầu.
- Tăng phiên bản PWA lên 1.10.0 (`sw.js`, `scripts/build.mjs`, `package.json`, `index.html`, `smoke.test.mjs`).
- `npm test`: 10/10 đạt; `npm run build`: đạt.

## 04/12/2026 — Sửa nhãn SVG sóng thở & đồng bộ Cache 1.10.1

- Điều chỉnh tọa độ và cỡ chữ các nhãn chú thích trong SVG 2, SVG 3, SVG 4 của Modal `#m-waveforms` để không bị đè chữ hay cắt mép phải ở cả Mobile (`390×844`) và Desktop (`1280×800`).
- Tăng phiên bản PWA lên `1.10.1` (`sw.js`, `package.json`, `index.html`, `smoke.test.mjs`) để làm mới Service Worker Cache-First.
- `npm test`: 10/10 đạt; `npm run build`: đạt.

## 04/12/2026 — Hệ thống Đồ họa & Minh họa Lâm sàng Trực quan SVG 1.11.0

- Tạo mô-đun đồ họa vector y khoa [diagrams.js](diagrams.js) (100% offline, không dùng thư viện ngoài, tương thích ARIA) gồm 8 sơ đồ & biểu đồ chuyên môn:
  1. **Biểu đồ thanh áp lực phổi động (`#vent-pressure-bar` trong Tab 2):** Hiển thị trực quan 3 thành phần áp lực (Total PEEP, Driving Pressure ΔP, Sức cản `Ppeak − Pplat`) trên thang 0–50 cmH₂O cùng vạch giới hạn đỏ `Pplat ≤ 30` và vàng `Pmax 40`.
  2. **Giải phẫu đường thở, Cuff 20–30 cmH₂O & Phòng ngừa VAP (`#fig-airway` trong `#m-airway`):** Minh họa góc nâng đầu giường 30°–45°, bẫy nước đặt ở điểm võng thấp nhất, bóng chèn Cuff (20–30 cmH₂O), vạch răng cố định ống (Nam 21–23 cm / Nữ 19–21 cm) và khoảng cách an toàn cách Carina 3–5 cm.
  3. **Lưới đồ họa 2×2 cấp cứu DOPE (`#fig-dope` trong `#m-dope`):** Minh họa trực quan 4 nguyên nhân (ống tụt/lệch vào PQ gốc phải, tắc đờm/gập ống, tràn khí màng phổi ép xẹp phổi, và lỗi thiết bị → ngắt máy bóp bóng Ambu + O₂).
  4. **Đánh giá đường thở khó LEMON (`#fig-lemon` trong `#m-lemon`):** Quy tắc 3-3-2 và 4 hình minh họa phân độ Mallampati I–IV.
  5. **Lưu đồ cây quyết định Báo động Áp lực cao (`#fig-alarm-flow` trong `#m-troubleshoot`):** Nhánh xử trí `Ppeak ≥ 40` qua `Insp Pause` để phân biệt tăng sức cản đường thở với giảm độ giãn nở phổi.
  6. **Đo Auto-PEEP qua thao tác giữ thở ra Exp Pause (`#fig-exp-pause` trong `#m-waveforms`):** Thẻ minh họa thứ 5 bên cạnh 4 sóng thở cơ bản (đồng thời tinh chỉnh nhãn ngưỡng 30 cmH₂O ở Hình 2).
  7. **Minh họa cách đo chiều cao nằm ngửa (`#fig-pbw-measure` trong Tab 1):** Khối `<details>` thu gọn giúp điều dưỡng/bác sĩ đo thẳng từ đỉnh đầu đến gót chân song song mặt giường.
  8. **Sơ đồ quy trình 3 bước trong 30 phút vàng (`#fig-workflow` trong `#m-guide`):** Tổng quan trực quan từ Thiết lập → Sau nối → Chuyển giao ICU.
- Tăng phiên bản PWA lên `1.11.0` (`sw.js`, `scripts/build.mjs`, `package.json`, `index.html`, `smoke.test.mjs`).
- `npm test`: 11/11 đạt; `npm run build`: đạt.

## 04/12/2026 — Tinh chỉnh nhãn đồ họa sóng thở 1.11.1

- Căn giữa nhãn `Ngưỡng Pplat 30 cmH₂O` trên nền tối giữa 2 đường sóng ở Hình 2 (`#m-waveforms`) và dịch nhãn `Auto-PEEP = 6` sang `x=310` ở Hình 5 (`expPauseSvg` trong `diagrams.js`) để không cắt qua nét vẽ.
- Tăng phiên bản PWA lên `1.11.1` (`sw.js`, `package.json`, `index.html`, `smoke.test.mjs`).
- `npm test`: 11/11 đạt; `npm run build`: đạt.
