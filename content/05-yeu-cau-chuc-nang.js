window.EDU_SPACE.register({
  id: "05-yeu-cau-chuc-nang",
  title: "Yêu cầu chức năng",
  group: "nghiep-vu",
  order: 5,
  html: `<h2>5. YÊU CẦU CHỨC NĂNG CHI TIẾT (FUNCTIONAL REQUIREMENTS)</h2>
<h3>5.0. Cấu trúc 07 phân hệ chức năng</h3>
<div class="table-wrap"><table class="overview-table"><thead><tr><th>Mã phân hệ</th><th>Tên phân hệ</th><th>Nguồn đối chiếu</th></tr></thead><tbody>
<tr><td><strong>AUTH</strong></td><td>Xác thực, Tài khoản &amp; Chế độ Demo nhanh</td><td><code>[Nguồn: PDF §3]</code> + <code>(Chuẩn hóa BA)</code></td></tr>
<tr><td><strong>WS</strong></td><td>Quản lý Không gian nhóm &amp; Phân quyền</td><td><code>[Nguồn: PDF §2.1, §3; DOCX Q1]</code></td></tr>
<tr><td><strong>DOC</strong></td><td>Quản lý, Lưu trữ &amp; Xem trực tiếp Tài liệu Học tập Thông minh</td><td><code>[Nguồn: PDF §2.1; DOCX Q1, Q3]</code></td></tr>
<tr><td><strong>RAG</strong></td><td>Trợ lý AI RAG Khai thác Tri thức Tài liệu &amp; Trích dẫn Nguồn</td><td><code>[Nguồn: PDF §2.2; DOCX Q1, Q3, Q4]</code></td></tr>
<tr><td><strong>CHAT</strong></td><td>Giao tiếp Nhóm Thời gian thực (Realtime Group Chat) &amp; <code>@AI</code></td><td><code>[Nguồn: PDF §2.3; DOCX Q1, Q4]</code></td></tr>
<tr><td><strong>TODO</strong></td><td>Quản lý Công việc, Tiến độ Nhóm &amp; Bóc tách To-Do Tự động</td><td><code>[Nguồn: PDF §2.4; DOCX Q1, Q4]</code></td></tr>
<tr><td><strong>SYS</strong></td><td>Yêu cầu Xuyên suốt (Tìm kiếm hợp nhất, Thông báo, Trợ giúp)</td><td><code>(Chuẩn hóa BA)</code></td></tr>
</tbody></table></div>

<h3>5.1. Phân hệ AUTH — Xác thực, Tài khoản &amp; Chế độ Demo nhanh</h3>
<div class="table-wrap"><table class="req-table"><thead><tr><th>Mã</th><th>Mô tả yêu cầu chức năng</th><th>Ưu tiên</th><th>Nguồn</th></tr></thead><tbody>
<tr><td><code>FR-AUTH-01</code></td><td>Đăng ký tài khoản mới bằng Email, Họ tên hiển thị và Mật khẩu.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §3]</code></td></tr>
<tr><td><code>FR-AUTH-02</code></td><td>Đăng nhập bằng Email &amp; Mật khẩu; cấp phát JWT Access Token duy trì phiên làm việc và đăng xuất an toàn.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §3]</code></td></tr>
<tr><td><code>FR-AUTH-03</code></td><td><strong>Đăng nhập nhanh chế độ Demo (1-Click Quick Demo Login):</strong> Trên màn hình đăng nhập, cung cấp cụm nút <em>"Trải nghiệm nhanh cho Giám khảo"</em> (gồm: <em>Vào vai Nhóm trưởng Minh</em> và <em>Vào vai Thành viên Lan</em>) để đăng nhập ngay vào không gian nhóm mẫu đã có sẵn dữ liệu mà không cần gõ phím.</td><td><strong>Must</strong></td><td><code>(Chuẩn hóa BA — Tối ưu chấm thi)</code></td></tr>
<tr><td><code>FR-AUTH-04</code></td><td>Xem và cập nhật thông tin hồ sơ cá nhân (Họ tên, ảnh đại diện/màu avatar, đổi mật khẩu).</td><td><strong>Should</strong></td><td><code>(Chuẩn hóa BA)</code></td></tr>
<tr><td><code>FR-AUTH-05</code></td><td>Băm mật khẩu an toàn bằng thuật toán <code>bcrypt</code> hoặc <code>argon2</code> trước khi lưu xuống cơ sở dữ liệu.</td><td><strong>Must</strong></td><td><code>(Chuẩn hóa BA)</code></td></tr>
</tbody></table></div>

<h3>5.2. Phân hệ WS — Quản lý Không gian nhóm &amp; Phân quyền</h3>
<div class="table-wrap"><table class="req-table"><thead><tr><th>Mã</th><th>Mô tả yêu cầu chức năng</th><th>Ưu tiên</th><th>Nguồn</th></tr></thead><tbody>
<tr><td><code>FR-WS-01</code></td><td>Khởi tạo không gian làm việc nhóm (<code>Workspace</code>) theo môn học hoặc đồ án với các thông tin: Tên nhóm, Mã/Tên môn học, Học kỳ, Mô tả ngắn. Hệ thống tự động sinh mã mời (<code>invite_code</code>) và bộ thư mục chuyên đề mẫu (<em>01. Đề cương &amp; Quy định</em>, <em>02. Bài giảng &amp; Giáo trình</em>, <em>03. Tài liệu tham khảo</em>).</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.1; DOCX Q1]</code> + <code>(Chuẩn hóa BA)</code></td></tr>
<tr><td><code>FR-WS-02</code></td><td>Tham gia không gian nhóm bằng cách nhập Mã mời (<code>invite_code</code>) hoặc truy cập đường dẫn mời.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §3]</code></td></tr>
<tr><td><code>FR-WS-03</code></td><td>Quản lý danh sách thành viên trong nhóm: Xem danh sách thành viên kèm trạng thái online/offline; Nhóm trưởng có quyền đổi vai trò (<code>Leader</code>/<code>Member</code>), xóa thành viên hoặc làm mới mã mời.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §3]</code></td></tr>
<tr><td><code>FR-WS-04</code></td><td>Giao diện Không gian làm việc hợp nhất đa vùng (<strong>3-Pane Adaptive Workspace</strong>): Tích hợp Cây thư mục tài liệu (Trái), Trình xem tài liệu &amp; Trợ lý AI (Giữa), Khung Chat realtime &amp; Bảng To-Do (Phải) trên cùng một màn hình Web.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §3; DOCX Q1, Q4]</code></td></tr>
<tr><td><code>FR-WS-05</code></td><td>Chuyển đổi nhanh giữa các không gian nhóm môn học khác nhau mà sinh viên đang tham gia qua thanh điều hướng bên trái.</td><td><strong>Should</strong></td><td><code>[Nguồn: PDF §2.1]</code></td></tr>
<tr><td><code>FR-WS-06</code></td><td>Cập nhật thông tin nhóm hoặc xóa không gian nhóm (chỉ Nhóm trưởng, yêu cầu nhập lại tên nhóm để xác nhận xóa).</td><td><strong>Should</strong></td><td><code>(Chuẩn hóa BA)</code></td></tr>
<tr><td><code>FR-WS-07</code></td><td>Kiểm tra quyền thành viên và lọc cứng theo <code>workspace_id</code> tại mọi tầng API, WebSocket và truy vấn ChromaDB.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.2, §3]</code></td></tr>
</tbody></table></div>

<h3>5.3. Phân hệ DOC — Quản lý, Lưu trữ &amp; Xem trực tiếp Tài liệu Học tập Thông minh</h3>
<div class="table-wrap"><table class="req-table"><thead><tr><th>Mã</th><th>Mô tả yêu cầu chức năng</th><th>Ưu tiên</th><th>Nguồn</th></tr></thead><tbody>
<tr><td><code>FR-DOC-01</code></td><td>Tổ chức cây thư mục lưu trữ phân cấp trực quan theo môn học và chuyên đề (<code>Thư mục gốc</code> → <code>Thư mục chuyên đề</code> → <code>Thư mục con</code>). Hỗ trợ tạo mới, đổi tên, di chuyển và xóa thư mục.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.1]</code></td></tr>
<tr><td><code>FR-DOC-02</code></td><td>Tải lên (Upload) một hoặc nhiều tệp tài liệu (<code>PDF</code>, <code>DOCX</code>, <code>PPTX/PPT</code>) vào thư mục được chọn bằng cách kéo-thả hoặc chọn tệp từ máy.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.1]</code></td></tr>
<tr><td><code>FR-DOC-03</code></td><td>Phân loại và gắn nhãn (<code>tag</code>) cho tài liệu (ví dụ: <em>Đề cương</em>, <em>Bài giảng</em>, <em>Giáo trình</em>, <em>Biên bản nhóm</em>) để dễ nhận diện và lọc nhanh.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.1]</code></td></tr>
<tr><td><code>FR-DOC-04</code></td><td>Tìm kiếm nhanh tài liệu trong nhóm theo tên tệp, thẻ phân loại (<code>tag</code>), định dạng hoặc thư mục.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.1]</code></td></tr>
<tr><td><code>FR-DOC-05</code></td><td><strong>Trình xem trực tiếp tài liệu trên trình duyệt (In-Browser Document Viewer):</strong> Mở xem ngay nội dung các tệp <code>PDF</code>, <code>DOCX</code>, <code>Slide bài giảng (PPTX)</code> ngay tại vùng giữa của giao diện Web <strong>mà không cần tải tệp về máy</strong>. Hỗ trợ cuộn trang, phóng to/thu nhỏ, nhập số trang để nhảy trực tiếp tới trang/slide bất kỳ.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.1; DOCX Q1, Q3]</code></td></tr>
<tr><td><code>FR-DOC-06</code></td><td><strong>Chuyển đổi chuẩn hóa tự động (Unified PDF Conversion):</strong> Khi tải lên tệp <code>DOCX</code> hoặc <code>PPTX</code>, Backend tự động chuyển đổi ngầm sang một bản <code>PDF xem trước</code> để trình xem trên trình duyệt hiển thị đồng nhất 100% bố cục và đánh số trang chính xác cho bộ máy RAG.</td><td><strong>Must</strong></td><td><code>(Chuẩn hóa BA)</code></td></tr>
<tr><td><code>FR-DOC-07</code></td><td>Hiển thị tiến trình và trạng thái xử lý AI của từng tài liệu theo thời gian thực: <code>Đang tải lên</code> → <code>Đang chuẩn hóa &amp; Lập chỉ mục AI</code> → <code>Sẵn sàng tra cứu AI</code> (hoặc <code>Lỗi xử lý</code>).</td><td><strong>Must</strong></td><td><code>(Chuẩn hóa BA)</code></td></tr>
<tr><td><code>FR-DOC-08</code></td><td>Tải xuống tệp gốc nguyên bản (<code>.pdf</code>, <code>.docx</code>, <code>.pptx</code>) khi sinh viên có nhu cầu lưu trữ ngoại tuyến.</td><td><strong>Should</strong></td><td><code>(Chuẩn hóa BA)</code></td></tr>
<tr><td><code>FR-DOC-09</code></td><td>Chia sẻ nhanh liên kết tài liệu (hoặc một trang cụ thể của tài liệu) vào khung Chat nhóm chỉ bằng 1 nút bấm <em>"Đính kèm vào thảo luận"</em>.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.3]</code></td></tr>
<tr><td><code>FR-DOC-10</code></td><td>Xóa tài liệu (kèm hộp thoại xác nhận) và tự động dọn dẹp toàn bộ bản xem trước cùng các vector embedding của tài liệu đó trong ChromaDB.</td><td><strong>Must</strong></td><td><code>BR-04</code></td></tr>
<tr><td><code>FR-DOC-11</code></td><td>Kiểm tra tính hợp lệ của tệp khi tải lên (định dạng cho phép, kích thước ≤ 50 MB); từ chối và báo lỗi rõ ràng nếu tệp vi phạm.</td><td><strong>Must</strong></td><td><code>BR-08</code></td></tr>
</tbody></table></div>

<h3>5.4. Phân hệ RAG — Trợ lý AI Khai thác Tri thức Tài liệu &amp; Trích dẫn Nguồn</h3>
<div class="table-wrap"><table class="req-table"><thead><tr><th>Mã</th><th>Mô tả yêu cầu chức năng</th><th>Ưu tiên</th><th>Nguồn</th></tr></thead><tbody>
<tr><td><code>FR-RAG-01</code></td><td>Tự động trích xuất văn bản (Text Extraction) theo từng trang/slide từ tài liệu được tải lên, bảo toàn chính xác thông tin <code>page_number</code> của mỗi trang.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.2, §3]</code></td></tr>
<tr><td><code>FR-RAG-02</code></td><td>Phân đoạn ngữ nghĩa văn bản (Semantic Chunking) có vùng chồng lấp (overlap); mỗi đoạn (<code>chunk</code>) lưu kèm metadata: <code>workspace_id</code>, <code>document_id</code>, <code>file_name</code>, <code>page_number</code>, <code>chunk_index</code>.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.2, §3]</code></td></tr>
<tr><td><code>FR-RAG-03</code></td><td>Nhúng dữ liệu (Vector Embedding) bằng mô hình đa ngôn ngữ và lưu trữ vào cơ sở dữ liệu vector <strong>ChromaDB</strong> được phân tách riêng biệt theo từng không gian nhóm (<code>workspace_id</code>).</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.2, §3]</code></td></tr>
<tr><td><code>FR-RAG-04</code></td><td>Truy xuất ngữ nghĩa (Semantic Retrieval) lấy ra <code>top-k</code> đoạn văn bản liên quan nhất trong phạm vi nhóm khi nhận câu hỏi.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.2, §3]</code></td></tr>
<tr><td><code>FR-RAG-05</code></td><td><strong>Giải đáp thắc mắc học thuật:</strong> Sinh câu trả lời chính xác, rõ ràng bằng tiếng Việt dựa trực tiếp trên nội dung thực tế của tài liệu nhóm.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.2]</code></td></tr>
<tr><td><code>FR-RAG-06</code></td><td><strong>Tóm tắt nội dung trọng tâm:</strong> Hỗ trợ tóm tắt nhanh một tài liệu bất kỳ, một chương/phần hoặc toàn bộ tài liệu trong thư mục chuyên đề.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.2]</code></td></tr>
<tr><td><code>FR-RAG-07</code></td><td><strong>Giải thích thuật ngữ chuyên ngành:</strong> Giải thích các khái niệm, công thức, định nghĩa xuất hiện trong bài giảng theo đúng ngữ cảnh môn học của nhóm.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.2]</code></td></tr>
<tr><td><code>FR-RAG-08</code></td><td><strong>Trích dẫn minh bạch Tên tệp + Số trang (Interactive Citations):</strong> Mỗi câu trả lời có sử dụng tài liệu bắt buộc đính kèm danh sách thẻ trích dẫn hiển thị rõ <code>[Tên tệp - Trang X]</code> kèm đoạn trích gốc ngắn (<code>snippet</code>). <strong>Khi bấm vào thẻ trích dẫn, trình xem tài liệu bên cạnh tự động mở tệp đó và cuộn thẳng tới đúng Trang X.</strong></td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.2; DOCX Q1, Q3, Q4]</code></td></tr>
<tr><td><code>FR-RAG-09</code></td><td><strong>Gọi <code>@AI</code> trực tiếp trong luồng Chat nhóm:</strong> Khi bất kỳ thành viên nào gõ <code>@AI &lt;yêu cầu&gt;</code> trong khung chat, trợ lý AI sẽ xử lý và đăng câu trả lời kèm trích dẫn ngay trong luồng trò chuyện chung để cả nhóm cùng theo dõi.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.3; DOCX Q1, Q4]</code></td></tr>
<tr><td><code>FR-RAG-10</code></td><td><strong>Tổng hợp nội dung cuộc họp / thảo luận nhóm:</strong> Nhờ AI đọc lại N tin nhắn thảo luận gần nhất trong phòng chat để tóm tắt các ý chính đã thống nhất.</td><td><strong>Should</strong></td><td><code>[Nguồn: PDF §2.3]</code></td></tr>
<tr><td><code>FR-RAG-11</code></td><td><strong>Cơ chế từ chối an toàn khi thiếu ngữ cảnh:</strong> Nếu câu hỏi nằm ngoài nội dung tài liệu của nhóm, AI trả lời rõ là thông tin không có trong kho tài liệu nhóm hiện tại, không tự bịa số trang hay tên tệp.</td><td><strong>Must</strong></td><td><code>BR-05</code></td></tr>
<tr><td><code>FR-RAG-12</code></td><td>Hiển thị trạng thái suy luận trực quan theo thời gian thực (<code>AI đang tìm trong kho tài liệu nhóm...</code> → <code>AI đang tổng hợp câu trả lời...</code>).</td><td><strong>Should</strong></td><td><code>(Chuẩn hóa BA)</code></td></tr>
</tbody></table></div>

<h3>5.5. Phân hệ CHAT — Giao tiếp Nhóm Thời gian thực (Realtime Group Chat)</h3>
<div class="table-wrap"><table class="req-table"><thead><tr><th>Mã</th><th>Mô tả yêu cầu chức năng</th><th>Ưu tiên</th><th>Nguồn</th></tr></thead><tbody>
<tr><td><code>FR-CHAT-01</code></td><td>Nhắn tin văn bản tức thời giữa các thành viên trong nhóm thông qua giao thức <strong>WebSocket</strong> mà không cần tải lại trang.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.3]</code></td></tr>
<tr><td><code>FR-CHAT-02</code></td><td>Chia sẻ nhanh tệp tin trực tiếp vào luồng chat (có tùy chọn lưu đồng bộ luôn vào kho tài liệu nhóm để không bị thất lạc).</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.3]</code> + <code>(Chuẩn hóa BA)</code></td></tr>
<tr><td><code>FR-CHAT-03</code></td><td>Đính kèm thẻ liên kết tới một tài liệu (hoặc một trang tài liệu cụ thể) đang mở trên trình xem vào tin nhắn thảo luận.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.3]</code></td></tr>
<tr><td><code>FR-CHAT-04</code></td><td>Nhận diện và tô sáng (highlight) cú pháp <code>@AI</code> ngay trong ô nhập chat kèm gợi ý lệnh nhanh.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.3]</code></td></tr>
<tr><td><code>FR-CHAT-05</code></td><td>Lưu trữ toàn bộ lịch sử trò chuyện vào cơ sở dữ liệu và hỗ trợ tải phân trang (lazy load).</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §3]</code></td></tr>
<tr><td><code>FR-CHAT-06</code></td><td>Trả lời một tin nhắn cụ thể (Reply) và nhắc tên thành viên (<code>@mention</code>).</td><td><strong>Should</strong></td><td><code>(Chuẩn hóa BA)</code></td></tr>
<tr><td><code>FR-CHAT-07</code></td><td>Hiển thị chỉ báo trạng thái kết nối WebSocket, danh sách thành viên đang trực tuyến và hiệu ứng <em>"đang nhập..."</em>.</td><td><strong>Should</strong></td><td><code>(Chuẩn hóa BA)</code></td></tr>
<tr><td><code>FR-CHAT-08</code></td><td>Tự động kết nối lại (Auto-reconnect) khi mạng chập chờn và chống gửi trùng tin nhắn thông qua mã <code>client_msg_id</code>.</td><td><strong>Must</strong></td><td><code>(Chuẩn hóa BA)</code></td></tr>
</tbody></table></div>

<h3>5.6. Phân hệ TODO — Quản lý Công việc, Tiến độ Nhóm &amp; Bóc tách To-Do Tự động</h3>
<div class="table-wrap"><table class="req-table"><thead><tr><th>Mã</th><th>Mô tả yêu cầu chức năng</th><th>Ưu tiên</th><th>Nguồn</th></tr></thead><tbody>
<tr><td><code>FR-TODO-01</code></td><td>Khởi tạo đầu việc mới với các thuộc tính: Tiêu đề công việc, Mô tả chi tiết, Người phụ trách (<code>Assignee</code>), Thời hạn hoàn thành (<code>Deadline</code>), Mức độ ưu tiên (<code>Thấp</code> / <code>Trung bình</code> / <code>Cao</code>).</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.4]</code></td></tr>
<tr><td><code>FR-TODO-02</code></td><td>Phân công đầu việc cho thành viên cụ thể trong nhóm và cho phép thay đổi người phụ trách.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.4]</code></td></tr>
<tr><td><code>FR-TODO-03</code></td><td>Thiết lập và cảnh báo thời hạn (<code>Deadline</code>): tự động đánh dấu màu cảnh báo cho các đầu việc sắp đến hạn hoặc đã quá hạn.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.4]</code></td></tr>
<tr><td><code>FR-TODO-04</code></td><td>Cập nhật trạng thái hoàn thành trực quan theo 3 trạng thái: <strong>Cần làm (<code>Todo</code>) → Đang thực hiện (<code>In Progress</code>) → Đã hoàn thành (<code>Done</code>)</strong>, kèm tích chọn nhanh (checkbox) giống Microsoft To Do.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.4; DOCX Q1]</code></td></tr>
<tr><td><code>FR-TODO-05</code></td><td>Đồng bộ bảng tiến độ nhóm theo thời gian thực qua WebSocket kèm thanh phần trăm (%) hoàn thành đồ án.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.4, §3]</code></td></tr>
<tr><td><code>FR-TODO-06</code></td><td><strong>Trích xuất và gợi ý danh sách công việc tự động từ nội dung thảo luận nhóm:</strong> Chọn tin nhắn/đoạn chat và bấm <em>"✨ Trích xuất To-Do"</em>, AI tự động đề xuất danh sách việc cần làm.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.4; DOCX Q1, Q4]</code></td></tr>
<tr><td><code>FR-TODO-07</code></td><td><strong>Trích xuất và gợi ý danh sách công việc tự động từ tệp đề cương đồ án môn học:</strong> Bấm <em>"📋 Bóc tách công việc từ đề cương"</em>, AI đọc nội dung tệp và sinh ra danh sách các hạng mục công việc theo từng giai đoạn.</td><td><strong>Must</strong></td><td><code>[Nguồn: PDF §2.4; DOCX Q1, Q4]</code></td></tr>
<tr><td><code>FR-TODO-08</code></td><td><strong>Hộp thoại duyệt và tạo hàng loạt (Review &amp; Batch Create To-Do):</strong> Chỉnh sửa tiêu đề, gán người phụ trách, chọn deadline, tích chọn các mục muốn lấy và bấm <em>"Xác nhận tạo"</em> để lưu hàng loạt.</td><td><strong>Must</strong></td><td><code>BR-07</code></td></tr>
<tr><td><code>FR-TODO-09</code></td><td>Bộ lọc thông minh trên bảng công việc: lọc theo <em>"Việc của tôi"</em>, theo từng thành viên, theo trạng thái hoặc theo nguồn tạo.</td><td><strong>Should</strong></td><td><code>(Chuẩn hóa BA)</code></td></tr>
<tr><td><code>FR-TODO-10</code></td><td>Truy vết nguồn gốc công việc (<code>Source Traceability</code>): Mỗi đầu việc tạo từ AI giữ liên kết ngược về tin nhắn chat hoặc trang tài liệu đề cương gốc.</td><td><strong>Should</strong></td><td><code>(Chuẩn hóa BA)</code></td></tr>
</tbody></table></div>

<h3>5.7. Phân hệ SYS — Yêu cầu Xuyên suốt</h3>
<div class="table-wrap"><table class="req-table"><thead><tr><th>Mã</th><th>Mô tả yêu cầu chức năng</th><th>Ưu tiên</th></tr></thead><tbody>
<tr><td><code>FR-SYS-01</code></td><td>Tìm kiếm nhanh hợp nhất trong phạm vi nhóm (tìm theo từ khóa trên cả tên tài liệu, tin nhắn chat và tiêu đề công việc).</td><td><strong>Should</strong></td></tr>
<tr><td><code>FR-SYS-02</code></td><td>Thông báo nhanh trong ứng dụng (Toast / Badge): khi tài liệu lập chỉ mục AI xong, khi có tin nhắn <code>@mention</code>, hoặc khi được giao việc mới.</td><td><strong>Should</strong></td></tr>
<tr><td><code>FR-SYS-03</code></td><td>Nút <em>"Hướng dẫn kịch bản Demo"</em> ngay trên thanh công cụ trên cùng, giúp Giám khảo hoặc sinh viên mới nắm được luồng 4 bước chỉ trong 30 giây.</td><td><strong>Should</strong></td></tr>
</tbody></table></div>`
});
