window.EDU_SPACE.register({
  id: "01-tong-quan",
  title: "Thông tin & Tổng quan",
  group: "tong-quan",
  order: 1,
  html: `<h2>0. THÔNG TIN TÀI LIỆU</h2>
<div class="table-wrap"><table><thead><tr><th>Mục</th><th>Nội dung</th></tr></thead><tbody>
<tr><td>Tên tài liệu</td><td>Đặc tả sản phẩm &amp; Hệ thống EduSpace (Product &amp; System Specification)</td></tr>
<tr><td>Phiên bản</td><td><strong>2.1</strong> (Chuẩn hóa mô hình <strong>04 thành viên</strong>, bổ sung bộ sơ đồ Use Case, Sequence &amp; ERD)</td></tr>
<tr><td>Ngày cập nhật</td><td>30/11/2026</td></tr>
<tr><td>Trạng thái</td><td>Baseline — Sẵn sàng cho nhóm 04 thành viên theo dõi, thiết kế và lập trình (Ready-to-Code)</td></tr>
<tr><td>Người soạn</td><td>Senior Business Analyst (BA) &amp; System Architect</td></tr>
<tr><td>Đối tượng đọc</td><td>Nhóm phát triển (<strong>04 thành viên</strong>), Giảng viên hướng dẫn, Hội đồng giám khảo hội thi</td></tr>
<tr><td>Nguồn dữ liệu gốc</td><td>1. <code>Đề xuất đề tài dự thi Hội thi Sáng tạo Phần mềm - EduSpace.pdf</code> (2 trang)<br>2. <code>EduSpace.docx</code> (Thông tin Hội thi + 04 nhóm Q&amp;A chiến lược)<br>3. Cập nhật điều chỉnh cơ cấu nhân sự thực tế của nhóm: <strong>04 thành viên</strong></td></tr>
<tr><td>Phạm vi tài liệu</td><td>Toàn bộ vòng đời sản phẩm dự thi Bảng B: Nghiệp vụ, Chức năng, Hệ thống sơ đồ Use Case &amp; Sequence, Phi chức năng, Kiến trúc kỹ thuật (Unified PDF &amp; Chunk-ID RAG), Mô hình dữ liệu, Giao diện &amp; API/WebSocket, Cạnh tranh, Rủi ro, Kiểm thử, Lộ trình &amp; Phân công 04 nhân sự</td></tr>
</tbody></table></div>

<h3>0.1. Lịch sử phiên bản</h3>
<div class="table-wrap"><table><thead><tr><th>Phiên bản</th><th>Ngày</th><th>Người sửa</th><th>Nội dung thay đổi</th></tr></thead><tbody>
<tr><td>0.1</td><td>29/11/2026</td><td>BA</td><td>Trích xuất và chuẩn hóa nội dung từ 02 tài liệu nguồn (PDF + DOCX)</td></tr>
<tr><td>1.0</td><td>29/11/2026</td><td>BA</td><td>Bản nháp đặc tả 20 mục, bổ sung yêu cầu chức năng, phi chức năng, mô hình dữ liệu, kế hoạch</td></tr>
<tr><td>2.0</td><td>30/11/2026</td><td>Senior BA</td><td>Tái cấu trúc kỹ thuật: bổ sung Unified PDF Pipeline, Deterministic Chunk-ID Citation, 3-Pane Adaptive Layout, 1-Click Quick Demo Login và chốt 18 ADR</td></tr>
<tr><td><strong>2.1</strong></td><td>30/11/2026</td><td>Senior BA</td><td><strong>Chuẩn hóa mô hình nhóm 04 thành viên &amp; Mở rộng hệ thống sơ đồ Use Case:</strong><br>- Điều chỉnh cơ cấu nhân sự, ma trận RACI, khối lượng công việc và kế hoạch Sprint cho đội hình <strong>04 thành viên</strong>.<br>- Bổ sung bộ <strong>05 Sơ đồ Use Case trực quan</strong> (Tổng thể + 4 cụm phân hệ) và <strong>04 Sơ đồ Sequence Diagram</strong> chuẩn Mermaid.<br>- Đồng bộ 100% giữa file Markdown và Cổng tài liệu Web.</td></tr>
</tbody></table></div>

<h3>0.2. Quy ước ký hiệu</h3>
<div class="table-wrap"><table><thead><tr><th>Ký hiệu</th><th>Ý nghĩa</th></tr></thead><tbody>
<tr><td><code>FR-xxx-nn</code></td><td>Yêu cầu chức năng (Functional Requirement) theo từng phân hệ</td></tr>
<tr><td><code>NFR-xxx-nn</code></td><td>Yêu cầu phi chức năng (Non-Functional Requirement)</td></tr>
<tr><td><code>BR-nn</code></td><td>Quy tắc nghiệp vụ (Business Rule)</td></tr>
<tr><td><code>UC-nn</code></td><td>Ca sử dụng (Use Case)</td></tr>
<tr><td><code>[Nguồn: ...]</code></td><td>Nội dung gốc trích xuất trực tiếp từ tài liệu đề xuất của nhóm (PDF / DOCX)</td></tr>
<tr><td><code>(Chuẩn hóa BA)</code></td><td>Nội dung chuyên môn được BA thiết kế chi tiết hóa để đội Dev 04 người có thể code ngay</td></tr>
<tr><td><strong>Must / Should / Could / Won't</strong></td><td>Mức độ ưu tiên triển khai theo phương pháp MoSCoW</td></tr>
</tbody></table></div>

<h3>0.3. Nguyên tắc biên soạn của BA</h3>
<ul>
  <li><strong>Trung thực tuyệt đối với nguồn dữ liệu:</strong> Mọi định hướng trong 02 tài liệu gốc (<code>PDF</code> và <code>DOCX</code>) đều được bảo toàn 100%. Về nhân sự, bản đề xuất gốc dự kiến 05 người nhưng thực tế triển khai của nhóm đã chốt ở mức <strong>04 thành viên</strong> (hoàn toàn hợp lệ với thể lệ <code>DOCX §02: Cá nhân hoặc Nhóm tối đa 05 thành viên</code>).</li>
  <li><strong>Tối ưu hóa tải công việc cho đội hình 04 sinh viên:</strong> Các giải pháp kỹ thuật (Unified PDF Pipeline, Chunk-ID Citation, FastAPI tích hợp sẵn REST + WebSocket + Background Tasks) được thiết kế tinh gọn để <strong>04 thành viên</strong> hoàn toàn làm chủ được mã nguồn và kịp hoàn thiện sản phẩm trước hạn nộp <strong>26/04/2027</strong>.</li>
</ul>

<h2>1. TỔNG QUAN DỰ ÁN</h2>
<h3>1.1. Bối cảnh và tính cấp thiết (Problem Statement)</h3>
<p><code>[Nguồn: PDF §1]</code> Trong quá trình học tập và thực hiện đồ án môn học, sinh viên thường xuyên gặp tình trạng <strong>phân mảnh công cụ</strong>: lưu trữ tài liệu bài giảng trên một nền tảng (như Google Drive), trao đổi thảo luận qua ứng dụng nhắn tin (như Zalo, Messenger, Discord) và theo dõi tiến độ công việc trên một công cụ khác (như Notion, Trello, ghi chú cá nhân).</p>
<p><code>[Nguồn: PDF §1; DOCX Q1, Q2]</code> Hệ quả thực tế sinh viên gặp phải:</p>
<ol>
  <li><strong>Trôi thông tin quan trọng:</strong> Các quyết định phân công, thảo luận học thuật bị chôn vùi dưới hàng trăm tin nhắn tán gẫu.</li>
  <li><strong>Thất lạc tài liệu học tập:</strong> Các tệp PDF, Word, Slide gửi qua ứng dụng nhắn tin bị hết hạn lưu trữ; đặc biệt trên Zalo sinh viên thường xuyên gặp lỗi kinh điển <em>“File không còn tồn tại”</em>.</li>
  <li><strong>Mất nhiều thời gian tra cứu:</strong> Khi quên kiến thức hoặc cần đối chiếu để làm phần việc của mình, sinh viên phải tự mở đọc lại hàng trăm trang giáo trình, đề cương dung lượng lớn.</li>
</ol>

<h3>1.2. Mục tiêu sản phẩm (Product Vision)</h3>
<p><code>[Nguồn: PDF §1]</code> <strong>EduSpace</strong> được xây dựng nhằm tạo ra một <strong>không gian làm việc nhóm hợp nhất (All-in-One Workspace)</strong> trên nền tảng Web, kết hợp chặt chẽ 04 trụ cột trong một màn hình duy nhất:</p>
<ol>
  <li><strong>Kho quản lý tài liệu khoa học</strong> (hỗ trợ xem trực tiếp PDF, DOCX, Slide trên trình duyệt).</li>
  <li><strong>Hệ thống giao tiếp nhóm thời gian thực</strong> (WebSocket Chat).</li>
  <li><strong>Bảng theo dõi tiến độ công việc trực quan</strong> (To-Do List).</li>
  <li><strong>Trợ lý trí tuệ nhân tạo ứng dụng kỹ thuật RAG</strong> (<em>Retrieval-Augmented Generation</em>) để khai thác tri thức trực tiếp từ chính kho tài liệu của nhóm, kèm trích dẫn minh bạch tên tệp và số trang.</li>
</ol>
<p><code>[Nguồn: DOCX Q4]</code> <strong>Định vị cốt lõi:</strong> Tập trung sâu vào <strong>vòng đời làm việc nhóm môn học</strong> của sinh viên (<em>Quản lý tài liệu – Chat realtime – AI RAG – Quản lý To-Do</em>).</p>

<h3>1.3. Mục tiêu giá trị &amp; Thước đo thành công (KPIs)</h3>
<div class="table-wrap"><table><thead><tr><th>Mã</th><th>Mục tiêu giá trị</th><th>Chỉ số đo lường nghiệm thu (Chuẩn hóa BA)</th></tr></thead><tbody>
<tr><td><strong>G1</strong></td><td>Hợp nhất công cụ, xóa bỏ phân mảnh</td><td>Sinh viên thực hiện trọn vẹn 4 bước làm việc nhóm trên 1 tab trình duyệt duy nhất; khảo sát người dùng thử ≥ 85% đánh giá tiện lợi hơn việc dùng rời rạc Zalo + Drive + Trello.</td></tr>
<tr><td><strong>G2</strong></td><td>Chấm dứt lỗi thất lạc / hết hạn file</td><td>100% tài liệu (PDF, DOCX, PPTX) tải lên được lưu trữ bền vững theo môn học/chuyên đề và mở xem trực tiếp trên trình duyệt bất cứ lúc nào.</td></tr>
<tr><td><strong>G3</strong></td><td>Rút ngắn thời gian đọc &amp; tra cứu tài liệu</td><td>Trợ lý <code>@AI</code> phản hồi trong ≤ 10–15 giây; <strong>100% câu trả lời từ tài liệu có gắn trích dẫn</strong> và <strong>≥ 95% trích dẫn mở đúng tệp, đúng số trang</strong>.</td></tr>
<tr><td><strong>G4</strong></td><td>Tự động hóa chuyển thảo luận thành hành động</td><td>Bóc tách tự động danh sách To-Do từ tệp đề cương đồ án hoặc từ đoạn chat nhóm chỉ với 1 cú nhấp chuột (kèm bước duyệt xác nhận).</td></tr>
<tr><td><strong>G5</strong></td><td>Thuyết phục Hội đồng giám khảo Bảng B</td><td>Bản Demo vận hành ổn định 100% theo kịch bản bảo vệ, đạt toàn bộ tiêu chí nghiệm thu phát hành tại <strong>Mục 15.4</strong>.</td></tr>
</tbody></table></div>

<h3>1.4. Phạm vi sản phẩm (Product Scope)</h3>
<p><strong>Trong phạm vi (In-Scope):</strong></p>
<ul>
  <li><code>[Nguồn: PDF §2, §3; DOCX Q1, Q4]</code> Web App đa cột trực quan: Quản lý cây thư mục tài liệu, trình xem trực tiếp tài liệu trên web, chat nhóm realtime qua WebSocket, trợ lý AI RAG dùng chung, bảng quản lý công việc To-Do.</li>
  <li><code>[Nguồn: PDF §3]</code> Hệ thống xác thực người dùng, quản lý không gian nhóm học tập và phân quyền nhóm (Nhóm trưởng / Thành viên).</li>
  <li><code>[Nguồn: PDF §2.2, §2.3]</code> Pipeline AI RAG lập chỉ mục riêng biệt cho từng nhóm; gọi <code>@AI</code> ngay trong luồng chat chung hoặc bảng AI để hỏi đáp, tóm tắt tài liệu/cuộc họp, giải thích thuật ngữ kèm trích dẫn tên tệp + số trang bấm được.</li>
  <li><code>[Nguồn: PDF §2.4]</code> Khởi tạo, phân công, đặt deadline, cập nhật trạng thái công việc; dùng AI trích xuất và gợi ý tự động danh sách To-Do từ thảo luận nhóm hoặc tệp đề cương đồ án môn học.</li>
  <li><code>[Nguồn: DOCX Q2]</code> Sản phẩm hoàn thiện ở mức <strong>Demo thực tế trên môi trường Web</strong> phục vụ khảo sát sinh viên và chấm thi Bảng B.</li>
</ul>
<p><strong>Ngoài phạm vi (Out-of-Scope):</strong></p>
<ul>
  <li><code>[Nguồn: DOCX Q4]</code> <strong>Không</strong> xây dựng tính năng gọi video call / voice call trực tiếp (để đảm bảo 04 thành viên kịp hoàn thiện sản phẩm chỉn chu trước hạn nộp).</li>
  <li><code>[Nguồn: DOCX Q4]</code> <strong>Không</strong> xây dựng hệ thống thi cử, kiểm tra trắc nghiệm hay chấm điểm của giảng viên (LMS).</li>
  <li><code>[Nguồn: DOCX Q2]</code> <strong>Không</strong> phát hành ứng dụng di động lên Google Play (CH Play) hay Apple App Store.</li>
  <li><code>(Chuẩn hóa BA)</code> <strong>Không</strong> bao gồm trong bản dự thi: Cổng thanh toán thu phí; đồng bộ lịch học nhà trường qua SSO nội bộ; chỉnh sửa văn bản cộng tác thời gian thực kiểu Google Docs; chế độ ngoại tuyến (offline mode).</li>
</ul>

<h3>1.5. Tóm tắt hồ sơ định danh sản phẩm</h3>
<div class="table-wrap"><table><thead><tr><th>Thuộc tính</th><th>Giá trị</th><th>Nguồn tham chiếu</th></tr></thead><tbody>
<tr><td><strong>Tên sản phẩm</strong></td><td><strong>EduSpace</strong></td><td><code>[Nguồn: PDF Header]</code></td></tr>
<tr><td><strong>Tên đề tài đầy đủ</strong></td><td>Phần mềm xây dựng nền tảng không gian làm việc nhóm tích hợp trợ lý AI RAG hỗ trợ quản lý và khai thác tài liệu học tập EduSpace</td><td><code>[Nguồn: PDF Header]</code></td></tr>
<tr><td><strong>Loại hình</strong></td><td>Nền tảng ứng dụng Web (Web Application)</td><td><code>[Nguồn: PDF Header]</code></td></tr>
<tr><td><strong>Hạng mục dự thi</strong></td><td>Bảng B — Phần mềm sáng tạo</td><td><code>[Nguồn: PDF Header; DOCX §01]</code></td></tr>
<tr><td><strong>Công nghệ lõi</strong></td><td>React, Tailwind CSS, Python (FastAPI), WebSocket, AI RAG (LangChain/LlamaIndex, ChromaDB)</td><td><code>[Nguồn: PDF Header, §3]</code></td></tr>
<tr><td><strong>Quy mô nhóm</strong></td><td><strong>04 thành viên chính thức</strong> (01 Nhóm trưởng &amp; AI/RAG, 02 Frontend, 01 Backend &amp; Realtime; thể lệ cho phép tối đa 05 thành viên)</td><td><code>[Nguồn: DOCX §02; Cập nhật nhóm]</code></td></tr>
<tr><td><strong>Đơn vị dự thi</strong></td><td>Khoa Công nghệ và Kỹ thuật — Trường Đại học Đồng Tháp</td><td><code>[Nguồn: PDF Header; DOCX Header]</code></td></tr>
</tbody></table></div>`
});
