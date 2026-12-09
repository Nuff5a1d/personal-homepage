export type Lang = 'zh' | 'en';

export interface LocalizedText {
  zh: string;
  en: string;
}

export type ProjectCategory = 'all' | 'extension' | 'miniprogram';
export type ProjectStatus = 'live' | 'soon' | 'building';

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  status: ProjectStatus;
  version: string;
  featured?: boolean;
  visualType: 'qianchuan' | 'daqian' | 'xiaoman';
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  story: LocalizedText;
  highlights: LocalizedText[];
  tags: string[];
  previewImageUrl?: string;
  qrUrl?: string;
  logoUrl?: string;
  linkLabel?: LocalizedText;
  linkUrl?: string;
  downloadLabel?: LocalizedText;
  downloadUrl?: string;
  downloadFileName?: string;
  videoUrl?: string;
  videoPoster?: string;
  videoTitle?: LocalizedText;
  videoDuration?: string;
  installSteps?: LocalizedText[];
  installTitle?: LocalizedText;
  secondaryLabel?: LocalizedText;
  secondaryUrl?: string;
}

export interface NoteItem {
  id: string;
  date: string;
  readTime: LocalizedText;
  tag: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  shareCopy: LocalizedText;
  paragraphs: LocalizedText[];
  takeaways: LocalizedText[];
}

export interface GuestMessage {
  id: string;
  name: string;
  contact?: string;
  topic: string;
  content: string;
  createdAt: string;
}

export type RoadmapStatus = 'in_progress' | 'planned' | 'shipped';

export interface RoadmapItem {
  id: string;
  status: RoadmapStatus;
  priority: 'P0' | 'P1' | 'P2';
  source: LocalizedText;
  fromCommunity?: boolean;
  target: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  date: string;
}

/**
 * =====================================================================
 *  ★ 个人主页集中配置文件（Kamisama · kamisama.si）
 * =====================================================================
 */
