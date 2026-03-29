/**
 * GeoMaster UPSC – Global Script
 * Handles: Theme, Navbar, Search, Scroll Animations,
 *          Bookmarks, Progress Tracking, Quiz Engine
 */

/* ============================================================
   1. THEME (Dark / Light)
   ============================================================ */
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('geomaster-theme', theme);
  if (themeToggle) themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

(function initTheme() {
  const saved = localStorage.getItem('geomaster-theme') || 'light';
  applyTheme(saved);
})();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

/* ============================================================
   2. NAVBAR – Scroll shadow + active link
   ============================================================ */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  // Show/hide scroll-to-top
  const scrollTop = document.getElementById('scrollTop');
  if (scrollTop) scrollTop.classList.toggle('visible', window.scrollY > 400);
});

// Active nav link based on path
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
  if (link.href === window.location.href ||
      window.location.pathname.endsWith(link.getAttribute('href') || '')) {
    link.classList.add('active');
  }
});

/* ============================================================
   3. HAMBURGER MENU
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (mobileMenu.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
}

/* ============================================================
   4. SCROLL REVEAL ANIMATIONS
   ============================================================ */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

/* ============================================================
   5. SCROLL TO TOP
   ============================================================ */
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ============================================================
   6. SEARCH
   ============================================================ */
const searchData = [
  // Paper I – Physical
  { title: 'Geography as a Discipline', url: 'paper1-physical.html#discipline', tag: 'Paper I' },
  { title: 'Origin of the Earth', url: 'paper1-physical.html#origin-earth', tag: 'Paper I' },
  { title: 'Interior of the Earth', url: 'paper1-physical.html#interior-earth', tag: 'Paper I' },
  { title: 'Plate Tectonics', url: 'paper1-physical.html#plate-tectonics', tag: 'Geomorphology' },
  { title: 'Volcanoes & Earthquakes', url: 'paper1-physical.html#volcanoes', tag: 'Geomorphology' },
  { title: 'Weathering & Erosion', url: 'paper1-physical.html#weathering', tag: 'Geomorphology' },
  { title: 'Fluvial, Glacial & Desert Landforms', url: 'paper1-physical.html#landforms', tag: 'Geomorphology' },
  { title: 'Atmospheric Structure', url: 'paper1-physical.html#atmosphere', tag: 'Climatology' },
  { title: 'Heat Budget of Earth', url: 'paper1-physical.html#heat-budget', tag: 'Climatology' },
  { title: 'Pressure & Wind Systems', url: 'paper1-physical.html#pressure-winds', tag: 'Climatology' },
  { title: 'Monsoon (Indian & Global)', url: 'paper1-physical.html#monsoon', tag: 'Climatology' },
  { title: 'Cyclones & Anticyclones', url: 'paper1-physical.html#cyclones', tag: 'Climatology' },
  { title: 'Köppen Climate Classification', url: 'paper1-physical.html#koppen', tag: 'Climatology' },
  { title: 'Ocean Floor Relief', url: 'paper1-physical.html#ocean-floor', tag: 'Oceanography' },
  { title: 'Temperature & Salinity of Oceans', url: 'paper1-physical.html#ocean-temp', tag: 'Oceanography' },
  { title: 'Ocean Currents (Warm & Cold)', url: 'paper1-physical.html#ocean-currents', tag: 'Oceanography' },
  { title: 'Tides', url: 'paper1-physical.html#tides', tag: 'Oceanography' },
  { title: 'Ecosystems & Biomes', url: 'paper1-physical.html#ecosystems', tag: 'Biogeography' },
  { title: 'Biodiversity', url: 'paper1-physical.html#biodiversity', tag: 'Biogeography' },
  { title: 'Environmental Degradation', url: 'paper1-physical.html#biodiversity', tag: 'Biogeography' },
  // Paper I – Human
  { title: 'Perspectives in Human Geography', url: 'paper1-human.html#perspectives', tag: 'Human Geography' },
  { title: 'Population Growth & Theories', url: 'paper1-human.html#population-growth', tag: 'Population' },
  { title: 'Migration Theories (Lee, Ravenstein)', url: 'paper1-human.html#migration', tag: 'Population' },
  { title: 'Rural & Urban Settlements', url: 'paper1-human.html#settlements', tag: 'Settlement' },
  { title: 'Types of Agriculture', url: 'paper1-human.html#agriculture', tag: 'Economic Geography' },
  { title: "Weber's Industrial Location Theory", url: 'paper1-human.html#weber', tag: 'Economic Geography' },
  { title: 'Transport & Trade Networks', url: 'paper1-human.html#transport', tag: 'Economic Geography' },
  { title: 'Central Place Theory – Christaller', url: 'paper1-human.html#central-place', tag: 'Models' },
  { title: 'Von Thünen Agricultural Model', url: 'paper1-human.html#von-thunen', tag: 'Models' },
  { title: "Rostow's Stages of Growth", url: 'paper1-human.html#rostow', tag: 'Models' },
  { title: 'Regional Planning', url: 'paper1-human.html#regional-planning', tag: 'Human Geography' },
  // Paper II – India
  { title: 'Geological History of India', url: 'paper2-india.html#geological', tag: 'Paper II' },
  { title: 'Physiography of India', url: 'paper2-india.html#physiography', tag: 'Paper II' },
  { title: 'Himalayas, Plains, Plateau', url: 'paper2-india.html#physiography', tag: 'Physiography' },
  { title: 'Drainage System of India', url: 'paper2-india.html#drainage', tag: 'Paper II' },
  { title: 'Indian Monsoon System', url: 'paper2-india.html#climate-india', tag: 'Paper II' },
  { title: 'Natural Vegetation & Soils of India', url: 'paper2-india.html#vegetation', tag: 'Paper II' },
  { title: 'Population of India', url: 'paper2-india.html#population-india', tag: 'Paper II' },
  { title: 'Minerals & Energy Resources', url: 'paper2-india.html#minerals', tag: 'Resources' },
  { title: 'Water Resources of India', url: 'paper2-india.html#water-resources', tag: 'Resources' },
  { title: 'Agriculture in India & Green Revolution', url: 'paper2-india.html#agriculture-india', tag: 'Agriculture' },
  { title: 'Industrial Regions of India', url: 'paper2-india.html#industry', tag: 'Industry' },
  { title: 'Transport & Communication in India', url: 'paper2-india.html#transport-india', tag: 'Transport' },
  { title: 'Regional Development & Planning', url: 'paper2-india.html#regional-dev', tag: 'Planning' },
  // Misc
  { title: 'Quiz & MCQs', url: 'quiz.html', tag: 'Practice' },
  { title: 'Notes & Downloads', url: 'notes.html', tag: 'Resources' },
  { title: 'Progress Dashboard', url: 'progress.html', tag: 'Tracker' },
];

