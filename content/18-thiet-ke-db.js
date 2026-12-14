window.EDU_SPACE.register({
  id: '18-thiet-ke-db',
  title: 'Thiết kế DB chi tiết',
  group: 'backend',
  order: 18,
  html: `<header class="section-heading">
<span class="section-eyebrow">EduSpace / Database</span>
<h1>Thiết kế database</h1>
<p>Từ 10 thực thể trong spec đến các ràng buộc, chỉ mục và quy tắc lưu trữ cần hoàn thiện trước khi viết API.</p>
<nav class="section-links" aria-label="Tài liệu liên quan"><a href="#/09-mo-hinh-du-lieu">Xem ERD hiện có</a><a href="#/19-backend-checklist">Checklist Backend</a><a href="#/10-giao-dien-api">API & WebSocket</a></nav>
</header>
<blockquote><p><strong>Trạng thái: thiết kế để triển khai.</strong> Nội dung nền lấy từ spec §4, §9, §20. Kiểu dữ liệu vật lý, trường bổ sung và chính sách xóa bên dưới là <strong>đề xuất kỹ thuật cần nhóm duyệt</strong>, chưa phải migration hay database đang chạy.</p></blockquote>

<h2>1. Lựa chọn và quy ước dữ liệu</h2>
<div class="table-wrap"><table><thead><tr><th>Hạng mục</th><th>Thiết kế</th></tr></thead><tbody>
<tr><td>Database</td><td>PostgreSQL khi deploy; SQLite WAL cho phát triển. Cấu hình qua DATABASE_URL; không cần chạy đồng thời cả hai.</td></tr>
<tr><td>ORM & migration</td><td>Đề xuất SQLAlchemy + Alembic. Tạo và thay đổi schema bằng migration có phiên bản.</td></tr>
<tr><td>Khóa chính</td><td>Đề xuất UUID; PostgreSQL dùng UUID, SQLite lưu chuỗi tương đương. Không dùng email hoặc tên file làm khóa.</td></tr>
<tr><td>Thời gian</td><td>Đề xuất lưu UTC, PostgreSQL dùng TIMESTAMPTZ; hiển thị giờ Việt Nam ở frontend. Deadline của spec là DATE.</td></tr>
<tr><td>JSON</td><td>PostgreSQL dùng JSONB, SQLite dùng JSON được kiểm tra tại ứng dụng; tránh truyền chuỗi JSON lồng JSON.</td></tr>
<tr><td>Phân tách dữ liệu</td><td>Dữ liệu thuộc nhóm phải có workspace_id hoặc được truy ngược qua bản ghi cha; kiểm tra membership trước truy xuất.</td></tr>
<tr><td>Đường dẫn tệp</td><td>Lưu khóa/đường dẫn tương đối do server tạo. Chỉ cấp tệp sau xác thực; không công khai thư mục storage.</td></tr>
<tr><td>Giá trị trạng thái</td><td>Đề xuất dùng chuỗi có CHECK thay cho enum riêng PostgreSQL để dễ tương thích SQLite.</td></tr>
</tbody></table></div>

<h2>2. Từ điển dữ liệu 10 bảng</h2>
<p>PK: khóa chính · FK: khóa ngoại · UQ: duy nhất · ?: được phép rỗng. Các trường không có ? được đề xuất bắt buộc, trừ khi có quy tắc riêng bên dưới.</p>
<div class="db-schema-grid">
<section class="db-schema"><h3>USER · Tài khoản</h3><p><code>id UUID PK</code><br>email VARCHAR(254) UQ<br>password_hash TEXT<br>full_name VARCHAR(150)<br>avatar_url TEXT ?<br>created_at TIMESTAMP</p><p><strong>Ràng buộc:</strong> chuẩn hóa email trước khi kiểm tra trùng; chỉ lưu mật khẩu đã băm. Không trả password_hash qua API.</p></section>
<section class="db-schema"><h3>WORKSPACE · Nhóm môn học</h3><p><code>id UUID PK</code><br>name VARCHAR(200)<br>course_code VARCHAR(50) ?<br>course_name VARCHAR(200) ?<br>semester VARCHAR(50) ?<br>description TEXT ?<br>owner_id UUID FK → USER<br>invite_code VARCHAR(64) UQ<br>created_at TIMESTAMP</p><p><strong>Ràng buộc:</strong> tạo nhóm và Membership leader trong một transaction; mã mời ngẫu nhiên, có thể thu hồi.</p></section>
<section class="db-schema"><h3>MEMBERSHIP · Thành viên</h3><p><code>id UUID PK</code><br>workspace_id UUID FK → WORKSPACE<br>user_id UUID FK → USER<br>role VARCHAR(20)<br>joined_at TIMESTAMP</p><p><strong>Ràng buộc:</strong> UQ(workspace_id, user_id); role chỉ leader/member. Không xóa hoặc hạ quyền chủ nhóm khi chưa bàn giao quyền sở hữu.</p></section>
<section class="db-schema"><h3>FOLDER · Thư mục</h3><p><code>id UUID PK</code><br>workspace_id UUID FK → WORKSPACE<br>parent_id UUID FK → FOLDER ?<br>name VARCHAR(200)<br>sort_order INTEGER<br>created_at TIMESTAMP<br><strong>Đề xuất thêm:</strong> created_by UUID FK → USER</p><p><strong>Ràng buộc:</strong> thư mục cha cùng nhóm; không tự làm cha, không tạo vòng lặp khi di chuyển. created_by cần cho quyền xóa thư mục rỗng do chính mình tạo trong spec.</p></section>
<section class="db-schema"><h3>DOCUMENT · Tài liệu</h3><p><code>id UUID PK</code><br>workspace_id UUID FK → WORKSPACE<br>folder_id UUID FK → FOLDER ?<br>uploader_id UUID FK → USER<br>file_name VARCHAR(255)<br>file_ext VARCHAR(10)<br>size_bytes BIGINT<br>original_path TEXT<br>preview_pdf_path TEXT ?<br>tags_json JSON<br>status VARCHAR(30)<br>page_count INTEGER ?<br>created_at TIMESTAMP</p><p><strong>Ràng buộc:</strong> folder cùng nhóm; size_bytes ≥ 0; page_count dương khi có. Đề xuất trạng thái uploaded / converting / indexing / indexed / failed / deleting và thêm error_code, updated_at để theo dõi xử lý.</p></section>
<section class="db-schema"><h3>DOCUMENT_CHUNK · Đoạn RAG</h3><p><code>id UUID PK</code><br>workspace_id UUID FK → WORKSPACE<br>document_id UUID FK → DOCUMENT<br>page_number INTEGER<br>chunk_index INTEGER<br>content TEXT<br>vector_id VARCHAR(200)</p><p><strong>Ràng buộc:</strong> cùng workspace với tài liệu; trang ≥ 1; chunk_index ≥ 0; đề xuất UQ(document_id, page_number, chunk_index). Lưu cùng mã định danh với metadata vector để ánh xạ nguồn.</p></section>
<section class="db-schema"><h3>CHAT_MESSAGE · Tin nhắn</h3><p><code>id UUID PK</code><br>workspace_id UUID FK → WORKSPACE<br>sender_id UUID FK → USER ?<br>client_msg_id VARCHAR(100) ?<br>content TEXT<br>msg_type VARCHAR(30)<br>citations_json JSON ?<br>reply_to_id UUID FK → CHAT_MESSAGE ?<br>created_at TIMESTAMP</p><p><strong>Ràng buộc:</strong> đề xuất sender rỗng cho tin AI/hệ thống; bắt buộc sender cho tin người dùng. Reply phải cùng nhóm. UQ(workspace_id, sender_id, client_msg_id) cho tin client; client_msg_id bắt buộc với chat.send để chống gửi trùng.</p></section>
<section class="db-schema"><h3>MESSAGE_ATTACHMENT · Đính kèm</h3><p><code>id UUID PK</code><br>message_id UUID FK → CHAT_MESSAGE<br>document_id UUID FK → DOCUMENT<br>target_page INTEGER ?<br>file_name VARCHAR(255)</p><p><strong>Ràng buộc:</strong> tài liệu và tin nhắn cùng nhóm; target_page trong phạm vi tài liệu. Tên tệp là thông tin hiển thị, không dùng để xác định quyền.</p></section>
<section class="db-schema"><h3>TODO_ITEM · Công việc</h3><p><code>id UUID PK</code><br>workspace_id UUID FK → WORKSPACE<br>title VARCHAR(300)<br>description TEXT ?<br>assignee_id UUID FK → USER ?<br>created_by UUID FK → USER<br>due_date DATE ?<br>priority VARCHAR(20)<br>status VARCHAR(20)<br>source_type VARCHAR(20)<br>source_doc_id UUID FK → DOCUMENT ?<br>source_page INTEGER ?<br>source_msg_id UUID FK → CHAT_MESSAGE ?<br>created_at TIMESTAMP</p><p><strong>Ràng buộc:</strong> người nhận thuộc nhóm; đề xuất status todo/doing/done, priority low/medium/high, source_type manual/document/chat. Kiểm tra các trường nguồn tương ứng và cùng nhóm. Đề xuất thêm updated_at hoặc version để xử lý sửa đồng thời.</p></section>
<section class="db-schema"><h3>AI_QUERY_LOG · Nhật ký AI</h3><p><code>id UUID PK</code><br>workspace_id UUID FK → WORKSPACE<br>user_id UUID FK → USER<br>question TEXT<br>retrieved_chunk_ids JSON<br>answer TEXT ?<br>latency_ms INTEGER ?<br>status VARCHAR(30)<br>created_at TIMESTAMP</p><p><strong>Ràng buộc:</strong> không ghi API key/token vào log. Giới hạn quyền đọc và thời gian lưu nội dung hỏi đáp; chỉ gửi chunk liên quan cho LLM.</p></section>
</div>

<h2>3. Quan hệ và tính nhất quán</h2>
<div class="table-wrap"><table><thead><tr><th>Quan hệ</th><th>Cần bảo đảm</th></tr></thead><tbody>
<tr><td>User ↔ Workspace</td><td>Quan hệ nhiều–nhiều qua Membership; một người có thể giữ vai trò khác nhau ở mỗi nhóm.</td></tr>
<tr><td>Workspace → Folder / Document / Chat / To-Do</td><td>Tất cả thao tác được kiểm tra theo nhóm hiện tại; không nhận workspace_id từ client rồi tin trực tiếp.</td></tr>
<tr><td>Folder → Folder</td><td>Không tạo vòng lặp; không chuyển thư mục giữa hai nhóm trong MVP.</td></tr>
<tr><td>Document → Chunk → Vector</td><td>Cùng mã tài liệu và nhóm; tài liệu chỉ được hỏi AI sau khi lập chỉ mục thành công.</td></tr>
<tr><td>Message → Attachment / Reply</td><td>Tài liệu, tin được trả lời và tin hiện tại đều cùng nhóm.</td></tr>
<tr><td>To-Do → User / Document / Message</td><td>Người nhận thuộc nhóm; nguồn trích xuất tồn tại trong nhóm, số trang hợp lệ.</td></tr>
</tbody></table></div>
<p><strong>Đề xuất thực thi:</strong> dùng composite FK cho các tham chiếu cần ràng buộc cùng workspace, kèm unique key tương ứng ở bảng cha; service vẫn phải kiểm tra membership. SQLite phải bật PRAGMA foreign_keys=ON ở mọi kết nối. Chỉ một FK theo id không tự ngăn liên kết chéo nhóm.</p>

<h2>4. Chỉ mục và chống trùng</h2>
<div class="table-wrap"><table><thead><tr><th>Chỉ mục</th><th>Mục đích</th></tr></thead><tbody>
<tr><td>USER(email) UNIQUE</td><td>Đăng nhập và ngăn tài khoản trùng.</td></tr>
<tr><td>WORKSPACE(invite_code) UNIQUE</td><td>Tra mã mời; làm mới mã phải vô hiệu hóa mã cũ.</td></tr>
<tr><td>MEMBERSHIP(workspace_id, user_id) UNIQUE</td><td>Ngăn tham gia lặp; kiểm tra quyền nhanh.</td></tr>
<tr><td>DOCUMENT(workspace_id, folder_id, status)</td><td>Lọc danh sách tài liệu.</td></tr>
<tr><td>DOCUMENT_CHUNK(document_id, page_number)</td><td>Lấy nguồn trích dẫn theo trang.</td></tr>
<tr><td>CHAT_MESSAGE(workspace_id, created_at, id)</td><td>Đọc lịch sử bằng cursor ổn định; id dùng phân xử khi trùng thời gian.</td></tr>
<tr><td>TODO_ITEM(workspace_id, status, due_date)</td><td>Lọc công việc, thống kê tiến độ/quá hạn.</td></tr>
<tr><td>Đề xuất thêm: MEMBERSHIP(user_id), FOLDER(workspace_id, parent_id), TODO_ITEM(workspace_id, assignee_id)</td><td>Danh sách nhóm của tôi, cây thư mục, việc được giao.</td></tr>
</tbody></table></div>

<h2>5. Chính sách xóa và transaction</h2>
<ul>
<li><strong>Tạo nhóm:</strong> tạo Workspace + Membership leader + thư mục mẫu trong một transaction; lỗi thì rollback.</li>
<li><strong>Thư mục:</strong> Member chỉ xóa thư mục rỗng do mình tạo. Đề xuất MVP chặn xóa thư mục còn nội dung và yêu cầu di chuyển/xóa nội dung trước, kể cả Leader.</li>
<li><strong>Tài liệu:</strong> chuyển sang deleting và loại khỏi truy xuất ngay; xóa vector, tệp, chunk bằng tác vụ có thể thử lại. SQL rollback không hoàn tác được thao tác trên storage hoặc ChromaDB.</li>
<li><strong>Nguồn công việc:</strong> đề xuất giữ công việc khi tài liệu/tin nguồn bị xóa; dùng SET NULL và hiển thị “Nguồn đã xóa”. Cần thống nhất với composite FK để không xóa/null workspace_id.</li>
<li><strong>Tin nhắn:</strong> xóa attachment theo tin; đề xuất SET NULL cho reply_to_id khi nguồn bị xóa. Trích dẫn cũ phải báo nguồn không còn, không mở dữ liệu đã xóa.</li>
<li><strong>Thành viên rời nhóm:</strong> thu hồi quyền và WebSocket; đề xuất bỏ gán việc đang giao, giữ lịch sử tác giả. Xóa Membership không đồng nghĩa xóa User.</li>
<li><strong>Xóa nhóm:</strong> Leader xác nhận; khóa quyền truy cập trước, dọn dữ liệu SQL/vector/tệp với cơ chế thử lại và kiểm tra tồn dư.</li>
<li><strong>Quota upload:</strong> kiểm tra 50 MB/tệp và 2 GB/nhóm; cần giữ chỗ dung lượng bằng transaction/khóa thích hợp để upload đồng thời không vượt quota.</li>
<li><strong>Batch To-Do:</strong> validate toàn bộ danh sách, tạo trong một transaction, commit rồi phát sự kiện. Đề xuất idempotency key có lưu bền để tránh tạo lặp khi client thử lại.</li>
</ul>

<h2>6. Kế hoạch migration và dữ liệu mẫu</h2>
<ol>
<li><strong>M01:</strong> User, Workspace, Membership; khóa ngoại, unique email/mã mời/thành viên.</li>
<li><strong>M02:</strong> Folder, Document; created_by, trạng thái xử lý và chỉ mục tài liệu.</li>
<li><strong>M03:</strong> DocumentChunk và metadata kết nối vector.</li>
<li><strong>M04:</strong> ChatMessage, MessageAttachment và chống trùng client_msg_id.</li>
<li><strong>M05:</strong> ToDoItem, nguồn công việc và chỉ mục lọc.</li>
<li><strong>M06:</strong> AIQueryLog, bổ sung ràng buộc, dữ liệu demo và kiểm tra migration trên PostgreSQL/SQLite.</li>
</ol>
<p><strong>Seed:</strong> ít nhất hai nhóm độc lập để thử cách ly; tài khoản leader/member; PDF, DOCX, PPTX mẫu; tin nhắn, To-Do đủ ba trạng thái; chunk và vector sinh từ pipeline thật. Seed có thể chạy lại mà không tạo bản ghi trùng.</p>

<h2>7. Các quyết định cần nhóm duyệt</h2>
<ul>
<li>Bổ sung created_by cho Folder để thực thi quyền trong spec; sender_id nullable cho tin AI.</li>
<li>Chính sách xóa tài liệu/nguồn, tài khoản và chuyển quyền chủ nhóm.</li>
<li>Kiểu dữ liệu, độ dài trường, giá trị trạng thái, số Leader trong một nhóm.</li>
<li>Cơ chế retry cleanup, idempotency và quản lý migration khi chạy SQLite lẫn PostgreSQL.</li>
<li>ERD cũ là baseline; cần đồng bộ ERD, ORM, migration và API sau khi duyệt thiết kế bổ sung này.</li>
</ul>`
});
