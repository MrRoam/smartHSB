const TICKERS = [
  { symbol: "XAU/USD", price: "2,678.40", change: "+0.64%", up: true, articleId: "gold-1" },
  { symbol: "SP500", price: "5,984.50", change: "+0.38%", up: true, articleId: "index-1" },
  { symbol: "EUR/USD", price: "1.0842", change: "+0.21%", up: true, articleId: "fx-1" },
  { symbol: "USOIL", price: "71.85", change: "-0.42%", up: false, articleId: "oil-1" }
];

function homeListItemHtml(art, meta) {
  return `
    <a class="cat-list-item" href="insight-article.html?id=${art.id}">
      <img class="cat-list-thumb" src="${COVER_IMGS[art.cover]}" alt="${art.coverAlt}" loading="lazy" width="1280" height="720" />
      <div class="cat-list-body">
        <h3 class="cat-list-title">${art.title}</h3>
        <div class="cat-list-meta">
          <span class="tag-pill ${meta.tagClass}">${meta.label}</span>
          <span>${art.date}</span>
        </div>
      </div>
    </a>
  `;
}

function homeSectionBody(items, meta) {
  const featured = items.find((a) => a.isPick) || items[0];
  const rest = items.filter((a) => a !== featured).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return `
    <div class="cat-feature-grid">
      ${homeCardHtml(featured, meta)}
      ${rest.length ? `<div class="cat-list">${rest.map((a) => homeListItemHtml(a, meta)).join("")}</div>` : ""}
    </div>
  `;
}

function homeCardHtml(art, meta) {
  return `
    <a class="article-card has-cover" href="insight-article.html?id=${art.id}">
      <img class="article-card-cover" src="${COVER_IMGS[art.cover]}" alt="${art.coverAlt}" loading="lazy" width="1280" height="720" />
      <div class="article-card-inner">
        <div>
          <div class="badge-row">
            <span class="tag-pill ${meta.tagClass}">${meta.symbol}</span>
            ${art.isPick ? '<span class="tag-pill tag-pick">精选</span>' : ""}
          </div>
          <h3 class="article-card-title">${art.title}</h3>
          <p class="article-card-excerpt" style="margin-top:6px;">${art.excerpt}</p>
        </div>
        <div class="meta-line">
          <span>李明轩</span>
          <span>${art.date} · ${art.readTime}</span>
        </div>
      </div>
    </a>
  `;
}

let state = {
  view: "hub",
  category: "all",
  sort: "latest",
  search: "",
  currentArticleId: "gold-1",
  feedback: {},
  desktopTocCollapsed: false,
  mobileTocCollapsed: true
};
function setCategory(cat) {
  if (CATEGORY_PAGES[cat]) {
    if (location.hash.toLowerCase() === "#" + cat) applyRoute();
    else location.hash = "#" + cat;
  } else {
    goHome();
  }
}

function filterAndSortArticles(list) {
  const q = state.search.trim().toLowerCase();
  let filtered = list.filter((item) => {
    const matchCat =
      state.category === "all" ||
      (state.category === "pick" ? item.isPick : item.cat === state.category);
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.excerpt.toLowerCase().includes(q) ||
      item.symbol.toLowerCase().replace('/', '').includes(q.replace('/', '')) ||
      CATEGORY_META[item.cat].label.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });
  filtered.sort((a, b) => b.date.localeCompare(a.date));
  return filtered;
}

