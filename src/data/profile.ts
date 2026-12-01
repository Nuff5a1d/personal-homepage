export type Lang = 'zh' | 'en';

export interface LocalizedText {
  zh: string;
  en: string;
}

export type ProjectCategory = 'all' | 'tool' | 'creative' | 'automation';
export type ProjectStatus = 'live' | 'building' | 'exploring';

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  status: ProjectStatus;
  version: string;
  featured?: boolean;
  visualType: 'roi' | 'music' | 'pipeline' | 'lab' | 'miniprogram';
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  story: LocalizedText;
  highlights: LocalizedText[];
  tags: string[];
  linkLabel?: LocalizedText;
  linkUrl?: string;
  copyActionText?: string;
  copyActionLabel?: LocalizedText;
  copyActionFeedback?: LocalizedText;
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
 *  ★ 个人主页集中配置文件（替换你自己的昵称、项目、微信号、抖音链接都在这里）
 * =====================================================================
 */
export const PROFILE = {
  /** 基础身份信息 */
  name: {
    zh: 'Kamisama',
    en: 'Kamisama',
  },
  handle: '@OliverRockwell',
  /** 本地头像路径（位于 public/avatar-kamisama.webp） */
  avatarUrl: './avatar-kamisama.webp',
  /** 首屏右侧视觉背景图（位于 public/hero-daqian.webp） */
  heroVisualUrl: './hero-daqian.webp',
  avatarMonogram: 'K',
  role: {
    zh: 'K神の主页',
    en: "K's Hub",
  },
  heroHeadline: {
    zh: '',
    en: '',
  },
  heroDescription: {
    zh: '白天写趁手的千川投流监控与自动化工具，闲暇用代码画点浪漫 MV——理性工程与感性折腾都在这里。',
    en: 'Building full-funnel Qianchuan tools for real work, coding atmospheric MVs for pure joy — where sharp engineering meets glitch romance.',
  },
  statusBadge: {
    zh: 'K神の主页',
    en: "K's Hub",
  },
  location: {
    zh: '陕西 · 信号在线',
    en: 'Online · Building',
  },
  philosophy: {
    zh: '理性造工具，感性做浪漫。',
    en: 'Sharp tools, raw romance.',
  },

  /** 「AI 的温柔」核心宣言（融入 Hero 扉页引言槽） */
  aiManifesto: {
    eyebrow: {
      zh: 'AI MANIFESTO · 创作宣言',
      en: 'AI MANIFESTO · ON CRAFT',
    },
    fullText: {
      zh: 'AI 最大的温柔，是把曾经高不可攀的技能门槛抹平，让普通人也能平等地把脑洞落地——繁琐的活交给它，留给我们的是现成的成就感，和可以肆意发散、甚至拿来“浪费”的自由时间。',
      en: 'The greatest gentleness of AI is leveling skills that once felt out of reach, giving ordinary people an equal shot at shipping wild ideas — handing off the tedious grind, leaving us with tangible fulfillment, and free time to wander, dream, and even “waste”.',
    },
    segments: [
      {
        text: { zh: 'AI 最大的温柔，是把曾经高不可攀的', en: 'The greatest gentleness of AI is ' },
      },
      {
        text: { zh: '技能门槛抹平', en: 'leveling once-unreachable skills' },
        highlight: true,
      },
      {
        text: { zh: '，让普通人也能', en: ', giving ordinary people an ' },
      },
      {
        text: { zh: '平等地把脑洞落地', en: 'equal shot at shipping wild ideas' },
        highlight: true,
      },
      {
        text: {
          zh: '——繁琐的活交给它，留给我们的是现成的成就感，和可以肆意发散、甚至拿来',
          en: ' — handing off the tedious grind, leaving us with tangible fulfillment and ',
        },
      },
      {
        text: { zh: '“浪费”的自由时间', en: 'free time to dream and even “waste”' },
        highlight: true,
      },
      {
        text: { zh: '。', en: '.' },
      },
    ] as { text: LocalizedText; highlight?: boolean }[],
  },

  /** 插件联动徽章文案 */
  pluginOriginBanner: {
    zh: '千川 ROI 监控插件作者',
    en: 'Creator of Qianchuan ROI Monitor',
  },

  /** 个人核心标签 / 能力栈 */
  skills: [
    { label: { zh: '故障浪漫', en: 'Glitch Romance' }, level: '' },
    { label: { zh: '全链路千川插件', en: 'Qianchuan Extension' }, level: '' },
    { label: { zh: '微信小程序', en: 'WeChat Mini Program' }, level: '' },
    { label: { zh: '用代码画 MV', en: 'Code-Drawn MV' }, level: '' },
  ],

  /** 联系方式与社媒账号（一键复制 + 扫码卡片） */
  contact: {
    wechatId: 'OliverRockwell',
    wechatQrUrl: './wechat-qr.webp',
    /** 微信公众号（二维码与名称） */
    officialAccountName: 'Kamisama也是人',
    officialAccountQrUrl: './official-qr.webp',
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
    /**
     * Web3Forms 公开 Access Key（访问 https://web3forms.com/ 填邮箱即可免费获取）
     * 配置后每条留言都会自动发邮件到你的邮箱（含对方填写的微信/邮箱）。
     * 也可以在 Cloudflare Pages 环境变量配置 VITE_WEB3FORMS_ACCESS_KEY。
     */
    web3formsAccessKey: '',
    /**
     * 可选：额外自定义 Webhook（微信推送已由 Cloudflare Pages Function /api/message 处理，
     * 只需在 Cloudflare Pages 后台环境变量配 WECOM_WEBHOOK_URL 或 PUSHPLUS_TOKEN 即可，密钥不暴露在代码中）
     */
    messageWebhookUrl: '',
  },

  /** 精选项目 / 作品集 */
  projects: [
    {
      id: 'qianchuan-roi-monitor',
      category: 'tool',
      status: 'live',
      version: 'v1.3.5',
      featured: true,
      visualType: 'roi',
      title: {
        zh: 'Kamisama · 全链路千川监控',
        en: 'Kamisama · Qianchuan Monitor',
      },
      subtitle: {
        zh: '商品卡 / 直播全域 / 品牌投放 ROI·CPM·CTR 与余额预算监控 · Chrome 插件',
        en: 'Goods, Live & Brand Ads ROI, CPM/CTR, Balance & Budget Guard · Chrome Extension',
      },
      summary: {
        zh: '全链路千川 Chrome 扩展（v1.3.5）。全面覆盖商品卡、直播全域/调控与品牌投放（品牌竞价人群种草/店铺引流/直播加热 + 品牌合约预定单）；秒级盯盘 ROI、CPM/CTR、消耗、可用余额、预算撞墙与灰保过保，内置 30 分钟极简短行 AI/规则复盘与五大渠道手机实时推送。',
        en: 'Full-funnel Qianchuan Chrome extension (v1.3.5). Covers Goods, Live & Brand Ads (Brand Bid & Brand Contract) with real-time ROI, CPM/CTR, spend, balance, budget-cap & protection guards, 30-min AI/built-in summaries, and 5-channel mobile alerts.',
      },
      story: {
        zh: '最初只是不想再为盯盘耗尽精力，用 AI 一边拆解千川复杂的双表 DOM 与虚拟滚动结构，一边从 v1.0 迭代到 v1.3.5。现已完整打通商品卡、直播全域/调控与品牌投放（品牌竞价 & 品牌合约），把真实投流踩过的坑——目标 ROI 干扰列、福利余额干扰、组预算误读、窄屏面板溢出、异常冷却合并——全部写成了稳定可靠的防守机制。',
        en: 'Born from the frustration of manually watching ad spend. Iterated rapidly with AI to v1.3.5 across Goods, Live & Brand Ads, solving split DOM headers, brand CPM/CTR tracking, budget-cap alerts, balance warnings, viewport clamping, and silent page freezes.',
      },
      highlights: [
        {
          zh: '全链路场景覆盖：同时支持千川商品卡、直播全域/调控、品牌竞价（人群种草/店铺引流/直播加热）与品牌合约预定单',
          en: 'Full scenario coverage: Goods, Live Uni-Prom/Control, Brand Bid (Seeding/Store/Live Heat) & Brand Contract orders',
        },
        {
          zh: '全维度预警防线：ROI、品牌 CPM/CTR 效率预警、账户可用余额（自动避开福利金）、预算撞墙与灰保过保，异常四色标色一键定位',
          en: 'Full-dimension guards: ROI, Brand CPM/CTR, cash balance (excluding bonus credit), budget caps & protection status',
        },
        {
          zh: '每 30 分钟自动输出投流复盘总结：免接接口内置规则即可理清大盘，也可接入 DeepSeek / 豆包 / 智谱 / 通义生成精细调优建议',
          en: 'Auto 30-min summary reports via built-in rules (zero API needed) or optional DeepSeek / Doubao / Zhipu / Qwen AI',
        },
        {
          zh: '纯本地运行开源免费，窄屏不溢出防闪烁，支持企业微信 / 个人微信 (PushPlus) / Bark / 飞书 / 钉钉五大渠道手机实时触达',
          en: '100% local & open-source with viewport-clamped UI and 5-channel mobile push (WeCom / PushPlus / Bark / Feishu / DingTalk)',
        },
      ],
      tags: ['Chrome MV3', '品牌投放支持', 'AI 复盘', '五通道告警'],
      downloadLabel: { zh: '直接下载安装包 (v1.3.5)', en: 'Download ZIP (v1.3.5)' },
      downloadUrl: './downloads/Kamisama-Qianchuan-v1.3.5.zip',
      downloadFileName: 'Kamisama-Qianchuan-v1.3.5.zip',
      videoUrl: './20261201_v134_tutorial/Kamisama_Tutorial_v134_web.mp4',
      videoPoster: './20261201_v134_tutorial/poster.webp',
      videoTitle: {
        zh: '1 分钟安装配置保姆教程（通用）',
        en: '1-Min Install & Setup Walkthrough',
      },
      videoDuration: '01:45',
      installSteps: [
        {
          zh: '点击下方「直接下载安装包」获取 Kamisama-Qianchuan-v1.3.5.zip，双击解压出文件夹（老版本直接覆盖原目录重载即可保留配置）。',
          en: 'Click "Download ZIP" below and unzip Kamisama-Qianchuan-v1.3.5.zip into a folder (overwrite existing folder to keep settings).',
        },
        {
          zh: '在 Chrome 地址栏输入 chrome://extensions（Edge 输入 edge://extensions），打开右上角「开发者模式」。',
          en: 'Open chrome://extensions (or edge://extensions) and enable "Developer mode" at top right.',
        },
        {
          zh: '点击左上角「加载已解压的扩展程序」，选中含 manifest.json 的文件夹，刷新千川页面即可开始监控。',
          en: 'Click "Load unpacked", select the folder containing manifest.json, and refresh Qianchuan to start.',
        },
      ],
      linkLabel: { zh: '前往 GitHub 查看源码', en: 'View on GitHub' },
      linkUrl: 'https://github.com/Nuff5a1d/Kamisama-Qianchuan',
    },
    {
      id: 'daqian-saving-miniprogram',
      category: 'tool',
      status: 'live',
      version: 'v1.0.3',
      featured: true,
      visualType: 'miniprogram',
      title: {
        zh: '大千世界省钱卡',
        en: 'Daqian Saving Card',
      },
      subtitle: {
        zh: '美团外卖/闪购领券 + 干饭神器三合一 · 微信小程序',
        en: 'Food & Delivery Coupons + Daily Meal Picker · WeChat Mini Program',
      },
      summary: {
        zh: '原生零依赖微信小程序，支持手机与电脑微信双端秒开。聚合 6 大美团外卖/神券包/到店团购/闪购商超红包，一键直跳美团官方领券；更内置「今天吃什么」摇一摇大转盘（可甩给好友定生死）、满减凑单/AA 计算器与热量估算。',
        en: 'Zero-bloat native WeChat Mini Program for mobile & desktop. Aggregates 6 official Meituan delivery/mart/dining coupon hubs alongside a shake-to-spin meal wheel, split-bill & promo calculator, and calorie tracker.',
      },
      story: {
        zh: '每天点外卖前总要纠结“吃什么”和“有没有大额红包”，索性自己做了一个干净好用的微信小程序：不塞花里胡哨的广告，3 秒顺手领完主力神券，顺带转个盘、算个满减 AA，自己和身边朋友天天都在用。',
        en: 'Built to solve the two universal lunch dilemmas: “what should we eat?” and “where are the best coupons?”. Clean, fast, ad-free, and genuinely useful every single day.',
      },
      highlights: [
        {
          zh: '6 大官方神券聚合：美团外卖天天神券、赏金红包、9.9 抢 360 元神券包、到店 1 折团购、闪购与商超专场，支持连点顺手全领',
          en: '6 curated official Meituan hubs (daily delivery, bonus red envelopes, 360-yuan bundle, dining deals & instant mart)',
        },
        {
          zh: '「今天吃什么」幸运大转盘：支持口味偏好组合、自定义私藏菜、摇一摇震动开转，还能把整盘菜单直接「甩给好友定生死」',
          en: 'Interactive “What to Eat” wheel with flavor filters, custom dishes, shake-to-spin, and friend-challenge sharing',
        },
        {
          zh: '实用干饭三合一：内置外卖满减凑单 & 多人拼单 AA 计算器，以及菜品预估热量速记',
          en: 'All-in-one dining toolkit: promo threshold & group AA split calculator plus quick meal calorie logging',
        },
        {
          zh: '原生轻量秒开，支持每日领券打卡与远程热更新活动，微信搜「大千世界省钱卡」即可使用',
          en: 'Instant native startup with daily check-in tracking and remote hot-updatable deals — search “大千世界省钱卡” in WeChat',
        },
      ],
      tags: ['微信小程序', '美团神券', '今天吃什么转盘', 'AA 凑单'],
      installTitle: {
        zh: '微信快速体验（2 步）',
        en: 'How to Open in WeChat (2 Steps)',
      },
      installSteps: [
        {
          zh: '点击下方「复制小程序名称」，打开微信顶部搜索框粘贴并搜索「大千世界省钱卡」。',
          en: 'Click "Copy Mini Program Name" below and paste "大千世界省钱卡" into WeChat search.',
        },
        {
          zh: '进入后点右上角「··· → 添加到我的小程序」，每天点外卖前 3 秒顺手领红包、转盘选干饭。',
          en: 'Pin it to "My Mini Programs" for 3-second daily coupon claiming and meal spinning.',
        },
      ],
      copyActionText: '大千世界省钱卡',
      copyActionLabel: { zh: '复制小程序名去微信搜', en: 'Copy Name for WeChat' },
      copyActionFeedback: {
        zh: '已复制「大千世界省钱卡」，打开微信顶部搜索即可进入',
        en: 'Copied "大千世界省钱卡" — paste into WeChat search!',
      },
      linkLabel: { zh: '加微信领体验码 / 交流', en: 'Contact on WeChat' },
      linkUrl: '#contact',
    },
    {
      id: 'ai-music-mv',
      category: 'creative',
      status: 'live',
      version: 'Hobby',
      featured: true,
      visualType: 'music',
      title: {
        zh: '用代码画MV--个人爱好',
        en: 'Coding MVs — Personal Hobby',
      },
      subtitle: {
        zh: '个人爱好 · 用代码逐帧绘制音乐与视觉情绪',
        en: 'Personal Hobby · Drawing Music Videos Frame-by-Frame with Code',
      },
      summary: {
        zh: '纯粹的个人爱好。试着用代码一帧一帧“画”出跟着鼓点呼吸的音乐 MV——把数学曲线、SVG/Canvas 图形动效与旋律情绪揉在一起，在抖音记录这些天马行空的视听折腾。',
        en: 'Pure personal hobby: drawing beat-synced music videos frame-by-frame with code — blending generative SVG/Canvas motion, math curves, and melody on Douyin.',
      },
      story: {
        zh: '写工具插件是为了解决真实的业务痛点，而「用代码画 MV」则是纯粹留给热爱的自留地。不靠传统剪辑模板，直接让代码驱动每一帧光影、线条和节拍，把脑海里的画面变成会动的浪漫。',
        en: 'Tools solve real business problems, while coding MVs is my sandbox for pure joy — letting code drive every frame of light, line art, and beat.',
      },
      highlights: [
        {
          zh: '代码驱动逐帧动画：用 HTML5 SVG / Canvas / Remotion 将音乐节拍映射为画面运动函数',
          en: 'Deterministic Frame=f(t) code animation mapping musical beats directly to SVG/Canvas motion',
        },
        {
          zh: '从律动、色彩氛围到歌词排版全部自己折腾，享受把想法画出来的纯粹快乐',
          en: 'Hand-crafted rhythm, color mood, and lyric choreography purely out of love for the craft',
        },
        {
          zh: '成品持续更新在我的专属抖音号，欢迎点开看看',
          en: 'Finished MVs are shared regularly on my dedicated Douyin account',
        },
      ],
      tags: ['用代码画MV', '个人爱好', '代码动效', '抖音作品'],
      linkLabel: { zh: '去抖音看成片', en: 'Watch on Douyin' },
      linkUrl: 'https://www.douyin.com/user/MS4wLjABAAAA0-VCIfJQcYIDyz0dD2xahky64U0ZPxJbR30qX4nlvlIBdh0BjWgC-gpGNpgXkaWq?from_tab_name=main',
    },
    {
      id: 'auto-listing-engine',
      category: 'automation',
      status: 'building',
      version: 'Beta',
      visualType: 'pipeline',
      title: {
        zh: '电商商品智能自动上架',
        en: 'Smart Auto-Listing Engine',
      },
      subtitle: {
        zh: '自动化工作流 · 从选品到发布提效 10x',
        en: 'Automation Pipeline · 10x Faster Publishing',
      },
      summary: {
        zh: '针对电商高频重复的上架操作，结合 AI 视觉理解与结构化表单填充，自动完成商品信息清洗、卖点标题生成、规格映射与一键上架草稿，把人从机械劳动里解放出来。',
        en: 'Eliminating repetitive product uploading by combining AI copy/attribute extraction with automated form orchestration — turning hours of manual listing into minutes.',
      },
      story: {
        zh: '做电商运营的人都懂，每天重复填 SKU、写标题、传主图有多消耗精力。这个项目正在把整条上架链路拆成标准化节点，逐步打通自动校验与批量发布。',
        en: 'Anyone in e-commerce knows how draining repetitive SKU entry is. This project breaks the entire listing pipeline into modular AI-assisted steps.',
      },
      highlights: [
        {
          zh: '商品原始资料自动解析与合规词预检',
          en: 'Automated source parsing and compliance keyword pre-checks',
        },
        {
          zh: 'AI 根据类目爆款特征生成高点击标题与卖点结构',
          en: 'Category-aware AI title and selling-point generation',
        },
        {
          zh: '支持草稿预审机制，兼顾极致效率与人工把控',
          en: 'Human-in-the-loop draft preview balancing speed with safety',
        },
      ],
      tags: ['电商自动化', 'AI 工作流', 'RPA / 插件', '研发中'],
      linkLabel: { zh: '预约内测交流', en: 'Join Beta Talk' },
      linkUrl: '#contact',
    },
  ] as ProjectItem[],

  /** 实战手记 / 思考专栏（适合发抖音 & 朋友圈引流阅读） */
  notes: [
    {
      id: 'note-roi-plugin',
      date: '2026.11',
      readTime: { zh: '3 分钟阅读', en: '3 min read' },
      tag: { zh: '项目复盘', en: 'Build Log' },
      title: {
        zh: '用 AI 从 0 到 1 写一个千川 ROI 秒级监控插件，我踩过的 4 个真实坑',
        en: 'Building a Real-Time ROI Monitor Extension with AI: 4 Real Pitfalls',
      },
      excerpt: {
        zh: '为什么网上很多简单脚本在千川后台一跑就失效？聊聊虚拟滚动表格、拆分双表、目标 ROI 干扰列和 SPA 切页重绑的实战解法。',
        en: 'Why naive DOM scripts break on modern ad dashboards — lessons from handling virtual tables, split headers, and SPA route switching.',
      },
      shareCopy: {
        zh: '刚把「Kamisama 全链路千川监控插件」升级到 v1.3.5（新增品牌投放全场景监控），主页里可以直接下载体验。',
        en: 'Just shipped v1.3.5 of Kamisama Qianchuan Monitor with full Brand Ads support — available for direct download on my homepage.',
      },
      paragraphs: [
        {
          zh: '最初做这个插件的原因非常朴素：投流时不可能 24 小时死盯屏幕，但 ROI 一旦跌破成本线、或者后台悄无声息掉登录态，哪怕晚发现半小时都是真金白银的损失。',
          en: 'The motivation was simple: nobody can stare at ad dashboards 24/7, yet a sudden ROI drop or silent session timeout can cost real money within minutes.',
        },
        {
          zh: '真正动手用 AI 写代码时才发现，Demo 跑通只需要一小时，但要做到真实投流环境里“稳如老狗”，90% 的精力都花在边缘场景里：比如千川乘方把表头和数据拆成两个独立 table、整体 ROI 数字被拆成整数和小数两个 DOM 节点、还有「目标 ROI」和「真实支付 ROI」长得几乎一模一样。',
          en: 'Getting a prototype working took an hour, but making it bulletproof in production meant tackling split table DOMs, fragmented numeric nodes, and visually identical metric columns.',
        },
        {
          zh: '解决这些问题的关键，不是让 AI 盲目重试，而是把页面真实结构抓出来做“一键结构诊断”，用精准的规则把异常兜住。也正因为这次经历，我更确定：把自己的业务痛点 + AI 执行力结合起来，普通人也能做出真正好用的专业工具。',
          en: 'The breakthrough was building a one-click DOM diagnostic exporter so AI could reason over real structure rather than guessing. Domain pain + AI execution is a true superpower.',
        },
      ],
      takeaways: [
        {
          zh: '先抓真实业务场景的极端 Case，再让 AI 写防守逻辑，稳定性会提升一个量级',
          en: 'Feed real-world edge cases to AI before asking for resilient logic',
        },
        {
          zh: '监控类工具必须有“心跳/断流哨兵”，防止页面静默卡死却以为一切正常',
          en: 'Always add a stale-data heartbeat guard so silent freezes never go unnoticed',
        },
        {
          zh: '把个人主页挂进工具里，能把每一次使用都沉淀成自己的个人品牌资产',
          en: 'Linking your personal hub inside your tools turns every user into a brand touchpoint',
        },
      ],
    },
    {
      id: 'note-ai-mv',
      date: '2026.11',
      readTime: { zh: '2 分钟阅读', en: '2 min read' },
      tag: { zh: 'AI 创作', en: 'AIGC Craft' },
      title: {
        zh: 'AI 音乐 MV 制作笔记：如何告别“塑料感”，拍出高级电影氛围？',
        en: 'Crafting AI Music Videos: Moving Beyond Generic Clips to Cinema Feel',
      },
      excerpt: {
        zh: '很多人生成的 AI 视频单看还行，拼在一起就出戏。核心秘密在于统一色调锚点、克制镜头运动，以及让画面呼吸感跟着鼓点走。',
        en: 'Individual AI clips often look fine alone yet feel disjointed together. The secret lies in lighting anchors, restrained camera motion, and rhythmic pacing.',
      },
      shareCopy: {
        zh: '分享一下我最近做 AI 音乐 MV 的踩坑心得：如何告别 AI 塑料感，做出统一的高级电影氛围。',
        en: 'Notes from producing my latest AI music videos — how lighting anchors and rhythmic editing transform generative clips.',
      },
      paragraphs: [
        {
          zh: '做 AI 音乐 MV 最容易踩的坑，就是每个镜头都想堆满华丽特效，结果 3 分钟看下来观众视觉疲劳，完全记不住情绪。',
          en: 'The biggest trap in AI music videos is overloading every shot with flashy effects, leaving viewers visually exhausted instead of emotionally moved.',
        },
        {
          zh: '我现在的做法刚好相反：先定好整首歌的“光影主基调”（比如雨夜霓虹冷蓝 + 暖琥珀肤色），所有分镜共享同一套质感词与镜头语言；副歌爆发前故意给 2 秒克制的留白特写，情绪张力立刻就出来了。',
          en: 'Instead, I lock a single lighting palette for the entire track and pair quiet, restrained close-ups right before the chorus hits — contrast creates real cinema.',
        },
      ],
      takeaways: [
        {
          zh: '先定歌的情绪曲线，再画分镜，永远让画面服务于音乐节拍',
          en: 'Map the emotional arc of the track first; every cut should serve the rhythm',
        },
        {
          zh: '少即是多：统一色温与景深，比堆砌复杂形容词高级十倍',
          en: 'Less is more: consistent color temperature beats bloated prompt adjectives',
        },
      ],
    },
    {
      id: 'note-idea-to-ship',
      date: '2026.10',
      readTime: { zh: '2 分钟阅读', en: '2 min read' },
      tag: { zh: '独立思考', en: 'Maker Ethos' },
      title: {
        zh: '想法人人都有，为什么我坚持用 AI 把每个 Idea 真正落地？',
        en: 'Everyone Has Ideas — Why I Ship Mine with AI Instead of Just Talking',
      },
      excerpt: {
        zh: '从千川监控插件到自动上架工具，再到个人主页和抖音分享。记录自己如何用「做产品 + 写复盘」滚起个人标签的雪球。',
        en: 'From ROI extensions to auto-listing pipelines and public storytelling — how shipping small real products builds compounding leverage.',
      },
      shareCopy: {
        zh: 'AI 时代最爽的事情，就是昨天冒出来的想法，今天就能跑在浏览器里。把每一个落地的项目都收进我的个人主页。',
        en: 'The best part of the AI era: an idea from last night can run in your browser today.',
      },
      paragraphs: [
        {
          zh: '以前脑子里有很多好点子，最后都停留在备忘录里吃灰——因为找人开发太贵、自己从零学全栈周期又太长。',
          en: 'Previously, great ideas gathered dust in notes because hiring engineers was costly and learning every stack from scratch took months.',
        },
        {
          zh: '现在有了 AI，只要你真正理解业务痛点、审美在线、愿意一点点打磨细节，一个人就是一支微型产品团队。把做出来的工具发发抖音、聊聊前后开发踩坑，既能帮到同频的人，也能自然沉淀出属于自己的个人名片。',
          en: 'Today, domain insight plus good taste plus AI turns one person into a nimble product studio. Sharing the build journey publicly naturally attracts like-minded builders and collaborators.',
        },
      ],
      takeaways: [
        {
          zh: '先完成，再完美：让第一个真实用户（哪怕是自己）先用起来',
          en: 'Ship first, refine continuously — make yourself user #1',
        },
        {
          zh: '公开建造（Build in Public）：把开发经历拍成短视频，作品本身就是最好的自我介绍',
          en: 'Build in public: your shipped work is the most compelling introduction you will ever need',
        },
      ],
    },
  ] as NoteItem[],

  /** 用户反馈与功能迭代路线图（持续收集建议、逐条落地） */
  roadmap: [
    {
      id: 'rm-multi-shop',
      status: 'in_progress',
      priority: 'P0',
      source: { zh: '来自用户反馈 · 社区共建', en: 'Community Feedback' },
      fromCommunity: true,
      target: { zh: '全链路千川', en: 'Qianchuan Extension' },
      title: {
        zh: '多店铺聚合推送 & 单页总控台',
        en: 'Multi-Shop Unified Push & Master Console',
      },
      description: {
        zh: '支持自动识别/自定义店铺别名与配置一键导入导出，多店铺共用同一企微/飞书/钉钉群且自动带店名区分；同浏览器多标签页可在一页总控台平铺看全店核心数据与异常红灯。',
        en: 'Auto-detected or custom shop aliases, 1-click config import/export, shop-tagged alerts to a single group webhook, plus a unified multi-tab console showing all shops side by side.',
      },
      date: '2026.11',
    },
    {
      id: 'rm-live-screen-ai',
      status: 'planned',
      priority: 'P1',
      source: { zh: '来自用户反馈 · 社区共建', en: 'Community Feedback' },
      fromCommunity: true,
      target: { zh: '全链路千川', en: 'Qianchuan Extension' },
      title: {
        zh: '直播大屏实时分析 & 双页联动 AI 诊断',
        en: 'Live Dashboard Analysis & Dual-Tab AI Copilot',
      },
      description: {
        zh: '免命令行、免 Chrome CDP 折腾，插件直读千川/罗盘直播大屏（在线人数、进房流速、GPM、停留与转化），并与千川投放页双页联动，定时由 AI 给出投手调预算与主播话术下一步动作。',
        en: 'Zero-setup (no Chrome CDP needed): reads live-room dashboards (viewers, inflow velocity, GPM, retention) alongside ad plans so AI delivers actionable next-step tips for both media buyers and hosts.',
      },
      date: '2026.11',
    },
    {
      id: 'rm-live-popup',
      status: 'planned',
      priority: 'P2',
      source: { zh: '作者规划', en: 'Creator Roadmap' },
      fromCommunity: false,
      target: { zh: '全链路千川', en: 'Qianchuan Extension' },
      title: {
        zh: '直播中控台商品弹窗讲解辅助',
        en: 'Live Console Product Popup Assistant',
      },
      description: {
        zh: '结合直播间讲解节奏，支持中控台商品卡片定时弹窗与讲解状态辅助切换，减少场控高强度重复手动点击。',
        en: 'Assists live-room operators with timed product card popups and explanation cues aligned with stream pacing.',
      },
      date: '2026.12',
    },
    {
      id: 'rm-live-ai-reply',
      status: 'planned',
      priority: 'P2',
      source: { zh: '作者规划', en: 'Creator Roadmap' },
      fromCommunity: false,
      target: { zh: '全链路千川', en: 'Qianchuan Extension' },
      title: {
        zh: '直播间 AI 公屏互动自动回复',
        en: 'AI Live Chat Auto-Reply Assistant',
      },
      description: {
        zh: '识别公屏高频尺码、材质、发货时效与活动疑问，按自定义商品知识库智能回复，帮主播接住每一波自然进房流量。',
        en: 'Detects frequent sizing, shipping, and promo questions in live chat and replies using your custom product knowledge base.',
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
        en: 'Full Brand Ads Support (Brand Bid & Contract) + Viewport Clamp Fix',
      },
      description: {
        zh: '新增千川品牌竞价（人群种草/店铺引流/直播加热）与品牌合约预定单监控，支持展示/点击/CTR/CPM 实时指标条与 CPM/CTR 阈值预警、品牌余额精准识别，同时修复窄屏横屏面板溢出及仅整体 ROI 3秒闪烁。',
        en: 'Added Qianchuan Brand Bid & Brand Contract monitoring with live Impressions/Clicks/CTR/CPM strip, CPM/CTR alerts, cash balance parsing, plus narrow-viewport clamping and single-ROI anti-flicker fixes.',
      },
      date: '2026.12',
    },
    {
      id: 'rm-v134-shipped',
      status: 'shipped',
      priority: 'P0',
      source: { zh: '已发布 · v1.3.4', en: 'Shipped · v1.3.4' },
      fromCommunity: true,
      target: { zh: '全链路千川', en: 'Qianchuan Extension' },
      title: {
        zh: '极简短行复盘 + 悬浮球拖拽 + 静默更新检测',
        en: 'Crisp Short-Line Reports, Draggable Pill & Update Guard',
      },
      description: {
        zh: '每 30 分钟内置/AI 极简短行复盘（含消耗流速、余额可撑时长、隐形下滑识别）、收起悬浮球自由拖拽防遮挡，以及自动静默检测新版本与跨目录配置保留。',
        en: '30-min ultra-scannable AI/built-in summaries, freely draggable collapsed pill, silent auto-update alerts, and cross-folder config preservation.',
      },
      date: '2026.11',
    },
  ] as RoadmapItem[],

  /** 留言墙默认欢迎留言（访客提交的新留言会保存在本地并排在最前面） */
  initialMessages: [
    {
      id: 'msg-welcome-1',
      name: '千川投放老王',
      topic: '项目交流',
      content: '用了你的 ROI 实时监控插件，企业微信推送超稳！主页质感太顶了，很有苹果官网那味儿。',
      createdAt: '2026-11-26',
    },
    {
      id: 'msg-welcome-2',
      name: '抖音刷过来的同学',
      topic: 'AI 合作',
      content: '刚看完你分享用 AI 做工具的视频顺着链接摸过来，期待自动上架工具早日上线！',
      createdAt: '2026-11-25',
    },
  ] as GuestMessage[],
};

