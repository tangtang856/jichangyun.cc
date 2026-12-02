export interface Plan {
  name: string;
  price: number;
  currency: "CNY" | "USD";
  trafficGb: number;
  multiplier: number;
  billingCycle: "monthly" | "quarterly" | "annual" | "pay-as-you-go";
  deviceLimit: string;
  verified: boolean;
  note?: string;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  description: string;

  officialUrl?: string;
  affiliateUrl?: string;

  startingPrice?: number;
  currency?: "CNY" | "USD";

  plans: Plan[];

  protocols: string[];
  regions: string[];

  deviceLimit?: string;

  aiSupport?: string[];
  streamingSupport?: string[];

  advantages: string[];
  disadvantages: string[];

  suitableFor: string[];

  sources: string[];

  lastVerified?: string;

  testStatus: "tested" | "official-data" | "unverified";

  lineArchitecture: string;
  paymentMethods: string[];
  unverifiedFields: string[];
  editorialSummary: string;
}

/**
 * 汇率参考仅用于同一币种横向估算（1 USD ≈ 7.25 CNY），实际扣款以发卡行或支付渠道为准。
 */
export const USD_TO_CNY_REF = 7.25;

export const airports: Airport[] = [
  {
    id: "just-my-socks",
    name: "Just My Socks",
    slug: "just-my-socks",
    description:
      "搬瓦工（BandwagonHost）官方运营的代理服务，主打 CN2 GIA 优化回程线路与官方自动换 IP 机制，套餐规则公开透明，以美元月付为主。",
    officialUrl: "https://justmysocks.net",
    startingPrice: 5.88,
    currency: "USD",
    plans: [
      {
        name: "LA 500",
        price: 5.88,
        currency: "USD",
        trafficGb: 500,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "5 台设备",
        verified: true,
        note: "洛杉矶 CN2 GIA / 优化线路，2.5 Gbps 端口"
      },
      {
        name: "LA 1000",
        price: 9.88,
        currency: "USD",
        trafficGb: 1000,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "不限设备数",
        verified: true,
        note: "洛杉矶 CN2 GIA / 优化线路，5 Gbps 端口"
      },
      {
        name: "LA 5000",
        price: 48.99,
        currency: "USD",
        trafficGb: 5000,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "不限设备数",
        verified: true,
        note: "大流量美西方案，5 Gbps 端口"
      },
      {
        name: "HK CMI ONLY 500",
        price: 8.99,
        currency: "USD",
        trafficGb: 500,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "5 台设备",
        verified: true,
        note: "仅针对中国移动 CMI 线路优化，电信/联通非直连"
      },
      {
        name: "Tokyo 100",
        price: 29.99,
        currency: "USD",
        trafficGb: 100,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "3 台设备",
        verified: true,
        note: "日本高价优化线路，100 Mbps 端口"
      }
    ],
    protocols: ["Shadowsocks", "V2Ray / VMess"],
    regions: ["美国（洛杉矶）", "英国（伦敦）", "中国香港（CMI / Premium）", "日本（东京）"],
    deviceLimit: "视具体套餐而定（3 台、5 台或不限设备数）",
    aiSupport: ["尚未核实（各批次 IP 对 ChatGPT / Claude 风控表现随 IP 轮换变化）"],
    streamingSupport: ["尚未核实（官方未将流媒体解锁作为服务承诺）"],
    advantages: [
      "由知名 VPS 服务商 BandwagonHost 官方团队运营，品牌可信度高",
      "官方公开各套餐流量、端口带宽与设备限制，参数透明度高",
      "支持 IP 被阻断后自动更换新 IP，降低节点不可用风险",
      "洛杉矶 LA 500 / LA 1000 月均每 GB 成本较低，流量充裕"
    ],
    disadvantages: [
      "节点地区选择较少，主要集中于美西、伦敦、香港与东京",
      "香港与日本高规格线路定价显著高于普通机场",
      "部分入门套餐限制为 3–5 台设备且不主打流媒体/AI 解锁承诺",
      "以美元计价结算，需留意汇率波动及 PayPal / 支付宝手续费"
    ],
    suitableFor: [
      "看重品牌背景与透明官方规则的用户",
      "主要使用美西 CN2 GIA 大流量节点的开发者与外贸人员",
      "不希望频繁寻找备用域名或折腾复杂机场面板的稳定向用户"
    ],
    sources: [
      "Just My Socks 官方产品页与 GitHub 公开参数记录",
      "搬瓦工官方文档及公开计费条款（核验日期：2026-12-02）"
    ],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "CN2 GIA / 移动 CMI 直连优化（非 IPLC/IEPL 内网专线）",
    paymentMethods: ["PayPal", "Alipay（支付宝）", "UnionPay（银联）"],
    unverifiedFields: [
      "晚高峰实测丢包率与下载速率（未进行实测）",
      "当前批次节点对 Netflix / ChatGPT 的实时解锁率"
    ],
    editorialSummary:
      "在公开资料完整度与运营历史方面表现突出，适合追求透明参数与美西大流量的用户；若重度依赖香港/日本低延迟或原生流媒体解锁，则需结合预算评估。"
  },
  {
    id: "mojie",
    name: "魔戒机场 (MoJie)",
    slug: "mojie",
    description:
      "主打纯按量计费、不限时长的轻量级机场服务。购买后的流量包不设月度清零时间，且不限制同时在线设备数，常被用作轻度上网或备用线路。",
    officialUrl: "https://mojie.uk",
    startingPrice: 14.9,
    currency: "CNY",
    plans: [
      {
        name: "体验包（限购）",
        price: 1.0,
        currency: "CNY",
        trafficGb: 2,
        multiplier: 1,
        billingCycle: "pay-as-you-go",
        deviceLimit: "不限设备数",
        verified: true,
        note: "仅限一次性体验，不可重复购买"
      },
      {
        name: "轻量按量包 130GB",
        price: 14.9,
        currency: "CNY",
        trafficGb: 130,
        multiplier: 1,
        billingCycle: "pay-as-you-go",
        deviceLimit: "不限设备数",
        verified: true,
        note: "不限时长，用完为止（不参与月付榜单自动混排）"
      },
      {
        name: "按量包 210GB",
        price: 29.9,
        currency: "CNY",
        trafficGb: 210,
        multiplier: 1,
        billingCycle: "pay-as-you-go",
        deviceLimit: "不限设备数",
        verified: true,
        note: "不限时长，用完为止"
      },
      {
        name: "标准按量包 420GB",
        price: 42.0,
        currency: "CNY",
        trafficGb: 420,
        multiplier: 1,
        billingCycle: "pay-as-you-go",
        deviceLimit: "不限设备数",
        verified: true,
        note: "不同时期后台价格在 ¥42–¥52 之间浮动"
      },
      {
        name: "高速按量包 750GB",
        price: 69.0,
        currency: "CNY",
        trafficGb: 750,
        multiplier: 1,
        billingCycle: "pay-as-you-go",
        deviceLimit: "不限设备数",
        verified: true,
        note: "不同时期后台价格在 ¥69–¥85 之间浮动"
      }
    ],
    protocols: ["Shadowsocks / Clash 兼容协议（具体协议细则部分尚未核实）"],
    regions: ["中国香港", "日本", "新加坡", "中国台湾", "美国（具体节点数量尚未核实）"],
    deviceLimit: "不限制同时在线设备数量",
    aiSupport: ["公开资料显示支持 ChatGPT / Gemini（实时稳定性尚未核实）"],
    streamingSupport: ["公开资料显示支持 Netflix / Disney+ / YouTube（实时解锁率尚未核实）"],
    advantages: [
      "纯按量计费且无过期时间，流量不用不扣，无月费浪费",
      "支持 ¥14.9 起购（另有 ¥1 / 2GB 一次性体验包），入手试错成本极低",
      "不限制同时在线设备数，多台手机电脑共用更方便",
      "支持支付宝、微信及 USDT 等常见支付方式"
    ],
    disadvantages: [
      "部分档位价格随官网策略在区间内存在浮动（如 420GB 档 ¥42–¥52）",
      "低单价按量模式在晚高峰抗拥堵能力方面缺乏实测背书",
      "官网防失联域名可能随网络环境更替，需要保留官方通知渠道",
      "未公开详尽的底层专线拓扑或 SLA 承诺"
    ],
    suitableFor: [
      "每月仅需几 GB 到十余 GB 流量的轻度查询用户",
      "已经有主力月付机场、需要低成本备用线路的用户",
      "短期出差、多设备共用且不想绑定月付周期的人群"
    ],
    sources: [
      "MoJie 公开导航页及第三方汇总资料（mojie.uk / 开源导航汇总，核验日期：2026-12-02）"
    ],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "尚未核实详细中转/专线比例（以公网中转及常规优化线路为主）",
    paymentMethods: ["支付宝", "微信支付", "USDT"],
    unverifiedFields: [
      "各地区实时节点数量与具体流量倍率表",
      "晚高峰实测吞吐量与丢包率",
      "底层全线协议明细"
    ],
    editorialSummary:
      "凭借“不限时长 + 低起步门槛”在轻度用户与备用市场中辨识度极高；但按量包不能直接等同于月付无限续期体验，建议先小额试用并做好域名防失联保存。"
  },
  {
    id: "tag",
    name: "TAG 机场 (TAGInternet)",
    slug: "tag",
    description:
      "运营多年的老牌高端路线机场，全线侧重 IEPL/IPLC 专线传输，以覆盖全球 100+ 国家和地区及提供稀缺原生 IP / 住宅家宽节点为主要特色。",
    officialUrl: "https://tagsekai.com",
    startingPrice: 114,
    currency: "CNY",
    plans: [
      {
        name: "Special 年付备用款",
        price: 162,
        currency: "CNY",
        trafficGb: 200,
        multiplier: 1,
        billingCycle: "annual",
        deviceLimit: "尚未核实",
        verified: true,
        note: "全年总计 200GB 流量（非每月重置），适合极低频备用"
      },
      {
        name: "Bronze 季付主力款",
        price: 185,
        currency: "CNY",
        trafficGb: 250,
        multiplier: 1,
        billingCycle: "quarterly",
        deviceLimit: "尚未核实",
        verified: true,
        note: "每月 250GB 流量（季付总计折合约 ¥61.7/月）"
      },
      {
        name: "Silver 月付大流量款",
        price: 114,
        currency: "CNY",
        trafficGb: 500,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "尚未核实",
        verified: true,
        note: "每月 500GB 流量，支持按月短期测试"
      }
    ],
    protocols: ["Shadowsocks (SS)"],
    regions: [
      "香港",
      "日本",
      "台湾",
      "新加坡",
      "美国",
      "韩国",
      "英国/欧洲/中东/南美/非洲等 100+ 国家与地区（含部分家宽与商宽节点）"
    ],
    deviceLimit: "尚未核实（不同档位可能存在客户端连接限制，请以结账页为准）",
    aiSupport: ["公开资料显示支持 ChatGPT、Claude 等服务解锁，且家宽节点有助于降低风控"],
    streamingSupport: ["公开资料显示支持 Netflix、Disney+ 及冷门地区本地流媒体库"],
    advantages: [
      "覆盖全球 100–200+ 国家/地区，冷门小众地区节点极为丰富",
      "提供香港、美国、英国、日本、东南亚等地稀缺原生 IP / 住宅家宽节点",
      "采用 IEPL / IPLC 专线架构与标准 Shadowsocks 协议，客户端兼容性佳",
      "提供年付 200GB 轻量保活档位，方便作为特殊地区业务备用"
    ],
    disadvantages: [
      "月付起步门槛较高（Silver 月付约 ¥114），常规季付门槛亦在 ¥185 左右",
      "不同套餐的在线设备限制与部分冷门节点倍率需登录后台确认",
      "对仅需看日常视频的普通娱乐用户而言存在性能与价格过剩"
    ],
    suitableFor: [
      "需要冷门国家节点或原生/家宽 IP 的跨境电商、外贸运营人员",
      "重视 AI 账号防风控与多地区本地化测试的开发者",
      "预算充足、优先看重专线稳定性与地区覆盖广度的用户"
    ],
    sources: [
      "TAG 官方引导页及公开技术社区测评整理资料（核验日期：2026-12-02）"
    ],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "IEPL / IPLC 内网专线",
    paymentMethods: ["支付宝", "微信支付", "USDT"],
    unverifiedFields: [
      "各套餐精确的同时在线设备数上限",
      "实时晚高峰测速数据与各冷门节点可用率"
    ],
    editorialSummary:
      "典型的专业向与多地区覆盖型机场，核心价值在“全球冷门地区 + 原生/家宽 IP + 专线”，不适合纯追求低价每 GB 单价的预算型用户。"
  },
  {
    id: "flyingbird",
    name: "FlyingBird (飞鸟机场)",
    slug: "flyingbird",
    description:
      "主打 IPLC/IEPL 专线与标准月付梯度的中高端机场，协议采用通用性极强的 Shadowsocks，不限制客户端同时在线设备数量。",
    officialUrl: "https://flyingbird.cc",
    startingPrice: 15,
    currency: "CNY",
    plans: [
      {
        name: "青铜套餐",
        price: 15,
        currency: "CNY",
        trafficGb: 100,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "不限设备数",
        verified: true,
        note: "每月重置 100GB，支持季付/半年付/年付折扣"
      },
      {
        name: "白银套餐",
        price: 30,
        currency: "CNY",
        trafficGb: 200,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "不限设备数",
        verified: true,
        note: "每月重置 200GB"
      },
      {
        name: "黄金套餐",
        price: 75,
        currency: "CNY",
        trafficGb: 500,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "不限设备数",
        verified: true,
        note: "每月重置 500GB"
      },
      {
        name: "钻石套餐",
        price: 150,
        currency: "CNY",
        trafficGb: 1000,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "不限设备数",
        verified: true,
        note: "每月重置 1000GB"
      }
    ],
    protocols: ["Shadowsocks (SS)"],
    regions: ["香港", "日本", "新加坡", "台湾", "美国", "英国", "土耳其", "马来西亚", "阿根廷"],
    deviceLimit: "不限制客户端同时在线设备数",
    aiSupport: ["公开资料显示支持 ChatGPT / OpenAI 等常用 AI 服务访问"],
    streamingSupport: ["公开资料显示支持 Netflix、Disney+、YouTube Premium 解锁"],
    advantages: [
      "套餐梯度规整（¥15/100GB 至 ¥150/1000GB），月付起步门槛低",
      "公开资料显示全节点接入 IPLC / IEPL 专线，且不限制在线设备数",
      "支持主流第三方客户端（Clash Verge Rev、Shadowrocket、Stash、v2rayNG 等）",
      "同时覆盖常用亚太/北美节点与土耳其、阿根廷等常用区服节点"
    ],
    disadvantages: [
      "常规每 GB 单价固定在 ¥0.15/GB，大流量档位没有额外阶梯单价优惠",
      "官方备用域名较多且易受屏蔽影响，存在仿冒钓鱼站风险",
      "未在本站完成独立实测，实际晚高峰表现需以个人月付试用为准"
    ],
    suitableFor: [
      "希望以 ¥15–¥30 月付预算体验专线机场的入门及常规用户",
      "多台设备（电脑、手机、平板、路由器）同时使用且不想受设备数限制的人群",
      "需要常用亚太节点搭配流媒体与 ChatGPT 日常访问的用户"
    ],
    sources: [
      "FlyingBird 公开套餐列表与多份社区机场资料汇总（核验日期：2026-12-02）"
    ],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "IPLC / IEPL 国际专线",
    paymentMethods: ["支付宝", "微信支付", "USDT"],
    unverifiedFields: [
      "各节点实时在线率及晚高峰实测延迟/带宽",
      "一次性不限时长流量包的具体最新售价"
    ],
    editorialSummary:
      "定价结构最直观的专线机场代表之一，¥15/100GB 月付配合不限设备数降低了试用门槛；但大流量下每 GB 成本保持线性，建议先月付验证本地网络适配度。"
  },
  {
    id: "flowercloud",
    name: "FlowerCloud (花云)",
    slug: "flowercloud",
    description:
      "老牌 IEPL 专线机场代表，采用国内双入口设计并配备“订阅开关”安全机制，兼顾常用地区与 30+ 冷门国家节点，适合注重隐私安全与多区域覆盖的用户。",
    officialUrl: "https://flowercloud.net",
    startingPrice: 39,
    currency: "CNY",
    plans: [
      {
        name: "Global Acceleration Air",
        price: 128,
        currency: "CNY",
        trafficGb: 20,
        multiplier: 1,
        billingCycle: "annual",
        deviceLimit: "仅限账号本人使用",
        verified: true,
        note: "年付专属，每月 20GB 流量（轻量保活向）"
      },
      {
        name: "Global Acceleration Lite",
        price: 39,
        currency: "CNY",
        trafficGb: 100,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "尚未核实",
        verified: true,
        note: "公开资料显示月流量为 100GB–150GB 区间"
      },
      {
        name: "Global Acceleration Plus",
        price: 58,
        currency: "CNY",
        trafficGb: 300,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "尚未核实",
        verified: true,
        note: "公开资料显示月流量为 300GB–400GB 区间"
      },
      {
        name: "Global Acceleration Max",
        price: 113,
        currency: "CNY",
        trafficGb: 1000,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "尚未核实",
        verified: true,
        note: "每月 1000GB，端口速率上限标注 1000Mbps"
      }
    ],
    protocols: ["Shadowsocks (SS)", "ShadowsocksR (SSR)", "Trojan"],
    regions: [
      "香港",
      "日本",
      "台湾",
      "新加坡",
      "美国",
      "韩国",
      "英/法/德/俄/土/阿/巴/澳/印等 30+ 国家与地区"
    ],
    deviceLimit: "Air 套餐标注限本人使用；其余套餐精确同时在线数尚未核实",
    aiSupport: ["公开资料显示支持 ChatGPT / AI 服务访问"],
    streamingSupport: ["公开资料显示支持 Netflix、Disney+、HBO 及网易云解锁"],
    advantages: [
      "老牌专线服务商，采用国内联通+移动双入口 IEPL 专线结构",
      "设有 0.2x 低倍率实验节点，合理使用可放大实际可用流量",
      "引入“订阅开关”安全机制，减少订阅链接泄露被滥用的风险",
      "Plus 与 Max 档位折算每 GB 成本较低，兼顾 30+ 国家地区节点"
    ],
    disadvantages: [
      "每次更新节点订阅需先登录后台手动开启订阅开关，对纯新手略显繁琐",
      "不同资料源中 Lite（100G–150G）与 Plus（300G–400G）流量描述存在小幅差异，需以官网结算页为准",
      "Max 套餐标注 1000Mbps 速率上限，且常规档位在线设备上限公开信息不够明确"
    ],
    suitableFor: [
      "注重账号与订阅安全、愿意配合开启订阅开关的进阶用户",
      "需要冷门国家节点或实验低倍率节点处理大流量任务的玩家",
      "联通或移动宽带为主、看重多入口冗余备份的用户"
    ],
    sources: [
      "FlowerCloud 公开套餐资料与多份技术博客整理记录（核验日期：2026-12-02）"
    ],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "国内双入口 + 全线 IEPL 专线（含部分 0.2x 实验节点）",
    paymentMethods: ["支付宝", "USDT"],
    unverifiedFields: [
      "Lite / Plus / Max 精确设备并发上限",
      "当前后台 Lite/Plus 确切流量配额以实时结算页为准",
      "晚高峰实测速率与丢包情况"
    ],
    editorialSummary:
      "在安全机制与双入口冗余方面很有特色的老牌 IEPL 服务商，Plus/Max 档位单价表现较好，但“订阅开关”操作习惯与设备上限需要在购买前提前确认。"
  }
];
