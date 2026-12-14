window.EDU_SPACE.register({
  id: "13-kiem-thu",
  title: "Kiểm thử & đánh giá",
  group: "thuc-thi",
  order: 13,
  html: `<h2>15. KẾ HOẠCH KIỂM THỬ, KHẢO SÁT THỰC TẾ &amp; TIÊU CHÍ NGHIỆM THU</h2>

<h3>15.1. Kế hoạch khảo sát nhu cầu &amp; Thử nghiệm người dùng thực tế <code>[Nguồn: DOCX Q2]</code></h3>
<p><strong>1. Giai đoạn 1 — Khảo sát xác thực nhu cầu bằng số liệu (Tháng 12/2026):</strong></p>
<ul>
  <li><strong>Công cụ:</strong> Tạo biểu mẫu <strong>Google Form</strong> khảo sát thực tế.</li>
  <li><strong>Quy mô mẫu:</strong> Tối thiểu <strong>30 sinh viên</strong> đang học tập và làm bài tập nhóm / đồ án.</li>
  <li><strong>Nội dung thu thập:</strong> Tần suất gặp lỗi trôi tin nhắn, thất lạc file / lỗi <em>"File không còn tồn tại"</em> trên Zalo, thời gian hao phí khi phải đọc lại tài liệu dài, số lượng công cụ rời rạc đang phải dùng cùng lúc và mức độ mong muốn sử dụng một nền tảng hợp nhất có <code>@AI</code> như EduSpace.</li>
  <li><strong>Đầu ra:</strong> Biểu đồ thống kê thực tế đưa trực tiếp vào Báo cáo thuyết minh và Slide bảo vệ để chứng minh tính cấp thiết bằng con số.</li>
</ul>
<p><strong>2. Giai đoạn 2 — Triển khai thử nghiệm sản phẩm Demo (Tháng 03 – 04/2027):</strong></p>
<ul>
  <li><strong>Đối tượng thử nghiệm mục tiêu:</strong> Các nhóm sinh viên cùng khóa hoặc khóa dưới thuộc <strong>Khoa Công nghệ và Kỹ thuật — Trường Đại học Đồng Tháp</strong>, đặc biệt là các nhóm đang thực hiện <strong>đồ án học phần hoặc bài tập lớn</strong>.</li>
  <li><strong>Phương thức triển khai:</strong> Gửi đường dẫn (Link Web App EduSpace) để các nhóm sinh viên trực tiếp tạo không gian nhóm, tải đề cương/giáo trình lên thảo luận và quản lý tiến độ.</li>
  <li><strong>Dữ liệu vận hành cần đo lường &amp; ghi nhận:</strong>
    <ol>
      <li>Tốc độ phản hồi và độ chính xác trích dẫn của trợ lý AI RAG.</li>
      <li>Tính ổn định của kết nối tin nhắn thời gian thực qua WebSocket.</li>
      <li>Mức độ hài lòng với trải nghiệm quản lý và bóc tách tự động To-Do List.</li>
    </ol>
  </li>
</ul>

<h3>15.2. Ma trận các hạng mục Kiểm thử Kỹ thuật (Testing Matrix)</h3>
<div class="table-wrap"><table><thead><tr><th>Loại kiểm thử</th><th>Phạm vi &amp; Kịch bản kiểm thử chính</th><th>Người phụ trách</th><th>Công cụ / Phương pháp</th></tr></thead><tbody>
<tr><td><strong>Unit Test</strong></td><td>Kiểm thử hàm trích xuất văn bản theo trang, hàm chia đoạn (chunking), hàm ánh xạ <code>Chunk_ID</code> sang số trang, hàm kiểm tra phân quyền <code>Leader</code>/<code>Member</code>.</td><td>TV1 (AI) &amp; TV4 (BE)</td><td><code>pytest</code></td></tr>
<tr><td><strong>Integration Test</strong></td><td>Kiểm thử luồng khép kín: Upload file <code>DOCX/PPTX/PDF</code> → Convert PDF → Lưu ChromaDB → Gọi API hỏi AI → Nhận đúng trích dẫn; Kiểm thử cách ly dữ liệu giữa 2 nhóm <code>Workspace A</code> và <code>Workspace B</code>.</td><td>TV4 (BE) &amp; TV1 (AI)</td><td><code>pytest</code> + <code>FastAPI TestClient</code></td></tr>
<tr><td><strong>Realtime WebSocket Test</strong></td><td>Mở đồng thời 5–10 kết nối WebSocket trong cùng 1 nhóm; kiểm thử gửi tin nhắn, gọi <code>@AI</code>, cập nhật To-Do và giả lập ngắt mạng 10 giây rồi kết nối lại.</td><td>TV3 (FE2) &amp; TV4 (BE)</td><td>Script WebSocket + Trình duyệt đa tab</td></tr>
<tr><td><strong>AI Quality Evaluation</strong></td><td>Chạy bộ <strong>30 câu hỏi kiểm thử chuẩn (Golden QA Dataset)</strong> để chấm điểm độ chính xác nội dung, độ chính xác tên tệp + số trang trích dẫn và khả năng từ chối câu hỏi ngoài phạm vi.</td><td>TV1 (Leader / AI)</td><td>Bộ 30 câu hỏi chuẩn + Bảng chấm</td></tr>
<tr><td><strong>End-to-End (E2E) &amp; UAT</strong></td><td>Chạy trọn vẹn kịch bản Demo 4 bước từ lúc bấm <em>1-Click Demo Login</em> đến lúc hoàn thành đồ án trên các trình duyệt Chrome, Edge, Firefox.</td><td>Cả 04 thành viên</td><td>Kiểm thử thực tế cùng nhóm SV Khoa CN&amp;KT</td></tr>
</tbody></table></div>

<h3>15.3. Thiết kế Bộ 30 Câu hỏi Kiểm thử AI Chuẩn (Golden QA Dataset)</h3>
<p>Để có số liệu thuyết phục Hội đồng giám khảo, nhóm xây dựng bộ kiểm thử gồm <strong>03 tài liệu môn học mẫu</strong> (01 Đề cương <code>.docx</code>, 01 Giáo trình <code>.pdf</code>, 01 Slide bài giảng <code>.pptx</code>) và <strong>30 câu hỏi phân bổ theo 5 nhóm</strong>:</p>
<ul>
  <li><strong>08 câu hỏi tra cứu khái niệm &amp; định nghĩa</strong> (kiểm tra khả năng giải thích thuật ngữ + trích dẫn đúng trang).</li>
  <li><strong>06 câu hỏi tóm tắt chương / bài giảng</strong> (kiểm tra khả năng tổng hợp đa trang).</li>
  <li><strong>06 câu hỏi tra cứu quy định, mốc thời gian, yêu cầu trong đề cương</strong> (kiểm tra độ chính xác số liệu).</li>
  <li><strong>05 yêu cầu bóc tách danh sách công việc To-Do</strong> từ đề cương và từ đoạn hội thoại chat mẫu.</li>
  <li><strong>05 câu hỏi bẫy nằm ngoài nội dung tài liệu nhóm</strong> (kiểm tra khả năng từ chối không bịa đặt — <code>BR-05</code>).</li>
</ul>

<h3>15.4. Tiêu chí Nghiệm thu Phát hành Sản phẩm Dự thi (Release Acceptance Criteria)</h3>
<ol>
  <li><strong>100% yêu cầu chức năng mức <code>Must</code></strong> ở cả 6 phân hệ (<code>AUTH</code>, <code>WS</code>, <code>DOC</code>, <code>RAG</code>, <code>CHAT</code>, <code>TODO</code>) hoạt động trơn tru, không còn lỗi nghiêm trọng (Critical/Blocker).</li>
  <li><strong>Trình xem trực tiếp trên trình duyệt</strong> mở được cả 3 định dạng <code>PDF</code>, <code>DOCX</code>, <code>PPTX</code> và nhảy đúng tới trang được chọn.</li>
  <li><strong>Kết quả chấm Bộ 30 câu hỏi kiểm thử AI:</strong>
    <ul>
      <li><strong>100%</strong> câu trả lời có sử dụng tài liệu đều hiển thị thẻ trích dẫn bấm được.</li>
      <li><strong>≥ 95%</strong> thẻ trích dẫn trỏ đúng tên tệp và đúng số trang chứa thông tin.</li>
      <li><strong>≥ 95%</strong> câu hỏi ngoài phạm vi được AI từ chối đúng quy tắc.</li>
      <li><strong>0</strong> trường hợp rò rỉ dữ liệu giữa các không gian nhóm khác nhau.</li>
    </ul>
  </li>
  <li><strong>Kịch bản Demo 4 bước</strong> chạy liên tục, ổn định tối thiểu <strong>05 lần liên tiếp</strong> không phát sinh lỗi giao diện hay đứt kết nối WebSocket.</li>
  <li><strong>Hoàn thiện đầy đủ 05 hạng mục Hồ sơ nộp bài Bảng B</strong> được quy định tại <strong>Mục 18</strong>.</li>
</ol>`
});