export const PROFILE = {
  name: {
    zh: 'Kamisama',
    en: 'Kamisama',
  },
  handle: '@OliverRockwell',
  avatarUrl: './avatar-kamisama.webp',
  heroVisualUrl: './hero-daqian.webp',
  avatarMonogram: 'K',
  role: {
    zh: '故障浪漫主页',
    en: "K's Darkroom Hub",
  },
  location: {
    zh: '陕西 · 信号在线',
    en: 'Shaanxi · Online',
  },
  philosophy: {
    zh: '理性造工具，感性做浪漫。',
    en: 'Sharp tools, raw romance.',
  },

  /** 「AI 的温柔」核心宣言 */
  aiManifesto: {
    fullText: {
      zh: 'AI 最大的温柔，是把曾经高不可攀的技能门槛抹平，让普通人也能平等地把脑洞落地——繁琐的活交给它，留给我们的是现成的成就感，和可以肆意发散、甚至拿来“浪费”的自由时间。',
      en: 'The greatest gentleness of AI is leveling skills that once felt out of reach, giving ordinary people an equal shot at shipping wild ideas — handing off the tedious grind, leaving us with tangible fulfillment, and free time to wander, dream, and even “waste”.',
    },
  },

  skills: [
    { label: { zh: '全链路千川插件', en: 'Qianchuan Extension' } },
    { label: { zh: '大千羊毛小程序', en: 'Daqian Yangmao' } },
    { label: { zh: '小满档期小程序', en: 'Xiaoman Schedule' } },
  ],

  /** 联系方式与社媒账号（CSDN 仅放联系面板，不占作品卡） */
  contact: {
    wechatId: 'OliverRockwell',
    wechatQrUrl: './wechat-qr.webp',
    officialAccountName: 'Kamisama也是人',
    officialAccountQrUrl: './official-qr.webp',
    daqianQrUrl: './daqian-yangmao-qr.webp',
    douyinName: 'kamisama',
    douyinId: '22573568',
    douyinUrl: 'https://www.douyin.com/user/MS4wLjABAAAA54yVIZJcTp0TQChSyDIFac3SflhtRz4unP5jFfitYKM?from_tab_name=main',
    email: 'shuorockwell@gmail.com',
    githubUrl: 'https://github.com/Nuff5a1d',
    blogName: {
      zh: 'CSDN 博客（很久没更新了）',
      en: 'CSDN Blog (Archive)',
    },
    blogUrl: 'https://blog.csdn.net/qq_44106261?type=blog',
    web3formsAccessKey: '',
    messageWebhookUrl: '',
  },

  /** 精选三大王牌作品 */
  projects: [
    {
      id: 'qianchuan-roi-monitor',
      category: 'extension',
      status: 'live',
      version: 'v1.4.0',
      featured: true,
      visualType: 'qianchuan',
      previewImageUrl: './qianchuan-ui.webp',
      title: {
        zh: 'Kamisama · 全链路千川监控',
        en: 'Kamisama · Qianchuan Monitor',
      },
      subtitle: {
        zh: 'Chrome 插件 · 全域/品牌投流秒级盯盘 + 抖店/百应直播中控助播',
        en: 'Chrome Extension · Full-Funnel Ad Guard + Douyin/Buyin Live Control Copilot',
      },
      summary: {
        zh: '面向电商投手与直播运营的一体化本地浏览器扩展。一端秒级盯着千川商品全域、直播全域、品牌竞价与品牌合约的 ROI、预算与余额，另一端直接打通抖店 / 百应直播中控台的双引擎弹讲解、自动场控发言与公屏 AI 回评。',
        en: 'All-in-one local Chrome MV3 extension for e-commerce media buyers and live-stream ops. Guards Goods, Live & Brand Ads ROI/balance in real time while powering Douyin/Buyin Live Control with dual-engine auto-popup, auto-comments, and keyword/AI chat replies.',
      },
      story: {
        zh: '最初只是不想再为盯盘耗尽精力，用 AI 拆解千川双表 DOM 与虚拟滚动结构，从 v1.0 一路打磨到 v1.4.0。现在纯本地免云端即可同时搞定千川投流告警与直播中控台助播，并复用同一套 AI Key 实现跨页战报联动。',
        en: 'Built to eliminate 24/7 dashboard fatigue — iterated from v1.0 to v1.4.0 to handle real Qianchuan edge cases and unify ad alerts with 100% local live-room automation.',
      },
      highlights: [
        {
          zh: '商品全域、直播全域、品牌竞价与品牌合约全场景覆盖，自带防掉线心跳护航',
          en: 'Covers Goods, Live, Brand Bid & Brand Contract with stale-session heartbeat alerts',
        },
        {
          zh: 'v1.4.0 直播中控台：拟人 DOM / API 极速双引擎弹讲解、行内循环弹与 Alt 快捷键秒弹',
          en: 'v1.4.0 Live Control: switchable DOM / API auto-popup, inline loops & Alt shortcuts',
        },
        {
          zh: '自动场控变量发言 + 违禁词自检 + 公屏关键词优先与 AI 兜底口语回评',
          en: 'Variant auto-commenting, banned-word filter, and keyword + AI chat auto-reply',
        },
        {
          zh: '企微 / 飞书 / 钉钉 / PushPlus / Bark 五渠道秒推 + 30 分钟极简短行复盘，开源免费',
          en: '5-channel mobile push + 30-min crisp AI summaries, 100% local & open-source',
        },
      ],
      tags: ['Chrome MV3', '全域投流守护', '双引擎弹讲解', 'AI 回评复盘'],
      downloadLabel: { zh: '下载 v1.4.0 安装包', en: 'Download v1.4.0 ZIP' },
      downloadUrl: './downloads/Kamisama-Qianchuan-v1.4.0.zip',
      downloadFileName: 'Kamisama-Qianchuan-v1.4.0.zip',
      videoUrl: './20261201_v134_tutorial/Kamisama_Tutorial_v134_web.mp4',
      videoPoster: './20261201_v134_tutorial/poster.webp',
      videoTitle: {
        zh: '1 分钟安装配置保姆教程（1080p）',
        en: '1-Min Install & Setup Walkthrough (1080p)',
      },
      videoDuration: '01:45',
      installTitle: {
        zh: 'Chrome / Edge 三步本地加载',
        en: '3-Step Local Browser Install',
      },
      installSteps: [
        {
          zh: '下载 Kamisama-Qianchuan-v1.4.0.zip 并解压出文件夹（升级覆盖原目录重载即可保留配置）。',
          en: 'Download and unzip Kamisama-Qianchuan-v1.4.0.zip (overwrite old folder to keep settings).',
        },
        {
          zh: '浏览器打开 chrome://extensions 并打开右上角「开发者模式」。',
          en: 'Open chrome://extensions and enable Developer Mode in the top-right corner.',
        },
        {
          zh: '点击「加载已解压的扩展程序」选中解压目录，刷新千川或中控台页面即可使用。',
          en: 'Click Load Unpacked, select the folder, and refresh Qianchuan or Live Control.',
        },
      ],
      secondaryLabel: { zh: 'GitHub 源码', en: 'GitHub Repo' },
      secondaryUrl: 'https://github.com/Nuff5a1d/Kamisama-Qianchuan',
    },
    {
      id: 'daqian-yangmao',
      category: 'miniprogram',
      status: 'live',
      version: 'v2.1.1',
      visualType: 'daqian',
      qrUrl: './daqian-yangmao-qr.webp',
      title: {
        zh: '大千羊毛',
        en: 'Daqian Yangmao',
      },
      subtitle: {
        zh: '微信小程序 · 免登录零广告，点餐前 3 秒领官方神券',
        en: 'WeChat Mini Program · Zero-Login, Ad-Free Official Coupon Hub',
      },
      summary: {
        zh: '现已正式上线微信。一口气聚合 23 个美团、淘宝闪购/饿了么、京东外卖、瑞幸、星巴克、喜茶、肯德基与滴滴出行官方入口；全新上线「附近有券」LBS 周边找大额券，支持暗夜黑曜 / 博朗浅灰 / 森林多巴胺三套自适应皮肤，还藏着 8-bit 像素小羊彩蛋与 80 道菜「今天吃啥」三种选饭模式。',
        en: 'Now live on WeChat! Aggregates 23 official portals (Meituan, Ele.me, JD Delivery, Luckin, Starbucks, Heytea, KFC, Didi) with zero login or ads. Features new LBS Nearby Coupons, 3 OS-synced themes, an 8-bit pixel sheep Easter egg, and an 80-dish meal picker.',
      },
      story: {
        zh: '日常点外卖和买咖啡总要翻好几个入口领券，市面上领券小程序又普遍满屏弹窗广告。干脆自己做一个干干净净的工具：打开 3 秒领完券直接跳官方下单，顺手加点让人会心一笑的小彩蛋。',
        en: 'Built as a clean, zero-ad alternative to cluttered coupon apps — grab official deals in 3 seconds, with playful 8-bit craft tucked inside.',
      },
      highlights: [
        {
          zh: '23 个官方大厂领券入口一站直达，免注册、免登录、零开屏广告',
          en: '23 official delivery, coffee & ride portals — zero registration, zero interstitial ads',
        },
        {
          zh: '全新「附近有券」LBS 实时定位发现周边高额餐饮与到店优惠',
          en: 'New LBS Nearby Coupons discovering high-value local dining deals around you',
        },
        {
          zh: '随系统自动切换暗夜黑曜 / 博朗浅灰 / 森林多巴胺三套高级皮肤',
          en: 'Auto-synced Obsidian, Braun Grey & Forest themes matching OS appearance',
        },
        {
          zh: '内置 8-bit 像素小羊顶砖块彩蛋与 80 道菜「今天吃啥」选饭转盘',
          en: 'Includes an 8-bit pixel sheep coin-block Easter egg & 3-mode 80-dish meal picker',
        },
      ],
      tags: ['微信小程序', '已正式上线', '附近有券 LBS', '免登录无广告'],
    },
    {
      id: 'xiaoman-dangqi',
      category: 'miniprogram',
      status: 'soon',
      version: 'v2.1.6',
      visualType: 'xiaoman',
      logoUrl: './xiaoman-logo.webp',
      previewImageUrl: './xiaoman-ui.webp',
      title: {
        zh: '小满档期',
        en: 'Xiaoman Schedule',
      },
      subtitle: {
        zh: '微信小程序 · 给模特、主播与自由接单人的晨雾画报档期日历',
        en: 'WeChat Mini Program · Editorial Booking Calendar & Reconciliation for Freelancers',
      },
      summary: {
        zh: '彻底告别粗糙的蓝领招工感，以温润「晨雾画报」美学重新设计排期、记工时与对账体验。支持 5 种灵活计费与一句话自然语言记单、品牌方/达人 1 对 N 严格隐私隔离云同步、6 位跨微信迁移码，以及「小满藏馆」玻璃盲盒手办柜与多款高颜值出图模板，100% 永久免费。',
        en: 'Designed for models, live-streamers & independent talent with a refined Morning Mist editorial look. Minute-level booking, 5 billing formulas, 1-sentence voice/NLP quick log, strict 1-to-N privacy-isolated cloud sync, 6-digit migration code, and 4 shareable poster themes — 100% free forever.',
      },
      story: {
        zh: '很多模特、主播和自由接单人还在用微信备忘录和 Excel 对账，一到月底算错工时、对不清尾款。小满档期想把「排满的月历」变成既实用安心、又赏心悦目能直接发朋友圈接新单的随身工具。',
        en: 'Created to replace messy spreadsheets for independent talent — turning booked calendars into both effortless accounting and share-worthy visual cards.',
      },
      highlights: [
        {
          zh: '分钟级排期 + 时薪/按场/按件/一口价/底薪+GMV 五种计费，一句话语音/文字秒记一单',
          en: 'Minute-level calendar + 5 billing models + 1-sentence voice/NLP quick entry',
        },
        {
          zh: '品牌方与达人双视角 1 对 N 严格隐私隔离云同步，6 位迁移码跨微信无缝换机',
          en: 'Strict 1-to-N privacy-isolated cloud sync for Brand & Talent roles + 6-digit migration code',
        },
        {
          zh: '4 套高颜值出图：情绪战绩、热敏小票、可约档期表与「小满藏馆」手办柜（支持传自家宠物）',
          en: '4 poster modes: Mood Report, Thermal Receipt, Availability Sheet & Toy Cabinet (with custom pet upload)',
        },
        {
          zh: '100% 永久免费无隐藏收费墙，审核收尾中，即将正式登陆微信',
          en: '100% permanently free — finalizing WeChat launch review now',
        },
      ],
      tags: ['微信小程序', '即将上线', '晨雾画报美学', '100% 永久免费'],
    },
  ] as ProjectItem[],

  /** 公开迭代路线图 */
  roadmap: [
    {
      id: 'rm-multi-shop',
      status: 'in_progress',
      priority: 'P0',
      source: { zh: '社区共建 · 用户反馈', en: 'Community Feedback' },
      fromCommunity: true,
      target: { zh: '全链路千川', en: 'Qianchuan Extension' },
      title: {
        zh: '多店铺聚合推送 & 单页总控台',
        en: 'Multi-Shop Unified Push & Master Console',
      },
      description: {
        zh: '自动识别或自定义店铺别名，多店共用同一推送群且自动带店名区分；同浏览器多标签页可在一页总控台并排看全店数据与红灯告警。',
        en: 'Shop-tagged alerts to a single group webhook plus a unified multi-tab console showing all shops side by side.',
      },
      date: '2026.12',
    },
    {
      id: 'rm-xiaoman-launch',
      status: 'in_progress',
      priority: 'P0',
      source: { zh: '即将上线 · v2.1.6', en: 'Launching Soon · v2.1.6' },
      target: { zh: '小满档期', en: 'Xiaoman Schedule' },
      title: {
        zh: '小满档期正式上架微信 + 1 对 N 云同步与「小满藏馆」',
        en: 'Xiaoman Schedule WeChat Launch + 1-to-N Cloud Sync & Toy Cabinet',
      },
      description: {
        zh: '完成分钟级档期排班、一句话快捷记单、品牌方/达人严格隐私隔离云同步、6 位迁移码与手办柜盲盒出图，正在完成上线最后冲刺。',
        en: 'Finalizing WeChat release with quick NLP logging, privacy-isolated cloud sync, 6-digit migration codes, and shareable poster cards.',
      },
      date: '2026.12',
    },
    {
      id: 'rm-live-screen-ai',
      status: 'planned',
      priority: 'P1',
      source: { zh: '社区共建 · 用户反馈', en: 'Community Feedback' },
      fromCommunity: true,
      target: { zh: '全链路千川', en: 'Qianchuan Extension' },
      title: {
        zh: '直播大屏实时分析 & 双页联动 AI 诊断',
        en: 'Live Dashboard Analysis & Dual-Tab AI Copilot',
      },
      description: {
        zh: '免命令行折腾，插件直读千川/罗盘直播大屏（在线人数、流速、GPM、停留），联动投放页定时由 AI 给出调预算与话术建议。',
        en: 'Zero-setup live dashboard reader paired with ad plans for actionable media-buyer & host tips.',
      },
      date: '2026.12',
    },
    {
      id: 'rm-daqian-v211',
      status: 'shipped',
      priority: 'P0',
      source: { zh: '已正式上线 · v2.1.1', en: 'Live · v2.1.1' },
      target: { zh: '大千羊毛', en: 'Daqian Yangmao' },
      title: {
        zh: '大千羊毛正式登陆微信：23 个官方入口 +「附近有券」LBS',
        en: 'Daqian Yangmao Live on WeChat: 23 Portals + LBS Nearby Deals',
      },
      description: {
        zh: '正式通过微信发布，接入美团/闪购饿了么/京东/咖啡奶茶/打车 23 个官方领券入口，上线周边 LBS 找券、三套自动皮肤与像素小羊选饭彩蛋。',
        en: 'Officially live with 23 coupon portals, LBS nearby deals, 3 OS-synced themes, and the 8-bit sheep meal picker.',
      },
      date: '2026.12',
    },
    {
      id: 'rm-live-popup',
      status: 'shipped',
      priority: 'P0',
      source: { zh: '已发布 · v1.4.0', en: 'Shipped · v1.4.0' },
      fromCommunity: true,
      target: { zh: '全链路千川', en: 'Qianchuan Extension' },
      title: {
        zh: '抖店/百应中控双引擎弹讲解 + 场控发言 + 公屏 AI 自动回评',
        en: 'Douyin/Buyin Live Control Dual-Engine Popup + AI Chat Auto-Reply',
      },
      description: {
        zh: '支持拟人 DOM / API 极速双引擎弹讲解、行内循环弹、Alt 快捷键秒弹、变量话术自动场控发言、违禁词拦截与公屏关键词/AI 兜底回复。',
        en: 'Switchable DOM/API popup engines, inline loops, shortcuts, auto-comments, banned-word guard, and keyword/AI chat replies.',
      },
      date: '2026.12',
    },
    {
      id: 'rm-v135-shipped',
      status: 'shipped',
      priority: 'P0',
      source: { zh: '已发布 · v1.3.5', en: 'Shipped · v1.3.5' },
      fromCommunity: true,
      target: { zh: '全链路千川', en: 'Qianchuan Extension' },
      title: {
        zh: '品牌投放全场景监控（品牌竞价 + 品牌合约）+ 窄屏防溢出',
        en: 'Full Brand Ads Guard (Bid & Contract) + Viewport Clamp Fix',
      },
      description: {
        zh: '完整支持品牌竞价与品牌合约监控，提供展示/点击/CTR/CPM 指标条、阈值预警、品牌余额识别与窄屏防溢出优化。',
        en: 'Added Brand Bid & Contract monitoring with Impressions/CTR/CPM alerts, cash balance parsing, and narrow-screen clamping.',
      },
      date: '2026.12',
    },
  ] as RoadmapItem[],

  /** 实战手记 */
  notes: [
    {
      id: 'note-roi-plugin',
      date: '2026.12',
      readTime: { zh: '3 分钟阅读', en: '3 min read' },
      tag: { zh: '项目复盘', en: 'Build Log' },
      title: {
        zh: '用 AI 从 0 到 1 写千川全链路监控插件，我踩过的 4 个真实坑',
        en: 'Building a Real-Time Qianchuan Extension with AI: 4 Real Pitfalls',
      },
      excerpt: {
        zh: '聊聊虚拟滚动表格、拆分双表、目标 ROI 干扰列和 SPA 切页重绑的实战解法。',
        en: 'Lessons from tackling virtual tables, split headers, fragmented DOM nodes, and SPA route switching.',
      },
      shareCopy: {
        zh: '把「Kamisama 全链路千川监控插件」升级到 v1.4.0（新增抖店/百应直播中控双引擎弹讲解 + AI 回评），主页 kamisama.si 可直接下载体验。',
        en: 'Shipped v1.4.0 of Kamisama Qianchuan Monitor with Douyin/Buyin Live Control popup & AI chat reply — download free at kamisama.si.',
      },
      paragraphs: [
        {
          zh: '最初做这个插件的原因非常朴素：投流时不可能 24 小时死盯屏幕，但 ROI 一旦跌破成本线、或者后台悄无声息掉登录态，哪怕晚发现半小时都是真金白银的损失。',
          en: 'The motivation was simple: nobody can stare at ad dashboards 24/7, yet a sudden ROI drop or silent session timeout costs real money within minutes.',
        },
        {
          zh: '真正动手用 AI 写代码时才发现，Demo 跑通只需要一小时，但要做到真实投流环境里稳如老狗，90% 的精力都花在边缘场景里：千川乘方把表头和数据拆成两个独立 table、整体 ROI 数字拆成整数和小数两个 DOM 节点，还有「目标 ROI」和「真实支付 ROI」长得几乎一模一样。',
          en: 'Getting a prototype running took an hour, while making it bulletproof in production meant handling split table DOMs, fragmented numbers, and lookalike columns.',
        },
        {
          zh: '解决这些问题的关键，不是让 AI 盲目重试，而是把页面真实结构抓出来做一键结构诊断，再补上心跳防掉线哨兵。把业务痛点加上 AI 执行力，普通人也能做出真正顺手的专业工具。',
          en: 'The breakthrough was building a one-click DOM diagnostic exporter so AI reasoned over real structure instead of guessing.',
        },
      ],
      takeaways: [
        {
          zh: '先抓真实业务场景的极端 Case，再让 AI 写防守逻辑，稳定性会提升一个量级',
          en: 'Feed real edge cases to AI before writing resilient parsing logic',
        },
        {
          zh: '监控类工具必须有心跳/断流哨兵，防止页面静默卡死却以为一切正常',
          en: 'Always include a stale-data heartbeat guard against silent freezes',
        },
        {
          zh: '把个人主页挂进工具里，让每一次使用都自然沉淀成个人名片',
          en: 'Linking your hub inside your tools turns every install into a lasting touchpoint',
        },
      ],
    },
    {
      id: 'note-miniprograms',
      date: '2026.12',
      readTime: { zh: '3 分钟阅读', en: '3 min read' },
      tag: { zh: '产品打磨', en: 'Product Craft' },
      title: {
        zh: '连做两款微信小程序的反思：为什么工具软件更需要克制和审美？',
        en: 'Shipping Two WeChat Mini Programs: Why Utility Tools Deserve Real Taste',
      },
      excerpt: {
        zh: '从「大千羊毛」砍掉所有弹窗广告，到「小满档期」用晨雾画报告别招工感——聊聊我怎么做个人小产品。',
        en: 'From stripping ads out of Daqian Yangmao to crafting the Morning Mist aesthetic for Xiaoman Schedule.',
      },
      shareCopy: {
        zh: '「大千羊毛」微信小程序已正式上线，「小满档期」也在收尾冲刺——记录做这两款免广告/免费小工具背后的设计取舍，都在 kamisama.si。',
        en: 'Daqian Yangmao is live on WeChat and Xiaoman Schedule is up next — notes on building calm, ad-free utility mini programs at kamisama.si.',
      },
      paragraphs: [
        {
          zh: '打开市面上大多数领券小程序或记工时小程序，第一眼往往是铺天盖地的弹窗、廉价的高饱和红黄按钮，仿佛工具软件只要“能用”就不配拥有体面感。',
          en: 'Most coupon and time-tracking mini programs bombard users with loud popups and cluttered banners, as if everyday utility tools do not deserve calm design.',
        },
        {
          zh: '做「大千羊毛」时我给自己立了死规矩：免登录、零开屏广告、3 秒领完就跳走，但同时在细节里藏进三套自动皮肤和 8-bit 小羊彩蛋；做「小满档期」时，我们连做多轮视觉方案对比，专门避开粗糙招工感，把模特和主播每天看的月历打磨成可以直接发朋友圈的晨雾画报。',
          en: 'For Daqian Yangmao, the rule was zero login and zero ads with playful polish tucked inside. For Xiaoman Schedule, we crafted a Morning Mist editorial look that freelancers actually love sharing.',
        },
        {
          zh: '工具省下来的不只是几块钱或几分钟，更是每天打开它时那一点不被打扰的好心情。',
          en: 'Great tools do more than save a few minutes — they protect your calm every time you open them.',
        },
      ],
      takeaways: [
        {
          zh: '减摩擦永远排第一：少一步注册、少一个弹窗，留存就会立刻不一样',
          en: 'Remove friction first: every skipped login or popup multiplies daily reuse',
        },
        {
          zh: '在克制主流程之外藏一点「微爽感」（像素小羊、手办柜海报），产品才会让人记住',
          en: 'Keep the core flow calm and hide small moments of delight that make the product memorable',
        },
      ],
    },
    {
      id: 'note-idea-to-ship',
      date: '2026.11',
      readTime: { zh: '2 分钟阅读', en: '2 min read' },
      tag: { zh: '独立思考', en: 'Maker Ethos' },
      title: {
        zh: '想法人人都有，为什么我坚持用 AI 把每个 Idea 真正落地？',
        en: 'Everyone Has Ideas — Why I Ship Mine with AI Instead of Just Talking',
      },
      excerpt: {
        zh: '从浏览器插件到微信正式上架小程序，记录一个人如何靠真实痛点与 AI 执行力滚起作品雪球。',
        en: 'From Chrome extensions to live WeChat Mini Programs — how shipping small real products compounds.',
      },
      shareCopy: {
        zh: 'AI 时代最爽的事情，就是昨天冒出来的想法，今天就能跑在浏览器和微信里。我的作品都在 kamisama.si。',
        en: 'The best part of the AI era: an idea from last night can run in Chrome or WeChat today. See them at kamisama.si.',
      },
      paragraphs: [
        {
          zh: '以前脑子里有很多好点子，最后都停留在备忘录里吃灰——因为找人开发太贵、自己从零学全栈周期又太长。',
          en: 'Previously, great ideas gathered dust in notes because hiring engineers was costly and learning every stack from scratch took months.',
        },
        {
          zh: '现在有了 AI，只要真正理解业务痛点、审美在线、愿意一点点打磨细节，一个人就是一支微型产品团队。把做出来的工具开源、上线、公开复盘，作品本身就是最好的自我介绍。',
          en: 'Today, domain insight plus taste plus AI turns one person into a nimble product studio. Shipped work is the best introduction you will ever need.',
        },
      ],
      takeaways: [
        {
          zh: '先完成，再打磨：先让自己成为第 1 号真实重度用户',
          en: 'Ship first, refine continuously — make yourself user #1',
        },
        {
          zh: '公开建造（Build in Public）：把做工具和踩坑讲给同频的人，好需求会自己找上门',
          en: 'Build in public: sharing real progress brings the best feedback straight to you',
        },
      ],
    },
  ] as NoteItem[],

  /** 留言墙默认欢迎留言 */
  initialMessages: [
    {
      id: 'msg-welcome-1',
      name: '千川投放老王',
      topic: '项目交流',
      content: '用了你的全链路千川监控插件，企业微信推送超稳，v1.4.0 中控弹讲解也很省心！',
      createdAt: '2026-12-02',
    },
    {
      id: 'msg-welcome-2',
      name: '点餐必领券选手',
      topic: '随便聊聊',
      content: '大千羊毛真的干净，没有乱七八糟的弹窗，期待小满档期早日上线！',
      createdAt: '2026-12-06',
    },
  ] as GuestMessage[],
};

