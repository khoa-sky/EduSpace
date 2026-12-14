/* =========================================================
   EduSpace — Documentation Portal
   Shell + routing + search + reading progress
   ========================================================= */
(function () {
  'use strict';

  var READ_KEY = 'eduspace.portal.read.v1';
  var THEME_KEY = 'eduspace.portal.theme.v1';
  var SIDEBAR_KEY = 'eduspace.portal.sidebar.v1';

  var registry = new Map();
  var groups = [];
  var fileList = [];
  var meta = {};
  var sections = [];
  var currentId = null;
  var readState = {};
  var searchTimer = null;

  window.EDU_SPACE = {
    register: function (section) {
      if (section && section.id) registry.set(section.id, section);
    }
  };

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function unescapeHtml(s) {
    return String(s)
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
  }

  function norm(s) {
    return String(s)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function plainText(html) {
    var d = document.createElement('div');
    d.innerHTML = html;
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('Không tải được ' + src)); };
      document.head.appendChild(s);
    });
  }

  /* ---------------- theme ---------------- */

  function applyTheme() {
    var saved = null;
    var forced = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
    try { forced = new URLSearchParams(location.search).get('theme'); } catch (e) { /* ignore */ }
    var theme = forced === 'dark' || forced === 'light' ? forced : saved;
    if (theme !== 'dark' && theme !== 'light') {
      theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeButton();
  }

  function toggleTheme() {
    var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    var next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
    updateThemeButton();
    if (currentId) showSection(currentId);
  }

  function updateThemeButton() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var btn = $('#themeBtn');
    if (!btn) return;
    var label = dark ? 'Chuyển giao diện sáng' : 'Chuyển giao diện tối';
    btn.title = label;
    btn.setAttribute('aria-label', label);
  }

  /* ---------------- read progress ---------------- */

  function loadReadState() {
    try {
      readState = JSON.parse(localStorage.getItem(READ_KEY) || '{}') || {};
    } catch (e) {
      readState = {};
    }
  }

  function saveReadState() {
    try { localStorage.setItem(READ_KEY, JSON.stringify(readState)); } catch (e) { /* ignore */ }
  }

  function isRead(id) { return !!readState[id]; }

  function updateProgress() {
    var total = sections.length;
    var done = sections.filter(function (s) { return isRead(s.id); }).length;
    var text = $('#progressText');
    var fill = $('#progressFill');
    if (text) text.textContent = done + '/' + total;
    if (fill) fill.style.width = total ? (done / total * 100) + '%' : '0%';
    $all('.nav-item').forEach(function (a) {
      a.classList.toggle('is-read', isRead(a.getAttribute('data-id')));
    });
  }

  function updateReadButton() {
    var btn = $('#readBtn');
    if (!btn) return;
    var on = isRead(currentId);
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    var label = on ? 'Bỏ đánh dấu đã đọc' : 'Đánh dấu mục này đã đọc';
    btn.title = label;
    var span = btn.querySelector('span');
    if (span) span.textContent = on ? 'Đã đọc' : 'Đánh dấu đã đọc';
  }

  function toggleRead() {
    if (!currentId) return;
    if (isRead(currentId)) delete readState[currentId];
    else readState[currentId] = true;
    saveReadState();
    updateProgress();
    updateReadButton();
  }

  /* ---------------- sidebar / mobile ---------------- */

  function openSidebar() { document.body.classList.add('sidebar-open'); }
  function closeSidebar() { document.body.classList.remove('sidebar-open'); }

  function syncSidebarToggle() {
    var menu = $('#menuBtn');
    if (!menu) return;
    var collapsed = document.body.classList.contains('sidebar-collapsed');
    var label = collapsed ? 'Hiện mục lục' : 'Ẩn mục lục';
    menu.title = label;
    menu.setAttribute('aria-label', label);
    menu.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
  }

  function loadSidebarState() {
    try {
      if (localStorage.getItem(SIDEBAR_KEY) === '1') document.body.classList.add('sidebar-collapsed');
    } catch (e) { /* ignore */ }
    syncSidebarToggle();
  }

  function saveSidebarState() {
    try {
      localStorage.setItem(SIDEBAR_KEY, document.body.classList.contains('sidebar-collapsed') ? '1' : '0');
    } catch (e) { /* ignore */ }
  }

  function toggleSidebarCollapsed() {
    document.body.classList.toggle('sidebar-collapsed');
    syncSidebarToggle();
    saveSidebarState();
  }

  function bindShell() {
    var menu = $('#menuBtn');
    var close = $('#sidebarClose');
    var overlay = $('#overlay');
    var readBtn = $('#readBtn');
    var printBtn = $('#printBtn');
    var themeBtn = $('#themeBtn');

    if (menu) menu.addEventListener('click', function () {
      if (window.innerWidth > 920) toggleSidebarCollapsed();
      else openSidebar();
    });
    if (close) close.addEventListener('click', function () {
      if (window.innerWidth > 920) toggleSidebarCollapsed();
      else closeSidebar();
    });
    if (overlay) overlay.addEventListener('click', closeSidebar);
    if (readBtn) readBtn.addEventListener('click', toggleRead);
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeSidebar();
        hideSearch();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 920) closeSidebar();
    });
  }

  /* ---------------- navigation ---------------- */

  function buildNav() {
    var nav = $('#nav');
    if (!nav) return;
    nav.innerHTML = '';

    var known = groups.map(function (g) { return g.id; });
    var list = groups.slice();
    var orphan = sections.filter(function (s) { return known.indexOf(s.group) === -1; });
    if (orphan.length) list.push({ id: '__other', title: 'Khác' });

    list.forEach(function (g) {
      var items = sections.filter(function (s) { return s.group === g.id; });
      if (!items.length) return;

      var groupEl = document.createElement('div');
      groupEl.className = 'nav-group';

      var title = document.createElement('div');
      title.className = 'nav-group-title';
      title.textContent = g.title;
      groupEl.appendChild(title);

      items.forEach(function (s) {
        var a = document.createElement('a');
        a.className = 'nav-item';
        a.href = '#/' + s.id;
        a.setAttribute('data-id', s.id);
        a.innerHTML =
          '<span class="nav-badge">' + String(s.order).padStart(2, '0') + '</span>' +
          '<span class="nav-label">' + esc(s.title) + '</span>' +
          '<span class="nav-check" aria-hidden="true"></span>';
        groupEl.appendChild(a);
      });

      nav.appendChild(groupEl);
    });

    nav.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('.nav-item') : null;
      if (a) closeSidebar();
    });
  }

  function showSection(id) {
    var section = sections.filter(function (s) { return s.id === id; })[0] || sections[0];
    if (!section) return;

    currentId = section.id;

    var doc = $('#doc');
    if (doc) doc.innerHTML = section.html;
    decorateSection(section);
    bindBackendChecklist();
    renderDiagrams();

    var crumbTitle = $('#crumbTitle');
    var crumbGroup = $('#crumbGroup');
    var group = groups.filter(function (g) { return g.id === section.group; })[0];
    if (crumbTitle) crumbTitle.textContent = section.title;
    if (crumbGroup) crumbGroup.textContent = group ? group.title : '';

    document.title = section.title + ' — EduSpace';

    $all('.nav-item').forEach(function (a) {
      var active = a.getAttribute('data-id') === section.id;
      a.classList.toggle('is-active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    updateReadButton();
    updatePrevNext();
    hideSearch();

    var scroll = $('#contentScroll');
    if (scroll) scroll.scrollTop = 0;
    window.scrollTo(0, 0);

    if (window.innerWidth <= 920) closeSidebar();
  }

  function bindBackendChecklist() {
    var inputs = $all('#doc [data-backend-task]');
    if (!inputs.length) return;
    var key = 'eduspace.backend.tasks.v1';
    var state = {};
    var available = true;
    try {
      var saved = JSON.parse(localStorage.getItem(key) || '{}');
      if (saved && typeof saved === 'object' && !Array.isArray(saved)) state = saved;
    } catch (e) { available = false; }
    function update() {
      var done = inputs.filter(function (input) { return input.checked; }).length;
      var progress = $('#backendTaskProgress');
      if (progress) progress.textContent = done + '/' + inputs.length + ' hoàn thành' + (available ? '' : ' · Chưa lưu được trên trình duyệt');
      inputs.forEach(function (input) { input.closest('li').classList.toggle('task-complete', input.checked); });
    }
    inputs.forEach(function (input) {
      input.checked = state[input.getAttribute('data-backend-task')] === true;
      input.addEventListener('change', function () {
        state[input.getAttribute('data-backend-task')] = input.checked;
        try { localStorage.setItem(key, JSON.stringify(state)); available = true; } catch (e) { available = false; }
        update();
      });
    });
    update();
  }

  function updatePrevNext() {
    var idx = sections.map(function (s) { return s.id; }).indexOf(currentId);
    var prev = idx > 0 ? sections[idx - 1] : null;
    var next = idx > -1 && idx < sections.length - 1 ? sections[idx + 1] : null;

    var prevBtn = $('#prevBtn');
    var nextBtn = $('#nextBtn');

    if (prevBtn) {
      prevBtn.disabled = !prev;
      prevBtn.title = prev ? prev.title : '';
      prevBtn.onclick = prev ? function () { location.hash = '#/' + prev.id; } : null;
    }
    if (nextBtn) {
      nextBtn.disabled = !next;
      nextBtn.title = next ? next.title : '';
      nextBtn.onclick = next ? function () { location.hash = '#/' + next.id; } : null;
    }
  }

  function route() {
    var raw = (location.hash || '').replace(/^#\/?/, '');
    var id = '';
    try { id = decodeURIComponent(raw); } catch (e) { id = raw; }
    if (!sections.length) return;
    showSection(id || sections[0].id);
  }

  /* ---------------- search ---------------- */

  function hideSearch() {
    var panel = $('#searchResults');
    if (panel) panel.hidden = true;
  }

  function bindSearch() {
    var input = $('#searchInput');
    if (!input) return;

    input.addEventListener('input', function () {
      clearTimeout(searchTimer);
      var value = input.value;
      searchTimer = setTimeout(function () { runSearch(value); }, 120);
    });

    input.addEventListener('keydown', function (e) {
      var panel = $('#searchResults');
      if (e.key === 'Escape') {
        hideSearch();
        input.blur();
      }
      if (e.key === 'Enter' && panel) {
        var first = panel.querySelector('a');
        if (first) {
          location.hash = first.getAttribute('href');
          hideSearch();
        }
      }
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest || !e.target.closest('.search')) hideSearch();
    });

    document.addEventListener('keydown', function (e) {
      var tag = (document.activeElement && document.activeElement.tagName) || '';
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(tag);
      if (e.key === '/' && !typing) {
        e.preventDefault();
        input.focus();
        input.select();
      }
    });
  }

  function runSearch(query) {
    var panel = $('#searchResults');
    if (!panel) return;

    var q = String(query || '').trim();
    if (q.length < 2) { hideSearch(); return; }

    var nq = norm(q);
    var results = [];

    sections.forEach(function (s) {
      var titleHit = s._normTitle.indexOf(nq) !== -1;
      var textHit = s._normText.indexOf(nq) !== -1;
      if (!titleHit && !textHit) return;

      var text = s._text;
      var rawIdx = text.toLowerCase().indexOf(q.toLowerCase());
      var snippet;
      if (rawIdx >= 0) {
        var start = Math.max(0, rawIdx - 60);
        var end = Math.min(text.length, rawIdx + q.length + 110);
        snippet = (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
      } else {
        snippet = text.slice(0, 150) + (text.length > 150 ? '…' : '');
      }
      results.push({ section: s, snippet: snippet, titleHit: titleHit });
    });

    results.sort(function (a, b) {
      if (a.titleHit !== b.titleHit) return a.titleHit ? -1 : 1;
      return a.section.order - b.section.order;
    });

    if (!results.length) {
      panel.innerHTML = '<div class="search-empty">Không tìm thấy kết quả cho “' + esc(q) + '”.</div>';
      panel.hidden = false;
      return;
    }

    panel.innerHTML = results.slice(0, 10).map(function (r) {
      return '<a class="search-hit" href="#/' + r.section.id + '">' +
        '<span class="search-hit-title">' + esc(r.section.title) + '</span>' +
        '<span class="search-hit-snippet">' + esc(r.snippet) + '</span>' +
        '</a>';
    }).join('');
    panel.hidden = false;
  }

  /* ---------- biểu đồ Mermaid (tùy chọn, an toàn khiOffline) ---------- */

  function decorateSection(section) {
    var descriptions = {
      '01-tong-quan': 'Không gian làm việc nhóm tích hợp tài liệu, thảo luận, công việc và trợ lý AI dành cho sinh viên.',
      '06-luong-usecase': 'Theo dõi hành trình người dùng, quyền của từng tác nhân và cách các thành phần phối hợp xử lý nghiệp vụ.',
      '08-kien-truc': 'Từ giao diện đến dữ liệu: cấu trúc hệ thống và hai giải pháp kỹ thuật cốt lõi của EduSpace.',
      '09-mo-hinh-du-lieu': 'Khám phá các thực thể, quan hệ dữ liệu và cấu trúc lưu trữ phục vụ không gian học tập nhóm.'
    };
    if (!descriptions[section.id]) return;
    if (section.id !== '01-tong-quan') {
      var originalTitle = $('#doc > h2');
      if (originalTitle) originalTitle.remove();
    }
    var header = document.createElement('header');
    header.className = 'section-heading';
    header.innerHTML = '<span class="section-eyebrow">EduSpace / Tài liệu dự án</span><h1>' + esc(section.title) + '</h1><p>' + descriptions[section.id] + '</p>';
    var links = document.createElement('nav');
    links.className = 'section-links';
    links.setAttribute('aria-label', 'Đi nhanh trong trang');
    $all('#doc > h3').forEach(function (heading, i) {
      heading.id = section.id + '-heading-' + i;
      var a = document.createElement('a');
      a.href = '#' + heading.id;
      a.textContent = heading.textContent.replace(/^\d+\.\d+\.\s*/, '').replace(/\s*\[Nguồn:.*$/, '').replace(/\s*\(.*$/, '');
      a.addEventListener('click', function (event) {
        event.preventDefault();
        heading.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      });
      links.appendChild(a);
    });
    header.appendChild(links);
    $('#doc').prepend(header);
  }

  var diagramQueue = Promise.resolve();
  var diagramSerial = 0;

  function downloadDiagram(svg, title) {
    var copy = svg.cloneNode(true);
    copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    copy.setAttribute('width', svg.viewBox.baseVal.width);
    copy.setAttribute('height', svg.viewBox.baseVal.height);
    var url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)], { type: 'image/svg+xml;charset=utf-8' }));
    var a = document.createElement('a');
    a.href = url;
    a.download = norm(title).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.svg';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function openDiagram(svg, title, trigger) {
    var dialog = document.createElement('dialog');
    dialog.className = 'diagram-dialog';
    dialog.setAttribute('aria-label', title);
    dialog.innerHTML = '<div class="diagram-toolbar"><strong class="diagram-label">' + esc(title) + '</strong><div class="diagram-actions"><button type="button" data-action="out" aria-label="Thu nhỏ">−</button><span class="diagram-zoom" aria-live="polite">100%</span><button type="button" data-action="in" aria-label="Phóng to">+</button><button type="button" data-action="fit">Vừa khung</button><button type="button" data-action="close">Đóng</button></div></div><div class="diagram-viewport" tabindex="0" aria-label="Vùng xem sơ đồ, có thể cuộn"></div><div class="diagram-note">Dùng + / − để thu phóng, cuộn để xem các vùng. Nhấn Esc để đóng.</div>';
    var viewport = $('.diagram-viewport', dialog);
    // Isolate SVG IDs so markers and styles cannot refer back to the original.
    var copy = svg.cloneNode(true);
    var elements = [copy].concat($all('*', copy));
    var idMap = {};
    elements.forEach(function (element) {
      if (element.id) {
        idMap[element.id] = 'expanded-' + element.id;
        element.id = idMap[element.id];
      }
    });
    elements.forEach(function (element) {
      Array.prototype.slice.call(element.attributes).forEach(function (attribute) {
        if (attribute.name === 'id') return;
        var value = attribute.value.replace(/url\(#([^)]+)\)/g, function (match, id) { return idMap[id] ? 'url(#' + idMap[id] + ')' : match; });
        if ((attribute.name === 'href' || attribute.name === 'xlink:href') && idMap[value.slice(1)]) value = '#' + idMap[value.slice(1)];
        if (attribute.name === 'aria-labelledby' || attribute.name === 'aria-describedby') value = value.split(' ').map(function (id) { return idMap[id] || id; }).join(' ');
        element.setAttribute(attribute.name, value);
      });
      if (element.tagName.toLowerCase() === 'style') {
        element.textContent = element.textContent.replace(/#([\w-]+)/g, function (match, id) { return idMap[id] ? '#' + idMap[id] : match; });
      }
    });
    viewport.appendChild(copy);
    var width = svg.viewBox.baseVal.width || 1000;
    var zoom = 1;
    function resize(value) {
      zoom = Math.max(.2, Math.min(3, value));
      copy.style.width = Math.round(width * zoom) + 'px';
      $('.diagram-zoom', dialog).textContent = Math.round(zoom * 100) + '%';
    }
    dialog.addEventListener('click', function (event) {
      var action = event.target.getAttribute('data-action');
      if (action === 'close' || event.target === dialog) dialog.close();
      if (action === 'in') resize(zoom + .2);
      if (action === 'out') resize(zoom - .2);
      if (action === 'fit') resize((viewport.clientWidth - 44) / width);
    });
    dialog.addEventListener('close', function () { dialog.remove(); if (trigger.isConnected) trigger.focus(); });
    document.body.appendChild(dialog);
    dialog.showModal();
    resize(Math.min(1, (viewport.clientWidth - 44) / width));
  }

  function renderDiagrams() {
    var cards = $all('#doc .diagram');
    if (!cards.length) return;
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var prepared = cards.map(function (card) {
      if (card.hasAttribute('data-diagram-ready')) return null;
      var pre = $('pre.mermaid-src', card);
      if (!pre) return null;
      card.setAttribute('data-diagram-ready', 'true');
      var source = unescapeHtml(pre.textContent || '');
      var label = $('.diagram-label', card);
      var title = label.textContent;
      var kind = /^sequenceDiagram/.test(source) ? 'Trình tự tương tác' : /^erDiagram/.test(source) ? 'Quan hệ thực thể · PK: khóa chính · FK: khóa ngoại' : 'Luồng & phân hệ';
      var toolbar = document.createElement('div');
      toolbar.className = 'diagram-toolbar';
      toolbar.appendChild(label);
      label.insertAdjacentHTML('beforeend', '<span class="diagram-kind">' + kind + '</span>');
      var actions = document.createElement('div');
      actions.className = 'diagram-actions';
      actions.innerHTML = '<button type="button" disabled>Xem lớn</button><button type="button" disabled>Tải SVG</button>';
      toolbar.appendChild(actions);
      card.prepend(toolbar);
      var viewport = document.createElement('div');
      viewport.className = 'diagram-viewport';
      viewport.setAttribute('tabindex', '0');
      viewport.setAttribute('aria-label', title + ', có thể cuộn để xem');
      viewport.textContent = 'Đang dựng sơ đồ…';
      pre.replaceWith(viewport);
      var details = document.createElement('details');
      details.className = 'diagram-source';
      details.innerHTML = '<summary>Xem mã nguồn Mermaid</summary>';
      details.appendChild(pre);
      card.appendChild(details);
      return { card: card, source: source, viewport: viewport, actions: actions, title: title };
    }).filter(Boolean);
    diagramQueue = diagramQueue.catch(function () {}).then(async function () {
      if (!prepared.length || !prepared[0].card.isConnected) return;
      if (!window.mermaid) {
        prepared.forEach(function (item) { item.viewport.textContent = 'Chưa tải được thư viện sơ đồ. Hãy tải lại trang hoặc xem mã nguồn bên dưới.'; });
        return;
      }
      mermaid.initialize({
        startOnLoad: false, securityLevel: 'strict', theme: 'base',
        fontFamily: 'Segoe UI, Arial, sans-serif',
        themeVariables: {
          darkMode: dark, background: dark ? '#141b24' : '#ffffff',
          primaryColor: dark ? '#213655' : '#edf2ff', primaryTextColor: dark ? '#e7edf5' : '#233457',
          primaryBorderColor: dark ? '#7498cc' : '#8ba5d9', lineColor: dark ? '#9cacc4' : '#7c8da8',
          secondaryColor: dark ? '#183c3c' : '#e9f7f4', tertiaryColor: dark ? '#282b43' : '#f4f5fa',
          clusterBkg: dark ? '#1a2432' : '#f6f8fc', clusterBorder: dark ? '#43536c' : '#cbd5e5',
          edgeLabelBackground: dark ? '#141b24' : '#ffffff',
          actorBkg: dark ? '#213655' : '#edf2ff', actorBorder: '#8ba5d9', actorTextColor: dark ? '#e7edf5' : '#233457',
          signalColor: dark ? '#c8d2e0' : '#536581', signalTextColor: dark ? '#e7edf5' : '#233457',
          noteBkgColor: dark ? '#3c3521' : '#fff7df', noteTextColor: dark ? '#fff0bc' : '#65501c', noteBorderColor: '#c9ad64',
          fontSize: '16px'
        },
        flowchart: { htmlLabels: true, curve: 'basis', nodeSpacing: 36, rankSpacing: 58, padding: 18, useMaxWidth: false },
        sequence: { useMaxWidth: false, wrap: true, actorMargin: 48, width: 160, messageMargin: 40, mirrorActors: false, noteMargin: 16 },
        er: { useMaxWidth: false, entityPadding: 18, minEntityWidth: 140, diagramPadding: 28 }
      });
      for (var item of prepared) {
        if (!item.card.isConnected) continue;
        try {
          var source = item.source;
          if (dark && /^flowchart/.test(source)) {
            source += '\nclassDef people fill:#243b60,stroke:#92b2e9,color:#eef4ff,stroke-width:1.5px' +
              '\nclassDef action fill:#1b3e3a,stroke:#78b7a8,color:#d9f5ec,stroke-width:1.3px' +
              '\nclassDef intelligence fill:#392d53,stroke:#b29bdc,color:#f0e5ff,stroke-width:1.5px' +
              '\nclassDef data fill:#453820,stroke:#c9ac74,color:#fff0cd,stroke-width:1.3px';
          }
          var rendered = await mermaid.render('edu-diagram-' + (++diagramSerial), source);
          if (!item.card.isConnected) continue;
          item.viewport.innerHTML = rendered.svg;
          var svg = $('svg', item.viewport);
          svg.setAttribute('role', 'img');
          svg.setAttribute('aria-label', item.title);
          var natural = svg.viewBox.baseVal.width || 1000;
          svg.style.width = Math.max(Math.min(natural, item.viewport.clientWidth - 44), natural * .85) + 'px';
          var buttons = $all('button', item.actions);
          buttons.forEach(function (button) { button.disabled = false; });
          buttons[0].onclick = openDiagram.bind(null, svg, item.title, buttons[0]);
          buttons[1].onclick = downloadDiagram.bind(null, svg, item.title);
          var note = document.createElement('div');
          note.className = 'diagram-note';
          note.textContent = 'Cuộn để xem toàn bộ sơ đồ · Chọn “Xem lớn” để thu phóng và đọc chi tiết.';
          item.viewport.after(note);
        } catch (error) {
          item.viewport.textContent = 'Không dựng được sơ đồ. Bạn có thể xem mã nguồn Mermaid bên dưới.';
          item.viewport.classList.add('diagram-error');
          if (window.console) console.error(error);
        }
      }
    });
  }

  /* ---------------- boot ---------------- */

  function renderMeta() {
    var version = $('#metaVersion');
    var updated = $('#metaUpdated');
    if (version && meta.version) version.textContent = 'v' + meta.version;
    if (updated && meta.updated) updated.textContent = 'Cập nhật ' + meta.updated;
  }

  function showLoadWarning(files) {
    var scroll = $('#contentScroll');
    var doc = $('#doc');
    if (!scroll || !doc) return;
    var box = document.createElement('div');
    box.className = 'load-warning';
    box.innerHTML = '<strong>Không tải được một số tệp nội dung:</strong> ' +
      files.map(esc).join(', ') +
      '. Hãy kiểm tra lại thư mục <code>content/</code>.';
    scroll.insertBefore(box, doc);
  }

  function buildSearchIndex() {
    sections.forEach(function (s) {
      s._text = plainText(s.html);
      s._normTitle = norm(s.title);
      s._normText = norm(s._text);
    });
  }

  function boot() {
    groups = window.EDU_SPACE_GROUPS || [];
    fileList = window.EDU_SPACE_FILES || [];
    meta = window.EDU_SPACE_META || {};

    loadReadState();
    applyTheme();
    bindShell();
    loadSidebarState();
    renderMeta();
    bindSearch();

    var doc = $('#doc');
    if (doc) doc.innerHTML = '<div class="loading">Đang tải tài liệu…</div>';

    var failed = [];

    fileList.reduce(function (chain, src) {
      return chain.then(function () {
        return loadScript(src).catch(function (err) {
          failed.push(src);
          if (window.console) console.error(err);
        });
      });
    }, Promise.resolve()).then(function () {
      sections = Array.from(registry.values()).sort(function (a, b) {
        return (a.order || 0) - (b.order || 0);
      });

      if (!sections.length) {
        if (doc) {
          doc.innerHTML = '<div class="empty">Chưa có nội dung. Hãy thêm tệp vào thư mục <code>content/</code> ' +
            'và khai báo trong <code>content/manifest.js</code>.</div>';
        }
        return;
      }

      buildSearchIndex();
      buildNav();
      updateProgress();
      window.addEventListener('hashchange', route);
      route();

      if (failed.length) showLoadWarning(failed);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
