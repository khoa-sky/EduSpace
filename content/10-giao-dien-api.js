window.EDU_SPACE.register({
  id: "10-giao-dien-api",
  title: "Giao diện & API",
  group: "ky-thuat",
  order: 10,
  html: `<h2>10. THIẾT KẾ GIAO DIỆN (UI WIREFRAME), HỢP ĐỒNG API &amp; WEBSOCKET</h2>

<h3>10.1. Bố cục Giao diện Không gian làm việc 3 Vùng Thích ứng (<code>S3 — 3-Pane Adaptive Layout</code>)</h3>
<p>Để hiển thị mượt mà trên cả màn hình laptop sinh viên (<code>1366×768</code>) lẫn máy chiếu hội trường (<code>1920×1080</code>), màn hình chính của EduSpace được thiết kế theo cấu trúc 3 vùng cố định chiều cao <code>100vh</code>:</p>
<pre><code>+----------------------------------------------------------------------------------------------------+
| [E] EduSpace   | Nhóm: Đồ án CNPM - Nhóm 04 (CS301) [v] | [🔍 Tìm nhanh (/)] | [✨ Kịch bản Demo] [👤 Minh] |
+----------------------+----------------------------------------------+------------------------------+
| CỘT TRÁI (250px)     | VÙNG GIỮA: TRÌNH XEM TÀI LIỆU (Linh hoạt ~50%)| CỘT PHẢI (400px - Tab/Split) |
| [Có thể thu gọn]     |                                              | [💬 Thảo luận] [✅ Công việc] |
|                      | 📄 GiaoTrinh_CNPM.pdf      [Trang 12 / 85]   |------------------------------|
| 📁 THƯ MỤC TÀI LIỆU  | [🔍-] [100%] [🔍+] [🔗 Đính kèm] [📋 Tách việc]| 👤 Lan (08:15):              |
|  v 📂 01. Đề cương   | +------------------------------------------+ |   @AI Mô hình Agile trong  |
|     📘 DeCuong.docx  | |                                          | |   giáo trình gồm mấy bước? |
|        [✅ AI Sẵn sàng]| |        NỘI DUNG TRANG 12 TÀI LIỆU        | |                              |
|  v 📂 02. Bài giảng  | |                                          | | 🤖 Trợ lý @AI (08:15):       |
|     📕 GiaoTrinh.pdf | |   "2.3. Quy trình phát triển Agile...    | |   Theo giáo trình, quy     |
|        [✅ AI Sẵn sàng]| |    bao gồm các vòng lặp Sprint kéo dài   | |   trình Agile gồm 4 giai   |
|     📙 Slide_C1.pptx | |    từ 1 đến 4 tuần..." &lt;- [HIGHLIGHT]    | |   đoạn lặp Sprint...       |
|        [⏳ Đang xử lý] | |                                          | |   +----------------------+ |
|                      | +------------------------------------------+ |   | 📌 GiaoTrinh.pdf-Tr.12| |
| [+ Tạo thư mục]      | 💡 Đang mở từ trích dẫn của @AI (Trang 12)   |   +----------------------+ |
| [⬆️ Tải tài liệu lên]|                                              |   [✨ Tạo To-Do từ tin này] |
|                      |                                              |------------------------------|
| 👥 THÀNH VIÊN (4/4)  |                                              | [Gõ tin nhắn hoặc @AI...  ] |
| 🟢 Minh (Leader)     |                                              | [📎 File] [@AI]      [Gửi ➤] |
+----------------------+----------------------------------------------+------------------------------+</code></pre>

<h3>10.2. Danh sách các Màn hình &amp; Hộp thoại (Screen Inventory)</h3>
<div class="table-wrap"><table><thead><tr><th>Mã</th><th>Tên màn hình / Hộp thoại</th><th>Mô tả thành phần chính</th><th>TV Phụ trách</th></tr></thead><tbody>
<tr><td><strong>S1</strong></td><td>Đăng nhập / Đăng ký &amp; <strong>1-Click Demo Login</strong></td><td>Form Email/Mật khẩu + Khung nổi bật <em>"Đăng nhập nhanh dành cho Ban Giám Khảo (1-Click)"</em>.</td><td>TV2 (FE1)</td></tr>
<tr><td><strong>S2</strong></td><td>Danh sách Không gian nhóm (Workspace Hub)</td><td>Danh sách các nhóm môn học đang tham gia, nút <em>"Tạo nhóm mới"</em>, ô <em>"Nhập mã mời tham gia"</em>.</td><td>TV2 (FE1)</td></tr>
<tr><td><strong>S3</strong></td><td>Không gian làm việc chính (3-Pane Workspace)</td><td>Bố cục 3 cột hợp nhất: Cây thư mục (Trái) – Trình xem tài liệu (Giữa) – Chat &amp; To-Do (Phải).</td><td>TV2 &amp; TV3</td></tr>
<tr><td><strong>S4</strong></td><td>Trình xem Tài liệu Trực tiếp (Document Viewer)</td><td>Hiển thị PDF/DOCX/Slide ngay trên trình duyệt, thanh điều hướng trang, nút phóng to/thu nhỏ, nút <em>"📋 Bóc tách công việc"</em>.</td><td>TV2 (FE1)</td></tr>
<tr><td><strong>S5</strong></td><td>Khung Chat Nhóm Realtime &amp; <code>@AI</code></td><td>Luồng tin nhắn thời gian thực, thanh gợi ý lệnh khi gõ <code>@AI</code>, thẻ trích dẫn bấm được, nút <em>"✨ Trích xuất To-Do"</em>.</td><td>TV3 (FE2)</td></tr>
<tr><td><strong>S6</strong></td><td>Bảng Trợ lý AI Chuyên sâu (AI Knowledge Panel)</td><td>Tab phụ bên cạnh Trình xem tài liệu dành cho nhu cầu tóm tắt toàn bộ chương, giải thích thuật ngữ.</td><td>TV3 (FE2)</td></tr>
<tr><td><strong>S7</strong></td><td>Bảng Quản lý Công việc &amp; Tiến độ (To-Do Board)</td><td>Chế độ xem Danh sách và Bảng 3 cột (<code>Cần làm</code> / <code>Đang làm</code> / <code>Hoàn thành</code>), thanh tiến độ %, bộ lọc và nhãn truy vết nguồn.</td><td>TV3 (FE2)</td></tr>
<tr><td><strong>S8</strong></td><td>Hộp thoại Duyệt Gợi ý Công việc từ AI (Review Modal)</td><td>Bảng chỉnh sửa tiêu đề, chọn thành viên phụ trách, chỉnh hạn chót, tích chọn các đầu việc AI vừa bóc tách trước khi bấm <em>"Xác nhận tạo"</em>.</td><td>TV3 (FE2)</td></tr>
<tr><td><strong>S9</strong></td><td>Hộp thoại Quản lý Thành viên &amp; Mã mời</td><td>Xem danh sách thành viên, sao chép mã mời/link mời, làm mới mã mời, phân quyền Leader/Member.</td><td>TV2 (FE1)</td></tr>
</tbody></table></div>

<h3>10.3. Hợp đồng RESTful API (API Specification)</h3>
<div class="table-wrap"><table><thead><tr><th>Phân hệ</th><th>Phương thức &amp; Endpoint</th><th>Mô tả chức năng</th><th>Quyền truy cập</th></tr></thead><tbody>
<tr><td><strong>Auth</strong></td><td><code>POST /api/auth/register</code></td><td>Đăng ký tài khoản sinh viên mới</td><td>Công khai</td></tr>
<tr><td><strong>Auth</strong></td><td><code>POST /api/auth/login</code></td><td>Đăng nhập bằng Email &amp; Mật khẩu, nhận JWT</td><td>Công khai</td></tr>
<tr><td><strong>Auth</strong></td><td><code>POST /api/auth/demo-login</code></td><td>Đăng nhập nhanh 1-Click vào tài khoản Demo (<code>role: leader | member</code>)</td><td>Công khai</td></tr>
<tr><td><strong>Auth</strong></td><td><code>GET /api/auth/me</code></td><td>Lấy thông tin người dùng hiện tại</td><td>Đã đăng nhập</td></tr>
<tr><td><strong>Workspace</strong></td><td><code>GET /api/workspaces</code></td><td>Lấy danh sách không gian nhóm của người dùng</td><td>Đã đăng nhập</td></tr>
<tr><td><strong>Workspace</strong></td><td><code>POST /api/workspaces</code></td><td>Tạo không gian nhóm mới (tự sinh mã mời + thư mục mẫu)</td><td>Đã đăng nhập</td></tr>
<tr><td><strong>Workspace</strong></td><td><code>GET /api/workspaces/{ws_id}</code></td><td>Lấy chi tiết nhóm, danh sách thành viên và thống kê nhanh</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>Workspace</strong></td><td><code>PATCH /api/workspaces/{ws_id}</code></td><td>Cập nhật thông tin nhóm hoặc làm mới mã mời</td><td>Nhóm trưởng</td></tr>
<tr><td><strong>Workspace</strong></td><td><code>POST /api/workspaces/join</code></td><td>Tham gia nhóm bằng <code>invite_code</code></td><td>Đã đăng nhập</td></tr>
<tr><td><strong>Workspace</strong></td><td><code>DELETE /api/workspaces/{ws_id}/members/{uid}</code></td><td>Xóa thành viên khỏi nhóm</td><td>Nhóm trưởng</td></tr>
<tr><td><strong>Folder</strong></td><td><code>GET /api/workspaces/{ws_id}/folders</code></td><td>Lấy toàn bộ cây thư mục của nhóm</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>Folder</strong></td><td><code>POST /api/workspaces/{ws_id}/folders</code></td><td>Tạo thư mục chuyên đề mới</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>Folder</strong></td><td><code>PATCH /api/folders/{folder_id}</code></td><td>Đổi tên hoặc di chuyển thư mục</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>Folder</strong></td><td><code>DELETE /api/folders/{folder_id}</code></td><td>Xóa thư mục rỗng</td><td>Leader / Người tạo</td></tr>
<tr><td><strong>Document</strong></td><td><code>POST /api/workspaces/{ws_id}/documents</code></td><td>Tải lên tài liệu (Multipart) → Kích hoạt chuẩn hóa PDF &amp; RAG</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>Document</strong></td><td><code>GET /api/workspaces/{ws_id}/documents</code></td><td>Danh sách tài liệu (lọc theo <code>folder_id</code>, <code>tag</code>, <code>q</code>)</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>Document</strong></td><td><code>GET /api/documents/{doc_id}</code></td><td>Xem chi tiết metadata và trạng thái lập chỉ mục của tài liệu</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>Document</strong></td><td><code>GET /api/documents/{doc_id}/preview</code></td><td>Stream bản PDF chuẩn hóa để xem trực tiếp trên trình duyệt</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>Document</strong></td><td><code>GET /api/documents/{doc_id}/download</code></td><td>Tải xuống tệp gốc nguyên bản (<code>.pdf</code>, <code>.docx</code>, <code>.pptx</code>)</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>Document</strong></td><td><code>DELETE /api/documents/{doc_id}</code></td><td>Xóa tài liệu + xóa toàn bộ chunks &amp; vectors trong ChromaDB</td><td>Leader / Người tải</td></tr>
<tr><td><strong>AI RAG</strong></td><td><code>POST /api/workspaces/{ws_id}/ai/query</code></td><td>Hỏi đáp AI trực tiếp, trả về câu trả lời + mảng trích dẫn trang</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>AI RAG</strong></td><td><code>POST /api/workspaces/{ws_id}/ai/summarize</code></td><td>Tóm tắt một tài liệu hoặc tổng hợp cuộc thảo luận chat gần nhất</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>AI RAG</strong></td><td><code>POST /api/workspaces/{ws_id}/ai/extract-todos</code></td><td>Phân tích tài liệu đề cương hoặc đoạn chat để trả về danh sách gợi ý To-Do</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>Chat</strong></td><td><code>GET /api/workspaces/{ws_id}/messages</code></td><td>Lấy lịch sử tin nhắn chat (phân trang theo <code>before_id</code>, <code>limit</code>)</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>To-Do</strong></td><td><code>GET /api/workspaces/{ws_id}/todos</code></td><td>Lấy danh sách công việc (lọc theo <code>assignee_id</code>, <code>status</code>)</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>To-Do</strong></td><td><code>POST /api/workspaces/{ws_id}/todos</code></td><td>Tạo 01 đầu việc thủ công</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>To-Do</strong></td><td><code>POST /api/workspaces/{ws_id}/todos/batch</code></td><td><strong>Tạo hàng loạt đầu việc</strong> sau khi người dùng duyệt gợi ý từ AI</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>To-Do</strong></td><td><code>PATCH /api/todos/{todo_id}</code></td><td>Cập nhật trạng thái (<code>todo</code>/<code>in_progress</code>/<code>done</code>), người nhận, hạn chót</td><td>Thành viên nhóm</td></tr>
<tr><td><strong>To-Do</strong></td><td><code>DELETE /api/todos/{todo_id}</code></td><td>Xóa đầu việc</td><td>Leader / Người tạo</td></tr>
<tr><td><strong>System</strong></td><td><code>GET /api/health</code></td><td>Kiểm tra trạng thái hoạt động của API, DB, ChromaDB và LLM</td><td>Công khai</td></tr>
</tbody></table></div>

<h3>10.4. Hợp đồng Sự kiện WebSocket (Realtime Events)</h3>
<p><strong>Kết nối:</strong> <code>wss://&lt;host&gt;/ws/workspaces/{ws_id}?token=&lt;jwt_access_token&gt;</code></p>
<div class="table-wrap"><table><thead><tr><th>Chiều</th><th>Tên sự kiện (<code>event</code>)</th><th>Cấu trúc Payload chính</th><th>Mô tả</th></tr></thead><tbody>
<tr><td><strong>Client → Server</strong></td><td><code>chat.send</code></td><td><code>{ "client_msg_id": "uuid", "content": "...", "attachments": [], "reply_to_id": null }</code></td><td>Gửi tin nhắn chat hoặc câu hỏi có chứa <code>@AI</code></td></tr>
<tr><td><strong>Client → Server</strong></td><td><code>chat.typing</code></td><td><code>{ "is_typing": true }</code></td><td>Báo hiệu người dùng đang gõ phím</td></tr>
<tr><td><strong>Server → Client</strong></td><td><code>chat.message</code></td><td><code>{ "id": "msg_1", "client_msg_id": "uuid", "sender": {...}, "content": "...", "msg_type": "text" }</code></td><td>Phát tin nhắn mới cho toàn bộ thành viên trong phòng</td></tr>
<tr><td><strong>Server → Client</strong></td><td><code>ai.status</code></td><td><code>{ "query_msg_id": "msg_1", "state": "retrieving | generating | error", "detail": "..." }</code></td><td>Cập nhật trạng thái suy luận của <code>@AI</code> theo thời gian thực</td></tr>
<tr><td><strong>Server → Client</strong></td><td><code>ai.response</code></td><td><code>{ "id": "msg_2", "query_msg_id": "msg_1", "content": "...", "msg_type": "ai_response", "citations": [...] }</code></td><td>Phát câu trả lời của <code>@AI</code> kèm danh sách thẻ trích dẫn bấm được</td></tr>
<tr><td><strong>Server → Client</strong></td><td><code>document.indexed</code></td><td><code>{ "document_id": "doc_1", "file_name": "BaiGiang.pptx", "status": "indexed", "page_count": 28 }</code></td><td>Báo hiệu tài liệu đã chuẩn hóa và lập chỉ mục AI xong</td></tr>
<tr><td><strong>Server → Client</strong></td><td><code>todo.updated</code></td><td><code>{ "action": "created | updated | deleted | batch_created", "items": [...] }</code></td><td>Đồng bộ tức thời bảng công việc To-Do cho cả nhóm</td></tr>
<tr><td><strong>Server → Client</strong></td><td><code>presence.state</code></td><td><code>{ "online_user_ids": ["u1", "u2"] }</code></td><td>Cập nhật danh sách thành viên đang trực tuyến</td></tr>
</tbody></table></div>`
});