const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

function openSearch() {
  if (searchOverlay) { searchOverlay.classList.add('open'); searchInput && searchInput.focus(); }
}

function closeSearch() {
  if (searchOverlay) { searchOverlay.classList.remove('open'); if (searchInput) searchInput.value = ''; renderSearch(''); }
}

window.closeSearch = closeSearch;

if (searchBtn) searchBtn.addEventListener('click', openSearch);

if (searchOverlay) {
  searchOverlay.addEventListener('click', e => { if (e.target === searchOverlay) closeSearch(); });
}

document.addEventListener('keydown', e => {
  if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;
    e.preventDefault(); openSearch();
  }
  if (e.key === 'Escape') closeSearch();
});

function renderSearch(q) {
  if (!searchResults) return;
  if (!q.trim()) { searchResults.innerHTML = '<div style="padding:16px 20px;color:var(--text-muted);font-size:0.875rem">Type to search topics…</div>'; return; }
  const filtered = searchData.filter(item =>
    item.title.toLowerCase().includes(q.toLowerCase()) ||
    item.tag.toLowerCase().includes(q.toLowerCase())
  ).slice(0, 10);

  if (!filtered.length) {
    searchResults.innerHTML = '<div style="padding:16px 20px;color:var(--text-muted);font-size:0.875rem">No topics found. Try a different keyword.</div>';
    return;
  }

  searchResults.innerHTML = filtered.map(item => `
    <a href="${item.url}" class="search-result-item" onclick="closeSearch()">
      <span style="font-size:1.2rem">📑</span>
      <div>
        <div style="font-weight:600;font-size:0.9rem;color:var(--text-primary)">${highlight(item.title, q)}</div>
        <div style="font-size:0.75rem;color:var(--text-muted)">${item.tag}</div>
      </div>
    </a>
  `).join('');
}

