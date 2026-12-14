window.EDU_SPACE.register({
  id: "03-nguoi-dung-phan-quyen",
  title: "Người dùng & phân quyền",
  group: "nghiep-vu",
  order: 3,
  html: `<h2>3. NGƯỜI DÙNG, BÊN LIÊN QUAN &amp; MA TRẬN PHÂN QUYỀN</h2>
<h3>3.1. Các bên liên quan (Stakeholders)</h3>
<div class="table-wrap"><table><thead><tr><th>Stakeholder</th><th>Vai trò</th><th>Mối quan tâm &amp; Kỳ vọng cốt lõi</th></tr></thead><tbody>
<tr><td><strong>Sinh viên (Thành viên nhóm)</strong></td><td>Người dùng cuối trực tiếp</td><td>Giao diện dễ dùng, mở file xem ngay không cần tải về, hỏi <code>@AI</code> có câu trả lời chuẩn kèm số trang để làm bài nhanh, nắm rõ việc mình được giao.</td></tr>
<tr><td><strong>Sinh viên (Nhóm trưởng)</strong></td><td>Người điều phối không gian nhóm</td><td>Gom toàn bộ tài liệu môn học vào một chỗ, tách đề cương thành đầu việc nhanh, phân công rõ ràng, nhìn bảng tiến độ biết ngay ai đang trễ hạn.</td></tr>
<tr><td><strong>Hội đồng Giám khảo</strong></td><td>Người đánh giá &amp; chấm điểm</td><td>Sản phẩm chạy mượt tại chỗ, tính sáng tạo rõ nét (sự kết nối Tài liệu – Thảo luận – Công việc qua lõi AI RAG), trích dẫn không bịa, trả lời phản biện thuyết phục.</td></tr>
<tr><td><strong>Giảng viên hướng dẫn</strong></td><td>Cố vấn học thuật &amp; kỹ thuật</td><td>Kiến trúc chuẩn mực, giải quyết đúng bài toán thực tế của sinh viên ĐH Đồng Tháp, có số liệu khảo sát và kiểm thử rõ ràng.</td></tr>
<tr><td><strong>Nhóm dự án (04 thành viên)</strong></td><td>Đội ngũ thiết kế, phát triển &amp; vận hành</td><td>Phân công vừa sức với 04 người trong 5 tháng, tận dụng sức mạnh của FastAPI + React để giảm tải code thừa, đảm bảo không lỗi hệ thống lúc demo chung kết.</td></tr>
</tbody></table></div>

<h3>3.2. Chân dung người dùng điển hình (User Personas)</h3>
<p><strong>1. Persona 1 — Minh (Sinh viên năm 3, Nhóm trưởng đồ án môn học):</strong></p>
<ul>
  <li><em>Bối cảnh:</em> Phụ trách nhóm 4 bạn làm đồ án môn Công nghệ phần mềm / Cơ sở dữ liệu.</li>
  <li><em>Nỗi đau (Pain points):</em> Gửi đề cương và tài liệu lên Zalo nhóm thì vài tuần sau thành viên báo "File không còn tồn tại"; nhắc việc trong chat thì bị tin nhắn khác đẩy trôi mất; phải mở thêm Google Drive và Trello/Notion nhưng các bạn trong nhóm lười cập nhật vì phải đăng nhập nhiều nơi.</li>
  <li><em>Kỳ vọng ở EduSpace:</em> Tạo 1 không gian nhóm cho môn học, tải đề cương lên, bấm 1 nút để AI gợi ý danh sách việc cần làm theo từng tuần, giao cho từng bạn và theo dõi trên cùng một màn hình với khung chat.</li>
</ul>
<p><strong>2. Persona 2 — Lan (Sinh viên năm 2–3, Thành viên nhóm học tập):</strong></p>
<ul>
  <li><em>Bối cảnh:</em> Nhận nhiệm vụ viết báo cáo chương 2 và làm slide thuyết trình từ bộ giáo trình 200 trang.</li>
  <li><em>Nỗi đau (Pain points):</em> Ngại tải hàng chục file nặng về máy cá nhân; đọc tài liệu dài dễ quên khái niệm nằm ở trang nào; khi thảo luận nhóm không biết thông tin bạn mình nói lấy từ tài liệu nào.</li>
  <li><em>Kỳ vọng ở EduSpace:</em> Bấm vào file xem trực tiếp trên trình duyệt; khi đang chat với nhóm chỉ cần gõ <code>@AI thuật ngữ X trong giáo trình định nghĩa thế nào?</code> là cả nhóm thấy ngay câu trả lời kèm nút bấm mở thẳng tới trang tài liệu đó.</li>
</ul>
<p><strong>3. Persona 3 — Giám khảo Hội thi (Người trải nghiệm &amp; chấm điểm Demo):</strong></p>
<ul>
  <li><em>Bối cảnh:</em> Có 5–10 phút để nghe thuyết trình và trực tiếp bấm thử qua đường link Demo của nhóm.</li>
  <li><em>Kỳ vọng ở EduSpace:</em> Có sẵn nút <strong>"Đăng nhập nhanh tài khoản Demo"</strong> (không bắt phải tự đăng ký phức tạp), có sẵn nhóm mẫu với tài liệu thật để thử hỏi <code>@AI</code>, thử bấm trích dẫn nhảy trang và thử bóc tách To-Do ngay lập tức.</li>
</ul>

<h3>3.3. Vai trò hệ thống và Ma trận phân quyền (RBAC)</h3>
<p><code>[Nguồn: PDF §2.4, §3]</code> kết hợp <code>(Chuẩn hóa BA)</code>: Hệ thống áp dụng phân quyền theo ngữ cảnh từng Không gian nhóm (<code>Workspace</code>), bao gồm 2 vai trò nội bộ nhóm và quy tắc cách ly với người ngoài nhóm:</p>
<div class="table-wrap"><table><thead><tr><th>Nhóm chức năng</th><th>Hành động cụ thể</th><th>Nhóm trưởng (<code>Leader</code>)</th><th>Thành viên (<code>Member</code>)</th><th>Người ngoài nhóm</th></tr></thead><tbody>
<tr><td><strong>Không gian nhóm</strong></td><td>Tạo không gian nhóm mới</td><td>Có (trở thành Leader)</td><td>Có (trở thành Leader nhóm mới)</td><td>Có (nếu đã đăng nhập)</td></tr>
<tr><td></td><td>Xem thông tin nhóm, chuyển đổi nhóm</td><td>Có</td><td>Có</td><td>Không</td></tr>
<tr><td></td><td>Mời thành viên, tạo mới/thu hồi mã mời</td><td><strong>Có</strong></td><td>Không</td><td>Không</td></tr>
<tr><td></td><td>Đổi vai trò thành viên, xóa thành viên khỏi nhóm</td><td><strong>Có</strong></td><td>Không</td><td>Không</td></tr>
<tr><td></td><td>Chỉnh sửa thông tin nhóm, xóa không gian nhóm</td><td><strong>Có</strong> (cần xác nhận)</td><td>Không</td><td>Không</td></tr>
<tr><td><strong>Thư mục &amp; Tài liệu</strong></td><td>Tạo, đổi tên, di chuyển thư mục chuyên đề</td><td>Có</td><td>Có</td><td>Không</td></tr>
<tr><td></td><td>Xóa thư mục chuyên đề</td><td><strong>Có</strong></td><td>Chỉ thư mục rỗng do mình tạo</td><td>Không</td></tr>
<tr><td></td><td>Tải lên tài liệu (PDF, DOCX, PPTX)</td><td>Có</td><td>Có</td><td>Không</td></tr>
<tr><td></td><td>Xem trực tiếp trên trình duyệt, tìm kiếm, tải xuống</td><td>Có</td><td>Có</td><td>Không</td></tr>
<tr><td></td><td>Xóa tài liệu (kèm xóa chỉ mục vector)</td><td><strong>Có (mọi tài liệu)</strong></td><td>Chỉ tài liệu do chính mình tải lên</td><td>Không</td></tr>
<tr><td><strong>Chat &amp; Trợ lý AI</strong></td><td>Gửi tin nhắn realtime, đính kèm file/link tài liệu</td><td>Có</td><td>Có</td><td>Không</td></tr>
<tr><td></td><td>Gọi <code>@AI</code> trong khung chat chung</td><td>Có</td><td>Có</td><td>Không</td></tr>
<tr><td></td><td>Tra cứu/Tóm tắt trong bảng Trợ lý AI (AI Panel)</td><td>Có</td><td>Có</td><td>Không</td></tr>
<tr><td></td><td>Ghim tin nhắn quan trọng / Xóa tin nhắn</td><td><strong>Có</strong></td><td>Chỉ xóa tin nhắn của chính mình</td><td>Không</td></tr>
<tr><td><strong>Công việc (To-Do)</strong></td><td>Khởi tạo, phân công đầu việc, đặt deadline</td><td>Có</td><td>Có <code>[Nguồn: PDF §2.4]</code></td><td>Không</td></tr>
<tr><td></td><td>Kích hoạt AI bóc tách To-Do từ chat / đề cương</td><td>Có</td><td>Có</td><td>Không</td></tr>
<tr><td></td><td>Cập nhật trạng thái công việc (<code>Todo</code>/<code>Doing</code>/<code>Done</code>)</td><td>Có</td><td>Có</td><td>Không</td></tr>
<tr><td></td><td>Xóa đầu việc</td><td><strong>Có (mọi đầu việc)</strong></td><td>Chỉ đầu việc do chính mình tạo</td><td>Không</td></tr>
<tr><td></td><td>Xem bảng thống kê tiến độ nhóm</td><td>Có</td><td>Có</td><td>Không</td></tr>
</tbody></table></div>`
});
