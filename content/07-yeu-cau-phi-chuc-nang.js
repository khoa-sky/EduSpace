window.EDU_SPACE.register({
  id: "07-yeu-cau-phi-chuc-nang",
  title: "Yêu cầu phi chức năng",
  group: "ky-thuat",
  order: 7,
  html: `<h2>7. YÊU CẦU PHI CHỨC NĂNG (NON-FUNCTIONAL REQUIREMENTS)</h2>

<h3>7.1. Hiệu năng &amp; Thời gian phản hồi (Performance)</h3>
<div class="table-wrap"><table><thead><tr><th>Mã</th><th>Yêu cầu hiệu năng</th><th>Chỉ tiêu kỹ thuật (Target SLA)</th></tr></thead><tbody>
<tr><td><code>NFR-PERF-01</code></td><td>Độ trễ truy xuất vector (RAG Retrieval Latency)</td><td><strong>≤ 1.5 giây (p95)</strong> với kho tài liệu ≤ 500 trang / nhóm.</td></tr>
<tr><td><code>NFR-PERF-02</code></td><td>Thời gian phản hồi hoàn chỉnh của <code>@AI</code></td><td><strong>≤ 12 giây (p95)</strong> cho câu hỏi thông thường; hiển thị trạng thái xử lý tức thời trong &lt; 300ms để người dùng không có cảm giác chờ đợi.</td></tr>
<tr><td><code>NFR-PERF-03</code></td><td>Độ trễ truyền tin nhắn Chat qua WebSocket</td><td><strong>≤ 500 ms (p95)</strong> giữa các thành viên trong điều kiện mạng bình thường.</td></tr>
<tr><td><code>NFR-PERF-04</code></td><td>Thời gian mở Trình xem tài liệu trực tiếp</td><td><strong>≤ 3 giây</strong> đối với tệp có dung lượng ≤ 20 MB; nhảy trang khi bấm trích dẫn trong <strong>≤ 500 ms</strong>.</td></tr>
<tr><td><code>NFR-PERF-05</code></td><td>Thời gian chuẩn hóa PDF &amp; lập chỉ mục tài liệu mới</td><td><strong>≤ 45 giây</strong> cho tệp 50 trang (chạy ngầm bất đồng bộ, không khóa giao diện người dùng).</td></tr>
<tr><td><code>NFR-PERF-06</code></td><td>Khả năng chịu tải đồng thời khi chấm thi / khảo sát</td><td>Đáp ứng mượt <strong>≥ 30–50 người dùng hoạt động đồng thời</strong> trên ≥ 10 phòng nhóm khác nhau.</td></tr>
</tbody></table></div>

<h3>7.2. Bảo mật &amp; Quyền riêng tư dữ liệu (Security &amp; Privacy)</h3>
<div class="table-wrap"><table><thead><tr><th>Mã</th><th>Yêu cầu bảo mật</th></tr></thead><tbody>
<tr><td><code>NFR-SEC-01</code></td><td>Xác thực người dùng qua JWT (<code>Bearer Token</code>); kiểm tra chữ ký và thời hạn token ở cả REST API lẫn handshake WebSocket.</td></tr>
<tr><td><code>NFR-SEC-02</code></td><td>Kiểm soát phân quyền RBAC tại tầng Backend cho mọi thao tác đọc/ghi; tuyệt đối không chỉ ẩn nút bấm ở Frontend.</td></tr>
<tr><td><code>NFR-SEC-03</code></td><td>Cách ly dữ liệu đa nhóm (<code>Multi-tenant Isolation</code>): mọi câu lệnh truy vấn SQL và mọi lệnh <code>collection.query()</code> vào ChromaDB bắt buộc phải có điều kiện lọc cứng <code>where={"workspace_id": current_workspace_id}</code>.</td></tr>
<tr><td><code>NFR-SEC-04</code></td><td>Kiểm tra an toàn tệp tải lên: xác thực phần mở rộng và MIME type thực tế, đổi tên tệp lưu trữ trên đĩa bằng UUID để chống lỗi Path Traversal, không cấp quyền thực thi (<code>execute</code>) cho thư mục chứa tệp tải lên.</td></tr>
<tr><td><code>NFR-SEC-05</code></td><td>Bảo vệ khóa bí mật: API Key của nhà cung cấp LLM/Embedding phải được đọc từ biến môi trường (<code>.env</code>), tuyệt đối không hardcode trong mã nguồn hay trả về cho trình duyệt.</td></tr>
<tr><td><code>NFR-SEC-06</code></td><td>Phòng vệ Prompt Injection và áp dụng Rate Limiting (tối đa 10 lượt gọi <code>@AI</code>/phút/người, 60 request API thường/phút/người).</td></tr>
</tbody></table></div>

<h3>7.3. Độ tin cậy &amp; Tính sẵn sàng (Reliability &amp; Availability)</h3>
<div class="table-wrap"><table><thead><tr><th>Mã</th><th>Yêu cầu độ tin cậy</th></tr></thead><tbody>
<tr><td><code>NFR-REL-01</code></td><td>Kết nối WebSocket có cơ chế Heartbeat (<code>ping/pong</code>) và tự động kết nối lại theo cấp số nhân (Exponential Backoff: 1s, 2s, 5s) khi rớt mạng; tự động đồng bộ các tin nhắn bị lỡ sau khi kết nối lại.</td></tr>
<tr><td><code>NFR-REL-02</code></td><td>Cô lập lỗi AI (Fault Isolation): Nếu dịch vụ LLM bên ngoài gặp sự cố hoặc hết hạn mức, hệ thống chỉ báo lỗi tại khung phản hồi AI kèm nút <em>"Thử lại"</em>, toàn bộ tính năng Xem tài liệu, Chat nhóm và Quản lý To-Do vẫn phải hoạt động bình thường 100%.</td></tr>
<tr><td><code>NFR-REL-03</code></td><td>Cơ chế dự phòng cho buổi bảo vệ chung kết (Demo Resilience): Hệ thống hỗ trợ bộ nhớ đệm (Response Cache) cho các câu hỏi kiểm thử kịch bản chuẩn và cho phép chuyển đổi nhanh giữa hai khóa API / hai model dự phòng qua file cấu hình.</td></tr>
</tbody></table></div>

<h3>7.4. Trải nghiệm người dùng &amp; Khả năng sử dụng (Usability &amp; UX)</h3>
<div class="table-wrap"><table><thead><tr><th>Mã</th><th>Yêu cầu trải nghiệm</th></tr></thead><tbody>
<tr><td><code>NFR-USE-01</code></td><td>Giao diện 100% Tiếng Việt chuẩn mực, rõ ràng, thân thiện với sinh viên đại học.</td></tr>
<tr><td><code>NFR-USE-02</code></td><td>Bố cục đa cột thích ứng (<strong>3-Pane Adaptive Layout</strong>): Không bị vỡ khung hay tràn thanh cuộn ngang trên các màn hình laptop phổ biến từ <code>1280×720</code> đến <code>1920×1080</code> và màn hình máy chiếu hội trường.</td></tr>
<tr><td><code>NFR-USE-03</code></td><td>Thao tác cốt lõi tối giản: Từ lúc đăng nhập đến lúc mở xem tài liệu, hỏi <code>@AI</code> và bấm xem trang trích dẫn chỉ diễn ra trên <strong>01 màn hình duy nhất</strong>, không phải chuyển trang.</td></tr>
</tbody></table></div>

<h3>7.5. Khả năng bảo trì &amp; Chất lượng AI (Maintainability &amp; AI Quality)</h3>
<div class="table-wrap"><table><thead><tr><th>Mã</th><th>Yêu cầu chất lượng</th><th>Ngưỡng nghiệm thu</th></tr></thead><tbody>
<tr><td><code>NFR-AI-01</code></td><td>Độ chính xác của thẻ trích dẫn (Đúng tên tệp + Đúng số trang)</td><td><strong>≥ 95%</strong> trên bộ 30 câu hỏi kiểm thử chuẩn.</td></tr>
<tr><td><code>NFR-AI-02</code></td><td>Độ hữu ích và chính xác nội dung câu trả lời</td><td><strong>≥ 90%</strong> câu trả lời đạt điểm đánh giá ≥ 4/5 từ người dùng thử.</td></tr>
<tr><td><code>NFR-AI-03</code></td><td>Tỷ lệ từ chối đúng khi câu hỏi nằm ngoài tài liệu nhóm</td><td><strong>≥ 95%</strong> không bịa thông tin, không sinh trích dẫn giả.</td></tr>
<tr><td><code>NFR-AI-04</code></td><td>Rò rỉ thông tin chéo giữa các nhóm học tập khác nhau</td><td><strong>0%</strong> (Tuyệt đối không xảy ra trong mọi kịch bản kiểm thử).</td></tr>
<tr><td><code>NFR-MAINT-01</code></td><td>Kiến trúc mã nguồn tách lớp rõ ràng (<code>Frontend</code> / <code>Backend API &amp; WS</code> / <code>AI RAG Service</code>), tự động sinh tài liệu OpenAPI (Swagger UI tại <code>/docs</code>) và đóng gói chạy được qua <code>Docker Compose</code>.</td><td>Bắt buộc.</td></tr>
</tbody></table></div>`
});
