(function () {
  var phases = [
    { title: 'Chặng 1 · Nền tảng & thiết kế', time: '03–31/12/2026', owner: 'Khoa + Trí Thức; Minh Anh duyệt kiến trúc', done: 'Backend kết nối DB, migration tạo được bảng, API nhóm trả JSON; có ERD và báo cáo khảo sát.', tasks: [
      ['be-survey', 'Khoa: tạo Google Form, tổng hợp khoảng 30 phản hồi sinh viên.'],
      ['be-erd', 'Khoa: hoàn thiện ERD, tên trường, quan hệ, khóa ngoại và quyền truy cập.'],
      ['be-db-decisions', 'Khoa: chốt ràng buộc, quy tắc xóa và kiểu dữ liệu với nhóm.'],
      ['be-repo', 'Trí Thức: tạo repo, nhánh main/dev, quy tắc PR và khung FastAPI.'],
      ['be-env', 'Cấu hình môi trường, DATABASE_URL, JWT secret, API key và .env.example.'],
      ['be-orm', 'Khoa: thiết lập SQLAlchemy/session và Alembic; không commit tệp DB hoặc bí mật.'],
      ['be-migrations', 'Khoa: tạo migration ban đầu, seed và hàm thêm/sửa/xóa dữ liệu mẫu.'],
      ['be-health', 'Trí Thức: health check, CORS và upload thử; xác minh frontend gọi được API.'],
      ['be-workspace-basic', 'Khoa: API tạo/lấy danh sách nhóm; thống nhất JSON với frontend.'],
      ['be-readme', 'Viết README chạy backend và mô tả các trường dữ liệu.']
    ] },
    { title: 'Chặng 2 · Auth, nhóm, thư mục & tài liệu', time: '01–31/01/2027', owner: 'Khoa: Core/DB · Trí Thức: tích hợp · Minh Anh: PDF/RAG', done: 'Đăng nhập → tạo/tham gia nhóm → upload → xem PDF/DOCX/PPTX hoạt động; không truy cập chéo nhóm.', tasks: [
      ['be-auth', 'Khoa: đăng ký, chuẩn hóa email, kiểm tra trùng và băm mật khẩu.'],
      ['be-jwt', 'Khoa: đăng nhập, cấp/kiểm tra JWT hết hạn và lấy tài khoản hiện tại.'],
      ['be-demo', 'Đăng nhập demo leader/member từ dữ liệu mẫu; quy định reset để demo không phá dữ liệu thật.'],
      ['be-membership', 'Khoa: dependency kiểm tra user, membership và vai trò cho mọi API nhóm.'],
      ['be-workspaces', 'Khoa: tạo/xem/sửa nhóm, mã mời, tham gia và thu hồi mã cũ.'],
      ['be-members', 'Khoa: danh sách thành viên, đổi vai trò, xóa thành viên; bảo vệ chủ nhóm.'],
      ['be-folders', 'Khoa: cây thư mục, tạo/đổi tên/di chuyển/xóa; chặn chu trình và thư mục khác nhóm.'],
      ['be-upload', 'Khoa: upload multipart, kiểm tra MIME/extension, 50 MB/tệp và quota 2 GB/nhóm.'],
      ['be-files', 'Khoa: lưu tệp bằng UUID; API danh sách, tìm kiếm, nhãn, di chuyển, tải/xem có quyền.'],
      ['be-convert', 'Minh Anh + backend: chuyển DOCX/PPTX sang PDF trong nền; cập nhật trạng thái/lỗi.'],
      ['be-index', 'Minh Anh + Khoa: lưu chunk theo trang, embedding và vector có workspace_id.'],
      ['be-cleanup', 'Khoa + Minh Anh: xóa tài liệu cùng chunk/vector/tệp; retry và ngăn dữ liệu đã xóa xuất hiện lại.'],
      ['be-rag', 'Minh Anh: retrieval theo nhóm, Chunk-ID citation, từ chối ngoài nguồn; backend xác thực đầu vào.'],
      ['be-doc-integration', 'Kiểm tra upload đồng thời, chuyển đổi lỗi, file scan và mở đúng trang trích dẫn.']
    ] },
    { title: 'Chặng 3 · Chat realtime & @AI', time: '01–28/02/2027', owner: 'Trí Thức: WebSocket · Khoa: DB/quyền · Minh Anh: AI', done: 'Hai người chat và gọi @AI cùng nhận phản hồi; không mất/trùng tin sau reconnect; không vào được phòng khác nhóm.', tasks: [
      ['be-chat-model', 'Khoa: migration tin nhắn, reply, trích dẫn và tệp đính kèm.'],
      ['be-history', 'Khoa + Trí Thức: đọc lịch sử bằng cursor; giới hạn số bản ghi mỗi lần.'],
      ['be-ws-auth', 'Trí Thức: kiểm tra JWT và membership khi handshake; tách room theo workspace.'],
      ['be-chat-send', 'Trí Thức + Khoa: lưu tin, commit rồi broadcast; chống gửi trùng bằng client_msg_id.'],
      ['be-chat-refs', 'Khoa: xác nhận reply/tệp/trang đính kèm cùng nhóm và còn quyền truy cập.'],
      ['be-chat-status', 'Trí Thức: heartbeat, reconnect, online/typing và đồng bộ tin bị lỡ.'],
      ['be-ai-call', 'Trí Thức + Minh Anh: mỗi tin @AI kích hoạt một truy vấn; ai.status và ai.response.'],
      ['be-ai-storage', 'Khoa: lưu phản hồi AI, citations và AI_QUERY_LOG; không lưu secret.'],
      ['be-ratelimit', 'Giới hạn 10 lượt AI/phút/người; timeout và thử lại mà không chặn chat/To-Do.'],
      ['be-revoke', 'Thu hồi kết nối khi thành viên bị loại; kiểm tra hết hạn token và tái xác thực.']
    ] },
    { title: 'Chặng 4 · To-Do, đồng bộ & demo', time: '01–29/03/2027', owner: 'Khoa: To-Do API · Minh Anh: Extractor · Trí Thức: realtime/deploy', done: 'Tạo, giao, cập nhật việc; duyệt AI rồi tạo batch; truy vết nguồn và đồng bộ toàn nhóm.', tasks: [
      ['be-todo-model', 'Khoa: migration công việc, người nhận/người tạo, deadline, ưu tiên và nguồn.'],
      ['be-todo-crud', 'Khoa: API tạo/xem/sửa/xóa, lọc trạng thái/người nhận/deadline, phân trang.'],
      ['be-todo-permissions', 'Khoa: kiểm tra người nhận thuộc nhóm; chỉ Leader/người tạo được xóa.'],
      ['be-todo-progress', 'Khoa: thống kê tổng, đang làm, đã xong, quá hạn và phần trăm hoàn thành.'],
      ['be-extractor', 'Minh Anh + Khoa: thống nhất JSON đầu việc; validate dữ liệu AI, không tự tạo việc chưa duyệt.'],
      ['be-todo-batch', 'Khoa: batch create có transaction và idempotency; rollback khi dữ liệu không hợp lệ.'],
      ['be-todo-source', 'Khoa: lưu nguồn tài liệu/trang hoặc tin nhắn; xử lý nguồn đã bị xóa.'],
      ['be-todo-sync', 'Trí Thức + Khoa: phát todo.updated sau commit; xử lý hai người cập nhật đồng thời.'],
      ['be-demo-deploy', 'Trí Thức: Docker Compose, HTTPS/WSS, volume dữ liệu và bản demo trực tuyến.'],
      ['be-fullflow', 'Cả nhóm: chạy xuyên suốt tài liệu → chat/AI → duyệt việc → hoàn thành; chuẩn bị đăng ký thi trước 29/03.']
    ] },
    { title: 'Chặng 5 · Kiểm thử, vận hành & bàn giao', time: '30/03–trước 17:00 ngày 26/04/2027', owner: 'Trí Thức: QA/deploy · Khoa: Core/DB · Minh Anh: AI eval', done: 'Không còn lỗi nghiêm trọng, đầy đủ nguồn/tài liệu, khôi phục được backup và chạy demo ổn định 5 lần.', tasks: [
      ['be-test-unit', 'Kiểm thử quyền, xác thực, schema, deadline, chu kỳ thư mục và transaction.'],
      ['be-test-security', 'Kiểm thử truy cập chéo nhóm trên API, WebSocket, tệp, chunk và vector.'],
      ['be-test-files', 'Kiểm thử file giả định dạng, quá quota, lỗi chuyển đổi và cleanup thử lại.'],
      ['be-test-rag', 'Minh Anh: chấm 30 câu/yêu cầu AI; đo đúng nguồn/trang và từ chối ngoài phạm vi.'],
      ['be-test-realtime', 'Trí Thức: nhiều kết nối, ngắt mạng, reconnect, không trùng tin/công việc.'],
      ['be-test-load', 'Đo p95 AI/chat/retrieval, truy vấn chậm và tải đồng thời theo mục tiêu spec.'],
      ['be-uat-fixes', 'Sửa lỗi đợt sinh viên dùng thử và đánh giá sơ bộ 05–09/04; lưu minh chứng.'],
      ['be-backup', 'Sao lưu SQL, tệp, vector; chạy thử khôi phục về cùng phiên bản dữ liệu.'],
      ['be-ops', 'Cấu hình timeout, log không lộ secret, theo dõi lỗi/quota và health check phù hợp.'],
      ['be-release-docs', 'Bàn giao OpenAPI, migration, ERD đã đồng bộ, README, .env.example và dữ liệu demo.'],
      ['be-clean-install', 'Chạy trên máy sạch từ bộ source đóng gói; xác nhận migration, seed và Docker hoạt động.'],
      ['be-final-demo', 'Chạy demo 5 lần, chuẩn bị bản local và phương án AI dự phòng; phối hợp nộp hồ sơ đúng hạn.']
    ] }
  ];
  var blocks = phases.map(function (phase) {
    return '<section class="backend-phase"><div class="phase-heading"><h3>' + phase.title + '</h3><span>' + phase.time + '</span></div><p class="phase-owner">' + phase.owner + '</p><ul class="backend-tasks">' + phase.tasks.map(function (task) {
      return '<li><label><input type="checkbox" data-backend-task="' + task[0] + '"><span>' + task[1] + '</span></label></li>';
    }).join('') + '</ul><div class="phase-deliverable"><strong>Đầu ra:</strong> ' + phase.done + '</div></section>';
  }).join('');
  window.EDU_SPACE.register({
    id: '19-backend-checklist', title: 'Backend · Công việc cần làm', group: 'backend', order: 19,
    html: '<header class="section-heading"><span class="section-eyebrow">EduSpace / Backend</span><h1>Backend: từ thiết kế đến bàn giao</h1><p>Checklist triển khai theo 5 chặng: API, database, tài liệu, realtime, AI, kiểm thử và vận hành.</p><nav class="section-links" aria-label="Tài liệu liên quan"><a href="#/18-thiet-ke-db">Thiết kế DB chi tiết</a><a href="#/10-giao-dien-api">API & WebSocket</a><a href="#/13-kiem-thu">Tiêu chí kiểm thử</a></nav></header>' +
    '<blockquote><p><strong>Kế hoạch đề xuất, chưa xác nhận hoàn thành.</strong> Nền tảng lấy từ spec; phân công tham chiếu bảng nhóm 5 người đã đọc: Khoa làm Core/DB, Trí Thức làm realtime/tích hợp/deploy, Minh Anh làm AI. Nhóm trưởng cần duyệt lại khi giao việc.</p></blockquote>' +
    '<div class="backend-tracker"><div><strong>Checklist cá nhân</strong><p>Đánh dấu chỉ lưu trong trình duyệt hiện tại, không đồng bộ cho team và không sửa Google Sheets.</p></div><output id="backendTaskProgress" aria-live="polite"></output></div>' +
    '<h2>Kiến trúc mã nguồn đề xuất</h2><pre><code>backend/\n  app/\n    main.py             # Khởi tạo ứng dụng\n    core/               # Config, bảo mật, logging\n    db/                 # Engine, session, base model\n    models/             # ORM và quan hệ\n    schemas/            # Validate request/response\n    dependencies/       # User hiện tại, membership, role\n    routers/            # Auth, workspace, folder, document, todo, AI\n    services/           # Nghiệp vụ, transaction, quota\n    realtime/           # Rooms, sự kiện, kết nối\n    integrations/       # Adapter RAG, vector, storage\n    jobs/               # Xử lý tài liệu, cleanup/retry\n  migrations/           # Alembic\n  tests/                # Unit, integration, security, realtime\n  scripts/              # Seed và tiện ích quản trị\n  .env.example\n  README.md</code></pre>' +
    '<p>Đây là cấu trúc tham khảo; không cần tạo thư mục rỗng hoặc thêm tầng khi chưa có nhu cầu. Minh Anh sở hữu logic AI, backend tích hợp qua interface thống nhất.</p>' + blocks +
    '<h2>Quy ước API cần thống nhất trước khi ghép frontend</h2><ul><li>Dùng đúng hợp đồng baseline ở mục Giao diện & API; bổ sung/chỉnh endpoint phải được nhóm duyệt và cập nhật OpenAPI.</li><li>Schema request/response rõ ràng; không trả ORM trực tiếp hay lộ password_hash, đường dẫn server, token bí mật.</li><li>Thống nhất mã 401/403/404/409/422, cấu trúc lỗi, định dạng UTC, pagination và giới hạn kích thước đầu vào.</li><li>Xác định khi nào trả 404 thay vì lộ sự tồn tại tài nguyên ngoài nhóm; truy vấn luôn kèm điều kiện workspace được phép.</li><li>Giao dịch nghiệp vụ nằm ở service; commit trước broadcast. Client có cách tải lại trạng thái nếu bỏ lỡ sự kiện.</li><li>Background Tasks phù hợp thử nghiệm MVP; tác vụ phải có trạng thái bền vững và phục hồi sau restart. Chỉ bổ sung worker/queue riêng khi đo tải cho thấy cần.</li></ul>' +
    '<h2>Các điểm chưa có trong schema baseline cần giải quyết</h2><ul><li>Folder thiếu created_by để kiểm tra quyền xóa; tin AI cần quy ước sender.</li><li>Đổi quyền chủ nhóm, thành viên rời nhóm, nguồn bị xóa và xóa tài khoản cần chính sách thống nhất.</li><li>Idempotency cho batch, trạng thái cleanup/retry và cơ chế thu hồi token cần thiết kế trước phát hành.</li></ul>' +
    '<h2>Mẫu báo cáo để nhóm trưởng theo dõi</h2><div class="table-wrap"><table><thead><tr><th>Đầu việc</th><th>Phụ trách</th><th>Hạn</th><th>Trạng thái</th><th>Minh chứng</th><th>Vướng mắc</th></tr></thead><tbody><tr><td>API tạo nhóm</td><td>Đinh Khoa</td><td>Theo lịch tuần</td><td>Chưa làm / Đang làm / Bị vướng / Hoàn thành</td><td>Link PR, kết quả test hoặc video</td><td>Cần ai hỗ trợ, cần chốt gì</td></tr></tbody></table></div><p>Hoàn thành một việc khi đã chạy thử, có minh chứng, cập nhật tài liệu liên quan và được review. Dùng bảng tiến độ chung để báo cáo team; checklist ở trang này phục vụ theo dõi cá nhân.</p>'
  });
})();