function renderHub() {
  state.search = document.getElementById("search-input").value || "";
  if (state.mode === "category") { renderCategoryPage(); return; }

  const container = document.getElementById("category-sections-container");
  const matched = filterAndSortArticles(HOME_ARTICLES);

  if (matched.length === 0) {
    container.innerHTML = `
      <div class="category-section" style="text-align:center; padding:36px;">
        <p style="font-weight:700; margin-bottom:8px;">${state.search ? `没有找到匹配的文章` : "该分类暂无文章"}</p>
        <p style="font-size:13px; color:var(--text-muted); margin-bottom:14px;">试试搜索 XAU/USD、EUR/USD、SP500、USOIL 或切换标签。</p>
        <button class="insight-primary" onclick="document.getElementById('search-input').value=''; setCategory('all');">重置筛选</button>
      </div>
    `;
  } else {
    const catsToRender = state.category === "all" ? Object.keys(CATEGORY_META) : [state.category];
    container.innerHTML = catsToRender
      .map((catKey) => {
        const catItems = matched.filter((item) => item.cat === catKey);
        if (catItems.length === 0) return "";
        const meta = CATEGORY_META[catKey];
        return `
          <section id="cat-block-${catKey}" class="category-section">
            <div class="section-head">
              <h2 class="section-heading">
                <span class="tag-pill ${meta.tagClass}">${meta.symbol}</span>
                <span>${meta.label}</span>
              </h2>
              <a class="section-more" href="#${catKey}" data-category="${catKey}">查看全部 →</a>
            </div>
            ${homeSectionBody(catItems, meta)}
          </section>
        `;
      })
      .join("");
  }

  renderSidebarNews();
}
function renderTickers() {
  const tbody = document.getElementById("ticker-tbody");
  tbody.innerHTML = TICKERS.map(
    (t) => `
    <tr onclick="if(event.target.tagName!=='A') this.querySelector('a').click()">
      <td class="ticker-symbol"><a href="insight-article.html?id=${t.articleId}">${t.symbol}</a></td>
      <td>${t.price}</td>
      <td class="${t.up ? "ticker-up" : "ticker-down"}">${t.change}</td>
    </tr>
  `
  ).join("");
}

