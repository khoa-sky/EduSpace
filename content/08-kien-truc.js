window.EDU_SPACE.register({
  id: "08-kien-truc",
  title: "Kiến trúc hệ thống",
  group: "ky-thuat",
  order: 8,
  html: `<h2>8. KIẾN TRÚC HỆ THỐNG &amp; GIẢI PHÁP KỸ THUẬT TRỌNG TÂM</h2>

<h3>8.1. Bảng thành phần kiến trúc công nghệ <code>[Nguồn: PDF §3]</code></h3>
<div class="table-wrap"><table><thead><tr><th>Thành phần</th><th>Công nghệ sử dụng</th><th>Vai trò trong hệ thống</th></tr></thead><tbody>
<tr><td><strong>Giao diện người dùng (Frontend)</strong></td><td>React (Vite), HTML5, CSS3, JavaScript/TypeScript, Tailwind CSS, PDF.js (<code>react-pdf</code>)</td><td>Xây dựng giao diện không gian làm việc đa cột trực quan, trình đọc tài liệu trực tiếp trên trình duyệt (hỗ trợ nhảy trang trích dẫn), khung chat realtime và bảng quản lý công việc To-Do mượt mà.</td></tr>
<tr><td><strong>Xử lý nghiệp vụ (Backend)</strong></td><td>Python (<strong>FastAPI</strong>), RESTful API, <strong>WebSocket</strong>, Background Tasks, LibreOffice Headless</td><td>Xử lý xác thực JWT, phân quyền nhóm, quản lý cây thư mục tài liệu, chuẩn hóa DOCX/PPTX sang PDF, đồng bộ tiến độ công việc và truyền tải tin nhắn thời gian thực.</td></tr>
<tr><td><strong>Trí tuệ nhân tạo (AI RAG Pipeline)</strong></td><td><strong>LangChain / LlamaIndex</strong>, LLM API (khuyến nghị <strong>Google Gemini 2.5 Flash</strong>), Multilingual Embedding Model (<code>gemini-embedding-001</code>)</td><td>Trích xuất văn bản theo từng trang từ tài liệu, phân đoạn ngữ nghĩa, truy xuất thông tin liên quan, sinh câu trả lời kèm trích dẫn nguồn chính xác và bóc tách danh sách công việc tự động.</td></tr>
<tr><td><strong>Lưu trữ dữ liệu (Database &amp; Storage)</strong></td><td><strong>PostgreSQL / SQLite</strong> (Relational DB), <strong>ChromaDB</strong> (Vector DB), Local/Object File Storage</td><td>Lưu trữ thông tin người dùng, cấu trúc nhóm, cây thư mục, lịch sử chat, danh sách To-Do, tệp tài liệu gốc/bản xem trước và chỉ mục vector riêng biệt của từng kho tài liệu nhóm.</td></tr>
</tbody></table></div>

<h3>8.2. Sơ đồ Kiến trúc Tổng thể Hệ thống (System Architecture Diagram)</h3>
<div class="diagram"><div class="diagram-label">Sơ đồ Kiến trúc 4 tầng EduSpace</div><pre class="mermaid-src">flowchart TB
    subgraph Client["Trình duyệt Web (React + Tailwind CSS)"]
        direction LR
        LEFT["Cột Trái: Cây Thư mục &amp; Nhóm"]
        CENTER["Vùng Giữa: Trình xem Tài liệu (PDF.js)&lt;br/&gt;&amp; Khung Xem Trích dẫn"]
        RIGHT["Cột Phải: Chat Nhóm Realtime (@AI)&lt;br/&gt;&amp; Bảng Tiến độ To-Do"]
    end

    subgraph Backend["Backend Server (Python FastAPI)"]
        direction LR
        REST["RESTful API Router"]
        WSS["WebSocket Connection Manager"]
        AUTH["Auth &amp; Workspace RBAC Guard"]
        DOC_SVC["Document &amp; Unified PDF Service&lt;br/&gt;(LibreOffice Headless + PyMuPDF)"]
        TODO_SVC["To-Do &amp; Progress Service"]
        AI_ORCH["AI RAG Orchestrator&lt;br/&gt;(LangChain / LlamaIndex)"]
    end

    subgraph AIPipeline["Dịch vụ AI &amp; Xử lý Ngôn ngữ"]
        direction LR
        CHUNKER["Page-Aware Semantic Chunker"]
        EMBED["Multilingual Embedding API"]
        LLM["LLM API (Gemini 2.5 Flash)&lt;br/&gt;Structured JSON Output"]
    end

    subgraph Storage["Tầng Lưu trữ Dữ liệu"]
        direction LR
        RDBMS[("PostgreSQL / SQLite&lt;br/&gt;(Users, Workspaces, Docs,&lt;br/&gt;Messages, Todos, Logs)")]
        CHROMA[("ChromaDB Vector Store&lt;br/&gt;(Phân tách theo workspace_id)")]
        FS[("File Storage&lt;br/&gt;(Tệp gốc + Bản PDF chuẩn hóa)")]
    end

    LEFT --&gt; REST
    CENTER --&gt; REST
    RIGHT --&gt; REST
    RIGHT &lt;--&gt; WSS

    REST --&gt; AUTH
    WSS --&gt; AUTH
    AUTH --&gt; DOC_SVC
    AUTH --&gt; TODO_SVC
    AUTH --&gt; AI_ORCH
    WSS --&gt; AI_ORCH

    DOC_SVC --&gt; FS
    DOC_SVC --&gt; RDBMS
    DOC_SVC --&gt; CHUNKER --&gt; EMBED --&gt; CHROMA

    TODO_SVC --&gt; RDBMS
    AI_ORCH --&gt; EMBED
    AI_ORCH --&gt; CHROMA
    AI_ORCH --&gt; LLM
    AI_ORCH --&gt; RDBMS

    classDef people fill:#eaf0ff,stroke:#6c88c4,color:#233f72,stroke-width:1.5px
    classDef action fill:#edf7f5,stroke:#76a99c,color:#244f46,stroke-width:1.3px
    classDef intelligence fill:#f1edff,stroke:#9b87cd,color:#513b7c,stroke-width:1.5px
    classDef data fill:#fff5e4,stroke:#c7a66c,color:#694e24,stroke-width:1.3px
    class LEFT,CENTER,RIGHT,REST,WSS,AUTH,DOC_SVC,TODO_SVC action
    class AI_ORCH,CHUNKER,EMBED,LLM intelligence
    class RDBMS,CHROMA,FS data</pre></div>

<h3>8.3. Thiết kế chi tiết 02 Giải pháp Kỹ thuật Cốt lõi (Technical Blueprint)</h3>

<h4>8.3.1. Giải pháp 1: Unified PDF Pipeline (Giải bài toán Xem trực tiếp &amp; Đồng bộ số trang cho PDF, DOCX, PPTX)</h4>
<ul>
  <li><strong>Vấn đề thực tế:</strong> Tệp <code>.docx</code> không có khái niệm "số trang cố định" trong cấu trúc XML, và trình duyệt không thể tự hiển thị tệp <code>.pptx</code> hay <code>.docx</code> cục bộ với tính năng nhảy tới trang <code>N</code>.</li>
  <li><strong>Thiết kế xử lý tại Backend EduSpace:</strong>
    <ol>
      <li>Khi người dùng tải lên tệp <code>Tài_liệu.docx</code> hoặc <code>Bài_giảng.pptx</code>, hệ thống lưu tệp gốc vào <code>storage/originals/{workspace_id}/{doc_id}.ext</code>.</li>
      <li>Tác vụ nền gọi lệnh chuyển đổi chuẩn hóa: <code>soffice --headless --convert-to pdf</code> để sinh ra tệp <code>storage/previews/{workspace_id}/{doc_id}.pdf</code> (nếu tệp tải lên vốn là <code>.pdf</code> thì dùng trực tiếp luôn).</li>
      <li>Bộ trích xuất văn bản dùng thư viện đọc PDF theo trang (<code>PyMuPDF / fitz</code> hoặc <code>pdfplumber</code>) đọc trên bản PDF chuẩn hóa này để lấy văn bản của từng trang <code>page = 1, 2, ..., N</code>.</li>
      <li><strong>Kết quả:</strong> Trình xem tài liệu ở Frontend chỉ cần dùng duy nhất component <code>PDFViewer</code> để hiển thị mọi loại tài liệu, và khi AI trích dẫn <code>Trang 15</code>, Frontend nhảy tới đúng trang 15 của bản xem trước — <strong>độ khớp đạt 100% tuyệt đối</strong>.</li>
    </ol>
  </li>
</ul>

<h4>8.3.2. Giải pháp 2: Deterministic Chunk-ID Citation (Cơ chế Trích dẫn Xác định — Chống bịa nguồn 100%)</h4>
<ul>
  <li><strong>Quy trình nạp (Ingestion):</strong> Mỗi trang tài liệu được chia thành các đoạn văn (<code>chunks</code>) độ dài khoảng <code>500–800 tokens</code>, độ chồng lấp <code>100 tokens</code>. Mỗi đoạn lưu vào bảng <code>DocumentChunk</code> và <code>ChromaDB</code> với metadata: <code>{chunk_id, workspace_id, document_id, file_name, page_number}</code>.</li>
  <li><strong>Quy trình truy vấn &amp; ánh xạ trích dẫn (Retrieval &amp; Grounded Generation):</strong>
    <ol>
      <li>Khi có câu hỏi, hệ thống truy xuất <code>top-k</code> (mặc định <code>k = 6</code>) đoạn văn bản từ ChromaDB có <code>workspace_id</code> khớp với nhóm hiện tại.</li>
      <li>Hệ thống đánh mã tạm thời cho 6 đoạn này từ <code>C1</code> đến <code>C6</code> và đưa vào Prompt cho LLM theo định dạng: <code>[Mã nguồn: C1] (Tệp: DeCuong_CSDL.docx | Trang: 3)</code>.</li>
      <li>Yêu cầu LLM trả về đúng cấu trúc JSON Schema gồm <code>answer</code> và mảng <code>cited_sources: ["C1"]</code>.</li>
      <li>Backend đọc mảng <code>cited_sources</code>, tự động tra bảng ánh xạ trong bộ nhớ để lấy ra đúng <code>{document_id, file_name, page, snippet}</code> trả về cho giao diện. LLM không bao giờ có cơ hội tự gõ sai tên tệp hay bịa ra một số trang không tồn tại.</li>
    </ol>
  </li>
</ul>`
});
