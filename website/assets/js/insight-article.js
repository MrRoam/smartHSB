(() => {
  const articles = window.insightArticles;
  if (!articles?.length) return;
  const id = new URLSearchParams(location.search).get('id') || 'gold-bars';
  const index = articles.findIndex(article => article.id === id);
  const current = articles[index];
  const root = document.querySelector('.reading');
  const find = selector => root.querySelector(selector);
  if (!current) {
    document.title = '未找到文章 | SmartHSB 洞察';
    root.innerHTML = '<h1>未找到这篇文章</h1><a href="insight.html">返回洞察</a>';
    return;
  }

  // The initial article is available in static HTML. Other previews use short reading exercises.
  const exercises = {
    exchange: ['比较成分股', '选取同一天的三份指数成分表，圈出同时出现的公司，再看看这些公司在各表中的权重。'],
    banknotes: ['对照两侧报价', '把 EUR/USD 的买入价和卖出价并排写下。假设两个数字分别是 1.1002 和 1.1000，试着算出差额。'],
    'oil-eia': ['核对统计周期', '找到报告中的统计截止日、公布日和计量单位，再对照原油与成品油库存两栏的周变化。'],
    'gold-coins': ['还原决议时间线', '把会前预期、公布的决定和会后发言按时间排好，再标注黄金与美元图表的对应时刻。'],
    'fx-globe': ['排列政策日历', '找出两国央行最近一次议息会议的日期，将会议前后的政策数据分别填入两栏，再对照同一时期的汇率。'],
    'idx-nasdaq': ['按行业归类', '从同一份指数成分表中选取十家公司，按行业分组。分别记录各组的公司数量和权重合计。'],
    'oil-tanks': ['追踪一批原油', '从产地到炼厂画一条路线，标出生产、仓储和运输环节。把一周内读到的行业新闻逐条放到对应位置。'],
    'gold-time': ['统一时区', '先选定一个交易日，把不同地区的交易日程换算为雅加达时间，再用色块标出重合时段。注意核对夏令时。'],
    'fx-learn': ['拆解货币代码', '把 EUR/USD、USD/JPY 和 EUR/JPY 分别写成两列，找出重复出现的货币，观察它们在各组中的位置。'],
    city: ['比较价格变动', '假设两只股票的价格分别为 20 和 100，同时上涨 1%。将各自的价格变动额与涨幅并排记录。'],
    tanker: ['制作对照表', '为 WTI 和布伦特原油分别留出一列，逐行填写产地、交割地点、合约月份和报价单位。'],
    'gold-futures': ['阅读合约说明', '在两份产品说明中分别查找到期日、结算方式与报价单位，标出未列明或不适用的项目。'],
    'fx-stoploss': ['重建成交过程', '在模拟订单记录中找出止损设置、触发时间与最终成交价。依次写下三个时点能看到的报价。'],
    'idx-cfd': ['区分交易对象', '分别查看股指差价合约与股票的产品说明，找出交易标的、费用、持有权益和结算规则。'],
    'oil-risk': ['切换图表周期', '锁定同一交易日，在日线图和小时图上分别标记最高价与最低价，观察日内变化如何汇总到日线。']
  };
  if (id !== 'gold-bars') {
    const { cat, title, summary, symbol, date } = current;
    document.title = title + ' | SmartHSB 洞察';
    document.querySelector('meta[name="description"]').content = summary;
    const headline = find('h1');
    headline.textContent = title;
    if (id === 'tanker') {
      const question = document.createElement('span');
      question.textContent = '有什么区别？';
      headline.replaceChildren('WTI 与布伦特原油', question);
    }
    find('#reading-summary').textContent = summary;
    find('#reading-cat').textContent = cat;
    find('#reading-cat').href = 'insight.html?cat=' + encodeURIComponent(cat);
    find('#reading-symbol').textContent = symbol;
    find('time').dateTime = find('time').textContent = date;
    find('#reading-cover').src = 'assets/img/insight/' + id + '.jpg';
    const sections = [
      exercises[id] || ['阅读主题', summary],
      ['记录观察结果', '用自己的话写下与「' + cat + '」相关的两条观察。分别注明资料来源和日期，标记哪些是原始记录，哪些是你的解释。'],
      ['复查你的判断', '回到开头的问题，试着用一句话回答。哪些判断还需要更多证据？换一个时间范围或另一组样本，再看看原来的解释是否仍然成立。']
    ];
    const links = root.querySelectorAll('.reading-index a');
    root.querySelectorAll('.reading-text h2').forEach((heading, i) => {
      links[i].textContent = heading.textContent = sections[i][0];
      heading.nextElementSibling.textContent = sections[i][1];
    });
  }

  function articleLink(article, label) {
    const a = document.createElement('a');
    a.href = 'insight-article.html?id=' + encodeURIComponent(article.id);
    if (label) {
      const small = document.createElement('small');
      small.textContent = label;
      a.append(small);
    }
    a.append(article.title);
    return a;
  }
  const pages = find('.reading-pages');
  pages.replaceChildren();
  if (index > 0) {
    const prev = articleLink(articles[index - 1], '← 上一篇');
    prev.dataset.prev = '';
    pages.append(prev);
  }
  if (index < articles.length - 1) pages.append(articleLink(articles[index + 1], '下一篇 →'));
  const more = find('.reading-more');
  more.replaceChildren(more.querySelector('h2'));
  articles.filter(item => item.cat === current.cat && item.id !== id)
    .slice(0, 3).forEach(item => more.append(articleLink(item)));

  const actions = find('.reading-actions');
  const status = actions.querySelector('[role=status]');
  const votes = actions.querySelectorAll('[data-vote]');
  const key = 'insight-feedback-' + id;
  function setVote(value) {
    votes.forEach(button => button.setAttribute('aria-pressed', button.dataset.vote === value));
  }
  try { setVote(localStorage.getItem(key)); } catch { /* Private browsing may block storage. */ }
  votes.forEach(button => button.addEventListener('click', () => {
    setVote(button.dataset.vote);
    try {
      localStorage.setItem(key, button.dataset.vote);
      status.textContent = '反馈已保存在此设备上。';
    } catch {
      status.textContent = '浏览器不允许保存，反馈仅在本页有效。';
    }
  }));
  const share = find('#reading-share');
  if (navigator.share) share.textContent = '分享文章';
  share.addEventListener('click', async () => {
    const url = location.href.split('#')[0];
    if (navigator.share) {
      try {
        await navigator.share({ title:current.title, url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = '文章链接已复制。';
    } catch {
      status.textContent = '请手动复制链接 ' + url;
    }
  });
  actions.hidden = false;
})();
