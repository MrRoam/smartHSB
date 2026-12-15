const AUTHOR_PROFILES = {
  "李明轩": {
    role: "资深大宗商品分析师",
    bio: "拥有 9 年黄金、原油及宏观利率衍生品研究经验，专注于贵金属结构拆解、央行储备动态与交易仓位风控框架构建，坚持客观情景推演而非单一预测。"
  },
  "周景行": {
    role: "外汇与利率策略研究员",
    bio: "长期跟踪主要央行货币政策沟通、欧美/亚太利差传导与全球外汇流动性结构，致力于帮助交易者理解跨时段波动特征与杠杆风险边界。"
  },
  "林知夏": {
    role: "全球股指与量化研究员",
    bio: "专注于全球主流股指估值结构、盈利预期周期与波动率 regime 识别，注重结合市场广度与严格止损纪律评估波段交易节奏。"
  }
};

const REVIEWER_PROFILE = {
  name: "陈致远",
  role: "SmartHSB 合规与研究复核",
  duty: "负责核对文章引用的宏观与行情数据口径、情景推演的客观中立性，以及风险提示与合规免责声明的完整性，确保内容符合金融信息披露规范。"
};

const ARTICLES = [
  {
    id: "gold-1",
    cat: "gold",
    symbol: "XAU/USD",
    isPick: true,
    date: "2026-12-09",
    pubDate: "2026-12-08",
    readTime: "6 分钟",
    title: "黄金高位震荡后的关键结构拆解：央行购金与美债实际利率博弈",
    coverHeadline: "黄金高位震荡后的关键结构拆解",
    excerpt: "拆解近期金价在关键阻力位附近的量能表现、机构持仓变化，以及突破或回踩区间下沿时的风控触发条件。",
    zoneText: "结构观察区间：2,645 – 2,715",
    figCaption: "图注：XAU/USD 近期结构区间与高低点节奏示意，辅助理解阻力消化与支撑防守。",
    author: "李明轩",
    reviewer: "陈致远",
    references: [
      "国际货币基金组织（IMF）与世界黄金协会（WGC）央行黄金储备与市场动态公开报告",
      "美国财政部（U.S. Department of the Treasury）基准名义收益率与 TIPS 实际收益率参考数据",
      "美国劳工统计局（BLS）非农就业与消费者物价指数（CPI）发布日程与宏观口径说明"
    ],
    takeaways: [
      "关注美债实际收益率与美元指数短线联动，避免在数据发布前后盲目重仓追高。",
      "核心观察区间上下沿的有效突破需伴随成交量与波动率配合，防止假突破扫损。",
      "建议提前设定单笔风险上限，明确无效点位后再决定入场时机。"
    ],
    sections: [
      {
        id: "sec-1",
        h2: "一、 当前黄金市场的核心驱动与结构特征",
        p: "近期现货黄金在经历阶段性拉升后进入高位震荡消化阶段。从宏观层面看，长期配置需求与央行储备多元化依然为金价提供中长期底气，但短线节奏仍高度受制于利率预期与美元指数的阶段性摆动。",
        h3s: [
          {
            id: "sec-1-1",
            h3: "1.1 央行购金与配置底气",
            p: "多国央行持续增持黄金储备降低了部分中长线回调深度，使金价在阶段性调整时更容易获得配置型买盘承接。"
          },
          {
            id: "sec-1-2",
            h3: "1.2 美债实际利率与短线节奏",
            p: "当美债实际收益率与美元指数出现明显反抽时，黄金短线往往承压震荡，交易者需区分长线逻辑与日内节奏。"
          }
        ]
      },
      {
        id: "sec-2",
        h2: "二、 关键价位与多空情景推演",
        p: "在震荡结构中，交易者更应关注“位置与确认”而非单一预测。下方支撑区若出现企稳信号且伴随缩量回调，可观察区间下沿防守力度；若跌破关键结构位且无法快速收回，则需警惕回撤幅度扩大。",
        h3s: [
          {
            id: "sec-2-1",
            h3: "2.1 区间上下沿突破与假突破识别",
            p: "有效突破通常需要价格收盘确认与动能配合，若冲高或下破后迅速收回区间内部，则更偏向流动性扫损。"
          }
        ],
        table: [
          ["情景类型", "观察条件", "风险管理侧重点"],
          ["区间震荡延续", "价格在上下轨之间反复波动，动能指标中性", "控制单次仓位，避免在区间中部频繁进出"],
          ["向上有效突破", "放量站稳阻力区上方且回踩不破", "防范冲高回落假突破，严格设置保护性止损"],
          ["向下破位调整", "跌破核心支撑带且反抽受阻", "优先评估回撤风险，顺应结构变化调整敞口"]
        ]
      },
      {
        id: "sec-3",
        h2: "三、 执行层面的纪律与常见误区",
        p: "黄金波动率在欧美重叠时段及重要经济数据公布前后往往明显放大。常见误区包括：在未确认突破前提前重仓押注、止损距离过窄导致正常噪音触发离场，或在浮亏后随意下移止损。"
      }
    ],
    pulseHeadline: "边看边查 XAU/USD 关键观察区间与波动提醒",
    pulseMetrics: ["参考区间：2,645–2,715", "核心变量：美债10Y与非农"]
  },
  {
    id: "gold-2",
    cat: "gold",
    symbol: "XAU/USD",
    isPick: false,
    date: "2026-12-07",
    pubDate: "2026-12-07",
    readTime: "5 分钟",
    title: "非农与通胀数据窗口：黄金短线滑点与仓位管理实务",
    coverHeadline: "非农与通胀窗口的滑点与控仓",
    excerpt: "梳理高影响经济数据发布前后的流动性变化特征，提供更稳健的仓位缩放与挂单思路。",
    zoneText: "数据波动窗口：非农与 CPI 前瞻",
    figCaption: "图注：数据窗口期短线波动与区间摆动示意图，强调分批与风控缓冲。",
    author: "李明轩",
    reviewer: "陈致远",
    references: [
      "美国劳工统计局（BLS）就业形势报告与 CPI 经济日历发布规范",
      "CFA 协会交易执行与市场微观结构流动性管理框架"
    ],
    takeaways: [
      "重要数据发布瞬间点差与成交执行可能出现明显跳动，市价追单需谨慎。",
      "可将原有计划仓位拆分为分批观察或等待数据消化完成后的二次结构。"
    ],
    sections: [
      {
        id: "sec-1",
        h2: "一、 数据发布期的市场微观结构变化",
        p: "在就业与通胀数据公布前后，市场报价刷新频率加快，短线买卖价差可能阶段性扩大。理解流动性变化有助于避免因仓位过重而陷入被动。",
        h3s: [
          {
            id: "sec-1-1",
            h3: "1.1 点差跳动与成交执行差异",
            p: "高影响数据发布前后流动性瞬时变化，提前评估点差与止损滑点有助于合理测算单笔风险。"
          }
        ]
      },
      {
        id: "sec-2",
        h2: "二、 稳健的仓位与止损设置建议",
        p: "面对高波动窗口，降低单笔名义仓位、预留合理的波动缓冲空间，往往比单纯追求精确点位更具可持续性。"
      }
    ],
    pulseHeadline: "数据窗口顺手看 XAU/USD 波动节奏与模拟盘",
    pulseMetrics: ["重点时段：美盘数据发布前瞻", "风控建议：降低单笔名义仓位"]
  },
  {
    id: "fx-1",
    cat: "forex",
    symbol: "EUR/USD",
    isPick: true,
    date: "2026-12-08",
    pubDate: "2026-12-08",
    readTime: "5 分钟",
    title: "EUR/USD 央行政策路径对比：欧美利差预期如何影响汇价节奏",
    coverHeadline: "EUR/USD 欧美利差与政策预期",
    excerpt: "对比欧洲央行与美联储政策沟通基调差异，解析主要货币对在利率预期调整中的传导路径。",
    zoneText: "重点观察：欧美利差与 H4 结构",
    figCaption: "图注：EUR/USD 政策预期传导与趋势节奏示意图。",
    author: "周景行",
    reviewer: "陈致远",
    references: [
      "欧洲央行（ECB）货币政策声明与欧元区通胀/增长展望资料",
      "美联储（Federal Reserve）FOMC 利率决议与经济预测摘要（SEP）"
    ],
    takeaways: [
      "外汇市场本质是相对强弱的定价，需同时对比双边央行表态与经济景气度。",
      "关注欧洲时段与北美时段交接处的趋势延续性，警惕区间边缘的流动性诱多/诱空。"
    ],
    sections: [
      {
        id: "sec-1",
        h2: "一、 政策预期差与汇价定价逻辑",
        p: "欧元兑美元的阶段性方向不仅取决于单一央行的利率路径，更取决于市场对欧美经济增速与货币政策节奏差的重新定价。",
        h3s: [
          {
            id: "sec-1-1",
            h3: "1.1 政策沟通与市场定价修正",
            p: "央行官员讲话与通胀数据往往会引发短线利率预期重估，进而反映在汇价摆动中。"
          }
        ]
      },
      {
        id: "sec-2",
        h2: "二、 交易时段衔接与结构确认",
        p: "建议结合日线与 4 小时级别结构确认主趋势，再在较低周期寻找风险回报比合理的进场区域。"
      }
    ],
    pulseHeadline: "同步关注 EUR/USD 欧美时段衔接与实时报价",
    pulseMetrics: ["核心驱动：欧美利率路径预期", "观察周期：H4 与日线结构"]
  },
  {
    id: "fx-2",
    cat: "forex",
    symbol: "USD/JPY",
    isPick: false,
    date: "2026-12-06",
    pubDate: "2026-12-06",
    readTime: "5 分钟",
    title: "USD/JPY 波动率观察：息差逻辑与政策敏感度解析",
    coverHeadline: "USD/JPY 息差与波动率观察",
    excerpt: "探讨日元交叉盘与美元兑日元在利率环境变化下的波动特征与风险控制要点。",
    zoneText: "重点观察：息差与风险情绪切换",
    figCaption: "图注：USD/JPY 趋势延续与回吐节奏示意图。",
    author: "周景行",
    reviewer: "陈致远",
    references: [
      "日本银行（Bank of Japan）货币政策声明与外汇市场观察资料",
      "国际清算银行（BIS）全球外汇与利率波动率研究简报"
    ],
    takeaways: [
      "息差环境变化常带来趋势延续，但政策表态与市场情绪突变时也可能出现快速回吐。",
      "合理控制杠杆倍数，避免单边行情反向波动对账户保证金造成压力。"
    ],
    sections: [
      {
        id: "sec-1",
        h2: "一、 息差与风险情绪的双重作用",
        p: "美元兑日元对利率预期和全球风险偏好均较为敏感，趋势行情顺畅时表现突出，但在情绪逆转阶段波动剧烈。"
      },
      {
        id: "sec-2",
        h2: "二、 杠杆使用与保证金安全边际",
        p: "无论采取趋势跟随还是区间交易，都应为账户预留充足的保证金缓冲，防止极端波动引发强平风险。"
      }
    ],
    pulseHeadline: "顺手查看 USD/JPY 波动特征与保证金缓冲",
    pulseMetrics: ["关注要素：息差与风险情绪", "风控要点：预留保证金空间"]
  },
  {
    id: "index-1",
    cat: "index",
    symbol: "SP500",
    isPick: true,
    date: "2026-12-08",
    pubDate: "2026-12-08",
    readTime: "6 分钟",
    title: "美股指数（SP500）估值与盈利预期：指数波段交易如何把握节奏",
    coverHeadline: "SP500 盈利预期与波段节奏",
    excerpt: "从指数成分股盈利预期、市场宽度与波动率指数（VIX）角度，拆解美股指数波段交易的关键要素。",
    zoneText: "重点观察：盈利预期与市场广度",
    figCaption: "图注：SP500 波段节奏与回调结构示意图。",
    author: "林知夏",
    reviewer: "陈致远",
    references: [
      "标普道琼斯指数（S&P Dow Jones Indices）指数编制与成分股权重方法论",
      "芝加哥期权交易所（Cboe）波动率指数（VIX）市场结构说明"
    ],
    takeaways: [
      "观察指数走势时需兼顾权重板块带动与整体市场广度，避免被单一板块噪音误导。",
      "指数在连续上涨或急跌后常伴随波动率收敛与再扩张，顺势分批比盲目抄底更稳健。"
    ],
    sections: [
      {
        id: "sec-1",
        h2: "一、 指数结构与盈利预期支撑",
        p: "股指的中期表现与企业盈利预期及流动性环境密切相关。当市场处于高位运行阶段，资金对业绩兑现与宏观数据的敏感度会显著提升。"
      },
      {
        id: "sec-2",
        h2: "二、 波段交易中的风控与回撤控制",
        p: "指数合约点值清晰、流动性充裕，但夜间跳空与盘中快速波动仍需通过严格止损与分批管理加以约束。"
      }
    ],
    pulseHeadline: "顺手跟踪 SP500 指数走势与波动率节奏",
    pulseMetrics: ["关注维度：盈利预期与广度", "交易节奏：顺势分批与止损"]
  },
  {
    id: "index-2",
    cat: "index",
    symbol: "TECH100",
    isPick: false,
    date: "2026-12-05",
    pubDate: "2026-12-05",
    readTime: "5 分钟",
    title: "科技股指数弹性解析：高贝塔资产的仓位与止损边界",
    coverHeadline: "高弹性科技指数的仓位与止损",
    excerpt: "分析科技成长板块对利率与财报季的敏感度，探讨如何在高弹性品种中保持交易纪律。",
    zoneText: "重点观察：高弹性振幅与仓位匹配",
    figCaption: "图注：高弹性科技指数日内波动与仓位控制示意图。",
    author: "林知夏",
    reviewer: "陈致远",
    references: [
      "纳斯达克（Nasdaq）科技与成长指数成分结构披露资料",
      "组合风险管理中基于波动率加权仓位（Volatility Targeting）的研究文献"
    ],
    takeaways: [
      "高弹性指数日内振幅相对更大，仓位应相应低于低波动品种。",
      "避免在情绪极度亢奋或恐慌时临时改变既定交易规则。"
    ],
    sections: [
      {
        id: "sec-1",
        h2: "一、 为什么科技指数波动弹性更高",
        p: "科技成长板块对远期现金流贴现率与行业景气预期更为敏感，因此在宏观预期变化时往往表现出更强的方向弹性。"
      },
      {
        id: "sec-2",
        h2: "二、 用仓位大小对冲波动差异",
        p: "通过按品种波动率动态调整手数，可以让不同交易品种承担相近的账户风险敞口。"
      }
    ],
    pulseHeadline: "对照高弹性指数日内振幅与仓位比例",
    pulseMetrics: ["品种特征：波动弹性相对较高", "风控要点：按波动率控仓"]
  },
  {
    id: "oil-1",
    cat: "oil",
    symbol: "USOIL",
    isPick: true,
    date: "2026-12-09",
    pubDate: "2026-12-09",
    readTime: "6 分钟",
    title: "原油（USOIL）供需预期与地缘溢价：大宗商品趋势与震荡识别",
    coverHeadline: "USOIL 供需预期与地缘溢价",
    excerpt: "梳理原油市场在库存周期、产油国政策与地缘扰动下的价格特征，提升大宗商品交易判断力。",
    zoneText: "重点观察：供需预期与地缘溢价",
    figCaption: "图注：USOIL 供需驱动与脉冲波动节奏示意图。",
    author: "李明轩",
    reviewer: "陈致远",
    references: [
      "美国能源信息署（EIA）短期能源展望（STEO）与商业原油库存报告",
      "国际能源署（IEA）全球石油市场供需平衡观察报告"
    ],
    takeaways: [
      "原油兼具商品供需属性与地缘新闻驱动特征，突发消息易引发短线脉冲行情。",
      "区分“新闻脉冲后的假突破”与“趋势延续结构”，是原油交易的核心功课之一。"
    ],
    sections: [
      {
        id: "sec-1",
        h2: "一、 原油价格的供需与消息双轮驱动",
        p: "原油市场既受全球工业需求、库存变化与供给调节影响，也常因突发地缘事件出现短时剧烈波动。交易者应避免把短期情绪脉冲误判为长期单边趋势。"
      },
      {
        id: "sec-2",
        h2: "二、 关键结构位与风控执行",
        p: "在原油交易中，明确止损位置、控制单次亏损占净值比例，有助于在剧烈震荡中保留持续参与市场的空间。"
      }
    ],
    pulseHeadline: "同步留意 USOIL 供需预期与突发消息脉冲",
    pulseMetrics: ["观察重点：库存与地缘消息", "风控要点：区分脉冲与趋势"]
  },
  {
    id: "oil-2",
    cat: "oil",
    symbol: "USOIL",
    isPick: false,
    date: "2026-12-04",
    pubDate: "2026-12-04",
    readTime: "4 分钟",
    title: "库存数据公布日交易指南：如何应对原油短线剧烈摆动",
    coverHeadline: "原油库存报告日的摆动应对",
    excerpt: "解析库存报告发布前后的常见盘面反应，帮助交易者减少情绪化追涨杀跌。",
    zoneText: "重点观察：库存报告前后摆动",
    figCaption: "图注：原油库存数据发布初期双向波动与结构确认示意。",
    author: "李明轩",
    reviewer: "陈致远",
    references: [
      "美国能源信息署（EIA）每周石油状况报告（WPSR）发布机制说明",
      "能源衍生品市场日内波动率与仓位控制实务参考"
    ],
    takeaways: [
      "数据公布初期常出现双向扫盘，等待第一波剧烈摆动后的结构明朗往往更稳健。",
      "严格执行预设止损，切忌在大幅反向波动时盲目扛单。"
    ],
    sections: [
      {
        id: "sec-1",
        h2: "一、 数据窗口的盘面特征",
        p: "库存数据公布前后，短线资金进出活跃，价格可能在几分钟内完成上下试探，随后才走出相对清晰的日内方向。"
      },
      {
        id: "sec-2",
        h2: "二、 纪律优先于预测",
        p: "没有人能百分之百猜中每一次数据结果，但每一位交易者都可以提前决定自己的最大可承受亏损。"
      }
    ],
    pulseHeadline: "库存数据窗口：先在模拟环境观察摆动节奏",
    pulseMetrics: ["关注节点：库存报告发布前后", "执行纪律：严格预设止损"]
  }
];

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
function scrollToHeading(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  const topOffset = 106;
  const y = el.getBoundingClientRect().top + window.pageYOffset - topOffset;
  window.scrollTo({ top: Math.max(0, y), behavior: document.body.classList.contains("motion-off") || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"  });
  highlightTocTarget(targetId);
}

function highlightTocTarget(activeId) {
  document.querySelectorAll(".toc-link").forEach((link) => {
    link.classList.toggle("active-toc", link.dataset.target === activeId);
  });
}

function renderDetail(articleId) {
  const art = ARTICLES.find((a) => a.id === articleId) || ARTICLES[0];
  const meta = CATEGORY_META[art.cat];
  const authorInfo = AUTHOR_PROFILES[art.author] || {
    role: "资深市场分析师",
    bio: "长期关注多资产市场结构与风险管理方法论。"
  };

  document.getElementById("crumb-cat").textContent = meta.label;
  document.getElementById("crumb-title").textContent = art.title;

  const catBadge = document.getElementById("detail-cat-badge");
  catBadge.textContent = `${meta.label} · ${art.symbol}`;
  catBadge.className = `tag-pill ${meta.tagClass}`;

  document.getElementById("detail-pick-badge").style.display = art.isPick ? "inline-flex" : "none";
  document.getElementById("detail-readtime").textContent = `预计阅读 ${art.readTime}`;
  document.getElementById("detail-h1").textContent = art.title;

  document.getElementById("detail-author-avatar").textContent = art.author.slice(0, 1);
  document.getElementById("detail-author-name").textContent = art.author;
  document.getElementById("detail-author-role").textContent = authorInfo.role;
  document.getElementById("detail-reviewer-name").textContent = art.reviewer;
  document.getElementById("detail-pub-date").textContent = art.pubDate;
  document.getElementById("detail-mod-date").textContent = art.date;

  document.getElementById("bio-author-avatar").textContent = art.author.slice(0, 1);
  document.getElementById("bio-author-name").textContent = art.author;
  document.getElementById("bio-author-role").textContent = authorInfo.role;
  document.getElementById("bio-author-desc").textContent = authorInfo.bio;

  document.getElementById("bio-reviewer-avatar").textContent = art.reviewer.slice(0, 1);
  document.getElementById("bio-reviewer-name").textContent = art.reviewer;
  document.getElementById("bio-reviewer-role").textContent = REVIEWER_PROFILE.role;
  document.getElementById("bio-reviewer-desc").textContent = REVIEWER_PROFILE.duty;

  const refs = art.references || [];
  document.getElementById("detail-references-list").innerHTML = refs
    .map(
      (r, i) => `
      <li class="ref-item">
        <span class="ref-idx">[${i + 1}]</span>
        <span>${r}</span>
      </li>
    `
    )
    .join("");

  document.getElementById("rev-pub-date").textContent = art.pubDate;
  document.getElementById("rev-mod-date").textContent = art.date;

  document.getElementById("detail-takeaways").innerHTML = art.takeaways.map((t) => `<li>${t}</li>`).join("");

  const tocEntries = [];
  art.sections.forEach((s) => {
    tocEntries.push({ id: s.id, label: s.h2, level: 2 });
    if (s.h3s && s.h3s.length > 0) {
      s.h3s.forEach((sub) => {
        tocEntries.push({ id: sub.id, label: sub.h3, level: 3 });
      });
    }
  });

  const tocItemsHtml = tocEntries
    .map(
      (entry) => `
      <li class="${entry.level === 3 ? "toc-item-h3" : "toc-item-h2"}">
        <a href="#${entry.id}" class="toc-link" data-target="${entry.id}" onclick="event.preventDefault(); scrollToHeading('${entry.id}');">${entry.label}</a>
      </li>
    `
    )
    .join("");

  document.getElementById("desktop-toc-list").innerHTML = tocItemsHtml;
  document.getElementById("mobile-toc-list").innerHTML = tocItemsHtml;

  state.mobileTocCollapsed = true;
  document.getElementById("mobile-toc-list").classList.add("collapsed");
  document.getElementById("mobile-toc-icon").textContent = "展开 ▼";

  document.getElementById("desktop-toc-list").classList.toggle("collapsed", state.desktopTocCollapsed);
  document.getElementById("desktop-toc-toggle-btn").textContent = state.desktopTocCollapsed ? "展开 ▼" : "收起 ▲";

  const metricsHtml = (art.pulseMetrics || [])
    .map((m) => `<span class="pulse-metric-item">${m}</span>`)
    .join("");

  const bodyEl = document.getElementById("detail-body");
  let htmlParts = [];
  art.sections.forEach((sec, idx) => {
    htmlParts.push(`<h2 id="${sec.id}">${sec.h2}</h2><p>${sec.p}</p>`);
    if (sec.h3s && sec.h3s.length > 0) {
      sec.h3s.forEach((sub) => {
        htmlParts.push(`<h3 id="${sub.id}">${sub.h3}</h3><p>${sub.p}</p>`);
      });
    }
    if (sec.table) {
      const rows = sec.table
        .map(
          (r, rIdx) =>
            `<tr>${r.map((cell) => (rIdx === 0 ? `<th>${cell}</th>` : `<td>${cell}</td>`)).join("")}</tr>`
        )
        .join("");
      htmlParts.push(`<table class="data-table">${rows}</table>`);
    }
    if (idx === 0) {
      // 文章内页下载转化卡（data-placeholder: 按钮链接为占位，上线前替换为真实下载页/商店链接）
      htmlParts.push(`
        <aside class="dl-card" aria-label="下载 SmartHSB App">
          <svg class="dl-card-deco" viewBox="0 0 260 200" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="dlGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde68a" stop-opacity="0.75"/><stop offset="1" stop-color="#f59e0b" stop-opacity="0.35"/></linearGradient>
              <linearGradient id="dlGold2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fcd34d" stop-opacity="0.55"/><stop offset="1" stop-color="#d97706" stop-opacity="0.22"/></linearGradient>
            </defs>
            <circle cx="196" cy="64" r="30" fill="url(#dlGold)"/>
            <circle cx="196" cy="64" r="21" fill="none" stroke="#f59e0b" stroke-opacity="0.35" stroke-width="2"/>
            <polygon points="150,150 236,150 226,126 160,126" fill="url(#dlGold2)"/>
            <polygon points="132,178 222,178 212,154 142,154" fill="url(#dlGold2)"/>
            <polygon points="172,178 258,178 250,154 182,154" fill="url(#dlGold)"/>
          </svg>
          <div class="dl-card-main">
            <div class="dl-card-left">
              <img class="dl-card-icon" src="assets/img/logo-s-app.png?v=20261207" alt="SmartHSB App 图标" width="64" height="64" />
              <div class="dl-card-text">
                <span class="dl-card-label">新客福利</span>
                <h4 class="dl-card-title">新客专享，最高可获 <span class="dl-card-amount">$500</span> 赠金</h4>
                <div class="dl-card-sub">一站式交易黄金、指数、外汇、原油等 25 个品种</div>
                <div class="dl-card-tags">
                  <span class="dl-card-tag">BAPPEBTI 监管</span>
                  <span class="dl-card-tag">最低入金 $25</span>
                  <span class="dl-card-tag">免费 $10,000 模拟账户</span>
                </div>
              </div>
            </div>
            <!-- data-placeholder: 下载链接占位，待替换 -->
            <a class="dl-card-btn" href="download-app.html">立即下载 <span aria-hidden="true">→</span></a>
          </div>
          <div class="dl-card-foot">赠金活动条款适用。交易有风险，请谨慎投资。</div>
        </aside>
      `);
    }
  });

  bodyEl.innerHTML = htmlParts.join("");

  document.getElementById("closing-cta-title").textContent = `继续在 SmartHSB 跟踪 ${art.symbol} 与多品种动态`;
  document.getElementById("side-symbol-title").textContent = `${art.symbol} 交易与行情`;
  document.getElementById("side-symbol-desc").textContent = `在 SmartHSB 查看 ${art.symbol} 实时报价、设定价格提醒，并在模拟环境中验证区间突破与止损逻辑。`;

  try { state.feedback[art.id] = localStorage.getItem("insight-feedback-" + art.id); } catch {}
  const savedFb = state.feedback[art.id];
  document.getElementById("fb-yes").classList.toggle("selected", savedFb === "yes");
  document.getElementById("fb-no").classList.toggle("selected", savedFb === "no");
  document.getElementById("feedback-status").textContent = savedFb
    ? "已在本机记录反馈。"
    : "欢迎留下您的反馈";

  document.getElementById("detail-latest-news").innerHTML = [
    { tag: "软件 · MT5", title: "MT5 交易软件怎么用？下载、登录到下单完整教程", date: "2026-12-09", href: "#" },
    { tag: "黄金 · 平台", title: "黄金交易平台哪个好？从监管、点差、出入金对比选择", date: "2026-12-08", href: "#" },
    { tag: "黄金 · 入门", title: "黄金怎么交易？新手从开户到下单的完整步骤", date: "2026-12-08", href: "#" },
    { tag: "原油 · 指南", title: "原油交易指南：影响油价的 5 大因素", date: "2026-12-07", href: "#" },
    { tag: "平台 · 选择", title: "正规外汇平台怎么选？看懂 BAPPEBTI 监管等 5 个关键指标", date: "2026-12-06", href: "#" },
    { tag: "外汇 · 技巧", title: "外汇交易时间表：一天中哪个时段波动最大", date: "2026-12-05", href: "#" }
  ]
    .map(
      (n) => `
      <li class="news-item" >
        <a href="${n.href}"><strong>[${n.tag}]</strong> ${n.title}</a>
        <span style="font-size:11.5px; color:var(--text-muted); flex-shrink:0;">${n.date}</span>
      </li>
    `
    )
    .join("");

  if (tocEntries.length > 0) {
    highlightTocTarget(tocEntries[0].id);
  }
}

function toggleDesktopToc() {
  state.desktopTocCollapsed = !state.desktopTocCollapsed;
  document.getElementById("desktop-toc-list").classList.toggle("collapsed", state.desktopTocCollapsed);
  document.getElementById("desktop-toc-toggle-btn").textContent = state.desktopTocCollapsed ? "展开 ▼" : "收起 ▲";
}

function toggleMobileToc() {
  state.mobileTocCollapsed = !state.mobileTocCollapsed;
  document.querySelector(".mobile-toc-box .toc-head").setAttribute("aria-expanded", !state.mobileTocCollapsed);
  document.getElementById("mobile-toc-list").classList.toggle("collapsed", state.mobileTocCollapsed);
  document.getElementById("mobile-toc-icon").textContent = state.mobileTocCollapsed ? "展开 ▼" : "收起 ▲";
}

window.addEventListener("scroll", () => {
  if (state.view !== "detail") return;
  const headings = Array.from(document.querySelectorAll(".article-body h2, .article-body h3"));
  if (headings.length === 0) return;

  let activeHeading = headings[0];
  for (const h of headings) {
    const rect = h.getBoundingClientRect();
    if (rect.top <= 110) {
      activeHeading = h;
    } else {
      break;
    }
  }
  highlightTocTarget(activeHeading.id);
}, { passive: true });

function voteFeedback(type) {
  state.feedback[state.currentArticleId] = type;
  document.getElementById("fb-yes").classList.toggle("selected", type === "yes");
  document.getElementById("fb-no").classList.toggle("selected", type === "no");
  try {
    localStorage.setItem("insight-feedback-" + state.currentArticleId, type);
    document.getElementById("feedback-status").textContent = "已在本机记录反馈。";
  } catch { document.getElementById("feedback-status").textContent = "反馈仅在本页有效。"; }
  showToast("已保存您的阅读反馈");
}

async function copyShareLink() {
  try {
    await navigator.clipboard.writeText(location.href);
    showToast("文章链接已复制");
  } catch {
    window.prompt("复制文章链接", location.href);
  }
}
function openModal(mode) {
  const titleEl = document.getElementById("modal-title");
  const bodyEl = document.getElementById("modal-body");
  if (mode === "author") {
    const art = ARTICLES.find((a) => a.id === state.currentArticleId) || ARTICLES[0];
    const info = AUTHOR_PROFILES[art.author] || { role: "资深市场分析师", bio: "" };
    titleEl.textContent = `作者资质档案：${art.author}`;
    bodyEl.innerHTML = `<p><strong>职务：</strong>${info.role}</p><p style="margin-top:8px;">${info.bio}</p>`;
  } else if (mode === "reviewer") {
    const art = ARTICLES.find((a) => a.id === state.currentArticleId) || ARTICLES[0];
    titleEl.textContent = `审核人：${art.reviewer}`;
    bodyEl.innerHTML = `<p><strong>岗位：</strong>${REVIEWER_PROFILE.role}</p><p style="margin-top:8px;">${REVIEWER_PROFILE.duty}</p>`;
  }
  returnFocus = document.activeElement;
  document.getElementById("info-modal").classList.add("open");
  document.querySelector(".modal-close").focus();
}

function closeModal() {
  document.getElementById("info-modal").classList.remove("open");
  returnFocus?.focus();
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

let returnFocus;
document.addEventListener("keydown", event => {
  const modal = document.getElementById("info-modal");
  if (!modal.classList.contains("open")) return;
  if (event.key === "Escape") closeModal();
  if (event.key === "Tab") {
    event.preventDefault();
    const buttons = modal.querySelectorAll("button");
    buttons[document.activeElement === buttons[0] ? 1 : 0].focus();
  }
});

// Use the supplied full article for each quote. Cards with only a synopsis
// retain the same reading layout and explicitly identify sample sections.
const cards = [...HOME_ARTICLES, ...CAT_EXTRA_ARTICLES];
const requested = new URLSearchParams(location.search).get("id");
const card = cards.find(a => a.id === requested) || HOME_ARTICLES.find(a => a.cover === requested);
const sample = ARTICLES.find(a => a.id === requested) || ARTICLES[0];
if (card) {
  const base = ARTICLES.find(a => a.cat === card.cat);
  ARTICLES.push({
    ...base, ...card, symbol: card.symbol || base.symbol, pubDate: card.date,
    author: "李明轩", takeaways: [card.excerpt, "下文为排版示例，行情与人物信息仅作展示。"],
    references: ["示例资料，正式发布前补充原文链接及查阅日期。"],
    sections: [
      {id:"topic", h2:"阅读主题", p:card.excerpt},
      {id:"example", h2:"观察示例", p:"打开模拟账户，找到 " + (card.symbol || base.symbol) + " 的行情页面，记录当前图表的时间周期和报价时间。", h3s:[{id:"period", h3:"对照不同周期", p:"选择同一个日期，对照小时图与日线图，标出两张图中相同的时间段。"}]},
      {id:"review", h2:"回顾与核对", p:"回到文章开头的问题，区分图表上可以直接观察到的信息与需要更多资料验证的解释。"}
    ]
  });
}
const current = card || sample;
state.view = "detail";
state.currentArticleId = current.id;
renderDetail(current.id);
document.title = current.title + " | SmartHSB 市场洞察";
document.querySelector('meta[name="description"]').content = current.excerpt;
document.getElementById("crumb-cat").href = "insight.html#" + current.cat;
const cover = document.querySelector(".article-cover-img");
const image = card || cards.find(a => a.cat === current.cat);
if (card || current.cat !== "gold") {
  cover.src = COVER_IMGS[image.cover];
  cover.alt = image.coverAlt;
  document.querySelector(".article-cover-caption").textContent = "图：" + current.title + "（示意图）";
}
const index = cards.indexOf(card);
document.querySelectorAll(".post-nav-card").forEach((a,i) => {
  const item = cards[(Math.max(index,0) + (i ? 1 : -1) + cards.length) % cards.length];
  a.href = "insight-article.html?id=" + item.id;
  a.querySelector("h4").textContent = item.title;
  const badge = a.querySelector(".tag-pill");
  badge.className = "tag-pill " + CATEGORY_META[item.cat].tagClass;
  badge.textContent = CATEGORY_META[item.cat].label;
});
document.querySelectorAll("#detail-latest-news a").forEach(a => {
  const match = cards.find(item => a.textContent.includes(item.title));
  a.href = match ? "insight-article.html?id=" + match.id : "news.html";
});
