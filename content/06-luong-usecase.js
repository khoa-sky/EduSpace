window.EDU_SPACE.register({
  id: "06-luong-usecase",
  title: "Luồng người dùng & Use Case",
  group: "nghiep-vu",
  order: 6,
  html: `<h2>6. LUỒNG NGƯỜI DÙNG, HỆ THỐNG SƠ ĐỒ USE CASE &amp; SEQUENCE DIAGRAMS</h2>

<h3>6.1. Luồng hoạt động cốt lõi 4 bước của sinh viên <code>[Nguồn: DOCX Q1]</code></h3>
<div class="diagram"><div class="diagram-label">Sơ đồ luồng 4 bước</div><pre class="mermaid-src">flowchart TB
    Step1["Bước 1 · Khởi tạo và Tổ chức&lt;br/&gt;Tạo không gian nhóm môn học,&lt;br/&gt;tải tài liệu (PDF, DOCX, Slide),&lt;br/&gt;xem trực tiếp trên trình duyệt"]
    Step2["Bước 2 · Thảo luận và Tương tác thông minh&lt;br/&gt;Chat nhóm realtime qua WebSocket,&lt;br/&gt;gõ @AI ngay trong luồng chat để tra cứu&lt;br/&gt;tài liệu nhóm kèm trích dẫn số trang"]
    Step3["Bước 3 · Chuyển hóa thành hành động&lt;br/&gt;AI tự động trích xuất và gợi ý&lt;br/&gt;danh sách To-Do từ cuộc thảo luận&lt;br/&gt;hoặc từ tệp đề cương đồ án"]
    Step4["Bước 4 · Theo dõi và Hoàn thành&lt;br/&gt;Nhóm trưởng phân công, đặt deadline,&lt;br/&gt;cả nhóm cập nhật tiến độ trực quan&lt;br/&gt;trên cùng một màn hình"]

    subgraph Start["Tổ chức &amp; cộng tác"]
        direction LR
        Step1 --&gt; Step2
    end
    subgraph Finish["Hành động &amp; hoàn thành"]
        direction LR
        Step3 --&gt; Step4
    end
    Start --&gt; Finish

    classDef people fill:#eaf0ff,stroke:#6c88c4,color:#233f72,stroke-width:1.5px
    classDef action fill:#edf7f5,stroke:#76a99c,color:#244f46,stroke-width:1.3px
    classDef intelligence fill:#f1edff,stroke:#9b87cd,color:#513b7c,stroke-width:1.5px
    classDef data fill:#fff5e4,stroke:#c7a66c,color:#694e24,stroke-width:1.3px
    class Step1,Step2,Step3,Step4 action</pre></div>

<h3>6.2. Danh mục 12 Use Case chuẩn hóa của hệ thống</h3>
<div class="table-wrap"><table><thead><tr><th>Mã UC</th><th>Tên Use Case</th><th>Tác nhân chính</th><th>Phân hệ</th><th>Ưu tiên</th></tr></thead><tbody>
<tr><td><code>UC-01</code></td><td>Đăng ký, Đăng nhập &amp; Đăng nhập nhanh Demo (1-Click)</td><td>Sinh viên / Giám khảo</td><td>AUTH</td><td><strong>Must</strong></td></tr>
<tr><td><code>UC-02</code></td><td>Tạo không gian nhóm môn học, Quản lý thành viên &amp; Mã mời</td><td>Nhóm trưởng / Sinh viên</td><td>WS</td><td><strong>Must</strong></td></tr>
<tr><td><code>UC-03</code></td><td>Tải lên, Chuẩn hóa PDF, Lập chỉ mục AI &amp; Xem trực tiếp tài liệu</td><td>Thành viên / Nhóm trưởng</td><td>DOC + RAG</td><td><strong>Must</strong></td></tr>
<tr><td><code>UC-04</code></td><td>Thảo luận nhóm Realtime &amp; Gọi <code>@AI</code> tra cứu kèm trích dẫn trang</td><td>Thành viên / Nhóm trưởng</td><td>CHAT + RAG</td><td><strong>Must</strong></td></tr>
<tr><td><code>UC-05</code></td><td>Hỏi đáp, Tóm tắt tài liệu &amp; Giải thích thuật ngữ tại bảng AI Panel</td><td>Thành viên / Nhóm trưởng</td><td>RAG</td><td><strong>Must</strong></td></tr>
<tr><td><code>UC-06</code></td><td>Nhờ <code>@AI</code> tổng hợp biên bản cuộc thảo luận nhóm</td><td>Thành viên / Nhóm trưởng</td><td>CHAT + RAG</td><td><strong>Should</strong></td></tr>
<tr><td><code>UC-07</code></td><td>Tạo, Phân công &amp; Cập nhật tiến độ công việc thủ công</td><td>Nhóm trưởng / Thành viên</td><td>TODO</td><td><strong>Must</strong></td></tr>
<tr><td><code>UC-08</code></td><td>Bóc tách tự động danh sách To-Do từ Đề cương hoặc Đoạn chat</td><td>Nhóm trưởng / Thành viên</td><td>TODO + RAG</td><td><strong>Must</strong></td></tr>
<tr><td><code>UC-09</code></td><td>Theo dõi bảng tiến độ tổng thể &amp; Truy vết nguồn công việc</td><td>Cả nhóm</td><td>TODO</td><td><strong>Must</strong></td></tr>
<tr><td><code>UC-10</code></td><td>Tìm kiếm &amp; Lọc tài liệu / công việc trong không gian nhóm</td><td>Thành viên / Nhóm trưởng</td><td>DOC + TODO</td><td><strong>Must</strong></td></tr>
<tr><td><code>UC-11</code></td><td>Quản lý cây thư mục chuyên đề &amp; Phân loại nhãn (<code>tag</code>) tài liệu</td><td>Thành viên / Nhóm trưởng</td><td>DOC</td><td><strong>Must</strong></td></tr>
<tr><td><code>UC-12</code></td><td>Chia sẻ nhanh tệp tin &amp; Đính kèm liên kết trang tài liệu vào Chat</td><td>Thành viên / Nhóm trưởng</td><td>CHAT + DOC</td><td><strong>Must</strong></td></tr>
</tbody></table></div>

<h3>6.3. Hệ thống Sơ đồ Use Case (Tổng thể &amp; Chi tiết theo 04 Cụm Nghiệp vụ)</h3>

<h4>6.3.1. Sơ đồ Use Case Tổng thể Hệ thống EduSpace (Master Use Case Diagram)</h4>
<div class="diagram"><div class="diagram-label">Sơ đồ Use Case Tổng thể</div><pre class="mermaid-src">flowchart LR
    subgraph Actors["Tác nhân hệ thống"]
        SV["👤 Thành viên nhóm&lt;br/&gt;(Student Member)"]
        TL["👑 Nhóm trưởng&lt;br/&gt;(Team Leader)"]
        GK["🎓 Giám khảo / GV&lt;br/&gt;(Demo Reviewer)"]
    end

    subgraph EduSpace["Hệ thống EduSpace — All-in-One Workspace"]
        direction TB
        subgraph Access["Xác thực &amp; không gian nhóm"]
        UC01(["UC-01: Đăng nhập &amp; 1-Click Demo Login"])
        UC02(["UC-02: Tạo nhóm, Quản lý thành viên &amp; Mã mời"])
        end
        subgraph Documents["Tài liệu &amp; tìm kiếm"]
        UC11(["UC-11: Quản lý cây thư mục &amp; Phân loại tài liệu"])
        UC03(["UC-03: Tải lên, Chuẩn hóa PDF &amp; Xem trực tiếp"])
        UC10(["UC-10: Tìm kiếm nhanh tài liệu &amp; công việc"])
        end
        subgraph Discussion["Thảo luận &amp; trợ lý AI"]
        UC04(["UC-04: Chat nhóm Realtime &amp; Gọi @AI trích dẫn trang"])
        UC12(["UC-12: Đính kèm tệp &amp; Liên kết trang tài liệu vào Chat"])
        UC05(["UC-05: Tóm tắt tài liệu &amp; Giải thích thuật ngữ"])
        UC06(["UC-06: Nhờ @AI tổng hợp nội dung thảo luận"])
        end
        subgraph Tasks["Công việc &amp; tiến độ"]
        UC07(["UC-07: Tạo, Phân công &amp; Cập nhật trạng thái To-Do"])
        UC08(["UC-08: AI tự động bóc tách To-Do từ Đề cương / Chat"])
        UC09(["UC-09: Theo dõi bảng tiến độ &amp; Truy vết nguồn"])
        end
    end

    TL -. "Kế thừa toàn bộ quyền&lt;br/&gt;của Thành viên" .-&gt; SV

    SV --&gt; UC01
    SV --&gt; UC11
    SV --&gt; UC03
    SV --&gt; UC10
    SV --&gt; UC04
    SV --&gt; UC12
    SV --&gt; UC05
    SV --&gt; UC06
    SV --&gt; UC07
    SV --&gt; UC08
    SV --&gt; UC09

    TL --&gt; UC02

    GK --&gt; UC01
    GK --&gt; UC03
    GK --&gt; UC04
    GK --&gt; UC08

    classDef people fill:#eaf0ff,stroke:#6c88c4,color:#233f72,stroke-width:1.5px
    classDef action fill:#edf7f5,stroke:#76a99c,color:#244f46,stroke-width:1.3px
    classDef intelligence fill:#f1edff,stroke:#9b87cd,color:#513b7c,stroke-width:1.5px
    classDef data fill:#fff5e4,stroke:#c7a66c,color:#694e24,stroke-width:1.3px
    class SV,TL,GK people
    class UC01,UC02,UC11,UC03,UC10,UC04,UC12,UC05,UC06,UC07,UC08,UC09 action</pre></div>

<h4>6.3.2. Sơ đồ Use Case Phân hệ Xác thực &amp; Không gian Nhóm (<code>AUTH</code> &amp; <code>WS</code>)</h4>
<div class="diagram"><div class="diagram-label">Use Case Phân hệ AUTH &amp; WORKSPACE</div><pre class="mermaid-src">flowchart LR
    SV["👤 Sinh viên"]
    TL["👑 Nhóm trưởng"]
    GK["🎓 Giám khảo"]

    subgraph AuthWS["Phân hệ AUTH &amp; WORKSPACE"]
        U_REG(["Đăng ký tài khoản mới"])
        U_LOG(["Đăng nhập JWT (Email/Mật khẩu)"])
        U_DEMO(["1-Click Quick Demo Login"])
        U_CREATE_WS(["Tạo Không gian nhóm môn học"])
        U_AUTO_DIR(["Tự sinh Mã mời &amp; Cây thư mục mẫu"])
        U_JOIN_WS(["Tham gia nhóm bằng Mã mời"])
        U_MNG_MEM(["Quản lý thành viên (Đổi quyền / Xóa)"])
        U_ROTATE(["Làm mới / Thu hồi Mã mời nhóm"])
    end

    SV --&gt; U_REG
    SV --&gt; U_LOG
    SV --&gt; U_CREATE_WS
    SV --&gt; U_JOIN_WS
    U_CREATE_WS -. "&lt;&lt;include&gt;&gt;" .-&gt; U_AUTO_DIR

    TL --&gt; U_MNG_MEM
    TL --&gt; U_ROTATE

    GK --&gt; U_DEMO
    U_DEMO -. "&lt;&lt;include&gt;&gt;" .-&gt; U_LOG

    classDef people fill:#eaf0ff,stroke:#6c88c4,color:#233f72,stroke-width:1.5px
    classDef action fill:#edf7f5,stroke:#76a99c,color:#244f46,stroke-width:1.3px
    classDef intelligence fill:#f1edff,stroke:#9b87cd,color:#513b7c,stroke-width:1.5px
    classDef data fill:#fff5e4,stroke:#c7a66c,color:#694e24,stroke-width:1.3px
    class SV,TL,GK people
    class U_REG,U_LOG,U_DEMO,U_CREATE_WS,U_AUTO_DIR,U_JOIN_WS,U_MNG_MEM,U_ROTATE action</pre></div>

<h4>6.3.3. Sơ đồ Use Case Phân hệ Quản lý Tài liệu &amp; Trợ lý AI RAG (<code>DOC</code> &amp; <code>RAG</code>)</h4>
<div class="diagram"><div class="diagram-label">Use Case Phân hệ DOC &amp; AI RAG</div><pre class="mermaid-src">flowchart LR
    SV["👤 Thành viên / Nhóm trưởng"]
    VDB[("🗄️ ChromaDB &amp;&lt;br/&gt;LLM API")]

    subgraph DocRag["Phân hệ TÀI LIỆU (DOC) &amp; TRỢ LÝ AI RAG"]
        U_FOLDER(["Tạo / Đổi tên / Di chuyển Thư mục chuyên đề"])
        U_UPLOAD(["Tải lên Tài liệu (PDF, DOCX, PPTX)"])
        U_CONV(["Chuyển đổi ngầm DOCX/PPTX sang PDF chuẩn"])
        U_INDEX(["Trích xuất theo trang, Chunking &amp; Embedding"])
        U_VIEW(["Xem trực tiếp Tài liệu trên trình duyệt"])
        U_ASK(["Hỏi đáp học thuật &amp; Giải thích thuật ngữ"])
        U_SUM(["Tóm tắt trọng tâm Tài liệu / Chương"])
        U_CITE(["Hiển thị Trích dẫn (Tên tệp + Số trang)"])
        U_JUMP(["Bấm Trích dẫn -&gt; Mở tệp &amp; Nhảy tới đúng Trang"])
    end

    SV --&gt; U_FOLDER
    SV --&gt; U_UPLOAD
    U_UPLOAD -. "&lt;&lt;include&gt;&gt;" .-&gt; U_CONV
    U_UPLOAD -. "&lt;&lt;include&gt;&gt;" .-&gt; U_INDEX
    U_INDEX --&gt; VDB

    SV --&gt; U_VIEW
    SV --&gt; U_ASK
    SV --&gt; U_SUM
    U_ASK -. "&lt;&lt;include&gt;&gt;" .-&gt; U_CITE
    U_SUM -. "&lt;&lt;include&gt;&gt;" .-&gt; U_CITE
    U_ASK --&gt; VDB
    U_JUMP -. "&lt;&lt;extend&gt;&gt;" .-&gt; U_CITE
    U_JUMP -. "&lt;&lt;include&gt;&gt;" .-&gt; U_VIEW

    classDef people fill:#eaf0ff,stroke:#6c88c4,color:#233f72,stroke-width:1.5px
    classDef action fill:#edf7f5,stroke:#76a99c,color:#244f46,stroke-width:1.3px
    classDef intelligence fill:#f1edff,stroke:#9b87cd,color:#513b7c,stroke-width:1.5px
    classDef data fill:#fff5e4,stroke:#c7a66c,color:#694e24,stroke-width:1.3px
    class SV people
    class U_FOLDER,U_UPLOAD,U_CONV,U_VIEW,U_JUMP action
    class U_INDEX,U_ASK,U_SUM,U_CITE intelligence
    class VDB data</pre></div>

<h4>6.3.4. Sơ đồ Use Case Phân hệ Giao tiếp Nhóm Thời gian thực (<code>CHAT</code> &amp; <code>@AI</code>)</h4>
<div class="diagram"><div class="diagram-label">Use Case Phân hệ CHAT Realtime &amp; @AI</div><pre class="mermaid-src">flowchart LR
    SV1["👤 Thành viên A"]
    SV2["👥 Cả nhóm (Online)"]
    RAG_ENGINE[["🤖 AI RAG Engine"]]

    subgraph ChatSys["Phân hệ GIAO TIẾP NHÓM REALTIME (WebSocket)"]
        U_MSG(["Gửi &amp; Nhận tin nhắn tức thời"])
        U_ATTACH(["Chia sẻ tệp tin &amp; Lưu đồng bộ vào Kho nhóm"])
        U_LINK(["Đính kèm liên kết Trang tài liệu đang đọc"])
        U_AT_AI(["Gõ lệnh @AI ngay trong luồng Chat chung"])
        U_MEETING(["Nhờ @AI tổng hợp biên bản thảo luận nhóm"])
        U_BROADCAST(["Phát câu trả lời AI + Trích dẫn cho cả phòng"])
    end

    SV1 --&gt; U_MSG
    SV1 --&gt; U_ATTACH
    SV1 --&gt; U_LINK
    SV1 --&gt; U_AT_AI
    SV1 --&gt; U_MEETING

    U_MSG --&gt; SV2
    U_LINK --&gt; SV2
    U_AT_AI -. "&lt;&lt;include&gt;&gt;" .-&gt; U_BROADCAST
    U_MEETING -. "&lt;&lt;include&gt;&gt;" .-&gt; U_BROADCAST
    U_AT_AI --&gt; RAG_ENGINE
    U_MEETING --&gt; RAG_ENGINE
    U_BROADCAST --&gt; SV2

    classDef people fill:#eaf0ff,stroke:#6c88c4,color:#233f72,stroke-width:1.5px
    classDef action fill:#edf7f5,stroke:#76a99c,color:#244f46,stroke-width:1.3px
    classDef intelligence fill:#f1edff,stroke:#9b87cd,color:#513b7c,stroke-width:1.5px
    classDef data fill:#fff5e4,stroke:#c7a66c,color:#694e24,stroke-width:1.3px
    class SV1,SV2 people
    class RAG_ENGINE,U_MSG,U_ATTACH,U_LINK action
    class U_AT_AI,U_MEETING,U_BROADCAST intelligence</pre></div>

<h4>6.3.5. Sơ đồ Use Case Phân hệ Quản lý Công việc &amp; Bóc tách To-Do (<code>TODO</code>)</h4>
<div class="diagram"><div class="diagram-label">Use Case Phân hệ QUẢN LÝ CÔNG VIỆC (TO-DO)</div><pre class="mermaid-src">flowchart LR
    SV["👤 Thành viên / Nhóm trưởng"]
    AI_EXT[["🤖 AI Task Extractor"]]

    subgraph TodoSys["Phân hệ QUẢN LÝ CÔNG VIỆC &amp; TIẾN ĐỘ (TO-DO)"]
        U_MANUAL(["Tạo đầu việc thủ công, Giao người &amp; Đặt Deadline"])
        U_EXT_DOC(["Bóc tách To-Do tự động từ tệp Đề cương đồ án"])
        U_EXT_CHAT(["Trích xuất To-Do tự động từ đoạn Thảo luận Chat"])
        U_REVIEW(["Duyệt, Chỉnh sửa &amp; Xác nhận danh sách gợi ý (Modal S8)"])
        U_BATCH(["Tạo hàng loạt đầu việc kèm Liên kết truy vết nguồn"])
        U_STATUS(["Cập nhật trạng thái (Cần làm / Đang làm / Hoàn thành)"])
        U_BOARD(["Theo dõi Bảng tiến độ &amp; Thanh % hoàn thành nhóm"])
    end

    SV --&gt; U_MANUAL
    SV --&gt; U_EXT_DOC
    SV --&gt; U_EXT_CHAT
    U_EXT_DOC --&gt; AI_EXT
    U_EXT_CHAT --&gt; AI_EXT
    U_EXT_DOC -. "&lt;&lt;include&gt;&gt;" .-&gt; U_REVIEW
    U_EXT_CHAT -. "&lt;&lt;include&gt;&gt;" .-&gt; U_REVIEW
    U_REVIEW -. "&lt;&lt;include&gt;&gt;" .-&gt; U_BATCH

    SV --&gt; U_STATUS
    SV --&gt; U_BOARD
    U_STATUS -. "&lt;&lt;include&gt;&gt;" .-&gt; U_BOARD

    classDef people fill:#eaf0ff,stroke:#6c88c4,color:#233f72,stroke-width:1.5px
    classDef action fill:#edf7f5,stroke:#76a99c,color:#244f46,stroke-width:1.3px
    classDef intelligence fill:#f1edff,stroke:#9b87cd,color:#513b7c,stroke-width:1.5px
    classDef data fill:#fff5e4,stroke:#c7a66c,color:#694e24,stroke-width:1.3px
    class SV people
    class U_MANUAL,U_REVIEW,U_BATCH,U_STATUS,U_BOARD action
    class AI_EXT,U_EXT_DOC,U_EXT_CHAT intelligence</pre></div>

<h3>6.4. Đặc tả kịch bản chi tiết 03 Use Case trọng yếu</h3>

<h4>UC-03 — Tải lên, Chuẩn hóa PDF, Lập chỉ mục AI &amp; Xem trực tiếp tài liệu</h4>
<ul>
  <li><strong>Tác nhân:</strong> Thành viên hoặc Nhóm trưởng.</li>
  <li><strong>Tiền điều kiện:</strong> Người dùng đã đăng nhập và đang ở trong một Không gian nhóm (<code>Workspace</code>).</li>
  <li><strong>Luồng sự kiện chính (Main Flow):</strong>
    <ol>
      <li>Người dùng chọn thư mục chuyên đề ở cột bên trái và bấm nút <strong>"Tải tài liệu lên"</strong> (hoặc kéo-thả tệp <code>.pdf</code>, <code>.docx</code>, <code>.pptx</code>).</li>
      <li>Hệ thống kiểm tra định dạng và dung lượng tệp (≤ 50 MB), lưu tệp gốc vào kho lưu trữ riêng của nhóm và tạo bản ghi <code>Document</code> với trạng thái <code>indexing</code>.</li>
      <li>Nếu tệp là <code>.docx</code> hoặc <code>.pptx</code>, Backend tự động gọi bộ chuyển đổi ngầm sang bản <code>PDF xem trước</code> để bảo toàn bố cục và số trang.</li>
      <li>Pipeline AI RAG trích xuất văn bản theo từng trang (<code>page_number</code>), chia thành các đoạn ngữ nghĩa (<code>DocumentChunk</code>), sinh vector embedding và lưu vào ChromaDB kèm bộ lọc <code>workspace_id</code>.</li>
      <li>Khi hoàn tất, Backend phát sự kiện WebSocket <code>document.indexed</code> xuống giao diện; trạng thái tài liệu chuyển sang <strong>"Sẵn sàng cho AI"</strong> (<code>indexed</code>).</li>
      <li>Người dùng bấm vào tên tài liệu → Trình xem ở cột giữa hiển thị ngay nội dung tài liệu trên trình duyệt, không cần tải về máy.</li>
    </ol>
  </li>
  <li><strong>Luồng ngoại lệ (Exception Flows):</strong>
    <ul>
      <li><em>2a. Tệp sai định dạng hoặc vượt quá 50 MB:</em> Hệ thống từ chối ngay tại giao diện và báo lỗi cụ thể.</li>
      <li><em>4a. Tệp bị hỏng hoặc là ảnh scan thuần không có lớp chữ:</em> Hệ thống vẫn cho phép xem trực tiếp trên trình duyệt nhưng gắn nhãn trạng thái <em>"Tài liệu dạng ảnh scan (chưa hỗ trợ trích xuất chữ)"</em>.</li>
    </ul>
  </li>
  <li><strong>Hậu điều kiện:</strong> Tài liệu sẵn sàng để cả nhóm xem trực tiếp và hỏi <code>@AI</code>.</li>
</ul>

<h4>UC-04 — Thảo luận nhóm Realtime &amp; Gọi <code>@AI</code> tra cứu kèm trích dẫn trang</h4>
<ul>
  <li><strong>Tác nhân:</strong> Thành viên hoặc Nhóm trưởng.</li>
  <li><strong>Tiền điều kiện:</strong> Nhóm đã có ít nhất 01 tài liệu ở trạng thái <code>indexed</code>.</li>
  <li><strong>Luồng sự kiện chính (Main Flow):</strong>
    <ol>
      <li>Trong khung Chat nhóm, người dùng gõ <code>@AI &lt;câu hỏi về bài học&gt;</code> và nhấn Gửi.</li>
      <li>Giao diện gửi sự kiện <code>chat.send</code> qua WebSocket lên Backend.</li>
      <li>Backend lưu tin nhắn câu hỏi vào DB và phát (<code>broadcast</code>) ngay tin nhắn này tới tất cả thành viên đang mở phòng chat.</li>
      <li>Nhận thấy tiền tố <code>@AI</code>, Backend phát sự kiện trạng thái <code>ai.status (retrieving)</code> cho cả phòng và kích hoạt AI RAG Orchestrator.</li>
      <li>RAG Orchestrator nhúng câu hỏi thành vector, truy xuất <code>top-k</code> đoạn văn bản liên quan nhất trong ChromaDB (chỉ lọc trong <code>workspace_id</code> của nhóm hiện tại).</li>
      <li>RAG Orchestrator gắn nhãn mã đoạn <code>[Chunk_ID: C1..Ck]</code> cho từng đoạn văn, gửi kèm câu hỏi và System Prompt chống bịa đặt tới LLM API.</li>
      <li>LLM trả về câu trả lời tiếng Việt cùng danh sách mã đoạn đã sử dụng; Backend ánh xạ các mã đoạn này sang thông tin chính xác <code>{document_id, file_name, page_number, snippet}</code>.</li>
      <li>Backend lưu phản hồi của AI vào bảng <code>ChatMessage</code> (<code>type = ai_response</code>) và phát sự kiện WebSocket <code>ai.response</code> tới toàn bộ thành viên trong nhóm.</li>
      <li>Người dùng bấm vào thẻ trích dẫn <code>[Tên tệp - Trang X]</code> bên dưới tin nhắn AI → Khung trình xem ở giữa mở ngay tệp đó và cuộn tới đúng <code>Trang X</code>.</li>
    </ol>
  </li>
</ul>

<h4>UC-08 — Bóc tách tự động danh sách To-Do từ Đề cương hoặc Đoạn chat</h4>
<ul>
  <li><strong>Tác nhân:</strong> Nhóm trưởng hoặc Thành viên.</li>
  <li><strong>Tiền điều kiện:</strong> Nhóm có tệp đề cương đã được lập chỉ mục hoặc có đoạn tin nhắn thảo luận phân chia công việc.</li>
  <li><strong>Luồng sự kiện chính (Main Flow):</strong>
    <ol>
      <li>Người dùng bấm nút <strong>"📋 Bóc tách công việc"</strong> trên tệp đề cương (hoặc bấm <strong>"✨ Trích xuất To-Do"</strong> trên đoạn chat).</li>
      <li>Giao diện gọi API <code>POST /api/workspaces/{id}/ai/extract-todos</code> truyền lên <code>document_id</code> (hoặc danh sách <code>message_ids</code>).</li>
      <li>Backend lấy nội dung văn bản của đề cương / đoạn chat, yêu cầu LLM phân tích theo cấu trúc JSON Schema gồm danh sách các đầu việc gợi ý (<code>title</code>, <code>description</code>, <code>suggested_assignee</code>, <code>suggested_due_date</code>, <code>priority</code>, <code>source_page</code>).</li>
      <li>Giao diện mở <strong>Hộp thoại duyệt gợi ý công việc (<code>S8</code>)</strong> hiển thị danh sách vừa bóc tách.</li>
      <li>Người dùng kiểm tra, chỉnh sửa tên việc, chọn thành viên phụ trách từ dropdown, điều chỉnh hạn chót và bỏ tích những việc không cần thiết.</li>
      <li>Người dùng bấm <strong>"Xác nhận tạo công việc"</strong> → Giao diện gọi API <code>POST /api/workspaces/{id}/todos/batch</code>.</li>
      <li>Backend lưu toàn bộ đầu việc vào DB (gắn kèm liên kết nguồn <code>source_type</code> và <code>source_ref</code>) rồi phát sự kiện WebSocket <code>todo.updated</code> để cập nhật bảng To-Do của cả nhóm.</li>
    </ol>
  </li>
</ul>

<h3>6.5. Hệ thống Biểu đồ Tuần tự (Sequence Diagrams)</h3>

<h4>6.5.1. Sequence Diagram: Đăng nhập (1-Click Demo / JWT) &amp; Khởi tạo Không gian nhóm (<code>UC-01</code>, <code>UC-02</code>)</h4>
<div class="diagram"><div class="diagram-label">Sequence Diagram UC-01 &amp; UC-02</div><pre class="mermaid-src">sequenceDiagram
    autonumber
    autonumber
    participant User as Sinh viên / Giám khảo
    participant UI as Giao diện (React)
    participant API as Backend (FastAPI)
    participant DB as PostgreSQL / SQLite

    alt Giám khảo bấm 1-Click Quick Demo Login
        User-&gt;&gt;UI: Bấm "Trải nghiệm nhanh (Vai Nhóm trưởng)"
        UI-&gt;&gt;API: POST /api/auth/demo-login {role: "leader"}
    else Sinh viên đăng nhập thông thường
        User-&gt;&gt;UI: Nhập Email &amp; Mật khẩu
        UI-&gt;&gt;API: POST /api/auth/login {email, password}
    end
    API-&gt;&gt;DB: Xác thực tài khoản &amp; Lấy thông tin User
    DB--&gt;&gt;API: Hợp lệ
    API--&gt;&gt;UI: 200 OK {access_token, user_profile}

    User-&gt;&gt;UI: Tạo Không gian nhóm môn học mới
    UI-&gt;&gt;API: POST /api/workspaces {name, course_code, semester}
    API-&gt;&gt;DB: Tạo Workspace + Gán quyền Leader + Tạo 3 thư mục mẫu
    DB--&gt;&gt;API: Trả về workspace_id &amp; invite_code
    API--&gt;&gt;UI: 201 Created (Thông tin nhóm + Cây thư mục mẫu)
    UI--&gt;&gt;User: Mở giao diện 3-Pane Workspace</pre></div>

<h4>6.5.2. Sequence Diagram: Tải lên tài liệu, Chuẩn hóa PDF và Lập chỉ mục AI RAG (<code>UC-03</code>)</h4>
<div class="diagram"><div class="diagram-label">Sequence Diagram UC-03</div><pre class="mermaid-src">sequenceDiagram
    autonumber
    autonumber
    participant SV as Sinh viên
    participant UI as Giao diện (React)
    participant API as Backend (FastAPI)
    participant CONV as Unified PDF Converter
    participant RAG as AI RAG Ingestion
    participant VDB as ChromaDB (Vector)
    participant DB as PostgreSQL / SQLite
    participant WS as WebSocket Server

    SV-&gt;&gt;UI: Chọn tệp (PDF / DOCX / PPTX) &amp; Tải lên
    UI-&gt;&gt;API: POST /api/workspaces/{id}/documents (Multipart)
    API-&gt;&gt;DB: Kiểm tra Membership &amp; Lưu Document (status = "indexing")
    API--&gt;&gt;UI: 201 Created (Trả về metadata + status "indexing")
    
    par Xử lý bất đồng bộ tại Background Worker
        alt Tệp là DOCX hoặc PPTX
            API-&gt;&gt;CONV: Chuyển đổi sang bản PDF xem trước (LibreOffice Headless)
            CONV--&gt;&gt;API: Đường dẫn tệp PDF chuẩn hóa (giữ nguyên trang/slide)
        end
        API-&gt;&gt;RAG: Trích xuất văn bản theo từng trang (page_number)
        RAG-&gt;&gt;RAG: Phân đoạn ngữ nghĩa (Chunking) + Gắn metadata (workspace_id, page)
        RAG-&gt;&gt;VDB: Sinh Vector Embedding &amp; Lưu vào Collection của nhóm
        VDB--&gt;&gt;RAG: Xác nhận lưu Vector thành công
        RAG-&gt;&gt;DB: Cập nhật Document (status = "indexed", page_count)
        RAG-&gt;&gt;WS: Thông báo hoàn tất lập chỉ mục
        WS--&gt;&gt;UI: Broadcast event "document.indexed" (status = "indexed")
    end

    SV-&gt;&gt;UI: Bấm vào tài liệu để xem trực tiếp
    UI-&gt;&gt;API: GET /api/documents/{did}/preview
    API--&gt;&gt;UI: Stream nội dung PDF chuẩn hóa
    UI--&gt;&gt;SV: Hiển thị trực tiếp trên trình duyệt (Hỗ trợ nhảy trang #page=N)</pre></div>

<h4>6.5.3. Sequence Diagram: Hỏi <code>@AI</code> ngay trong luồng Chat nhóm Realtime (<code>UC-04</code>)</h4>
<div class="diagram"><div class="diagram-label">Sequence Diagram UC-04</div><pre class="mermaid-src">sequenceDiagram
    autonumber
    autonumber
    participant SV as Sinh viên (Người hỏi)
    participant UI as Giao diện Cả Nhóm
    participant WS as WebSocket Server (FastAPI)
    participant DB as PostgreSQL / SQLite
    participant RAG as AI RAG Orchestrator
    participant VDB as ChromaDB (Theo nhóm)
    participant LLM as LLM API (Gemini)

    SV-&gt;&gt;UI: Gõ "@AI &lt;câu hỏi bài học&gt;" &amp; nhấn Gửi
    UI-&gt;&gt;WS: Event "chat.send" {client_msg_id, content}
    WS-&gt;&gt;DB: Lưu ChatMessage (type = "ai_query")
    WS--&gt;&gt;UI: Broadcast "chat.message" (Mọi thành viên thấy câu hỏi)
    WS--&gt;&gt;UI: Broadcast "ai.status" {state: "retrieving"}

    WS-&gt;&gt;RAG: Yêu cầu xử lý truy vấn (workspace_id, question)
    RAG-&gt;&gt;VDB: Truy vấn ngữ nghĩa top-k chunks (Filter: workspace_id)
    VDB--&gt;&gt;RAG: Trả về top-k chunks + metadata (doc_id, file_name, page)
    
    WS--&gt;&gt;UI: Broadcast "ai.status" {state: "generating"}
    RAG-&gt;&gt;LLM: Gửi System Guardrails + Context [Chunk_ID: C1..Ck] + Câu hỏi
    LLM--&gt;&gt;RAG: Trả về JSON {answer, cited_chunk_ids: ["C1", "C2"]}
    RAG-&gt;&gt;RAG: Đối chiếu Chunk_ID -&gt; Ánh xạ chính xác {file_name, page, snippet}
    
    RAG--&gt;&gt;WS: Kết quả hoàn chỉnh (answer + citations[])
    WS-&gt;&gt;DB: Lưu ChatMessage (type = "ai_response") + AiQueryLog
    WS--&gt;&gt;UI: Broadcast "ai.response" (Câu trả lời + Thẻ trích dẫn bấm được)

    SV-&gt;&gt;UI: Bấm vào thẻ trích dẫn "[Giáo trình.pdf - Trang 12]"
    UI--&gt;&gt;SV: Tự động mở Trình xem tài liệu ở cột giữa và cuộn tới Trang 12</pre></div>

<h4>6.5.4. Sequence Diagram: Bóc tách tự động To-Do từ Đề cương &amp; Duyệt tạo hàng loạt (<code>UC-08</code>)</h4>
<div class="diagram"><div class="diagram-label">Sequence Diagram UC-08</div><pre class="mermaid-src">sequenceDiagram
    autonumber
    autonumber
    participant TL as Nhóm trưởng / SV
    participant UI as Giao diện (React)
    participant API as Backend (FastAPI)
    participant RAG as AI Task Extractor
    participant DB as PostgreSQL / SQLite
    participant LLM as LLM API (Gemini)
    participant WS as WebSocket Server

    TL-&gt;&gt;UI: Bấm "📋 Bóc tách công việc" trên tệp Đề cương (hoặc đoạn Chat)
    UI-&gt;&gt;API: POST /api/workspaces/{id}/ai/extract-todos {source_type, source_id}
    API-&gt;&gt;DB: Lấy văn bản các trang Đề cương (hoặc nội dung đoạn Chat)
    API-&gt;&gt;RAG: Yêu cầu phân tích danh sách đầu việc
    RAG-&gt;&gt;LLM: Prompt trích xuất theo JSON Schema (title, deadline, priority, page)
    LLM--&gt;&gt;RAG: Danh sách đầu việc gợi ý (Structured JSON)
    RAG--&gt;&gt;API: Trả về mảng suggested_todos[]
    API--&gt;&gt;UI: 200 OK (Danh sách gợi ý tạm thời)

    UI--&gt;&gt;TL: Mở Hộp thoại duyệt gợi ý (S8)
    TL-&gt;&gt;UI: Chỉnh sửa tiêu đề, gán Thành viên phụ trách, chọn Deadline &amp; Bấm "Xác nhận"
    UI-&gt;&gt;API: POST /api/workspaces/{id}/todos/batch {items: [...]}
    API-&gt;&gt;DB: Lưu hàng loạt vào bảng TodoItem (kèm source_type &amp; source_ref)
    API-&gt;&gt;WS: Thông báo có danh sách công việc mới
    WS--&gt;&gt;UI: Broadcast "todo.updated" (Cập nhật bảng To-Do cả nhóm tức thời)</pre></div>`
});
