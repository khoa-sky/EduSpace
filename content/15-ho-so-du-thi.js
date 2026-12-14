window.EDU_SPACE.register({
  id: "15-ho-so-du-thi",
  title: "Hồ sơ dự thi",
  group: "thuc-thi",
  order: 15,
  html: `<h2>18. DANH MỤC HỒ SƠ NỘP BÀI DỰ THI (BẢNG B) &amp; KỊCH BẢN DEMO</h2>

<h3>18.1. Checklist 05 hạng mục hồ sơ dự thi Bảng B <code>[Nguồn: DOCX §01]</code></h3>
<div class="table-wrap"><table><thead><tr><th>STT</th><th>Hạng mục hồ sơ</th><th>Yêu cầu chi tiết</th><th>Người phụ trách</th><th>Tiêu chuẩn hoàn thiện để tạo ấn tượng với Hội đồng</th></tr></thead><tbody>
<tr><td><strong>1</strong></td><td><strong>Bản mô tả chi tiết tính năng sản phẩm</strong></td><td>Tài liệu đặc tả sản phẩm, kiến trúc kỹ thuật và hướng dẫn sử dụng.</td><td><strong>TV1 &amp; TV4</strong></td><td>Xuất bản từ tài liệu <code>EduSpace_Spec.md</code> này kèm Cổng tài liệu Web trực quan (<code>index.html</code>) và ảnh chụp màn hình thực tế.</td></tr>
<tr><td><strong>2</strong></td><td><strong>Link trải nghiệm Demo trực tuyến</strong></td><td>Đường dẫn Web App có HTTPS để Giám khảo truy cập trực tiếp.</td><td><strong>TV4 &amp; TV1</strong></td><td>Tích hợp nút <strong>1-Click Quick Demo Login</strong> ở ngay trang chủ; nạp sẵn nhóm mẫu với bộ tài liệu thật (PDF, DOCX, PPTX) và lịch sử thảo luận mẫu.</td></tr>
<tr><td><strong>3</strong></td><td><strong>Video trải nghiệm Demo sản phẩm</strong></td><td>Video 3–5 phút (Full HD 1080p, có thuyết minh tiếng Việt rõ ràng).</td><td><strong>TV2</strong></td><td>Trình diễn liền mạch 4 bước: Xem trực tiếp tài liệu trên web → Hỏi <code>@AI</code> trong chat → Bấm trích dẫn nhảy đúng tới trang tài liệu → Bấm 1 nút bóc tách To-Do từ đề cương.</td></tr>
<tr><td><strong>4</strong></td><td><strong>Mã nguồn dự án (Source Code)</strong></td><td>Kho mã nguồn Git hoặc gói mã nguồn nộp cho Ban tổ chức.</td><td><strong>TV4</strong></td><td>Cấu trúc thư mục sạch sẽ (<code>frontend/</code>, <code>backend/</code>, <code>docs/</code>), có tệp <code>.env.example</code>, <code>docker-compose.yml</code> và <code>README.md</code> hướng dẫn chạy từng bước.</td></tr>
<tr><td><strong>5</strong></td><td><strong>Slide thuyết trình &amp; Minh chứng kiểm thử</strong></td><td>Bộ Slide bảo vệ tại Vòng sơ khảo và Vòng chung kết.</td><td><strong>TV3 &amp; TV1</strong></td><td>Có biểu đồ khảo sát thực tế 30 sinh viên, bảng kết quả chấm 30 câu hỏi kiểm thử AI RAG (≥ 95% trích dẫn đúng) và bảng đối sánh với NotebookLM / Zalo / Discord.</td></tr>
</tbody></table></div>

<h3>18.2. Kịch bản Demo Bảo vệ Trực tiếp 07 Phút (Golden Demo Script)</h3>
<ol>
  <li><strong>Phút 0:00 – 1:00 | Đặt vấn đề &amp; Số liệu khảo sát:</strong> Nêu nỗi đau phân mảnh công cụ của sinh viên (Zalo lỗi <em>"File không còn tồn tại"</em>, trôi tin nhắn, đọc giáo trình trăm trang tốn thời gian) kèm biểu đồ khảo sát 30 sinh viên ĐH Đồng Tháp.</li>
  <li><strong>Phút 1:00 – 2:30 | Bước 1 — Khởi tạo &amp; Xem trực tiếp tài liệu:</strong> Bấm <strong>1-Click Demo Login</strong> vào vai Nhóm trưởng Minh → Mở cây thư mục môn <em>Công nghệ Phần mềm</em> → Tải lên 1 tệp Đề cương <code>.docx</code> và 1 Slide <code>.pptx</code> → Bấm mở xem trực tiếp ngay trên trình duyệt mà không cần tải về máy.</li>
  <li><strong>Phút 2:30 – 4:30 | Bước 2 — Thảo luận Realtime &amp; Vũ khí <code>@AI</code> trích dẫn trang:</strong> Mở 2 cửa sổ trình duyệt song song (Minh và Lan) chat realtime → Lan gõ <code>@AI Quy trình kiểm thử trong giáo trình gồm những cấp độ nào?</code> → Cả 2 màn hình cùng nhận câu trả lời kèm thẻ trích dẫn <code>[GiaoTrinh_CNPM.pdf - Trang 42]</code> → Bấm vào thẻ trích dẫn, trình xem ở giữa nhảy thẳng tới trang 42 và tô sáng đoạn văn gốc.</li>
  <li><strong>Phút 4:30 – 6:00 | Bước 3 &amp; 4 — Tự động bóc tách To-Do từ Đề cương &amp; Quản lý tiến độ:</strong> Minh chọn tệp <code>DeCuong_DoAn.docx</code> → Bấm <strong>"📋 Bóc tách công việc"</strong> → Hộp thoại hiện ra 6 đầu việc theo từng tuần của đề cương → Minh gán người phụ trách cho 4 thành viên, bấm <strong>"Xác nhận"</strong> → Bảng To-Do cả nhóm cập nhật tức thời, Lan tích hoàn thành đầu việc đầu tiên, thanh tiến độ nhóm nhảy lên.</li>
  <li><strong>Phút 6:00 – 7:00 | Tổng kết lợi thế cạnh tranh &amp; Kết quả kiểm thử:</strong> Khẳng định sự liên kết xuyên suốt <em>Tài liệu – Thảo luận – Công việc</em> qua lõi AI RAG dùng chung và trình chiếu bảng kết quả kiểm thử AI đạt ≥ 95% trích dẫn chính xác.</li>
</ol>`
});