function highlight(text, q) {
  if (!q) return text;
  const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`, 'gi');
  return text.replace(re, '<mark style="background:var(--green-pale);color:var(--green-dark);border-radius:3px;padding:0 2px">$1</mark>');
}

if (searchInput) searchInput.addEventListener('input', e => renderSearch(e.target.value));

/* ============================================================
   7. BOOKMARK SYSTEM
   ============================================================ */
function getBookmarks() {
  return JSON.parse(localStorage.getItem('geomaster-bookmarks') || '[]');
}

function saveBookmarks(bm) {
  localStorage.setItem('geomaster-bookmarks', JSON.stringify(bm));
}

function toggleBookmark(id, title) {
  const bm = getBookmarks();
  const idx = bm.findIndex(b => b.id === id);
  if (idx === -1) {
    bm.push({ id, title, url: window.location.pathname + '#' + id, date: new Date().toISOString() });
  } else {
    bm.splice(idx, 1);
  }
  saveBookmarks(bm);
  return idx === -1; // true = now bookmarked
}

function isBookmarked(id) {
  return getBookmarks().some(b => b.id === id);
}

// Apply bookmark state to all bookmark buttons
document.querySelectorAll('.bookmark-btn').forEach(btn => {
  const id = btn.dataset.id;
  if (id && isBookmarked(id)) btn.classList.add('bookmarked');

  btn.addEventListener('click', () => {
    const title = btn.dataset.title || id;
    const added = toggleBookmark(id, title);
    btn.classList.toggle('bookmarked', added);
    showToast(added ? '🔖 Bookmarked!' : 'Bookmark removed');
  });
});

/* ============================================================
   8. PROGRESS TRACKING
   ============================================================ */
function getProgress() {
  return JSON.parse(localStorage.getItem('geomaster-progress') || '{}');
}

function markRead(id) {
  const p = getProgress();
  p[id] = { read: true, date: new Date().toISOString() };
  localStorage.setItem('geomaster-progress', JSON.stringify(p));
  updateProgressUI();
}

function updateProgressUI() {
  const p = getProgress();
  const total = searchData.length;
  const done = Object.keys(p).length;
  const pct = Math.round((done / total) * 100);

  document.querySelectorAll('[data-progress-bar]').forEach(bar => {
    bar.style.width = pct + '%';
  });
  document.querySelectorAll('[data-progress-pct]').forEach(el => {
    el.textContent = pct + '%';
  });
  document.querySelectorAll('[data-progress-count]').forEach(el => {
    el.textContent = `${done} / ${total} topics`;
  });
}

updateProgressUI();

// Mark read buttons on content pages
document.querySelectorAll('.mark-read-btn').forEach(btn => {
  const id = btn.dataset.id;
  const p = getProgress();
  if (p[id]) {
    btn.textContent = '✅ Completed';
    btn.style.background = 'var(--green-pale)';
    btn.style.borderColor = 'var(--green-mid)';
    btn.style.color = 'var(--green-dark)';
  }

  btn.addEventListener('click', () => {
    markRead(id);
    btn.textContent = '✅ Completed';
    btn.style.background = 'var(--green-pale)';
    btn.style.borderColor = 'var(--green-mid)';
    btn.style.color = 'var(--green-dark)';
    showToast('✅ Topic marked as read!');
  });
});

/* ============================================================
   9. QUIZ ENGINE
   ============================================================ */
window.GeoQuiz = {
  current: 0,
  score: 0,
  answered: [],

  init(questions) {
    this.questions = questions;
    this.current = 0;
    this.score = 0;
    this.answered = new Array(questions.length).fill(null);
    this.render();
  },

  render() {
    const container = document.getElementById('quizContainer');
    if (!container) return;
    const q = this.questions[this.current];
    const isAns = this.answered[this.current] !== null;

    container.innerHTML = `
      <div class="quiz-question">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
          <span class="badge badge-green">Q ${this.current + 1} / ${this.questions.length}</span>
          <span class="badge badge-ocean">Score: ${this.score}</span>
        </div>
        <div class="quiz-q-text">${q.question}</div>
        <div class="quiz-options">
          ${q.options.map((opt, i) => {
            let cls = '';
            if (isAns) {
              if (i === q.answer) cls = 'correct';
              else if (i === this.answered[this.current]) cls = 'wrong';
            }
            return `<div class="quiz-option ${cls}" onclick="${isAns ? '' : `window.GeoQuiz.select(${i})`}" style="${isAns ? 'cursor:default' : ''}">
              <span class="opt-label">${String.fromCharCode(65+i)}</span>
              ${opt}
            </div>`;
          }).join('')}
        </div>
        ${isAns ? `
          <div style="margin-top:16px;padding:16px;background:var(--bg-primary);border-radius:var(--radius-md);border:1px solid var(--border)">
            <div style="font-weight:700;color:var(--green-mid);margin-bottom:6px">💡 Explanation</div>
            <div style="font-size:0.9rem;color:var(--text-secondary)">${q.explanation}</div>
          </div>` : ''}
        <div style="display:flex;gap:12px;margin-top:20px;justify-content:space-between;align-items:center">
          ${this.current > 0 ? `<button class="btn btn-secondary btn-sm" onclick="window.GeoQuiz.prev()">← Previous</button>` : '<span></span>'}
          ${this.current < this.questions.length - 1
            ? `<button class="btn btn-primary btn-sm" onclick="window.GeoQuiz.next()" ${!isAns ? 'disabled style="opacity:0.5;cursor:not-allowed"' : ''}>Next →</button>`
            : `<button class="btn btn-primary btn-sm" onclick="window.GeoQuiz.showResult()" ${!isAns ? 'disabled style="opacity:0.5;cursor:not-allowed"' : ''}>Finish 🎯</button>`}
        </div>
      </div>`;
  },

  select(idx) {
    if (this.answered[this.current] !== null) return;
    this.answered[this.current] = idx;
    if (idx === this.questions[this.current].answer) this.score++;
    this.render();
  },

  next() { if (this.current < this.questions.length - 1) { this.current++; this.render(); } },
  prev() { if (this.current > 0) { this.current--; this.render(); } },

  showResult() {
    const container = document.getElementById('quizContainer');
    if (!container) return;
    const pct = Math.round((this.score / this.questions.length) * 100);
    const grade = pct >= 80 ? '🥇 Excellent!' : pct >= 60 ? '🥈 Good Job!' : '🎯 Keep Practising';
    container.innerHTML = `
      <div class="quiz-question" style="text-align:center">
        <div style="font-size:4rem;margin-bottom:16px">${pct >= 80 ? '🏆' : pct >= 60 ? '🎉' : '📚'}</div>
        <h2 style="font-family:var(--font-head);font-size:1.8rem;font-weight:800;margin-bottom:8px">${grade}</h2>
        <div style="font-size:3rem;font-weight:900;color:var(--green-mid);margin:16px 0">${this.score}/${this.questions.length}</div>
        <div class="progress-bar-wrap" style="max-width:300px;margin:0 auto 24px;height:12px">
          <div class="progress-bar-fill" style="width:${pct}%"></div>
        </div>
        <p style="color:var(--text-secondary);margin-bottom:24px">You answered ${this.score} out of ${this.questions.length} questions correctly (${pct}%).</p>
        <div style="display:flex;gap:12px;justify-content:center">
          <button class="btn btn-primary" onclick="window.GeoQuiz.restart()">🔄 Try Again</button>
          <a href="quiz.html" class="btn btn-secondary">All Quizzes</a>
        </div>
      </div>`;

    // Save to progress
    const record = JSON.parse(localStorage.getItem('geomaster-quiz-records') || '[]');
    record.push({ date: new Date().toISOString(), score: this.score, total: this.questions.length, pct });
    localStorage.setItem('geomaster-quiz-records', JSON.stringify(record));
  },

  restart() {
    this.current = 0;
    this.score = 0;
    this.answered = new Array(this.questions.length).fill(null);
    this.render();
  }
};

/* ============================================================
   10. TOAST NOTIFICATIONS
   ============================================================ */
function showToast(msg, duration = 2500) {
  let toast = document.getElementById('geoToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'geoToast';
    toast.style.cssText = `
      position:fixed;bottom:80px;left:50%;transform:translateX(-50%) translateY(20px);
      background:var(--green-dark);color:#fff;padding:10px 24px;border-radius:100px;
      font-size:0.875rem;font-weight:600;z-index:9999;opacity:0;
      transition:all 0.3s ease;pointer-events:none;white-space:nowrap;`;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, duration);
}

window.showToast = showToast;

/* ============================================================
   11. KEYBOARD SHORTCUT HINTS
   ============================================================ */
// Press "/" to open search
// ESC to close search
// Already handled above

/* ============================================================
   12. SIDEBAR ACTIVE SECTION HIGHLIGHT (Content Pages)
   ============================================================ */
(function initSidebarHighlight() {
  const sidebarLinks = document.querySelectorAll('.sidebar-nav a');
  if (!sidebarLinks.length) return;

  const sections = [...sidebarLinks].map(a => {
    const id = (a.getAttribute('href') || '').replace('#', '');
    return id ? document.getElementById(id) : null;
  }).filter(Boolean);

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        sidebarLinks.forEach(a => a.classList.remove('active'));
        const activeLink = document.querySelector(`.sidebar-nav a[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { rootMargin: `-${70 + 24}px 0px -60% 0px`, threshold: 0 });

  sections.forEach(s => sectionObserver.observe(s));
})();
