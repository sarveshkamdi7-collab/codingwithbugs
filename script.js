/* =========================================================
   Coding with Bugs — home page interactions
   ========================================================= */

const icons = {
  search: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>',
  clock: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  message: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5Z"/></svg>',
  spark: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>',
  bookmark: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4Z"/></svg>',
  check: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7"/></svg>',
  eye: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></svg>',
  arrow: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>'
};

const articles = [
  {
    id: 'a1',
    author: 'Ananya Rao',
    initials: 'AR',
    avatar: 'linear-gradient(145deg,#818cf8,#4f46e5)',
    time: '2h ago',
    hours: 2,
    title: 'Designing a Search Experience That Feels Instant',
    excerpt: 'Latency is a feature. A practical walkthrough of optimistic UI, keyboard-first flows, and the tiny details that make search feel alive.',
    tags: ['UX', 'React', 'Performance'],
    readTime: 6,
    claps: 1240,
    comments: 86,
    coverClass: 'cover-1',
    coverCode: 'query()',
    trending: 92
  },
  {
    id: 'a2',
    author: 'Marcus Lee',
    initials: 'ML',
    avatar: 'linear-gradient(145deg,#38bdf8,#0284c7)',
    time: '5h ago',
    hours: 5,
    title: 'A Practical Guide to Clean Architecture in TypeScript',
    excerpt: 'Boundaries, dependency direction, and the folder structure that survives a team of twenty. Here is the mental model I wish I had years ago.',
    tags: ['TypeScript', 'Architecture', 'Node.js'],
    readTime: 9,
    claps: 864,
    comments: 42,
    coverClass: 'cover-2',
    coverCode: 'domain →',
    trending: 84
  },
  {
    id: 'a3',
    author: 'Priya Nair',
    initials: 'PN',
    avatar: 'linear-gradient(145deg,#2dd4bf,#0d9488)',
    time: '8h ago',
    hours: 8,
    title: 'Why Your CSS Feels Hard (And How to Fix It)',
    excerpt: 'Most CSS pain is not about selectors. It is about missing tokens, unclear ownership, and layouts that fight the content they hold.',
    tags: ['CSS', 'Design Systems', 'Frontend'],
    readTime: 5,
    claps: 2140,
    comments: 134,
    coverClass: 'cover-3',
    coverCode: '.css { }',
    trending: 97
  },
  {
    id: 'a4',
    author: 'Diego Alvarez',
    initials: 'DA',
    avatar: 'linear-gradient(145deg,#fb923c,#ea580c)',
    time: '1d ago',
    hours: 24,
    title: 'From Side Project to 10k Users: Lessons Learned',
    excerpt: 'No growth hacks, no luck. A candid breakdown of the pricing change, the rewrite we almost shipped, and the support inbox that saved us.',
    tags: ['Startups', 'Product', 'Growth'],
    readTime: 8,
    claps: 743,
    comments: 57,
    coverClass: 'cover-4',
    coverCode: '#launch',
    trending: 76
  },
  {
    id: 'a5',
    author: 'Sara Kim',
    initials: 'SK',
    avatar: 'linear-gradient(145deg,#f472b6,#be185d)',
    time: '3h ago',
    hours: 3,
    title: 'Understanding the Event Loop Without the Jargon',
    excerpt: 'Phases, microtasks, and why your setTimeout keeps losing to promises. A visual tour of what Node actually does between ticks.',
    tags: ['JavaScript', 'Node.js', 'Fundamentals'],
    readTime: 7,
    claps: 1530,
    comments: 64,
    coverClass: 'cover-5',
    coverCode: 'await',
    trending: 88
  },
  {
    id: 'a6',
    author: 'Ravi Menon',
    initials: 'RM',
    avatar: 'linear-gradient(145deg,#a78bfa,#7c3aed)',
    time: '4h ago',
    hours: 4,
    title: 'Prompt Patterns Every Developer Should Know',
    excerpt: 'From few-shot examples to structured outputs, these reusable prompt patterns turn an AI model into a reliable part of your workflow.',
    tags: ['AI', 'Python', 'Tools'],
    readTime: 6,
    claps: 980,
    comments: 71,
    coverClass: 'cover-6',
    coverCode: 'prompt →',
    trending: 90
  }
];