/** 界面双语通用文案 */
export const UI_TEXT = {
  nav: {
    overview: { zh: '扉页', en: 'Home' },
    projects: { zh: '作品剧场', en: 'Works' },
    roadmap: { zh: '路线图', en: 'Roadmap' },
    notes: { zh: '手记', en: 'Notes' },
    contact: { zh: '联络', en: 'Contact' },
  },
  projects: {
    heading: { zh: '把日常痛点，做成暗房里的器物。', en: 'Everyday pain points, crafted into quiet tools.' },
    subheading: {
      zh: '浏览器效率插件与两款自研微信小程序，不写空概念，直接能下载、能扫码、能真用。',
      en: 'A Chrome extension and two WeChat Mini Programs — built to be downloaded, scanned, and used for real.',
    },
    status: {
      live: { zh: '已上线', en: 'Live' },
      soon: { zh: '即将上线', en: 'Launching Soon' },
      building: { zh: '开发中', en: 'Building' },
    },
  },
  roadmap: {
    heading: { zh: '公开迭代放映表。', en: 'Public iteration log.' },
    subheading: {
      zh: '群里和评论区大家提的真实痛点，整理进这张清单，按优先级逐条打磨落地。',
      en: 'Real requests from users tracked openly and shipped one by one.',
    },
  },
  notes: {
    heading: { zh: '写给同频人的实战手记。', en: 'Field notes from building.' },
    subheading: {
      zh: '把写插件、做小程序时踩过的真实坑和取舍记下来，点开即可阅读全文。',
      en: 'Honest build logs and design trade-offs behind each shipped product.',
    },
    readMore: { zh: '展开阅读', en: 'Read Note' },
    takeaways: { zh: '核心要点', en: 'Key Takeaways' },
    copyShare: { zh: '复制分享文案', en: 'Copy Share Snippet' },
    copiedShare: { zh: '已复制分享文案', en: 'Share snippet copied!' },
  },
  contact: {
    heading: { zh: '有想法，随时发信号给我。', en: 'Got an idea? Send a signal.' },
    subheading: {
      zh: '聊千川新功能、反馈大千羊毛体验、预约小满档期上线，或单纯打个招呼都可以。',
      en: 'Ask about Qianchuan features, share Mini Program feedback, or just say hello.',
    },
    topics: {
      zh: ['项目交流', '插件需求', '预约小满档期', '随便聊聊'],
      en: ['Project Chat', 'Extension Idea', 'Xiaoman Waitlist', 'Just Saying Hi'],
    },
    namePlaceholder: { zh: '你的称呼（必填）', en: 'Your name (required)' },
    contactPlaceholder: { zh: '微信 / 邮箱（选填，方便回复你）', en: 'WeChat / Email (optional)' },
    messagePlaceholder: {
      zh: '写下你的想法、插件建议或合作意向...',
      en: 'Share your thoughts, feature requests, or collaboration ideas...',
    },
    submit: { zh: '发送留言', en: 'Send Message' },
    recentMessages: { zh: '最近留言', en: 'Recent Notes' },
  },
};