/** 界面双语通用文案 */
export const UI_TEXT = {
  nav: {
    overview: { zh: '概览', en: 'Overview' },
    projects: { zh: '作品', en: 'Projects' },
    roadmap: { zh: '路线图', en: 'Roadmap' },
    notes: { zh: '手记', en: 'Notes' },
    contact: { zh: '联系 & 留言', en: 'Contact' },
  },
  hero: {
    ctaProjects: { zh: '探索我的作品', en: 'Explore Work' },
    ctaContact: { zh: '联系 / 留言', en: 'Say Hello' },
    localTimeLabel: { zh: '实时创作中', en: 'Local Time' },
    shippedLabel: { zh: '核心项目方向', en: 'Active Tracks' },
    skillsTitle: { zh: '能力与标签', en: 'Core Craft' },
    socialTitle: { zh: '找到我', en: 'Find Me' },
    douyinDesc: { zh: '分享 AI 实战与开发经历', en: 'AI build stories & MVs' },
    wechatDesc: { zh: '朋友圈日常 · 点击复制/扫码', en: 'Click to copy or scan QR' },
  },
  projects: {
    eyebrow: { zh: 'PORTFOLIO · 精选作品', en: 'PORTFOLIO' },
    heading: { zh: '从灵感到上线，每一个都能真用。', en: 'Crafted from ideas, built to ship.' },
    subheading: {
      zh: '横跨电商效率插件、AI 视听创作与自动化工作流。点击任意卡片查看开发背景与核心细节。',
      en: 'Spanning browser extensions, AI audio-visual works, and automation pipelines. Click any card for the full story.',
    },
    filters: {
      all: { zh: '全部作品', en: 'All' },
      tool: { zh: '实用工具', en: 'Tools & Apps' },
      creative: { zh: '用代码画 MV', en: 'Code MV' },
      automation: { zh: '电商自动化', en: 'Automation' },
    },
    status: {
      live: { zh: '已上线', en: 'Live' },
      building: { zh: '开发中', en: 'Building' },
      exploring: { zh: '孵化中', en: 'Exploring' },
    },
    viewDetail: { zh: '查看详情', en: 'Details' },
    modalStory: { zh: '背后的开发故事', en: 'Behind the Build' },
    modalHighlights: { zh: '核心亮点', en: 'Key Highlights' },
  },
  notes: {
    eyebrow: { zh: 'JOURNAL · 实战手记', en: 'BUILD LOGS & NOTES' },
    heading: { zh: '记录用 AI 创造的前后经历。', en: 'Notes from building in public.' },
    subheading: {
      zh: '同步发在抖音和朋友圈的深度思考、踩坑复盘与创作工作流，点开即可沉浸阅读。',
      en: 'Deep-dive build logs, lessons learned, and AI workflows behind my Douyin and social posts.',
    },
    readMore: { zh: '阅读全文', en: 'Read Note' },
    takeaways: { zh: '核心要点', en: 'Key Takeaways' },
    copyShare: { zh: '复制分享文案', en: 'Copy Share Snippet' },
    copiedShare: { zh: '已复制分享文案，可直接发朋友圈 / 抖音', en: 'Share snippet copied!' },
  },
  contact: {
    eyebrow: { zh: 'CONNECT · 联系与留言', en: 'CONNECT & MESSAGE BOARD' },
    heading: { zh: '有想法、想交流，随时找我聊聊。', en: 'Got an idea? Let’s talk.' },
    subheading: {
      zh: '无论你是从 ROI 监控插件点进来，还是刷到抖音/朋友圈过来，都可以直接加我联系方式或在留言面板留下一句话。',
      en: 'Whether you found me via the ROI monitor extension or Douyin, feel free to reach out directly or leave a note below.',
    },
    directTitle: { zh: '快捷联系面板', en: 'Direct Channels' },
    copyWechat: { zh: '复制微信号', en: 'Copy WeChat' },
    showQr: { zh: '微信扫码', en: 'WeChat QR' },
    openDouyin: { zh: '打开抖音', en: 'Open Douyin' },
    copyEmail: { zh: '复制邮箱', en: 'Copy Email' },
    boardTitle: { zh: '给我留言', en: 'Leave a Message' },
    boardSub: {
      zh: '聊项目、提插件需求、约 AI 合作，或单纯打个招呼。',
      en: 'Ask about a tool, propose an AI collab, or just say hi.',
    },
    topics: {
      zh: ['项目交流', '插件需求', 'AI 合作', '随便聊聊'],
      en: ['Project Chat', 'Plugin Request', 'AI Collab', 'Just Saying Hi'],
    },
    namePlaceholder: { zh: '你的称呼（必填）', en: 'Your name (required)' },
    contactPlaceholder: { zh: '微信 / 邮箱（选填，方便我回复你）', en: 'WeChat / Email (optional)' },
    messagePlaceholder: {
      zh: '写下你想交流的想法、需求或反馈...',
      en: 'Share your thoughts, feedback, or collaboration idea...',
    },
    submit: { zh: '发送留言', en: 'Send Message' },
    recentMessages: { zh: '最近留言', en: 'Recent Notes' },
    qrModalTitle: { zh: '添加我的微信', en: 'Connect on WeChat' },
    qrModalHint: {
      zh: '将你的微信二维码图片放到 public/wechat-qr.png 并在 src/data/profile.ts 填入路径后，这里将自动显示真实二维码。',
      en: 'Place your QR image at public/wechat-qr.png and set wechatQrUrl in src/data/profile.ts to display your real QR code here.',
    },
  },
  footer: {
    builtWith: {
      zh: '',
      en: '',
    },
  },
};