const questions = [
  {
    id: 'q1',
    title: 'How do I debounce a search input in React without stale closures?',
    tags: ['react', 'hooks', 'javascript'],
    votes: 42,
    answers: 6,
    views: 3120,
    answered: true,
    asked: '34 min ago'
  },
  {
    id: 'q2',
    title: 'Best way to structure a large CSS codebase in 2026?',
    tags: ['css', 'architecture', 'design-systems'],
    votes: 28,
    answers: 4,
    views: 1840,
    answered: false,
    asked: '2h ago'
  },
  {
    id: 'q3',
    title: 'Node.js: when should I use worker threads vs child processes?',
    tags: ['node.js', 'performance', 'backend'],
    votes: 51,
    answers: 9,
    views: 4410,
    answered: true,
    asked: '5h ago'
  },
  {
    id: 'q4',
    title: 'TypeScript: how do I narrow a union inside an array map?',
    tags: ['typescript', 'types'],
    votes: 19,
    answers: 3,
    views: 980,
    answered: false,
    asked: '7h ago'
  },
  {
    id: 'q5',
    title: 'Is there a clean way to handle optimistic updates with SWR?',
    tags: ['react', 'data-fetching', 'swr'],
    votes: 33,
    answers: 5,
    views: 2260,
    answered: true,
    asked: '1d ago'
  },
  {
    id: 'q6',
    title: 'Efficient keyset pagination for a 40M row SQL table?',
    tags: ['sql', 'performance', 'database'],
    votes: 37,
    answers: 7,
    views: 5120,
    answered: true,
    asked: '1d ago'
  }
];

const writers = [
  { name: 'Ananya Rao', initials: 'AR', role: 'Frontend Engineer · 12.4k followers', avatar: 'linear-gradient(145deg,#818cf8,#4f46e5)' },
  { name: 'Marcus Lee', initials: 'ML', role: 'Staff Engineer · 9.8k followers', avatar: 'linear-gradient(145deg,#38bdf8,#0284c7)' },
  { name: 'Priya Nair', initials: 'PN', role: 'Design Systems Lead · 7.6k followers', avatar: 'linear-gradient(145deg,#2dd4bf,#0d9488)' }
];

const tagCloud = ['javascript', 'react', 'python', 'css', 'typescript', 'node.js', 'ai', 'sql', 'performance', 'design-systems'];

const state = {
  tab: 'for-you',
  query: '',
  clapped: new Set(),
  saved: new Set(),
  following: new Set()
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const feedEl = $('#articleFeed');
const feedCountEl = $('#feedCount');

const esc = (value = '') =>
  String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));

const formatCount = (n) => {
  if (n >= 1000) {
    const value = n / 1000;
    const rounded = value >= 10 ? Math.round(value) : Math.round(value * 10) / 10;
    return `${rounded}`.replace(/\.0$/, '') + 'k';
  }
  return String(n);
};

/* =========================== Templates =========================== */

function articleCard(article, index) {
  const isClapped = state.clapped.has(article.id);
  const isSaved = state.saved.has(article.id);
  const clapCount = article.claps + (isClapped ? 1 : 0);

  return `
    <article class="article-card" style="animation-delay:${Math.min(index * 45, 260)}ms">
      <div class="article-body">
        <div class="article-meta">
          <span class="author">
            <span class="avatar" style="background:${article.avatar}" aria-hidden="true">${article.initials}</span>
            ${esc(article.author)}
          </span>
          <span class="meta-dot" aria-hidden="true"></span>
          <span class="meta-item">${esc(article.time)}</span>
          <span class="meta-dot" aria-hidden="true"></span>
          <span class="meta-item">${icons.clock}<span>${article.readTime} min read</span></span>
        </div>
        <h3 class="article-title"><a href="#">${esc(article.title)}</a></h3>
        <p class="article-excerpt">${esc(article.excerpt)}</p>
        <div class="article-tags">
          ${article.tags.map((tag) => `<button class="tag" type="button" data-tag="${esc(tag)}">${esc(tag)}</button>`).join('')}
        </div>
        <div class="article-actions">
          <button class="action ${isClapped ? 'is-clapped' : ''}" type="button" data-clap="${article.id}" aria-pressed="${isClapped}" aria-label="Clap for ${esc(article.title)}">
            ${icons.spark}<span data-clap-count="${article.id}">${formatCount(clapCount)}</span>
          </button>
          <button class="action" type="button" aria-label="View comments on ${esc(article.title)}">
            ${icons.message}<span>${formatCount(article.comments)}</span>
          </button>
          <button class="action bookmark ${isSaved ? 'is-saved' : ''}" type="button" data-bookmark="${article.id}" aria-pressed="${isSaved}" aria-label="Save story">
            ${icons.bookmark}<span class="bookmark-label">${isSaved ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>
      <div class="cover ${article.coverClass}" aria-hidden="true">
        <span class="cover-code">${esc(article.coverCode)}</span>
      </div>
    </article>`;
}

