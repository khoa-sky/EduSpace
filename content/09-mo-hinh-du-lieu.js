window.EDU_SPACE.register({
  id: "09-mo-hinh-du-lieu",
  title: "Mô hình dữ liệu",
  group: "ky-thuat",
  order: 9,
  html: `<h2>9. MÔ HÌNH DỮ LIỆU &amp; CƠ SỞ DỮ LIỆU (DATA MODEL)</h2>

<h3>9.1. Sơ đồ Quan hệ Thực thể (Entity-Relationship Diagram)</h3>
<div class="diagram"><div class="diagram-label">Sơ đồ ERD cơ sở dữ liệu EduSpace</div><pre class="mermaid-src">erDiagram
    direction LR
    USER ||--o{ MEMBERSHIP : "tham gia"
    USER ||--o{ DOCUMENT : "tải lên"
    USER ||--o{ CHAT_MESSAGE : "gửi"
    USER ||--o{ TODO_ITEM : "được giao"

    WORKSPACE ||--o{ MEMBERSHIP : "có thành viên"
    WORKSPACE ||--o{ FOLDER : "chứa thư mục"
    WORKSPACE ||--o{ DOCUMENT : "sở hữu tài liệu"
    WORKSPACE ||--o{ CHAT_MESSAGE : "lưu lịch sử chat"
    WORKSPACE ||--o{ TODO_ITEM : "quản lý công việc"
    WORKSPACE ||--o{ AI_QUERY_LOG : "ghi nhật ký AI"

    FOLDER ||--o{ FOLDER : "thư mục con"
    FOLDER ||--o{ DOCUMENT : "chứa tài liệu"

    DOCUMENT ||--o{ DOCUMENT_CHUNK : "phân đoạn RAG"
    CHAT_MESSAGE ||--o{ MESSAGE_ATTACHMENT : "đính kèm"

    USER {
        string id PK
        string email UK
        string password_hash
        string full_name
        string avatar_url
        datetime created_at
    }

    WORKSPACE {
        string id PK
        string name
        string course_code
        string course_name
        string semester
        string description
        string owner_id FK
        string invite_code UK
        datetime created_at
    }

    MEMBERSHIP {
        string id PK
        string workspace_id FK
        string user_id FK
        string role
        datetime joined_at
    }

    FOLDER {
        string id PK
        string workspace_id FK
        string parent_id FK
        string name
        int sort_order
        datetime created_at
    }

    DOCUMENT {
        string id PK
        string workspace_id FK
        string folder_id FK
        string uploader_id FK
        string file_name
        string file_ext
        int size_bytes
        string original_path
        string preview_pdf_path
        string tags_json
        string status
        int page_count
        datetime created_at
    }

    DOCUMENT_CHUNK {
        string id PK
        string workspace_id FK
        string document_id FK
        int page_number
        int chunk_index
        text content
        string vector_id
    }

    CHAT_MESSAGE {
        string id PK
        string workspace_id FK
        string sender_id FK
        string client_msg_id
        text content
        string msg_type
        text citations_json
        string reply_to_id FK
        datetime created_at
    }

    MESSAGE_ATTACHMENT {
        string id PK
        string message_id FK
        string document_id FK
        int target_page
        string file_name
    }

    TODO_ITEM {
        string id PK
        string workspace_id FK
        string title
        text description
        string assignee_id FK
        string created_by FK
        date due_date
        string priority
        string status
        string source_type
        string source_doc_id FK
        int source_page
        string source_msg_id FK
        datetime created_at
    }

    AI_QUERY_LOG {
        string id PK
        string workspace_id FK
        string user_id FK
        text question
        text retrieved_chunk_ids
        text answer
        int latency_ms
        string status
        datetime created_at
    }</pre></div>

<h3>9.2. Danh sách 10 Thực thể dữ liệu cốt lõi</h3>
<div class="table-wrap"><table><thead><tr><th>Thực thể</th><th>Thuộc tính chính</th><th>Vai trò trong hệ thống</th></tr></thead><tbody>
<tr><td><code>USER</code></td><td><code>id</code>, <code>email</code> (unique), <code>password_hash</code>, <code>full_name</code>, <code>avatar_url</code>, <code>created_at</code></td><td>Lưu tài khoản sinh viên và các tài khoản Demo sẵn cho Giám khảo.</td></tr>
<tr><td><code>WORKSPACE</code></td><td><code>id</code>, <code>name</code>, <code>course_code</code>, <code>course_name</code>, <code>semester</code>, <code>description</code>, <code>owner_id</code>, <code>invite_code</code> (unique)</td><td>Không gian làm việc nhóm theo từng môn học / đồ án.</td></tr>
<tr><td><code>MEMBERSHIP</code></td><td><code>id</code>, <code>workspace_id</code>, <code>user_id</code>, <code>role</code> (<code>leader</code>/<code>member</code>), <code>joined_at</code></td><td>Liên kết thành viên với nhóm và kiểm soát phân quyền RBAC.</td></tr>
<tr><td><code>FOLDER</code></td><td><code>id</code>, <code>workspace_id</code>, <code>parent_id</code> (nullable), <code>name</code>, <code>sort_order</code>, <code>created_at</code></td><td>Cây thư mục chuyên đề phân cấp đa tầng trong nhóm.</td></tr>
<tr><td><code>DOCUMENT</code></td><td><code>id</code>, <code>workspace_id</code>, <code>folder_id</code>, <code>uploader_id</code>, <code>file_name</code>, <code>file_ext</code>, <code>size_bytes</code>, <code>original_path</code>, <code>preview_pdf_path</code>, <code>tags_json</code>, <code>status</code>, <code>page_count</code></td><td>Quản lý tệp gốc, bản PDF chuẩn hóa để xem trên trình duyệt và trạng thái lập chỉ mục AI.</td></tr>
<tr><td><code>DOCUMENT_CHUNK</code></td><td><code>id</code>, <code>workspace_id</code>, <code>document_id</code>, <code>page_number</code>, <code>chunk_index</code>, <code>content</code>, <code>vector_id</code></td><td>Lưu từng đoạn văn bản theo trang để đối chiếu trích dẫn chính xác 100%; xóa cascade khi xóa tài liệu.</td></tr>
<tr><td><code>CHAT_MESSAGE</code></td><td><code>id</code>, <code>workspace_id</code>, <code>sender_id</code>, <code>client_msg_id</code>, <code>content</code>, <code>msg_type</code>, <code>citations_json</code>, <code>reply_to_id</code>, <code>created_at</code></td><td>Lưu lịch sử thảo luận nhóm, câu hỏi <code>@AI</code> và phản hồi của AI kèm danh sách trích dẫn.</td></tr>
<tr><td><code>MESSAGE_ATTACHMENT</code></td><td><code>id</code>, <code>message_id</code>, <code>document_id</code>, <code>target_page</code>, <code>file_name</code></td><td>Lưu tệp đính kèm hoặc thẻ liên kết trỏ tới một trang tài liệu cụ thể trong chat.</td></tr>
<tr><td><code>TODO_ITEM</code></td><td><code>id</code>, <code>workspace_id</code>, <code>title</code>, <code>description</code>, <code>assignee_id</code>, <code>created_by</code>, <code>due_date</code>, <code>priority</code>, <code>status</code>, <code>source_type</code>, <code>source_doc_id</code>, <code>source_page</code>, <code>source_msg_id</code></td><td>Quản lý đầu việc, tiến độ và giữ liên kết truy vết ngược về trang đề cương hoặc tin nhắn gốc.</td></tr>
<tr><td><code>AI_QUERY_LOG</code></td><td><code>id</code>, <code>workspace_id</code>, <code>user_id</code>, <code>question</code>, <code>retrieved_chunk_ids</code>, <code>answer</code>, <code>latency_ms</code>, <code>status</code>, <code>created_at</code></td><td>Ghi nhận tốc độ và kết quả truy vấn AI RAG để phục vụ báo cáo đo lường kiểm thử.</td></tr>
</tbody></table></div>

<h3>9.3. Các chỉ mục (Database Indexes) bắt buộc để tối ưu tốc độ</h3>
<ul>
  <li><code>idx_user_email</code> (Unique) trên <code>USER(email)</code>.</li>
  <li><code>idx_workspace_invite</code> (Unique) trên <code>WORKSPACE(invite_code)</code>.</li>
  <li><code>idx_membership_ws_user</code> (Unique) trên <code>MEMBERSHIP(workspace_id, user_id)</code>.</li>
  <li><code>idx_doc_ws_folder</code> trên <code>DOCUMENT(workspace_id, folder_id, status)</code>.</li>
  <li><code>idx_chunk_doc_page</code> trên <code>DOCUMENT_CHUNK(document_id, page_number)</code>.</li>
  <li><code>idx_chat_ws_time</code> trên <code>CHAT_MESSAGE(workspace_id, created_at DESC)</code>.</li>
  <li><code>idx_todo_ws_status</code> trên <code>TODO_ITEM(workspace_id, status, due_date)</code>.</li>
  <li><strong>ChromaDB:</strong> Đánh chỉ mục HNSW trên vector embedding; luôn lọc cứng theo metadata <code>workspace_id</code>, <code>document_id</code>, <code>page_number</code>.</li>
</ul>`
});
