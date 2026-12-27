/**
 * Auto-Sync Interactive 3D Flashcard Studio, Pastel Card Wall, Korean TTS (ko-KR) & Instant Quiz
 * for all 10 TOPIK in 30 Days Units (Day 01 -> Day 30 = 600+ core TOPIK II words).
 *
 * Single Source of Truth: extracts every vocabulary row directly from the page's Day tables,
 * eliminating JS data bloat (~80% smaller bundle) while guaranteeing 100% sync with the textbook!
 */
(function () {
  const STORAGE_KNOWN = 'topik_known_vocab_cards_v2';
  const TONES = ['peach', 'sage', 'honey', 'sky', 'lav'];

  function readKnownSet() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_KNOWN) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveKnownSet(set) {
    try {
      localStorage.setItem(STORAGE_KNOWN, JSON.stringify(Array.from(set)));
    } catch {}
  }

  function speakKorean(text, btn) {
    if (window.TOPIK_TTS && typeof window.TOPIK_TTS.speak === 'function') {
      window.TOPIK_TTS.speak(text, btn);
      return;
    }
    if (!('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text).replace(/\s*\/\s*/g, ', '));
      utter.lang = 'ko-KR';
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function cleanCellText(td) {
    if (!td) return '';
    const clone = td.cloneNode(true);
    clone.querySelectorAll('.inline-tts-btn').forEach((b) => b.remove());
    return clone.textContent.replace(/\s+/g, ' ').trim();
  }

  function splitExample(raw) {
    // Support formats like: "한국어 문장. (Nghĩa tiếng Việt)" or "한국어 문장 — Nghĩa"
    const m = raw.match(/^(.+?)\s*\(([^()]+)\)\s*\.?$/);
    if (m) return { exKr: m[1].trim(), exVi: m[2].trim() };
    const parts = raw.split(/\s+[—–-]\s+/);
    if (parts.length >= 2) return { exKr: parts[0].trim(), exVi: parts.slice(1).join(' — ').trim() };
    return { exKr: raw, exVi: '' };
  }

  function extractCardsFromPage(lessonId) {
    const cards = [];
    const dayGroups = [];
    const article = document.querySelector('.article-body');
    if (!article) return { cards, dayGroups };

    let currentDay = 'TỪ VỰNG';
    let cardSeq = 0;

    // Walk direct children so each table inherits its nearest preceding H2 Day heading
    Array.from(article.children).forEach((el) => {
      if (el.tagName === 'H2') {
        const txt = el.textContent.trim();
        const dm = txt.match(/Day\s*\d+/i);
        if (dm) {
          currentDay = dm[0].toUpperCase().replace(/\s+/, ' ');
          if (!dayGroups.includes(currentDay)) dayGroups.push(currentDay);
        }
      }
      if (el.classList.contains('table-wrap')) {
        const tbl = el.querySelector('table');
        if (!tbl) return;
        const headers = Array.from(tbl.querySelectorAll('thead th')).map((th) => th.textContent.trim().toLowerCase());
        if (headers.length < 3) return;
        // Identify 5-column or 4-column standard vocab tables
        const hasVocabHeader = /(từ vựng|thành ngữ|phó từ|tiền|xu hướng)/.test(headers[0]);
        if (!hasVocabHeader) return;

        const rows = Array.from(tbl.querySelectorAll('tbody tr'));
        rows.forEach((tr) => {
          const tds = tr.querySelectorAll('td');
          if (tds.length < 3) return;
          const kr = cleanCellText(tds[0]);
          if (!kr) return;

          let hanja = '';
          let vi = '';
          let pair = '';
          let exRaw = '';

          if (tds.length >= 5) {
            hanja = cleanCellText(tds[1]);
            vi = cleanCellText(tds[2]);
            pair = cleanCellText(tds[3]);
            exRaw = cleanCellText(tds[4]);
          } else if (tds.length === 4) {
            hanja = cleanCellText(tds[1]);
            vi = cleanCellText(tds[2]);
            exRaw = cleanCellText(tds[3]);
          } else {
            vi = cleanCellText(tds[1]);
            exRaw = cleanCellText(tds[2]);
          }

          const { exKr, exVi } = splitExample(exRaw);
          cardSeq++;
          cards.push({
            id: `${lessonId}-${cardSeq}`,
            day: currentDay,
            kr,
            hanja: hanja || currentDay,
            vi,
            pair: pair || '',
            exKr: exKr || kr,
            exVi: exVi || '',
            tone: TONES[(cardSeq - 1) % TONES.length],
          });
        });
      }
    });

    return { cards, dayGroups };
  }

  function mountVocabStudio() {
    const host = document.getElementById('vocabFlashcardStudio');
    if (!host) return;
    const lessonId = document.body.dataset.lessonId || 'vocab';
    const { cards: baseCards, dayGroups } = extractCardsFromPage(lessonId);
    if (!baseCards.length) return;

    let mode = 'deck'; // 'deck' | 'wall' | 'quiz'
    let activeDay = 'ALL';
    let filterUnknown = false;
    let cardsOrder = baseCards.slice();
    let idx = 0;
    let isFlipped = false;
    let openTiles = new Set();

    // Quiz state (10-question active recall quiz from active day filter!)
    let quizList = [];
    let quizIdx = 0;
    let quizScore = 0;
    let quizAnswered = false;
    let quizPicked = -1;
    let quizOptions = [];

    function getPoolForDay() {
      return activeDay === 'ALL' ? cardsOrder : cardsOrder.filter((c) => c.day === activeDay);
    }

    function getActiveCards() {
      const known = readKnownSet();
      const pool = getPoolForDay();
      return filterUnknown ? pool.filter((c) => !known.has(c.id)) : pool;
    }

    function buildQuizQuestion() {
      if (quizIdx >= quizList.length) return;
      const target = quizList[quizIdx];
      const distractors = shuffleArray(baseCards.filter((c) => c.id !== target.id && c.vi !== target.vi)).slice(0, 3);
      quizOptions = shuffleArray([target, ...distractors]);
      quizAnswered = false;
      quizPicked = -1;
    }

    function startQuiz() {
      const pool = getPoolForDay();
      quizList = shuffleArray(pool.length >= 4 ? pool : baseCards).slice(0, Math.min(10, pool.length || baseCards.length));
      quizIdx = 0;
      quizScore = 0;
      buildQuizQuestion();
    }

    function render() {
      const known = readKnownSet();
      const knownCount = baseCards.filter((c) => known.has(c.id)).length;
      const activeList = getActiveCards();
      if (idx >= activeList.length) idx = Math.max(0, activeList.length - 1);

      let bodyHtml = '';

      if (mode === 'deck') {
        if (activeList.length === 0) {
          bodyHtml = `
            <div style="text-align:center;padding:32px 16px;">
              <div style="font-size:40px;margin-bottom:8px;">🎉</div>
              <strong style="display:block;font-size:17px;color:var(--text-strong);margin-bottom:6px;">Xuất sắc! Bạn đã thuộc 100% thẻ trong bộ lọc hiện tại!</strong>
              <p style="margin:0 0 16px;color:var(--text-muted);font-size:14px;">Thử ngay Trắc nghiệm 10 câu để kiểm tra phản xạ phòng thi nhé.</p>
              <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" data-vc-mode="quiz">⚡ Trắc nghiệm 10 câu</button>
                <button type="button" class="btn btn-secondary" data-vc-filter-off>Xem lại tất cả thẻ</button>
              </div>
            </div>`;
        } else {
          const card = activeList[idx];
          const isKnown = known.has(card.id);
          bodyHtml = `
            <div class="vc-deck-wrap">
              <div class="vc-scene" id="vcFlipScene" title="Chạm vào thẻ hoặc nhấn Space để lật">
                <div class="vc-card3d ${isFlipped ? 'is-flipped' : ''}">
                  <div class="vc-face vc-face-front">
                    <div class="vc-face-top">
                      <span class="vc-day-tag">${escapeHtml(card.day)}</span>
                      <button type="button" class="vc-tts-btn" data-vc-speak="${escapeHtml(card.kr)}" title="Nghe phát âm tiếng Hàn">🔊 Phát âm (A)</button>
                    </div>
                    <div class="vc-word-center">
                      <div class="vc-kr-word">${escapeHtml(card.kr)}</div>
                      <span class="vc-hanja-hint">${escapeHtml(card.hanja)}</span>
                    </div>
                    <div class="vc-flip-hint">👆 Chạm thẻ (hoặc nhấn <code>Space</code>) để lật · <code>←</code>/<code>→</code> chuyển thẻ</div>
                  </div>

                  <div class="vc-face vc-face-back">
                    <div class="vc-face-top">
                      <span class="vc-day-tag" style="color:var(--emerald);">${escapeHtml(card.kr)}</span>
                      <button type="button" class="vc-tts-btn" data-vc-speak="${escapeHtml(card.exKr)}" title="Nghe đọc câu ví dụ">🔊 Đọc câu mẫu</button>
                    </div>
                    <div>
                      <div class="vc-meaning">${escapeHtml(card.vi)}</div>
                      ${card.pair ? `<span class="vc-pair-chip">${escapeHtml(card.pair)}</span>` : ''}
                      <div class="vc-example-box">
                        <div class="vc-example-kr">${escapeHtml(card.exKr)}</div>
                        ${card.exVi ? `<div class="vc-example-vi">${escapeHtml(card.exVi)}</div>` : ''}
                      </div>
                    </div>
                    <div class="vc-flip-hint">Bấm lại để úp thẻ · Nhấn <code>A</code> để nghe phát âm</div>
                  </div>
                </div>
              </div>

              <div class="vc-deck-actions">
                <div class="vc-nav-group">
                  <button type="button" class="vc-mini-btn" data-vc-prev>← Trước</button>
                  <span class="vc-counter">${idx + 1} / ${activeList.length}</span>
                  <button type="button" class="vc-mini-btn" data-vc-next>Sau →</button>
                </div>
                <div class="vc-nav-group">
                  <button type="button" class="vc-review-btn" data-vc-mark="review">📌 Ôn lại sau</button>
                  <button type="button" class="vc-know-btn ${isKnown ? 'is-known' : ''}" data-vc-mark="known">${isKnown ? '✓ Đã thuộc từ này' : '✅ Đánh dấu đã thuộc'}</button>
                </div>
              </div>
            </div>`;
        }
      } else if (mode === 'wall') {
        const list = activeList.length ? activeList : getPoolForDay();
        bodyHtml = `
          <p style="margin:0 0 14px;font-size:13.2px;color:var(--text-muted);">
            💡 Đang hiển thị <strong>${list.length} thẻ từ vựng</strong> — bấm vào thẻ để mở câu ví dụ, bấm <strong>🔊</strong> nghe phát âm hoặc <strong>○/✓</strong> để đánh dấu thuộc.
          </p>
          <div class="vc-wall-grid">
            ${list
              .map((c) => {
                const isKnown = known.has(c.id);
                const isOpen = openTiles.has(c.id);
                return `
                  <div class="vc-tile tone-${c.tone} ${isKnown ? 'is-known' : ''} ${isOpen ? 'is-open' : ''}" data-vc-tile="${c.id}">
                    <div>
                      <div class="vc-tile-head">
                        <span style="font-size:10.5px;font-weight:800;color:var(--text-muted);letter-spacing:0.04em;">${escapeHtml(c.day)}</span>
                        <div style="display:flex;gap:5px;">
                          <button type="button" class="vc-tts-btn" style="padding:3px 8px;font-size:11.5px;" data-vc-speak="${escapeHtml(c.kr)}" aria-label="Phát âm">🔊</button>
                          <button type="button" class="vc-tts-btn" style="padding:3px 8px;font-size:11.5px;${isKnown ? 'background:var(--emerald);color:#fff;border-color:var(--emerald);' : ''}" data-vc-toggle-known="${c.id}" title="Đánh dấu đã thuộc">${isKnown ? '✓' : '○'}</button>
                        </div>
                      </div>
                      <div class="vc-tile-kr" style="margin-top:6px;">${escapeHtml(c.kr)}</div>
                      <div class="vc-tile-vi">${escapeHtml(c.vi)}</div>
                      <div class="vc-tile-sub">${escapeHtml(c.hanja)}${c.pair ? ' · ' + escapeHtml(c.pair) : ''}</div>
                    </div>
                    <div class="vc-tile-ex">
                      <div class="vc-example-kr">${escapeHtml(c.exKr)}</div>
                      ${c.exVi ? `<div class="vc-example-vi">${escapeHtml(c.exVi)}</div>` : ''}
                    </div>
                  </div>`;
              })
              .join('')}
          </div>`;
      } else {
        if (quizIdx >= quizList.length) {
          const pct = Math.round((quizScore / quizList.length) * 100);
          bodyHtml = `
            <div class="vc-quiz-box" style="text-align:center;padding:24px 10px;">
              <div style="font-size:44px;margin-bottom:8px;">${pct >= 80 ? '🏆' : '💪'}</div>
              <strong style="display:block;font-size:20px;color:var(--text-strong);margin-bottom:6px;">Kết quả: ${quizScore} / ${quizList.length} câu đúng (${pct}%)</strong>
              <p style="margin:0 0 18px;color:var(--text-muted);font-size:14px;">${pct >= 80 ? 'Phản xạ từ vựng rất chắc! Bạn có thể chọn Day tiếp theo hoặc làm thêm lượt mới.' : 'Lọc các từ chưa thuộc ở Thẻ 3D ôn lại 2 phút rồi kiểm tra lại nhé!'}</p>
              <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" data-vc-quiz-restart>🔄 Luyện 10 câu mới</button>
                <button type="button" class="btn btn-secondary" data-vc-mode="deck">🎴 Quay lại Thẻ lật 3D</button>
              </div>
            </div>`;
        } else {
          const q = quizList[quizIdx];
          bodyHtml = `
            <div class="vc-quiz-box">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-size:13px;font-weight:700;color:var(--text-muted);">
                <span>Câu ${quizIdx + 1} / ${quizList.length} (${escapeHtml(q.day)})</span>
                <span style="color:var(--emerald);">Đúng: ${quizScore}</span>
              </div>
              <div class="vc-quiz-prompt">
                <div style="font-size:11.5px;font-weight:800;color:var(--amber);margin-bottom:6px;">CHỌN NGHĨA TIẾNG VIỆT ĐÚNG NHẤT</div>
                <div class="vc-kr-word" style="font-size:32px;margin-bottom:8px;">${escapeHtml(q.kr)}</div>
                <button type="button" class="vc-tts-btn" data-vc-speak="${escapeHtml(q.kr)}">🔊 Nghe phát âm</button>
              </div>
              <div class="vc-quiz-options">
                ${quizOptions
                  .map((opt, oIdx) => {
                    let cls = '';
                    if (quizAnswered) {
                      if (opt.id === q.id) cls = 'is-correct';
                      else if (oIdx === quizPicked) cls = 'is-wrong';
                    }
                    return `<button type="button" class="vc-opt-btn ${cls}" data-vc-opt="${oIdx}" ${quizAnswered ? 'disabled' : ''}>${oIdx + 1}. ${escapeHtml(opt.vi)}</button>`;
                  })
                  .join('')}
              </div>
              ${
                quizAnswered
                  ? `<div class="vc-example-box" style="margin-top:14px;">
                       <div class="vc-example-kr">${escapeHtml(q.exKr)}</div>
                       <div class="vc-example-vi">${escapeHtml(q.exVi)}${q.pair ? ' · <strong>' + escapeHtml(q.pair) + '</strong>' : ''}</div>
                     </div>
                     <div style="text-align:right;margin-top:12px;">
                       <button type="button" class="btn btn-primary" data-vc-quiz-next>${quizIdx + 1 < quizList.length ? 'Câu tiếp theo →' : 'Xem kết quả →'}</button>
                     </div>`
                  : ''
              }
            </div>`;
        }
      }

      const dayChipsHtml = dayGroups.length > 1
        ? `<div class="vc-filter-row" style="padding:8px 20px;background:var(--bg-card);border-bottom:1px solid var(--border);">
             <span style="font-size:12px;font-weight:800;color:var(--text-muted);margin-right:4px;">📅 Chọn ngày:</span>
             <button type="button" class="vc-mini-btn ${activeDay === 'ALL' ? 'active' : ''}" data-vc-day="ALL">Tất cả (${baseCards.length} từ)</button>
             ${dayGroups
               .map((dg) => {
                 const cnt = baseCards.filter((c) => c.day === dg).length;
                 return `<button type="button" class="vc-mini-btn ${activeDay === dg ? 'active' : ''}" data-vc-day="${escapeHtml(dg)}">${escapeHtml(dg)} (${cnt})</button>`;
               })
               .join('')}
           </div>`
        : '';

      host.innerHTML = `
        <div class="vc-studio">
          <div class="vc-top">
            <div>
              <div class="vc-kicker">✨ THẺ HỌC TỪ VỰNG TƯƠNG TÁC · ĐỒNG BỘ 100% BẢNG TỪ 3 NGÀY</div>
              <h3 class="vc-heading">Flashcards 3D &amp; Luyện Phản xạ (${baseCards.length} từ cốt lõi)</h3>
            </div>
            <span class="vc-mastery-pill">✓ Đã thuộc ${knownCount}/${baseCards.length} từ</span>
          </div>

          <div class="vc-mode-tabs">
            <div class="vc-tabs-left">
              <button type="button" class="vc-mode-btn ${mode === 'deck' ? 'active' : ''}" data-vc-mode="deck">🎴 Thẻ lật 3D</button>
              <button type="button" class="vc-mode-btn ${mode === 'wall' ? 'active' : ''}" data-vc-mode="wall">🗂️ Lưới thẻ màu</button>
              <button type="button" class="vc-mode-btn ${mode === 'quiz' ? 'active' : ''}" data-vc-mode="quiz">⚡ Trắc nghiệm 10 câu</button>
            </div>
            ${
              mode !== 'quiz'
                ? `<div class="vc-filter-row">
                     <button type="button" class="vc-mini-btn ${filterUnknown ? 'active' : ''}" data-vc-filter-toggle>${filterUnknown ? '🔍 Đang lọc: Chưa thuộc' : '🔍 Chỉ ôn từ chưa thuộc'}</button>
                     <button type="button" class="vc-mini-btn" data-vc-shuffle>🔀 Xáo trộn</button>
                   </div>`
                : ''
            }
          </div>

          ${dayChipsHtml}

          <div class="vc-body">${bodyHtml}</div>
        </div>
      `;

      // Bind events
      host.querySelectorAll('[data-vc-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          mode = btn.dataset.vcMode;
          isFlipped = false;
          if (mode === 'quiz') startQuiz();
          render();
        });
      });

      host.querySelectorAll('[data-vc-day]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeDay = btn.dataset.vcDay;
          idx = 0;
          isFlipped = false;
          if (mode === 'quiz') startQuiz();
          render();
        });
      });

      host.querySelectorAll('[data-vc-speak]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          speakKorean(btn.dataset.vcSpeak, btn);
        });
      });

      const scene = host.querySelector('#vcFlipScene');
      if (scene) {
        scene.addEventListener('click', () => {
          isFlipped = !isFlipped;
          const cardEl = scene.querySelector('.vc-card3d');
          if (cardEl) cardEl.classList.toggle('is-flipped', isFlipped);
        });
      }

      const prevBtn = host.querySelector('[data-vc-prev]');
      const nextBtn = host.querySelector('[data-vc-next]');
      if (prevBtn) prevBtn.addEventListener('click', () => { idx = (idx - 1 + activeList.length) % activeList.length; isFlipped = false; render(); });
      if (nextBtn) nextBtn.addEventListener('click', () => { idx = (idx + 1) % activeList.length; isFlipped = false; render(); });

      host.querySelectorAll('[data-vc-mark]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const card = activeList[idx];
          if (!card) return;
          const set = readKnownSet();
          if (btn.dataset.vcMark === 'known') {
            if (set.has(card.id)) set.delete(card.id);
            else {
              set.add(card.id);
              if (!filterUnknown && idx < activeList.length - 1) idx++;
            }
          } else {
            set.delete(card.id);
            if (activeList.length > 1) idx = (idx + 1) % activeList.length;
          }
          saveKnownSet(set);
          isFlipped = false;
          render();
        });
      });

      const filterToggle = host.querySelector('[data-vc-filter-toggle]');
      if (filterToggle) filterToggle.addEventListener('click', () => { filterUnknown = !filterUnknown; idx = 0; isFlipped = false; render(); });
      const filterOff = host.querySelector('[data-vc-filter-off]');
      if (filterOff) filterOff.addEventListener('click', () => { filterUnknown = false; activeDay = 'ALL'; idx = 0; render(); });

      const shuffleBtn = host.querySelector('[data-vc-shuffle]');
      if (shuffleBtn) shuffleBtn.addEventListener('click', () => { cardsOrder = shuffleArray(cardsOrder); idx = 0; isFlipped = false; render(); });

      host.querySelectorAll('[data-vc-tile]').forEach((tile) => {
        tile.addEventListener('click', () => {
          const id = tile.dataset.vcTile;
          if (openTiles.has(id)) openTiles.delete(id);
          else openTiles.add(id);
          render();
        });
      });

      host.querySelectorAll('[data-vc-toggle-known]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const id = btn.dataset.vcToggleKnown;
          const set = readKnownSet();
          if (set.has(id)) set.delete(id);
          else set.add(id);
          saveKnownSet(set);
          render();
        });
      });

      host.querySelectorAll('[data-vc-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (quizAnswered) return;
          quizPicked = Number(btn.dataset.vcOpt);
          quizAnswered = true;
          const q = quizList[quizIdx];
          if (quizOptions[quizPicked] && quizOptions[quizPicked].id === q.id) {
            quizScore++;
            speakKorean(q.kr);
          }
          render();
        });
      });

      const quizNext = host.querySelector('[data-vc-quiz-next]');
      if (quizNext) quizNext.addEventListener('click', () => { quizIdx++; buildQuizQuestion(); render(); });
      const quizRestart = host.querySelector('[data-vc-quiz-restart]');
      if (quizRestart) quizRestart.addEventListener('click', () => { startQuiz(); render(); });
    }

    document.addEventListener('keydown', (e) => {
      if (mode !== 'deck') return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const activeList = getActiveCards();
      if (!activeList.length) return;
      if (e.code === 'Space' && !e.ctrlKey && !e.metaKey) {
        const rect = host.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          e.preventDefault();
          isFlipped = !isFlipped;
          const cardEl = host.querySelector('#vcFlipScene .vc-card3d');
          if (cardEl) cardEl.classList.toggle('is-flipped', isFlipped);
        }
      } else if (e.key.toLowerCase() === 'a' && !e.ctrlKey && !e.metaKey) {
        const card = activeList[idx];
        if (card) speakKorean(isFlipped ? card.exKr : card.kr);
      } else if (e.key === 'ArrowRight') {
        idx = (idx + 1) % activeList.length;
        isFlipped = false;
        render();
      } else if (e.key === 'ArrowLeft') {
        idx = (idx - 1 + activeList.length) % activeList.length;
        isFlipped = false;
        render();
      }
    });

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountVocabStudio);
  } else {
    mountVocabStudio();
  }
})();
