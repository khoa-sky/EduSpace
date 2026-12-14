window.EDU_SPACE.register({
  id: "17-phu-luc",
  title: "Phụ lục",
  group: "phu-luc",
  order: 17,
  html: `<h2>PHỤ LỤC A — BẢNG THUẬT NGỮ (GLOSSARY)</h2>
<div class="table-wrap"><table><thead><tr><th>Thuật ngữ / Viết tắt</th><th>Giải thích trong ngữ cảnh dự án EduSpace</th></tr></thead><tbody>
<tr><td><strong>All-in-One Workspace</strong></td><td>Không gian làm việc hợp nhất trên một màn hình Web, tích hợp Lưu trữ tài liệu, Chat nhóm, Trợ lý AI và Quản lý công việc.</td></tr>
<tr><td><strong>RAG (Retrieval-Augmented Generation)</strong></td><td>Kỹ thuật kết hợp Truy xuất thông tin (tìm các đoạn văn bản liên quan trong kho tài liệu nhóm) và Sinh văn bản (dùng LLM trả lời dựa trên đoạn văn vừa tìm được).</td></tr>
<tr><td><strong>Vector Embedding</strong></td><td>Kỹ thuật biểu diễn một đoạn văn bản hoặc câu hỏi thành một mảng số thực (vector) trong không gian nhiều chiều để tìm kiếm theo độ tương đồng ngữ nghĩa.</td></tr>
<tr><td><strong>ChromaDB</strong></td><td>Cơ sở dữ liệu vector mã nguồn mở dùng để lưu trữ và tìm kiếm nhanh các vector embedding của từng không gian nhóm.</td></tr>
<tr><td><strong>Semantic Chunking</strong></td><td>Quá trình cắt một tài liệu dài thành các đoạn văn nhỏ có ngữ nghĩa trọn vẹn kèm theo thông tin số trang (<code>page_number</code>).</td></tr>
<tr><td><strong>Deterministic Chunk-ID Citation</strong></td><td>Cơ chế gắn mã định danh (<code>C1, C2...</code>) cho từng đoạn văn đưa vào LLM để Backend ánh xạ chính xác 100% tên tệp và số trang trích dẫn, chống hiện tượng AI tự bịa nguồn.</td></tr>
<tr><td><strong>Unified PDF Pipeline</strong></td><td>Cơ chế tự động chuyển đổi ngầm các định dạng <code>DOCX</code>, <code>PPTX</code> sang bản <code>PDF</code> chuẩn hóa để đồng nhất trình xem trực tiếp trên trình duyệt và bộ đánh số trang của RAG.</td></tr>
<tr><td><strong>Hallucination (Ảo giác AI)</strong></td><td>Hiện tượng mô hình ngôn ngữ lớn tự suy diễn hoặc bịa ra thông tin không có thật trong tài liệu của nhóm.</td></tr>
<tr><td><strong>WebSocket</strong></td><td>Giao thức truyền thông hai chiều thời gian thực giữa trình duyệt và máy chủ FastAPI, phục vụ chat nhóm, thông báo trạng thái <code>@AI</code> và đồng bộ bảng To-Do.</td></tr>
<tr><td><strong>MoSCoW</strong></td><td>Phương pháp phân loại mức độ ưu tiên yêu cầu: <strong>M</strong>ust have (Bắt buộc), <strong>S</strong>hould have (Nên có), <strong>C</strong>ould have (Có thể có), <strong>W</strong>on't have (Không làm trong giai đoạn này).</td></tr>
<tr><td><strong>Bảng B</strong></td><td>Hạng mục <em>Phần mềm sáng tạo</em> tại Hội thi Sáng tạo Phần mềm lần thứ 05 — dành cho các sản phẩm đã phát triển hoàn chỉnh hoặc có thể chạy Demo thực tế.</td></tr>
</tbody></table></div>

<h2>PHỤ LỤC B — ĐỐI CHIẾU TÀI LIỆU NGUỒN &amp; GHI CHÚ CHUẨN HÓA</h2>
<div class="table-wrap"><table><thead><tr><th>Tệp tài liệu nguồn</th><th>Nội dung đã được tích hợp đầy đủ vào Đặc tả v2.1</th></tr></thead><tbody>
<tr><td><code>Đề xuất đề tài dự thi Hội thi Sáng tạo Phần mềm - EduSpace.pdf</code></td><td>- Tên đề tài, tên sản phẩm <strong>EduSpace</strong>, hạng mục <strong>Bảng B</strong>, công nghệ lõi (<strong>React, Python FastAPI, WebSocket, AI RAG</strong>).<br>- Mục 1: Tính cấp thiết và Mục tiêu đề tài.<br>- Mục 2: 04 phân hệ chức năng cốt lõi (2.1 Quản lý &amp; Lưu trữ tài liệu; 2.2 Trợ lý AI RAG; 2.3 Giao tiếp nhóm Realtime; 2.4 Quản lý công việc To-Do List) &amp; Điểm nhấn sáng tạo.<br>- Mục 3: Kiến trúc công nghệ hệ thống 4 tầng.<br>- Mục 4: Tổ chức và phân công nhân sự nhóm (đã được chuẩn hóa từ mô hình dự kiến 05 người sang mô hình thực tế <strong>04 thành viên</strong>: 01 Nhóm trưởng/AI, 02 FE, 01 BE).</td></tr>
<tr><td><code>EduSpace.docx</code></td><td>- Thông tin Hội thi Sáng tạo Phần mềm lần thứ 05 (Năm học 2026–2027) của Khoa Công nghệ và Kỹ thuật — Trường Đại học Đồng Tháp: Nội dung Bảng A/B, Đối tượng (cá nhân hoặc nhóm tối đa 05 thành viên), Lộ trình 4 mốc thời gian, Cơ cấu giải thưởng, Link đăng ký.<br>- Câu 1: Điểm nổi bật cốt lõi &amp; Luồng hoạt động 4 bước của sinh viên.<br>- Câu 2: Phương pháp xác định nhu cầu (Google Form ~30 SV) &amp; Phương án tiếp cận đối tượng thử nghiệm tại Khoa CN&amp;KT (sản phẩm mức Demo, không cần up lên CH Play / App Store).<br>- Câu 3: Bảng phân tích cạnh tranh trực tiếp với NotebookLM, Discord/Zalo &amp; 3 lý do thuyết phục sinh viên chuyển đổi.<br>- Câu 4: Định vị phạm vi hệ thống (không làm Video call, không làm LMS) &amp; 2 chức năng trọng tâm tạo lợi thế cạnh tranh tuyệt đối.</td></tr>
</tbody></table></div>

<hr>
<p><em>Hết tài liệu Đặc tả Sản phẩm &amp; Hệ thống EduSpace (Phiên bản 2.1 — Chuẩn hóa cho nhóm 04 thành viên).</em></p>`
});
