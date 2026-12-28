(function () {
  const STORAGE_DONE = 'topik_completed_lessons_v1';
  const STORAGE_CHECKS = 'topik_checklist_v1';
  const STORAGE_THEME = 'topik_theme_v2';
  const STORAGE_LAST_GRAMMAR = 'topik_last_grammar_v1';
  const STORAGE_LAST_VOCAB = 'topik_last_vocab_v1';
  const STORAGE_LAST_WRITING = 'topik_last_writing_v1';
  const STORAGE_FONT = 'topik_font_size_v1';
  const STORAGE_FLOW = 'topik_svg_flow_v1';
  const BOOK_TOTALS = { grammar: 12, vocab: 10, writing: 12 };

  const rootPath = document.body.dataset.root || './';
  const currentLessonId = document.body.dataset.lessonId || '';
  const currentBook = document.body.dataset.book || 'grammar';

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  // 0. Shared Korean TTS Engine (used by tables, vocab-cards & grammar-cards)
  let activeTtsBtn = null;
  function speakKoreanGlobal(text, triggerBtn) {
    if (!text) return;
    if (!('speechSynthesis' in window)) {
      showToast('🔇 Trình duyệt này chưa hỗ trợ đọc giọng nói TTS.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      if (activeTtsBtn) activeTtsBtn.classList.remove('is-speaking');
      const clean = String(text)
        .replace(/\([^)]*\)/g, ' ')
        .replace(/[0-9]+\./g, '')
        .replace(/[↔≈·]/g, ', ')
        .replace(/\s*\/\s*/g, ', ')
        .trim();
      if (!clean) return;
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'ko-KR';
      utter.rate = 0.92;
      const voices = window.speechSynthesis.getVoices();
      const krVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ko'));
      if (krVoice) utter.voice = krVoice;
      if (triggerBtn) {
        activeTtsBtn = triggerBtn;
        triggerBtn.classList.add('is-speaking');
        const clear = () => {
          triggerBtn.classList.remove('is-speaking');
          if (activeTtsBtn === triggerBtn) activeTtsBtn = null;
        };
        utter.onend = clear;
        utter.onerror = clear;
      }
      window.speechSynthesis.speak(utter);
    } catch {}
  }
  window.TOPIK_TTS = { speak: speakKoreanGlobal };

  // 1. Theme toggle (already applied in <head> to avoid FOWT; sync button state here)
  try { localStorage.removeItem('topik_theme_v1'); } catch {}
  const savedTheme = localStorage.getItem(STORAGE_THEME) || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const themeBtn = document.getElementById('themeToggle');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  function syncThemeIcon() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (themeColorMeta) themeColorMeta.setAttribute('content', isLight ? '#f5f2eb' : '#1d1f26');
    if (!themeBtn) return;
    themeBtn.textContent = isLight ? '🌙' : '🌿';
    themeBtn.title = isLight ? 'Chuyển sang chế độ Đêm dịu mắt' : 'Chuyển sang chế độ Giấy kem dịu mắt';
  }
  syncThemeIcon();
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(STORAGE_THEME, next);
      syncThemeIcon();
    });
  }

  // 2. Mobile Sidebar
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  const menuBtn = document.getElementById('menuToggle');
  function closeSidebar() {
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
  }
  if (menuBtn && sidebar && backdrop) {
    menuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      backdrop.classList.toggle('open');
    });
    backdrop.addEventListener('click', closeSidebar);
  }

  // 3. Consolidated rAF-throttled Scroll Handler (Progress Bar + Cached TOC ScrollSpy + Back-to-Top)
  const readBar = document.getElementById('readProgress');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const tocLinks = Array.from(document.querySelectorAll('.toc-item a'));
  let cachedHeadings = [];

  function refreshHeadingOffsets() {
    if (!tocLinks.length) return;
    cachedHeadings = tocLinks
      .map((a) => {
        const el = document.getElementById(a.getAttribute('href').slice(1));
        return el ? { id: el.id, top: el.getBoundingClientRect().top + window.scrollY } : null;
      })
      .filter(Boolean);
  }

  let scrollRafPending = false;
  function onScrollFrame() {
    scrollRafPending = false;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (readBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      readBar.style.width = pct.toFixed(1) + '%';
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollTop > 420);
    }
    if (cachedHeadings.length > 0) {
      let currentId = cachedHeadings[0].id;
      const pos = scrollTop + 115;
      for (let i = 0; i < cachedHeadings.length; i++) {
        if (cachedHeadings[i].top <= pos) currentId = cachedHeadings[i].id;
        else break;
      }
      tocLinks.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + currentId);
      });
    }
  }

  window.addEventListener('scroll', () => {
    if (!scrollRafPending) {
      scrollRafPending = true;
      requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      refreshHeadingOffsets();
      onScrollFrame();
    }, 150);
  }, { passive: true });
  window.addEventListener('load', () => {
    refreshHeadingOffsets();
    onScrollFrame();
  });
  requestAnimationFrame(() => {
    refreshHeadingOffsets();
    onScrollFrame();
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. Completed lessons tracking (3-Book: Grammar 12 + Vocab 10 + Writing 12)
  if (currentLessonId) {
    if (currentLessonId.startsWith('vocab-')) {
      localStorage.setItem(STORAGE_LAST_VOCAB, currentLessonId);
    } else if (currentLessonId.startsWith('writing-')) {
      localStorage.setItem(STORAGE_LAST_WRITING, currentLessonId);
    } else if (currentLessonId.startsWith('bai-')) {
      localStorage.setItem(STORAGE_LAST_GRAMMAR, currentLessonId);
    }
  }

  function getCompletedSet() {
    const arr = readJson(STORAGE_DONE, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function saveCompletedSet(set) {
    writeJson(STORAGE_DONE, Array.from(set));
  }

  function getBookStats(doneSet, book) {
    const prefix = book === 'vocab' ? 'vocab-' : book === 'writing' ? 'writing-' : 'bai-';
    const total = BOOK_TOTALS[book] || 12;
    let count = 0;
    doneSet.forEach((id) => {
      if (id.startsWith(prefix)) count++;
    });
    const pct = Math.round((count / total) * 100);
    const unit = book === 'vocab' ? 'chặng' : 'bài';
    return { count, total, pct, unit };
  }

  function renderCompletionUI() {
    const doneSet = getCompletedSet();
    const gr = getBookStats(doneSet, 'grammar');
    const vc = getBookStats(doneSet, 'vocab');
    const wr = getBookStats(doneSet, 'writing');
    const statsByBook = { grammar: gr, vocab: vc, writing: wr };
    const activeStats = statsByBook[currentBook] || gr;
    const totalAll = gr.total + vc.total + wr.total;
    const doneAll = gr.count + vc.count + wr.count;

    document.querySelectorAll('[data-book-progress-text]').forEach((el) => {
      const b = el.dataset.bookProgressText;
      const st = statsByBook[b] || gr;
      el.textContent = `${st.count}/${st.total} ${st.unit} (${st.pct}%)`;
    });
    document.querySelectorAll('[data-book-progress-fill]').forEach((el) => {
      const b = el.dataset.bookProgressFill;
      const st = statsByBook[b] || gr;
      el.style.width = st.pct + '%';
    });

    document.querySelectorAll('[data-progress-text]').forEach((el) => {
      if (currentBook === 'library') {
        const pctAll = Math.round((doneAll / totalAll) * 100);
        el.textContent = `${doneAll}/${totalAll} bài (${pctAll}%)`;
      } else {
        el.textContent = `${activeStats.count}/${activeStats.total} ${activeStats.unit} (${activeStats.pct}%)`;
      }
    });
    document.querySelectorAll('[data-progress-pill]').forEach((el) => {
      if (currentBook === 'library') {
        el.textContent = `✓ ${doneAll}/${totalAll} tổng`;
      } else {
        el.textContent = `✓ ${activeStats.count}/${activeStats.total} ${activeStats.unit}`;
      }
    });
    document.querySelectorAll('[data-progress-fill]').forEach((el) => {
      if (currentBook === 'library') {
        el.style.width = Math.round((doneAll / totalAll) * 100) + '%';
      } else {
        el.style.width = activeStats.pct + '%';
      }
    });

    document.querySelectorAll('.sidebar-link[data-lesson-id]').forEach((link) => {
      const id = link.dataset.lessonId;
      const dot = link.querySelector('.lesson-dot');
      if (doneSet.has(id)) {
        link.classList.add('completed');
        if (dot) dot.textContent = '✓';
      } else {
        link.classList.remove('completed');
        if (dot) dot.textContent = link.dataset.lessonNum || '';
      }
    });

    document.querySelectorAll('.lesson-card[data-lesson-id]').forEach((card) => {
      const id = card.dataset.lessonId;
      const pill = card.querySelector('.lesson-status-pill');
      if (doneSet.has(id)) {
        card.classList.add('completed');
        if (pill) pill.textContent = '✓ Đã hoàn thành';
      } else {
        card.classList.remove('completed');
        if (pill) pill.textContent = 'Chưa học';
      }
    });

    if (currentLessonId) {
      const isDone = doneSet.has(currentLessonId);
      const labelUnit = currentLessonId.startsWith('vocab-') ? 'chặng này' : 'bài này';
      document.querySelectorAll('[data-complete-toggle]').forEach((btn) => {
        btn.classList.toggle('is-done', isDone);
        if (btn.classList.contains('msb-done')) {
          btn.textContent = isDone ? '✓ Đã xong' : '○ Hoàn thành';
        } else {
          btn.textContent = isDone ? `✓ Đã hoàn thành ${labelUnit}` : `○ Đánh dấu hoàn thành ${labelUnit}`;
        }
      });
    }

    const continueBtn = document.getElementById('continueLearningBtn');
    if (continueBtn) {
      const isVocab = currentBook === 'vocab';
      const isWriting = currentBook === 'writing';
      const lastKey = isVocab ? STORAGE_LAST_VOCAB : isWriting ? STORAGE_LAST_WRITING : STORAGE_LAST_GRAMMAR;
      const lastId = localStorage.getItem(lastKey);
      let targetCard = lastId ? document.querySelector(`.lesson-card[data-lesson-id="${lastId}"]`) : null;
      if (!targetCard) {
        targetCard = document.querySelector('.lesson-card[data-lesson-id]:not(.completed)') || document.querySelector('.lesson-card[data-lesson-id]');
      }
      if (targetCard) {
        continueBtn.href = targetCard.getAttribute('href');
        const num = targetCard.dataset.lessonNum || '1';
        const hasHistory = !!lastId || activeStats.count > 0;
        const verb = hasHistory ? 'Tiếp tục học' : 'Bắt đầu học';
        const unitLabel = isVocab ? 'Chặng' : 'Bài';
        continueBtn.textContent = `▶ ${verb} ${unitLabel} ${num}`;
      }
    }
  }

  document.querySelectorAll('[data-complete-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!currentLessonId) return;
      const doneSet = getCompletedSet();
      if (doneSet.has(currentLessonId)) {
        doneSet.delete(currentLessonId);
      } else {
        doneSet.add(currentLessonId);
      }
      saveCompletedSet(doneSet);
      renderCompletionUI();
    });
  });

  const resetProgressBtn = document.getElementById('resetProgressBtn');
  if (resetProgressBtn) {
    resetProgressBtn.addEventListener('click', () => {
      const isVocab = currentBook === 'vocab';
      const isWriting = currentBook === 'writing';
      const subjectName = isVocab ? 'TOPIK in 30 Days (Từ vựng)' : isWriting ? 'TOPIK 쓰기의 모든 것 (Viết 51–54)' : 'Ngữ pháp Tiếng Hàn Trung cấp';
      const prefix = isVocab ? 'vocab-' : isWriting ? 'writing-' : 'bai-';
      if (!confirm(`Đặt lại tiến độ và checklist của riêng môn "${subjectName}" về 0%? (Các môn khác vẫn giữ nguyên)`)) return;
      const doneSet = getCompletedSet();
      Array.from(doneSet).forEach((id) => {
        if (id.startsWith(prefix)) doneSet.delete(id);
      });
      saveCompletedSet(doneSet);
      const checks = readJson(STORAGE_CHECKS, {});
      Object.keys(checks).forEach((k) => {
        if (k.startsWith(prefix)) delete checks[k];
      });
      writeJson(STORAGE_CHECKS, checks);
      try {
        localStorage.removeItem(isVocab ? STORAGE_LAST_VOCAB : isWriting ? STORAGE_LAST_WRITING : STORAGE_LAST_GRAMMAR);
      } catch {}
      document.querySelectorAll('.task-item input[type="checkbox"]').forEach((cb) => {
        cb.checked = false;
        cb.closest('.task-item').classList.remove('checked');
      });
      renderCompletionUI();
    });
  }

  renderCompletionUI();

  // 4b. Local PDF Reader (zero upload — opens user's local PDF file directly in browser)
  const localPdfInput = document.getElementById('localPdfFileInput');
  const localPdfFrame = document.getElementById('localPdfFrame');
  const localPdfStatus = document.getElementById('localPdfStatus');
  const localPdfPlaceholder = document.getElementById('localPdfPlaceholder');
  let activePdfUrl = null;
  if (localPdfInput && localPdfFrame) {
    localPdfInput.addEventListener('change', () => {
      const file = localPdfInput.files && localPdfInput.files[0];
      if (!file) return;
      if (activePdfUrl) URL.revokeObjectURL(activePdfUrl);
      activePdfUrl = URL.createObjectURL(file);
      localPdfFrame.src = activePdfUrl;
      localPdfFrame.style.display = 'block';
      if (localPdfPlaceholder) localPdfPlaceholder.style.display = 'none';
      if (localPdfStatus) {
        const mb = (file.size / (1024 * 1024)).toFixed(1);
        localPdfStatus.textContent = `📕 Đang mở: ${file.name} (${mb} MB) — đọc cục bộ trên máy, không tải lên mạng`;
      }
    });
  }

  // Auto-collapse Mobile Inline TOC after selecting a section
  document.querySelectorAll('.mobile-toc a').forEach((a) => {
    a.addEventListener('click', () => {
      const det = a.closest('details.mobile-toc');
      if (det) det.open = false;
    });
  });

  // 5. Interactive Checklists
  const checkState = readJson(STORAGE_CHECKS, {});
  document.querySelectorAll('.task-item input[type="checkbox"]').forEach((cb) => {
    const id = cb.id;
    if (id in checkState) {
      cb.checked = !!checkState[id];
    }
    cb.closest('.task-item').classList.toggle('checked', cb.checked);
    cb.addEventListener('change', () => {
      checkState[id] = cb.checked;
      writeJson(STORAGE_CHECKS, checkState);
      cb.closest('.task-item').classList.toggle('checked', cb.checked);
    });
  });

  // 6. Code Block Copy Buttons
  document.querySelectorAll('.copy-code-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const wrap = btn.closest('.code-block-wrap');
      const code = wrap ? wrap.querySelector('pre code') : null;
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.textContent);
        btn.textContent = '✓ Đã chép';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = 'Sao chép';
          btn.classList.remove('copied');
        }, 1800);
      } catch {
        btn.textContent = 'Lỗi copy';
      }
    });
  });

  // 7. Expand / Collapse All Answers
  const expandAllBtn = document.getElementById('expandAllDetails');
  const collapseAllBtn = document.getElementById('collapseAllDetails');
  if (expandAllBtn) {
    expandAllBtn.addEventListener('click', () => {
      document.querySelectorAll('.article-body details').forEach((d) => (d.open = true));
    });
  }
  if (collapseAllBtn) {
    collapseAllBtn.addEventListener('click', () => {
      document.querySelectorAll('.article-body details').forEach((d) => (d.open = false));
    });
  }

  // 8. SVG Lightbox Modal
  const lightbox = document.getElementById('lightboxOverlay');
  const lightboxBody = lightbox ? lightbox.querySelector('.lightbox-body') : null;
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lbZoomResetBtn = document.getElementById('lbZoomReset');
  let zoomScale = 1;

  function applyZoom() {
    if (!lightboxImg) return;
    if (zoomScale <= 1) {
      lightboxImg.style.width = '';
      if (lightboxBody) lightboxBody.classList.remove('is-zoomed');
    } else {
      const baseW = Math.min(window.innerWidth * 0.94, 1320);
      lightboxImg.style.width = Math.round(baseW * zoomScale) + 'px';
      if (lightboxBody) lightboxBody.classList.add('is-zoomed');
    }
    if (lbZoomResetBtn) lbZoomResetBtn.textContent = Math.round(zoomScale * 100) + '%';
  }

  function openLightbox(src, title) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    if (lightboxTitle) lightboxTitle.textContent = title || 'Sơ đồ Vector SVG';
    zoomScale = 1;
    applyZoom();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.diagram-figure').forEach((fig) => {
    const img = fig.querySelector('.diagram-stage img');
    const stage = fig.querySelector('.diagram-stage');
    const btn = fig.querySelector('.diagram-zoom-btn');
    const caption = fig.querySelector('.diagram-caption');
    const open = () => img && openLightbox(img.src, caption ? caption.textContent : img.alt);
    if (stage) stage.addEventListener('click', open);
    if (btn) btn.addEventListener('click', open);
  });

  const lbZoomIn = document.getElementById('lbZoomIn');
  const lbZoomOut = document.getElementById('lbZoomOut');
  const lbZoomReset = document.getElementById('lbZoomReset');
  const lbClose = document.getElementById('lbClose');
  if (lbZoomIn) lbZoomIn.addEventListener('click', () => { zoomScale = Math.min(2.6, zoomScale + 0.25); applyZoom(); });
  if (lbZoomOut) lbZoomOut.addEventListener('click', () => { zoomScale = Math.max(0.6, zoomScale - 0.25); applyZoom(); });
  if (lbZoomReset) lbZoomReset.addEventListener('click', () => { zoomScale = 1; applyZoom(); });
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-body')) closeLightbox();
    });
  }

  // 9. (TOC ScrollSpy consolidated into rAF scroll handler #3 for zero layout thrashing)

  // 10. Glossary Live Table Filter (Pre-indexed & Debounced)
  const glossaryInput = document.getElementById('glossaryFilterInput');
  const glossaryCount = document.getElementById('glossaryFilterCount');
  if (glossaryInput) {
    const rows = Array.from(document.querySelectorAll('.article-body tbody tr')).map((tr) => ({
      tr,
      hay: tr.textContent.toLowerCase(),
    }));
    const total = rows.length;
    if (glossaryCount) glossaryCount.textContent = `${total} mục`;
    let glossaryTimer = null;
    glossaryInput.addEventListener('input', () => {
      clearTimeout(glossaryTimer);
      glossaryTimer = setTimeout(() => {
        const q = glossaryInput.value.trim().toLowerCase();
        let shown = 0;
        for (let i = 0; i < rows.length; i++) {
          const match = !q || rows[i].hay.includes(q);
          rows[i].tr.style.display = match ? '' : 'none';
          if (match) shown++;
        }
        if (glossaryCount) glossaryCount.textContent = `${shown}/${total} mục`;
      }, 60);
    });
  }

  // 11. Global Search Modal (Ctrl + K) — Lazy-loaded & Pre-indexed for instant speed!
  const searchModal = document.getElementById('searchModal');
  const searchInput = document.getElementById('globalSearchInput');
  const searchResults = document.getElementById('globalSearchResults');
  const searchBtn = document.getElementById('searchTrigger');
  let searchIndex = null;
  let searchIndexPromise = null;

  function normalizeSearchData(raw) {
    return (Array.isArray(raw) ? raw : []).map((item) => ({
      ...item,
      _titleLow: (item.title || '').toLowerCase(),
      _textLow: (item.text || '').toLowerCase(),
    }));
  }

  function loadSearchIndex() {
    if (searchIndex) return Promise.resolve(searchIndex);
    if (searchIndexPromise) return searchIndexPromise;
    if (Array.isArray(window.TOPIK_SEARCH_INDEX) && window.TOPIK_SEARCH_INDEX.length > 0) {
      searchIndex = normalizeSearchData(window.TOPIK_SEARCH_INDEX);
      return Promise.resolve(searchIndex);
    }
    searchIndexPromise = (async () => {
      try {
        if (location.protocol !== 'file:') {
          const res = await fetch(rootPath + 'search-index.json');
          if (res.ok) {
            searchIndex = normalizeSearchData(await res.json());
            return searchIndex;
          }
        }
      } catch {}
      // Offline file:// fallback via dynamic script tag injection
      await new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = rootPath + 'static/search-index.js';
        s.onload = resolve;
        s.onerror = resolve;
        document.head.appendChild(s);
      });
      searchIndex = normalizeSearchData(window.TOPIK_SEARCH_INDEX || []);
      return searchIndex;
    })();
    return searchIndexPromise;
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function highlightTokens(text, tokens) {
    let safe = escapeHtml(text);
    for (const t of tokens) {
      if (t.length < 1) continue;
      const re = new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
      safe = safe.replace(re, '<mark>$1</mark>');
    }
    return safe;
  }

  let searchScope = currentBook === 'library' ? 'all' : currentBook;
  const scopeBtns = document.querySelectorAll('[data-search-scope]');
  function syncScopeBtns() {
    scopeBtns.forEach((b) => b.classList.toggle('active', b.dataset.searchScope === searchScope));
  }
  syncScopeBtns();
  scopeBtns.forEach((b) => {
    b.addEventListener('click', () => {
      searchScope = b.dataset.searchScope;
      syncScopeBtns();
      if (searchInput) runSearch(searchInput.value);
    });
  });

  async function runSearch(query) {
    const data = await loadSearchIndex();
    const q = query.trim().toLowerCase();
    if (!q) {
      const hint = searchScope === 'vocab'
        ? 'Gõ từ khóa Từ vựng 30 Ngày (vd: <code>성격</code>, <code>경제</code>, <code>환경</code>, <code>한자어</code>, <code>속담</code>, <code>Day 10</code>)...'
        : searchScope === 'grammar'
        ? 'Gõ mẫu ngữ pháp hoặc nghĩa (vd: <code>느라고</code>, <code>바람에</code>, <code>더라</code>, <code>피동</code>, <code>사동</code>, <code>간접화법</code>, <code>bất quy tắc</code>)...'
        : 'Gõ mẫu ngữ pháp hoặc từ vựng bất kỳ (vd: <code>느라고</code>, <code>다면</code>, <code>피동</code>, <code>한자어</code>, <code>경제</code>)...';
      searchResults.innerHTML = `<div class="search-empty">${hint}</div>`;
      return;
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    const scored = [];
    for (const item of data) {
      if (searchScope !== 'all' && item.book && item.book !== searchScope) continue;
      const titleLow = item._titleLow;
      const textLow = item._textLow;
      let score = 0;
      let matchedAll = true;
      for (const t of tokens) {
        const inTitle = titleLow.includes(t);
        const inText = textLow.includes(t);
        if (!inTitle && !inText) {
          matchedAll = false;
          break;
        }
        if (inTitle) score += 10;
        if (inText) score += 2;
      }
      if (matchedAll) scored.push({ item, score });
    }
    scored.sort((a, b) => b.score - a.score);
    const top = scored.slice(0, 18);
    if (!top.length) {
      searchResults.innerHTML = `<div class="search-empty">Không tìm thấy kết quả cho "<strong>${escapeHtml(query)}</strong>".</div>`;
      return;
    }
    searchResults.innerHTML = top
      .map(({ item }) => {
        const idx = item._textLow.indexOf(tokens[0]);
        const start = Math.max(0, idx - 55);
        const rawSnippet = item.text.slice(start, start + 165).trim();
        const snippet = (start > 0 ? '…' : '') + highlightTokens(rawSnippet, tokens) + (start + 165 < item.text.length ? '…' : '');
        return `
          <a class="search-result-item" href="${rootPath}${item.url}">
            <div class="search-result-meta">${escapeHtml(item.category)}</div>
            <div class="search-result-title">${highlightTokens(item.title, tokens)}</div>
            <div class="search-result-snippet">${snippet}</div>
          </a>`;
      })
      .join('');
  }

  function openSearch() {
    if (!searchModal) return;
    searchModal.classList.add('open');
    loadSearchIndex();
    if (searchInput) {
      searchInput.focus();
      runSearch(searchInput.value);
    }
  }

  function closeSearch() {
    if (searchModal) searchModal.classList.remove('open');
  }

  if (searchBtn) searchBtn.addEventListener('click', openSearch);
  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearch();
    });
  }

  let selectedSearchIdx = -1;
  function updateSearchHighlight() {
    const items = Array.from(searchResults.querySelectorAll('.search-result-item'));
    items.forEach((el, idx) => el.classList.toggle('is-selected', idx === selectedSearchIdx));
    if (selectedSearchIdx >= 0 && items[selectedSearchIdx]) {
      items[selectedSearchIdx].scrollIntoView({ block: 'nearest' });
    }
  }

  let searchDebounce = null;
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      selectedSearchIdx = -1;
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => runSearch(searchInput.value), 100);
    });
    searchInput.addEventListener('keydown', (e) => {
      const items = Array.from(searchResults.querySelectorAll('.search-result-item'));
      if (!items.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedSearchIdx = (selectedSearchIdx + 1) % items.length;
        updateSearchHighlight();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedSearchIdx = (selectedSearchIdx - 1 + items.length) % items.length;
        updateSearchHighlight();
      } else if (e.key === 'Enter' && selectedSearchIdx >= 0 && items[selectedSearchIdx]) {
        e.preventDefault();
        window.location.href = items[selectedSearchIdx].getAttribute('href');
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchModal && searchModal.classList.contains('open')) closeSearch();
      else openSearch();
    } else if (e.key === 'Escape') {
      closeSearch();
      closeLightbox();
      closeSidebar();
      closePwaGuide();
    }
  });

  // 12. Toast helper
  const toastEl = document.getElementById('toastBanner');
  let toastTimer = null;
  function showToast(htmlMsg, duration = 6000) {
    if (!toastEl) return;
    toastEl.innerHTML = htmlMsg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), duration);
  }

  // 13. PWA Install App Modal (3-Platform Guide: iOS · Android · Laptop + 1-Click Install) + Service Worker
  let deferredInstallPrompt = null;
  const installBtns = document.querySelectorAll('[data-pwa-install]');
  const pwaModal = document.getElementById('pwaInstallModal');
  const pwaModalBody = document.getElementById('pwaModalBody');
  const pwaCloseBtn = document.getElementById('pwaCloseBtn');

  const isStandalone =
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;

  const ua = navigator.userAgent || '';
  const isIOS = /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const isInAppBrowser = /FBAN|FBAV|Zalo|Instagram|Line\/|MicroMessenger/i.test(ua);
  let activePwaTab = isIOS ? 'ios' : isAndroid ? 'android' : 'laptop';

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    closePwaGuide();
    showToast('<strong>✅ Đã cài biểu tượng App TOPIK Study ra màn hình chính!</strong>');
  });

  const PWA_GUIDES = {
    ios: `
      <p class="pwa-desc">Trên <strong>iPhone / iPad (trình duyệt Safari)</strong>, làm 3 bước đơn giản:</p>
      <ol class="pwa-steps">
        <li><span class="pwa-step-num">1</span><span>Mở trang web này bằng <strong>Safari</strong> (nếu đang mở từ Zalo/Facebook, bấm nút <strong>⋯ → Mở bằng Safari</strong>).</span></li>
        <li><span class="pwa-step-num">2</span><span>Chạm nút <strong>Chia sẻ (⬆️)</strong> ở thanh dưới màn hình Safari, sau đó cuộn xuống chọn <strong>"Thêm vào MH chính"</strong> <em>(Add to Home Screen)</em>.</span></li>
        <li><span class="pwa-step-num">3</span><span>Bấm <strong>"Thêm" (Add)</strong> ở góc trên phải → Icon <strong>TOPIK Study</strong> sẽ hiện ngoài màn hình chính, mở toàn màn hình như App thật!</span></li>
      </ol>`,
    android: `
      <p class="pwa-desc">Trên <strong>Android (Google Chrome / Microsoft Edge)</strong>, làm 3 bước nhanh:</p>
      <ol class="pwa-steps">
        <li><span class="pwa-step-num">1</span><span>Mở trang web bằng trình duyệt <strong>Google Chrome</strong> hoặc <strong>Edge</strong>.</span></li>
        <li><span class="pwa-step-num">2</span><span>Chạm biểu tượng <strong>⋮ (3 chấm dọc)</strong> ở góc trên bên phải thanh địa chỉ.</span></li>
        <li><span class="pwa-step-num">3</span><span>Chọn <strong>"Cài đặt ứng dụng"</strong> <em>(Install app)</em> hoặc <strong>"Thêm vào màn hình chính"</strong> → Bấm <strong>Cài đặt</strong> để đưa App ra màn hình chính!</span></li>
      </ol>`,
    laptop: `
      <p class="pwa-desc">Trên <strong>Laptop / PC (Windows &amp; macOS)</strong>, cài thành ứng dụng cửa sổ riêng:</p>
      <ol class="pwa-steps">
        <li><span class="pwa-step-num">1</span><span><strong>Chrome / Microsoft Edge:</strong> Nhìn góc phải thanh địa chỉ URL, bấm biểu tượng <strong>Cài đặt (🖥️↓)</strong> → chọn <strong>Cài đặt (Install)</strong>.</span></li>
        <li><span class="pwa-step-num">2</span><span>Nếu không thấy icon trên thanh URL: bấm menu <strong>⋮</strong> (hoặc <strong>⋯</strong>) → chọn <strong>Truyền, lưu và chia sẻ / Ứng dụng</strong> → <strong>Cài đặt TOPIK Study</strong>.</span></li>
        <li><span class="pwa-step-num">3</span><span><strong>Safari trên macOS (Sonoma+):</strong> Trên thanh menu trên cùng chọn <strong>Tệp (File)</strong> → <strong>Thêm vào Dock (Add to Dock)</strong> → bấm <strong>Thêm</strong>.</span></li>
      </ol>`,
  };

  function renderPwaModal() {
    if (!pwaModalBody) return;
    const warnHtml = isInAppBrowser
      ? `<div class="pwa-inapp-warn">⚠️ Bạn đang mở link bên trong Zalo/Facebook. Hãy bấm <strong>⋯ → Mở bằng ${isIOS ? 'Safari' : 'Chrome'}</strong> trước khi cài App nhé!</div>`
      : '';
    const oneClickHtml = deferredInstallPrompt && !isStandalone
      ? `<div class="pwa-oneclick-box">
           <div><strong>⚡ Trình duyệt hỗ trợ cài 1 chạm!</strong><span>Nhấn nút bên phải để cài trực tiếp ngay lập tức.</span></div>
           <button type="button" class="btn btn-primary" style="padding:8px 14px;font-size:13px;" id="pwaNativeInstallBtn">📲 Cài ngay</button>
         </div>`
      : isStandalone
      ? `<div class="pwa-oneclick-box"><div><strong>✅ Bạn đang mở TOPIK Study ở chế độ App!</strong><span>Có thể xem lại hướng dẫn cài cho các thiết bị khác bên dưới.</span></div></div>`
      : '';

    pwaModalBody.innerHTML = `
      ${warnHtml}
      ${oneClickHtml}
      <div class="pwa-tabs" role="tablist">
        <button type="button" class="pwa-tab ${activePwaTab === 'ios' ? 'active' : ''}" data-pwa-tab="ios">🍎 iOS (iPhone/iPad)</button>
        <button type="button" class="pwa-tab ${activePwaTab === 'android' ? 'active' : ''}" data-pwa-tab="android">🤖 Android</button>
        <button type="button" class="pwa-tab ${activePwaTab === 'laptop' ? 'active' : ''}" data-pwa-tab="laptop">💻 Laptop / PC</button>
      </div>
      <div class="pwa-tab-panel">${PWA_GUIDES[activePwaTab]}</div>
    `;

    pwaModalBody.querySelectorAll('[data-pwa-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        activePwaTab = b.dataset.pwaTab;
        renderPwaModal();
      });
    });

    const nativeBtn = pwaModalBody.querySelector('#pwaNativeInstallBtn');
    if (nativeBtn) {
      nativeBtn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        const { outcome } = await deferredInstallPrompt.userChoice;
        if (outcome === 'accepted') {
          showToast('<strong>✅ Đang cài App TOPIK Study ra màn hình chính!</strong>');
          closePwaGuide();
        }
        deferredInstallPrompt = null;
      });
    }
  }

  function openPwaGuide() {
    if (!pwaModal) return;
    renderPwaModal();
    pwaModal.classList.add('open');
  }

  function closePwaGuide() {
    if (pwaModal) pwaModal.classList.remove('open');
  }

  if (pwaCloseBtn) pwaCloseBtn.addEventListener('click', closePwaGuide);
  if (pwaModal) {
    pwaModal.addEventListener('click', (e) => {
      if (e.target === pwaModal) closePwaGuide();
    });
  }

  installBtns.forEach((btn) => {
    btn.addEventListener('click', openPwaGuide);
  });

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register(rootPath + 'sw.js', { scope: rootPath }).catch(() => {});
    });
  }

  // 14. Global SVG Flow Animation Toggle
  const flowToggleBtn = document.getElementById('flowToggleBtn');
  let flowEnabled = localStorage.getItem(STORAGE_FLOW) !== 'off';
  function applySvgFlowMode() {
    document.querySelectorAll('.diagram-stage img[data-anim-src]').forEach((img) => {
      const target = flowEnabled ? img.dataset.animSrc : img.dataset.staticSrc;
      if (target && img.getAttribute('src') !== target) {
        img.setAttribute('src', target);
      }
    });
    if (flowToggleBtn) {
      flowToggleBtn.setAttribute('aria-pressed', String(flowEnabled));
      flowToggleBtn.textContent = flowEnabled ? '✨' : '⏸';
      flowToggleBtn.title = flowEnabled ? 'Hiệu ứng Flow SVG: Đang BẬT (bấm để tắt)' : 'Hiệu ứng Flow SVG: Đang TẮT (bấm để bật)';
    }
  }
  applySvgFlowMode();
  if (flowToggleBtn) {
    flowToggleBtn.addEventListener('click', () => {
      flowEnabled = !flowEnabled;
      localStorage.setItem(STORAGE_FLOW, flowEnabled ? 'on' : 'off');
      applySvgFlowMode();
      showToast(flowEnabled ? '✨ Đã <strong>BẬT</strong> hiệu ứng dòng chảy trên toàn bộ sơ đồ SVG.' : '⏸ Đã <strong>TẠM DỪNG</strong> hiệu ứng động trên sơ đồ SVG.', 3000);
    });
  }

  // 15. Reader Font Size Comfort Controls (A- / A+)
  const savedFont = Number(localStorage.getItem(STORAGE_FONT) || 15.5);
  let currentFont = Number.isFinite(savedFont) ? Math.min(20, Math.max(13, savedFont)) : 15.5;
  function applyFontSize() {
    document.body.style.fontSize = currentFont + 'px';
  }
  applyFontSize();
  const fontDecBtn = document.getElementById('fontDecBtn');
  const fontIncBtn = document.getElementById('fontIncBtn');
  if (fontDecBtn) {
    fontDecBtn.addEventListener('click', () => {
      currentFont = Math.max(13, currentFont - 1);
      localStorage.setItem(STORAGE_FONT, String(currentFont));
      applyFontSize();
      requestAnimationFrame(refreshHeadingOffsets);
    });
  }
  if (fontIncBtn) {
    fontIncBtn.addEventListener('click', () => {
      currentFont = Math.min(20, currentFont + 1);
      localStorage.setItem(STORAGE_FONT, String(currentFont));
      applyFontSize();
      requestAnimationFrame(refreshHeadingOffsets);
    });
  }

  // 16 & 17. Instant First Paint (zero opacity-0 reveal hiding above-the-fold cards)

  // 18. Focus Reader Mode Toggle (hides sidebars for distraction-free study)
  const focusBtn = document.getElementById('focusModeToggle');
  if (focusBtn) {
    const savedFocus = localStorage.getItem('topik_focus_mode_v1') === 'on';
    if (savedFocus) document.body.classList.add('focus-mode');
    function syncFocusBtn() {
      const on = document.body.classList.contains('focus-mode');
      focusBtn.classList.toggle('is-active', on);
      focusBtn.title = on ? 'Thoát chế độ Tập trung' : 'Bật chế độ Đọc tập trung (ẩn thanh bên)';
    }
    syncFocusBtn();
    focusBtn.addEventListener('click', () => {
      document.body.classList.toggle('focus-mode');
      localStorage.setItem('topik_focus_mode_v1', document.body.classList.contains('focus-mode') ? 'on' : 'off');
      syncFocusBtn();
      requestAnimationFrame(refreshHeadingOffsets);
    });
  }

  // 19. Live Flashcard Mastery Counters on Home Portal & Hubs
  const knownVocabCount = readJson('topik_known_vocab_cards_v2', []).length;
  const knownGrammarCount = readJson('topik_known_grammar_cards_v1', []).length;
  const knownWritingCount = readJson('topik_known_writing_cards_v1', []).length;
  document.querySelectorAll('[data-mastery-vocab]').forEach((el) => {
    const total = el.dataset.total || '600';
    el.textContent = `🎴 Thuộc ${knownVocabCount}/${total} thẻ`;
  });
  document.querySelectorAll('[data-mastery-grammar]').forEach((el) => {
    const total = el.dataset.total || '70';
    el.textContent = `🃏 Thuộc ${knownGrammarCount}/${total} thẻ`;
  });
  document.querySelectorAll('[data-mastery-writing]').forEach((el) => {
    const total = el.dataset.total || '72';
    el.textContent = `🃏 Thuộc ${knownWritingCount}/${total} mẫu`;
  });

  // 20. Auto Active-Recall Table Enhancer (Deferred via requestIdleCallback + Event Delegation)
  const runIdle = window.requestIdleCallback || ((cb) => setTimeout(cb, 16));
  runIdle(() => {
    const HANGUL_RE = /[\uAC00-\uD7AF]{2,}/;
    document.querySelectorAll('.article-body .table-wrap').forEach((wrap) => {
      const tbl = wrap.querySelector('table');
      if (!tbl) return;
      const rows = Array.from(tbl.querySelectorAll('tbody tr'));
      if (rows.length < 3) return;
      const headers = Array.from(tbl.querySelectorAll('thead th')).map((th) => th.textContent.trim().toLowerCase());
      if (!headers.length || headers[0].includes('tuần')) return;

      const hasHangul = rows.some((r) => HANGUL_RE.test(r.textContent));
      if (!hasHangul) return;

      let krColIdx = headers.findIndex((h) => /(mẫu|cấu trúc|từ vựng|cặp|thành ngữ|gốc hàn|văn nói|tiền|xu hướng)/.test(h));
      if (krColIdx === -1) krColIdx = headers[0] === '#' ? 1 : 0;

      let meaningColIdx = headers.findIndex((h, i) => i !== krColIdx && /(nghĩa|điểm khác|sắc thái|văn viết|động từ chuẩn|quy tắc)/.test(h));
      if (meaningColIdx === -1) meaningColIdx = Math.min(headers.length - 1, krColIdx + 1);

      rows.forEach((tr) => {
        const krCell = tr.cells[krColIdx];
        if (krCell && HANGUL_RE.test(krCell.textContent) && !krCell.querySelector('.inline-tts-btn')) {
          const strongEl = krCell.querySelector('strong') || krCell.querySelector('code');
          const phrase = (strongEl ? strongEl.textContent : krCell.textContent).trim();
          const krOnly = (phrase.match(/[\uAC00-\uD7AF\s/~·]+/g) || []).join(' ').trim();
          krCell.classList.add('kr-main-cell');
          if (krCell.textContent.trim().length <= 18) {
            krCell.classList.add('is-nowrap');
          }
          if (krOnly.length >= 2) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'inline-tts-btn';
            btn.textContent = '🔊';
            btn.dataset.tts = krOnly;
            btn.title = `Nghe phát âm: ${krOnly}`;
            btn.setAttribute('aria-label', `Phát âm ${krOnly}`);
            krCell.appendChild(btn);
          }
        }
      });

      const bar = document.createElement('div');
      bar.className = 'recall-bar';
      bar.innerHTML = `
        <span class="recall-label">👁️ Tự kiểm tra bảng này:</span>
        <div class="recall-btns">
          <button type="button" class="recall-btn active" data-recall="off">Hiện đầy đủ</button>
          <button type="button" class="recall-btn" data-recall="hide-vi">🙈 Che cột Đáp án/Nghĩa</button>
          <button type="button" class="recall-btn" data-recall="hide-kr">🙈 Che cột Tiếng Hàn</button>
        </div>
        <span class="recall-hint">Chạm vào ô mờ để mở đáp án</span>
      `;
      wrap.parentNode.insertBefore(bar, wrap);

      function applyRecall(mode) {
        bar.querySelectorAll('.recall-btn').forEach((b) => b.classList.toggle('active', b.dataset.recall === mode));
        rows.forEach((tr) => {
          for (let ci = 0; ci < tr.cells.length; ci++) {
            const td = tr.cells[ci];
            td.classList.remove('recall-blur', 'is-revealed');
            if (mode === 'hide-vi' && ci === meaningColIdx) td.classList.add('recall-blur');
            if (mode === 'hide-kr' && ci === krColIdx) td.classList.add('recall-blur');
          }
        });
      }

      bar.addEventListener('click', (e) => {
        const b = e.target.closest('.recall-btn');
        if (b) applyRecall(b.dataset.recall);
      });

      tbl.addEventListener('click', (e) => {
        const ttsBtn = e.target.closest('.inline-tts-btn');
        if (ttsBtn) {
          e.stopPropagation();
          speakKoreanGlobal(ttsBtn.dataset.tts, ttsBtn);
          return;
        }
        const td = e.target.closest('td.recall-blur');
        if (td) td.classList.toggle('is-revealed');
      });
    });
  });

  // 21. Speculative Hover/Focus Link Prefetching for Instant Page Transitions
  if (/^https?:$/.test(location.protocol) && !(navigator.connection && navigator.connection.saveData)) {
    const prefetched = new Set();
    function prefetchHref(href) {
      if (!href || prefetched.size >= 12) return;
      try {
        const url = new URL(href, location.href);
        if (url.origin !== location.origin || url.pathname === location.pathname || !url.pathname.endsWith('.html')) return;
        const clean = url.origin + url.pathname;
        if (prefetched.has(clean)) return;
        prefetched.add(clean);
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.as = 'document';
        link.href = clean;
        document.head.appendChild(link);
      } catch {}
    }
    const onIntent = (e) => {
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (a) prefetchHref(a.getAttribute('href'));
    };
    document.addEventListener('pointerenter', onIntent, { capture: true, passive: true });
    document.addEventListener('focusin', onIntent, { passive: true });
  }
})();
