window.EDU_SPACE.register({
  id: "11-sang-tao-canh-tranh",
  title: "Sáng tạo & cạnh tranh",
  group: "chien-luoc",
  order: 11,
  html: `<h2>11. ĐIỂM NHẤN SÁNG TẠO &amp; LỢI THẾ CẠNH TRANH TRỌNG TÂM</h2>
<p><code>[Nguồn: PDF §2 — Điểm nhấn sáng tạo; DOCX Q1, Q4]</code></p>
<ol>
  <li><strong>Liên kết dữ liệu xuyên suốt 3 trụ cột (Tài liệu – Thảo luận – Công việc) qua lõi AI RAG dùng chung:</strong>
    <ul><li>Thay vì ghép nối cơ học 3 công cụ rời rạc, EduSpace dùng <strong>lớp lõi AI RAG làm cầu nối dữ liệu</strong>: Tài liệu tải lên trở thành nguồn tri thức để <code>@AI</code> trả lời ngay trong cuộc Thảo luận; và cả Tài liệu (đề cương) lẫn cuộc Thảo luận đều có thể chuyển hóa tự động thành các đầu việc trên bảng Công việc (có liên kết truy vết ngược lại đúng trang tài liệu hoặc tin nhắn gốc).</li></ul>
  </li>
  <li><strong>"Vũ khí công nghệ" — Trợ lý AI RAG phản hồi chuẩn xác kèm Trích dẫn nguồn bấm được:</strong>
    <ul><li>Khắc phục hoàn toàn điểm yếu trả lời chung chung của các chatbot thông thường. Mọi câu trả lời học thuật của EduSpace đều bám sát tài liệu môn học của nhóm và chỉ rõ <strong>[Tên tệp – Số trang]</strong>; bấm vào là mở ngay trang tài liệu đối chiếu.</li></ul>
  </li>
  <li><strong>Trợ lý <code>@AI</code> cộng tác chung trong luồng Chat nhóm (Collaborative Group AI):</strong>
    <ul><li>Khác với việc mỗi sinh viên tự mở ChatGPT/NotebookLM hỏi riêng lẻ làm lệch thông tin nhau, cú pháp <code>@AI</code> trong phòng chat chung giúp toàn bộ thành viên cùng nhìn thấy câu hỏi, câu trả lời và nguồn trích dẫn để thảo luận tiếp ngay lập tức.</li></ul>
  </li>
  <li><strong>Tự động bóc tách To-Do List từ Đề cương đồ án &amp; Hội thoại nhóm:</strong>
    <ul><li>Giải quyết khâu tốn thời gian nhất khi bắt đầu làm đồ án: đọc file đề cương dài và tự gõ lại từng đầu việc vào bảng theo dõi.</li></ul>
  </li>
</ol>

<h2>12. PHÂN TÍCH CẠNH TRANH &amp; CHIẾN LƯỢC THUYẾT PHỤC NGƯỜI DÙNG</h2>
<h3>12.1. Bảng đối sánh trực tiếp với các nền tảng hiện có <code>[Nguồn: DOCX Q3]</code></h3>
<div class="table-wrap"><table><thead><tr><th>Tiêu chí so sánh</th><th>EduSpace (Đề xuất)</th><th>Google NotebookLM</th><th>Discord / Zalo</th></tr></thead><tbody>
<tr><td><strong>Tính cộng tác nhóm</strong></td><td><strong>Tích hợp sẵn chat nhóm realtime (WebSocket) kết hợp gọi <code>@AI</code> dùng chung cho cả nhóm.</strong></td><td>Hướng về nghiên cứu và học tập cá nhân; thiếu không gian giao tiếp nhóm tức thời.</td><td>Chat nhóm mạnh, phổ biến nhưng thiên về giao tiếp xã hội, không chuyên biệt cho học thuật.</td></tr>
<tr><td><strong>Khai thác tài liệu (RAG)</strong></td><td><strong>AI RAG truy xuất đúng kho tài liệu riêng của từng nhóm môn học, chỉ rõ tên tệp &amp; số trang bấm được.</strong></td><td>Có RAG mạnh cho tài liệu tải lên nhưng phục vụ cá nhân tra cứu.</td><td>Không có sẵn RAG nội bộ để hỏi đáp trên kho tài liệu của nhóm.</td></tr>
<tr><td><strong>Quản lý công việc</strong></td><td><strong>Tích hợp sẵn To-Do List trực quan, tự động gợi ý việc cần làm từ tệp đề cương hoặc đoạn chat.</strong></td><td>Không có tính năng quản lý công việc, phân công hay theo dõi deadline.</td><td>Không chuyên sâu cho quản lý tiến độ đồ án (hoặc phải tự cài đặt và cấu hình bot phức tạp).</td></tr>
<tr><td><strong>Lưu trữ &amp; Xem tài liệu</strong></td><td><strong>Lưu trữ an toàn, phân cấp theo nhóm/môn học/chuyên đề; xem trực tiếp PDF, DOCX, Slide ngay trên trình duyệt.</strong></td><td>Xem được nguồn tài liệu nhưng không tối ưu cấu trúc cây thư mục chuyên đề nhóm.</td><td>File dễ bị trôi theo tin nhắn; <strong>trên Zalo thường xuyên bị lỗi hết hạn tải file (<em>"File không còn tồn tại"</em>)</strong>.</td></tr>
</tbody></table></div>

<h3>12.2. Ba lý do cốt lõi thuyết phục sinh viên chuyển sang sử dụng EduSpace <code>[Nguồn: DOCX Q3]</code></h3>
<ol>
  <li><strong>Khắc phục triệt để lỗi <em>"File không còn tồn tại"</em>:</strong> Kho tài liệu trên EduSpace được lưu trữ bền vững suốt học kỳ, phân loại ngăn nắp theo môn học/chuyên đề và mở xem trực tiếp trên trình duyệt bất cứ lúc nào mà không cần tải về máy.</li>
  <li><strong>Giảm tải gánh nặng đọc tài liệu dài khi làm bài nhóm:</strong> Thay vì mỗi thành viên phải tự đọc lại hàng trăm trang giáo trình để làm phần của mình, chỉ cần gõ <code>@AI</code> ngay trong nhóm để lấy thông tin tóm tắt đã được trích dẫn chính xác đến từng số trang.</li>
  <li><strong>Một nơi duy nhất cho tất cả (All-in-One):</strong> Sinh viên không còn phải chuyển qua lại giữa 3–4 ứng dụng (Zalo để nói chuyện, Google Drive để mở file, Notion/Trello để giao việc).</li>
</ol>`
});