function questionCard(question, index) {
  return `
    <article class="question-card" style="animation-delay:${Math.min(index * 45, 260)}ms">
      <div class="q-stats">
        <div class="q-stat">
          <strong>${question.votes}</strong>
          <span>votes</span>
        </div>
        <div class="q-stat ${question.answered ? 'is-answered' : ''}">
          <strong>${question.answers}</strong>
          <span>answers</span>
        </div>
      </div>
      <div class="q-body">
        <h3 class="q-title"><a href="#">${esc(question.title)}</a></h3>
        <div class="q-meta">
          ${question.answered ? `<span class="accepted-badge">${icons.check}Accepted</span>` : ''}
          <span class="meta-item">${icons.clock}${esc(question.asked)}</span>
          <span class="meta-item">${icons.eye}${formatCount(question.views)} views</span>
        </div>
        <div class="article-tags" style="margin-top:10px">
          ${question.tags.map((tag) => `<button class="tag" type="button" data-tag="${esc(tag)}">${esc(tag)}</button>`).join('')}
        </div>
      </div>
    </article>`;
}

function trendingItem(question) {
  return `
    <li class="trending-item">
      <span class="vote-box">
        <strong>${question.votes}</strong>
        <span>votes</span>
      </span>
      <div class="trending-content">
        <a class="trending-title" href="#feed" data-goto-tab="questions">${esc(question.title)}</a>
        <div class="trending-tags">
          ${question.tags.slice(0, 2).map((tag) => `<button class="tag" type="button" data-tag="${esc(tag)}">${esc(tag)}</button>`).join('')}
        </div>
        <span class="trending-answers ${question.answered ? 'is-accepted' : ''}">
          ${question.answered ? icons.check : icons.message}${question.answers} answers
        </span>
      </div>
    </li>`;
}

function emptyState(kind) {
  const hasQuery = state.query.trim().length > 0;
  return `
    <div class="empty-state">
      <div class="empty-icon">${icons.search}</div>
      <h3>${hasQuery ? `No results for “${esc(state.query.trim())}”` : 'Nothing here yet'}</h3>
      <p>${hasQuery ? 'Try a different keyword, or browse the popular tags above the feed.' : `New ${kind} are on the way. Check back soon.`}</p>
      ${hasQuery ? '<button class="btn btn-ghost" type="button" data-clear-search>Clear search</button>' : ''}
    </div>`;
}

/* =========================== Rendering =========================== */

function visibleArticles() {
  const query = state.query.trim().toLowerCase();
  let list = articles.slice();

  if (query) {
    list = list.filter((article) =>
      `${article.title} ${article.excerpt} ${article.author} ${article.tags.join(' ')}`
        .toLowerCase()
        .includes(query)
    );
  }

  if (state.tab === 'trending') {
    list.sort((a, b) => b.trending - a.trending);
  } else if (state.tab === 'latest') {
    list.sort((a, b) => a.hours - b.hours);
  }

  return list;
}

function visibleQuestions() {
  const query = state.query.trim().toLowerCase();
  if (!query) return questions;

  return questions.filter((question) =>
    `${question.title} ${question.tags.join(' ')}`.toLowerCase().includes(query)
  );
}

function renderFeed() {
  const isQuestions = state.tab === 'questions';
  const items = isQuestions ? visibleQuestions() : visibleArticles();

  if (!items.length) {
    feedEl.innerHTML = emptyState(isQuestions ? 'questions' : 'stories');
  } else if (isQuestions) {
    feedEl.innerHTML = items.map((question, i) => questionCard(question, i)).join('');
  } else {
    feedEl.innerHTML = items.map((article, i) => articleCard(article, i)).join('');
  }

  if (isQuestions) {
    const n = items.length;
    feedCountEl.textContent = `${n} question${n === 1 ? '' : 's'}`;
  } else {
    const n = items.length;
    feedCountEl.textContent = `${n} ${n === 1 ? 'story' : 'stories'}`;
  }
}

function renderSidebar() {
  const trending = questions.slice().sort((a, b) => b.votes - a.votes).slice(0, 4);
  $('#trendingList').innerHTML = trending.map(trendingItem).join('');

  $('#writersList').innerHTML = writers
    .map(
      (writer) => `
      <li class="writer-item">
        <span class="avatar writer-avatar" style="background:${writer.avatar}" aria-hidden="true">${writer.initials}</span>
        <div class="writer-info">
          <div class="writer-name">${esc(writer.name)}</div>
          <div class="writer-role">${esc(writer.role)}</div>
        </div>
        <button class="follow-btn ${state.following.has(writer.name) ? 'is-following' : ''}" type="button" data-follow="${esc(writer.name)}" aria-pressed="${state.following.has(writer.name)}">
          ${state.following.has(writer.name) ? 'Following' : 'Follow'}
        </button>
      </li>`
    )
    .join('');

  $('#tagCloud').innerHTML = tagCloud
    .map((tag) => `<button class="tag" type="button" data-tag="${esc(tag)}">${esc(tag)}</button>`)
    .join('');
}

