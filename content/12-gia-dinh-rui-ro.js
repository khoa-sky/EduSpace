window.EDU_SPACE.register({
  id: "12-gia-dinh-rui-ro",
  title: "Giả định, phụ thuộc & rủi ro",
  group: "chien-luoc",
  order: 12,
  html: `<h2>13. GIẢ ĐỊNH, PHỤ THUỘC &amp; RÀNG BUỘC HỆ THỐNG</h2>

<h3>13.1. Giả định (Assumptions)</h3>
<div class="table-wrap"><table><thead><tr><th>Mã</th><th>Nội dung giả định</th></tr></thead><tbody>
<tr><td><code>A-01</code></td><td>Các tài liệu học tập dùng trong phạm vi chuẩn chủ yếu là tệp văn bản điện tử (<code>PDF</code> kết xuất từ Word/LaTeX, <code>DOCX</code>, <code>PPTX</code>). Đối với PDF dạng ảnh chụp/scan thuần túy, hệ thống vẫn hỗ trợ lưu trữ và xem trực tiếp trên trình duyệt, còn tính năng OCR nhận dạng chữ tiếng Việt từ ảnh scan được xếp vào nhóm mở rộng (<code>Could</code>).</td></tr>
<tr><td><code>A-02</code></td><td>Người dùng (sinh viên và giám khảo) truy cập hệ thống bằng trình duyệt Web hiện đại (Chrome, Edge, Firefox, Safari) trên máy tính hoặc máy tính bảng có kết nối Internet.</td></tr>
<tr><td><code>A-03</code></td><td>Trong giai đoạn dự thi và khảo sát (~30–50 sinh viên), quy mô dữ liệu nằm ở mức vừa phải (vài chục không gian nhóm, vài trăm tài liệu), hoàn toàn phù hợp để triển khai trên 01 máy chủ VPS hoặc máy trạm cấu hình tiêu chuẩn.</td></tr>
<tr><td><code>A-04</code></td><td>Nhóm dự án vận hành với đội hình nòng cốt <strong>04 thành viên</strong> trong suốt giai đoạn từ 12/2026 đến 05/2027.</td></tr>
</tbody></table></div>

<h3>13.2. Phụ thuộc kỹ thuật (Dependencies)</h3>
<ul>
  <li>Dịch vụ LLM API và Embedding API (khuyến nghị Google Gemini API) cùng kết nối mạng từ Backend tới API nhà cung cấp.</li>
  <li>Công cụ <code>LibreOffice Headless</code> cài đặt trong Docker container của Backend để phục vụ chuyển đổi tự động <code>DOCX/PPTX</code> sang <code>PDF</code>.</li>
  <li>Sự tham gia khảo sát và thử nghiệm thực tế của ~30 sinh viên Khoa Công nghệ và Kỹ thuật — Trường Đại học Đồng Tháp.</li>
</ul>

<h3>13.3. Ràng buộc (Constraints)</h3>
<ul>
  <li><strong>Thời gian cứng:</strong> Phải hoàn tất đăng ký trước <strong>29/03/2027</strong>, chấm sơ bộ <strong>05–09/04/2027</strong> và nộp sản phẩm hoàn chỉnh trước <strong>17:00 ngày 26/04/2027</strong>.</li>
  <li><strong>Nguồn lực:</strong> <strong>04 sinh viên</strong> vừa phát triển dự án vừa theo học chương trình chính quy (trong giới hạn tối đa 05 thành viên của Hội thi).</li>
  <li><strong>Chi phí:</strong> Ngân sách sinh viên hạn chế, ưu tiên sử dụng các công nghệ mã nguồn mở (React, FastAPI, PostgreSQL/SQLite, ChromaDB) và gói API LLM miễn phí / chi phí thấp.</li>
</ul>

<h2>14. QUẢN TRỊ RỦI RO &amp; BIỆN PHÁP GIẢM THIỂU</h2>
<div class="table-wrap"><table><thead><tr><th>Mã</th><th>Rủi ro nhận diện</th><th>Mức độ</th><th>Biện pháp phòng ngừa &amp; Giảm thiểu (Chuẩn hóa BA)</th></tr></thead><tbody>
<tr><td><strong>R-01</strong></td><td><strong>AI trả lời sai hoặc bịa số trang trích dẫn</strong> khi Giám khảo hỏi thử trực tiếp</td><td><strong>Rất cao</strong></td><td>Áp dụng cơ chế <strong>Deterministic Chunk-ID Citation</strong> (Mục 8.3.2) để LLM chỉ chọn mã đoạn <code>C1..Ck</code>, Backend tự ánh xạ số trang thật; thiết lập System Prompt nghiêm ngặt buộc từ chối khi không có ngữ cảnh.</td></tr>
<tr><td><strong>R-02</strong></td><td><strong>Không xem trực tiếp được file DOCX/Slide</strong> hoặc số trang bị lệch</td><td><strong>Cao</strong></td><td>Áp dụng <strong>Unified PDF Pipeline</strong> (Mục 8.3.1): tự động convert DOCX/PPTX sang PDF ngay khi upload để đồng nhất 100% trình xem trên trình duyệt và bộ đánh số trang RAG.</td></tr>
<tr><td><strong>R-03</strong></td><td><strong>Đứt mạng hội trường hoặc hết hạn mức (Quota) LLM API</strong> đúng lúc đang bảo vệ Chung kết</td><td><strong>Rất cao</strong></td><td>1. Cấu hình sẵn 02 API Key dự phòng từ các tài khoản khác nhau.<br>2. Tích hợp lớp <strong>Response Cache</strong> cho bộ câu hỏi demo mẫu.<br>3. Chuẩn bị sẵn bản chạy Local trên laptop nhóm trưởng kết hợp video quay màn hình dự phòng.</td></tr>
<tr><td><strong>R-04</strong></td><td><strong>Kết nối WebSocket bị ngắt quãng</strong> do mạng Wi-Fi trường học không ổn định</td><td><strong>Cao</strong></td><td>Cài đặt cơ chế Heartbeat + Auto-reconnect ở Frontend; dùng <code>client_msg_id</code> để chống nhân đôi tin nhắn; khi vừa kết nối lại tự động gọi REST API đồng bộ các tin nhắn mới nhất.</td></tr>
<tr><td><strong>R-05</strong></td><td><strong>Rò rỉ tài liệu giữa các nhóm</strong> khi truy vấn Vector DB</td><td><strong>Cao</strong></td><td>Bắt buộc truyền bộ lọc <code>where={"workspace_id": ws_id}</code> trong hàm wrapper duy nhất gọi ChromaDB; viết Unit Test kiểm thử cách ly dữ liệu chéo nhóm.</td></tr>
<tr><td><strong>R-06</strong></td><td><strong>Áp lực khối lượng công việc lên đội hình 04 thành viên</strong> vào mùa thi học kỳ</td><td><strong>Cao</strong></td><td>Nhóm trưởng (TV1) gánh toàn bộ tầng AI RAG Service bằng Python để chia lửa cho Backend Dev (TV4); chốt cứng phạm vi <code>Must-have</code> trước ngày đăng ký 29/03/2027; tận dụng FastAPI và thư viện UI có sẵn để tăng tốc độ code.</td></tr>
<tr><td><strong>R-07</strong></td><td><strong>AI bóc tách To-Do từ đề cương bị thừa hoặc thiếu ý</strong></td><td><strong>Trung bình</strong></td><td>Thiết kế hộp thoại duyệt gợi ý (<code>S8</code> — <code>BR-07</code>) cho phép người dùng chỉnh sửa, thêm/bớt trước khi bấm xác nhận lưu chính thức.</td></tr>
</tbody></table></div>`
});