setInterval(() => {
  if (document.hidden || document.body.classList.contains('motion-off') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  TICKERS.forEach((t, idx) => {
    const delta = (Math.random() - 0.48) * 0.08;
    t.up = delta >= 0;
    const pct = (Math.abs(delta) * 2.5).toFixed(2);
    t.change = `${t.up ? "+" : "-"}${pct}%`;
    const row = document.getElementById("ticker-tbody")?.children[idx];
    if (row) {
      const chgCell = row.children[2];
      chgCell.textContent = t.change;
      chgCell.className = t.up ? "ticker-up" : "ticker-down";
    }
  });
}, 3200);

// ---------- 行情条占位数据 ----------
// TODO: replace with live quote API
const MARKET_TICKER_QUOTES = [
  { symbol: "XAU/USD", price: "2,678.40", change: "+0.64%", up: true },
  { symbol: "EUR/USD", price: "1.0842", change: "+0.21%", up: true },
  { symbol: "GBP/USD", price: "1.2650", change: "-0.12%", up: false },
  { symbol: "USD/JPY", price: "152.30", change: "+0.35%", up: true },
  { symbol: "SP500", price: "5,984.50", change: "+0.38%", up: true },
  { symbol: "DJ30", price: "44,120.00", change: "-0.25%", up: false },
  { symbol: "USOIL", price: "71.85", change: "-0.42%", up: false }
];

function renderMarketTicker() {
  const track = document.getElementById("market-ticker-track");
  if (!track) return;
  const item = (q) =>
    `<span class="market-ticker-item" data-symbol="${q.symbol}">` +
    `<span class="market-ticker-symbol">${q.symbol}</span>` +
    `<span class="market-ticker-price" data-field="price">${q.price}</span>` +
    `<span class="market-ticker-change ${q.up ? "ticker-up" : "ticker-down"}" data-field="change">${q.change}</span>` +
    `</span>`;
  const group = MARKET_TICKER_QUOTES.map(item).join("");
  // 复制一份用于无缝循环，第二份对读屏隐藏
  track.innerHTML =
    `<div class="market-ticker-group">${group}</div>` +
    `<div class="market-ticker-group" aria-hidden="true">${group}</div>`;
}

// ---------- 侧栏「最新资讯」占位数据 ----------
// TODO: replace with Trading Central articles feed (data-source="trading-central")
const SIDEBAR_NEWS = [
  { cat: "宏观", tagClass: "tag-neutral", title: "美联储利率决议如何影响黄金和美元？", date: "2026-12-09", tags: ["gold", "forex"] },
  { cat: "宏观", tagClass: "tag-neutral", title: "CPI 通胀数据怎么看？对外汇和黄金的影响解读", date: "2026-12-08", tags: ["gold", "forex"] },
  { cat: "外汇", tagClass: "tag-fx", title: "印尼央行利率决议对印尼盾汇率有什么影响", date: "2026-12-07", tags: ["forex"] },
  { cat: "原油", tagClass: "tag-oil", title: "OPEC 会议为什么能左右油价？", date: "2026-12-06", tags: ["oil"] }
];

renderMarketTicker();
// 分类导航搜索：点击放大镜展开输入框；Esc 或失焦且为空时收起
function setCatSearchOpen(open) {
  const box = document.getElementById("catnav-search");
  box.classList.toggle("is-open", open);
  document.getElementById("catnav-search-btn").setAttribute("aria-expanded", open ? "true" : "false");
  const input = document.getElementById("search-input");
  input.disabled = !open;
  if (open) input.focus();
  else document.getElementById("category-pills").scrollLeft = 0;
}

function toggleCatSearch() {
  const box = document.getElementById("catnav-search");
  if (box.classList.contains("is-open")) closeCatSearch(true);
  else setCatSearchOpen(true);
}

function closeCatSearch(refocusBtn) {
  const input = document.getElementById("search-input");
  if (input.value) { input.value = ""; renderHub(); }
  setCatSearchOpen(false);
  if (refocusBtn) document.getElementById("catnav-search-btn").focus();
}

function onCatSearchBlur() {
  setTimeout(() => {
    const box = document.getElementById("catnav-search");
    const input = document.getElementById("search-input");
    if (!input.value && !box.contains(document.activeElement)) setCatSearchOpen(false);
  }, 120);
}

const CATEGORY_PAGES = {
  gold: {
    label: "黄金",
    h1: "黄金交易教程与市场解读",
    intro: "从 XAU/USD 报价、交易时段到影响金价的核心因素，系统整理黄金交易的入门教程、平台指南和市场资讯，帮你看懂黄金市场。"
  },
  index: {
    label: "指数",
    h1: "指数交易教程与市场解读",
    intro: "从 SP500、DJ30、TECH100 等主要指数的构成、交易时段到股指差价合约的基础知识，系统整理指数交易的入门教程和市场资讯，帮你看懂股指市场。"
  },
  forex: {
    label: "外汇",
    h1: "外汇交易教程与市场解读",
    intro: "从汇率、货币对、点差杠杆到止损设置和宏观数据解读，系统整理外汇交易的入门教程、平台指南和市场资讯，帮你看懂外汇市场。"
  },
  oil: {
    label: "原油",
    h1: "原油交易教程与市场解读",
    intro: "从 WTI 与布伦特原油的区别、库存数据到影响油价的核心因素，系统整理原油交易的入门教程和市场资讯，帮你看懂原油市场。"
  }
};
const CAT_PAGE_SIZE = 8;
const HOME_TITLE = document.title;
const HOME_DESC = (document.querySelector('meta[name="description"]') || {}).content || "";
state.mode = "home";
state.catPage = 1;
state.lastSearch = "";

function catArticles(cat) {
  const meta = CATEGORY_META[cat];
  const own = HOME_ARTICLES.filter((a) => a.cat === cat).map((a) => ({
    ...a, pill: meta.label, pillClass: meta.tagClass
  }));
  const extra = CAT_EXTRA_ARTICLES.filter((a) => a.cat === cat).map((a) => ({ ...a, isPick: false }));
  return [...own, ...extra].sort((a, b) => b.date.localeCompare(a.date));
}

function catCardHtml(art) {
  return `
    <a class="article-card has-cover cat-article-card" href="insight-article.html?id=${art.id}">
      <img class="article-card-cover" src="${COVER_IMGS[art.cover]}" alt="${art.coverAlt}" loading="lazy" width="1280" height="720" />
      <div class="article-card-inner">
        <div>
          <div class="badge-row">
            <span class="tag-pill ${art.pillClass}">${art.pill}</span>
            ${art.isPick ? '<span class="tag-pill tag-pick">精选</span>' : ""}
          </div>
          <h3 class="article-card-title">${art.title}</h3>
          <p class="article-card-excerpt cat-card-excerpt" style="margin-top:6px;">${art.excerpt}</p>
        </div>
        <div class="meta-line">
          <span>李明轩</span>
          <span>${art.date} · ${art.readTime}</span>
        </div>
      </div>
    </a>
  `;
}

function catPagerHtml(pages, current) {
  let nums = "";
  for (let i = 1; i <= pages; i++) {
    nums += `<button type="button" class="pager-num${i === current ? " active" : ""}" ${i === current ? 'aria-current="page"' : ""} onclick="goCatPage(${i})">${i}</button>`;
  }
  return `
    <nav class="pager" aria-label="分页">
      <button type="button" class="pager-btn" ${current <= 1 ? "disabled" : ""} onclick="goCatPage(${current - 1})">上一页</button>
      ${nums}
      <button type="button" class="pager-btn" ${current >= pages ? "disabled" : ""} onclick="goCatPage(${current + 1})">下一页</button>
    </nav>
  `;
}

function goCatPage(n) {
  state.catPage = n;
  renderHub();
  const top = document.getElementById("cat-breadcrumb");
  if (top) window.scrollTo({ top: Math.max(0, top.getBoundingClientRect().top + window.pageYOffset - 140), behavior: "auto" });
}

function renderSidebarNews() {
  let items = SIDEBAR_NEWS;
  if (state.mode === "category") {
    const filtered = SIDEBAR_NEWS.filter((n) => n.tags.includes(state.category));
    items = filtered.length >= 2 ? filtered : SIDEBAR_NEWS;
  }
  document.getElementById("sidebar-news").innerHTML = items.map(
    (n) => `
      <a class="sidebar-news-item" href="insight-article.html?id=${CAT_EXTRA_ARTICLES.find(a=>a.title===n.title)?.id || 'gold-1'}">
        <div class="sidebar-news-top">
          <span class="tag-pill ${n.tagClass}">${n.cat}</span>
          <span class="sidebar-news-date">${n.date}</span>
        </div>
        <div class="sidebar-news-title">${n.title}</div>
      </a>
    `
  ).join("");
}

function renderCategoryPage() {
  const cat = state.category;
  const info = CATEGORY_PAGES[cat];
  document.getElementById("cat-crumb-current").textContent = info.label;
  document.getElementById("cat-h1").textContent = info.h1;
  document.getElementById("cat-intro-text").textContent = info.intro;

  if (state.search !== state.lastSearch) { state.catPage = 1; state.lastSearch = state.search; }
  const q = state.search.trim().toLowerCase();
  const list = catArticles(cat).filter(
    (a) => !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || (a.symbol || CATEGORY_META[cat].symbol).toLowerCase().replace("/", "").includes(q.replace("/", ""))
  );
  const pages = Math.max(1, Math.ceil(list.length / CAT_PAGE_SIZE));
  if (state.catPage > pages) state.catPage = pages;
  const slice = list.slice((state.catPage - 1) * CAT_PAGE_SIZE, state.catPage * CAT_PAGE_SIZE);
  const container = document.getElementById("category-sections-container");
  if (list.length === 0) {
    container.innerHTML = `
      <div class="category-section" style="text-align:center; padding:36px;">
        <p style="font-weight:700; margin-bottom:8px;">没有找到匹配的文章</p>
        <p style="font-size:13px; color:var(--text-muted); margin-bottom:14px;">试试换一个关键词，或清除搜索。</p>
        <button class="insight-primary" onclick="document.getElementById('search-input').value=''; renderHub();">清除搜索</button>
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="category-grid cat-page-grid">${slice.map(catCardHtml).join("")}</div>
      ${catPagerHtml(pages, state.catPage)}
    `;
  }
  renderSidebarNews();
}

function updateDocumentMeta(cat) {
  const descEl = document.querySelector('meta[name="description"]');
  if (!cat) {
    document.title = HOME_TITLE;
    if (descEl) descEl.setAttribute("content", HOME_DESC);
    return;
  }
  const info = CATEGORY_PAGES[cat];
  document.title = info.h1 + " | SmartHSB 市场洞察";
  if (descEl) descEl.setAttribute("content", info.intro);
}
function routeCategory() {
  const h = (location.hash || "").replace(/^#/, "").toLowerCase();
  return Object.hasOwn(CATEGORY_PAGES, h) ? h : null;
}

function applyRoute() {
  const cat = routeCategory();
  state.mode = cat ? "category" : "home";
  state.category = cat || "all";
  state.catPage = 1;
  state.lastSearch = "";
  document.getElementById("view-hub").dataset.mode = state.mode;
  document.querySelectorAll(".catnav-tab").forEach((el) => {
    el.setAttribute("aria-pressed", el.dataset.cat === state.category);
    el.classList.toggle("active", el.dataset.cat === state.category);
  });
  document.getElementById("search-input").value = "";
  setCatSearchOpen(false);
  updateDocumentMeta(cat);
  renderHub();

  window.scrollTo({ top: 0, behavior: "auto" });
}

function goHome() {
  if (location.hash && location.hash !== "#") {
    try { history.pushState(null, "", location.pathname + location.search); }
    catch (e) { location.hash = ""; }
  }
  applyRoute();
}

window.addEventListener("hashchange", applyRoute);

const legacyCat = new URLSearchParams(location.search).get("cat");
const category = {黄金:"gold", 股指:"index", 外汇:"forex", 原油:"oil"}[legacyCat];
if (category && !location.hash) history.replaceState(null, "", location.pathname + "#" + category);
applyRoute();
renderTickers();