/* =========================== Behavior =========================== */

function setTab(tab) {
  state.tab = tab;
  $$('.tab').forEach((button) => {
    const selected = button.dataset.tab === tab;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-selected', String(selected));
  });
  renderFeed();
}

function setQuery(value, source) {
  state.query = value;
  ['#heroSearch', '#navSearch'].forEach((selector) => {
    const input = $(selector);
    if (input && input !== source) input.value = value;
  });
  renderFeed();
}

function scrollToFeed() {
  $('#feed').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function setNavActive(target) {
  $$('.nav-link').forEach((link) => link.classList.toggle('is-active', link === target));
}

function closeMobileMenu() {
  const navLinks = $('#navLinks');
  const navToggle = $('#navToggle');
  navLinks.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open menu');
}

/* =========================== Events =========================== */

document.addEventListener('click', (event) => {
  const goto = event.target.closest('[data-goto-tab]');
  if (goto) {
    event.preventDefault();
    setTab(goto.dataset.gotoTab);
    setNavActive($('.nav-link[data-goto-tab]'));
    closeMobileMenu();
    scrollToFeed();
    return;
  }

  const tabButton = event.target.closest('.tab');
  if (tabButton) {
    setTab(tabButton.dataset.tab);
    return;
  }

  const clear = event.target.closest('[data-clear-search]');
  if (clear) {
    setQuery('');
    return;
  }

  const tagButton = event.target.closest('[data-tag]');
  if (tagButton) {
    event.preventDefault();
    setQuery(tagButton.dataset.tag);
    scrollToFeed();
    return;
  }

  const clapButton = event.target.closest('[data-clap]');
  if (clapButton) {
    const id = clapButton.dataset.clap;
    const article = articles.find((item) => item.id === id);
    if (!article) return;

    const wasClapped = state.clapped.has(id);
    if (wasClapped) state.clapped.delete(id);
    else state.clapped.add(id);

    const nextCount = article.claps + (state.clapped.has(id) ? 1 : 0);
    const countEl = clapButton.querySelector('[data-clap-count]');
    if (countEl) countEl.textContent = formatCount(nextCount);

    clapButton.classList.toggle('is-clapped', !wasClapped);
    clapButton.setAttribute('aria-pressed', String(!wasClapped));
    clapButton.classList.remove('pop');
    void clapButton.offsetWidth;
    clapButton.classList.add('pop');
    return;
  }

  const saveButton = event.target.closest('[data-bookmark]');
  if (saveButton) {
    const id = saveButton.dataset.bookmark;
    const wasSaved = state.saved.has(id);
    if (wasSaved) state.saved.delete(id);
    else state.saved.add(id);

    saveButton.classList.toggle('is-saved', !wasSaved);
    saveButton.setAttribute('aria-pressed', String(!wasSaved));
    const label = saveButton.querySelector('.bookmark-label');
    if (label) label.textContent = wasSaved ? 'Save' : 'Saved';
    return;
  }

  const followButton = event.target.closest('[data-follow]');
  if (followButton) {
    const name = followButton.dataset.follow;
    const wasFollowing = state.following.has(name);
    if (wasFollowing) state.following.delete(name);
    else state.following.add(name);

    followButton.classList.toggle('is-following', !wasFollowing);
    followButton.setAttribute('aria-pressed', String(!wasFollowing));
    followButton.textContent = wasFollowing ? 'Follow' : 'Following';
    return;
  }

  const navLink = event.target.closest('.nav-link');
  if (navLink) {
    setNavActive(navLink);
    closeMobileMenu();
  }

  const placeholder = event.target.closest('a[href="#"]');
  if (placeholder) event.preventDefault();
});

$('#heroSearchForm').addEventListener('submit', (event) => {
  event.preventDefault();
  setQuery($('#heroSearch').value);
  scrollToFeed();
});

$('#heroSearch').addEventListener('input', (event) => setQuery(event.target.value, event.target));
$('#navSearch').addEventListener('input', (event) => setQuery(event.target.value, event.target));

$('#navToggle').addEventListener('click', () => {
  const navLinks = $('#navLinks');
  const navToggle = $('#navToggle');
  const open = !navLinks.classList.contains('is-open');
  navLinks.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMobileMenu();
});

/* =========================== Init =========================== */

const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

renderSidebar();
renderFeed();
