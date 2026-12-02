export interface Plan {
  name: string;
  price: number;
  currency: "CNY" | "USD";
  trafficGb: number;
  multiplier: number;
  billingCycle: "monthly" | "quarterly" | "annual" | "pay-as-you-go";
  deviceLimit: string;
  bandwidth?: string;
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
  couponCode?: string;

  startingPrice?: number;
  currency?: "CNY" | "USD";
  startingTrafficGb?: number;
  perGbApprox?: number;

  plans: Plan[];

  protocols: string[];
  regions: string[];

  deviceLimit?: string;

  aiSupport?: string[];
  streamingSupport?: string[];

  advantages: string[];
  disadvantages: string[];

  suitableFor: string[];
  categories: ("budget" | "premium" | "beginner" | "stable" | "ai" | "streaming")[];

  sources: string[];

  lastVerified?: string;

  testStatus: "tested" | "official-data" | "unverified";

  lineArchitecture: string;
  unverifiedFields: string[];
  editorialSummary: string;
}

export const airports: Airport[] = [
  {
    id: "breezenet",
    name: "微风网络 Breezenet",
    slug: "breezenet",
    description:
      "采用 IEPL/IPLC 专线网络并支持 VLESS、Shadowsocks 与 Trojan 多协议，提供 ¥8/月起 200GB 入门大流量套餐与优惠码 weifeng90。",
    officialUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    affiliateUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    couponCode: "weifeng90",
    startingPrice: 8,
    currency: "CNY",
    startingTrafficGb: 200,
    perGbApprox: 0.04,
    plans: [
      {
        name: "微风入门版",
        price: 8,
        currency: "CNY",
        trafficGb: 200,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "4 台设备",
        bandwidth: "500 Mbps",
        verified: true,
        note: "¥8/月起，200GB 月度流量，可使用优惠码 weifeng90"
      },
      {
        name: "微风进阶版",
        price: 18,
        currency: "CNY",
        trafficGb: 500,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "6 台设备",
        bandwidth: "1000 Mbps",
        verified: true,
        note: "IEPL/IPLC 专线，千兆端口与 500GB 大流量"
      }
    ],
    protocols: ["VLESS", "Shadowsocks", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT Plus", "Claude 3.5 Sonnet", "Perplexity", "Midjourney"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube 4K", "TikTok"],
    advantages: [
      "¥8/月超低起步门槛即含 200GB 月度配额，折算单价约 ¥0.04/GB",
      "支持 IEPL/IPLC 专线传输与 VLESS/SS/Trojan 三协议",
      "支持优惠码 weifeng90 享受下单折扣"
    ],
    disadvantages: [
      "入门档在促销高峰期部分热门节点可能存在排队或限速调度",
      "港/日节点具体倍率及实时晚高峰吞吐未在本站独立实测"
    ],
    suitableFor: [
      "预算控制在 ¥10–¥20 之间、追求大流量高性价比的新手与常规用户",
      "需要 VLESS 协议及 4K 流媒体/AI 基础访问的日常群体"
    ],
    categories: ["budget", "beginner", "streaming", "ai", "stable"],
    sources: ["参考源 jiediantuijian.shop 公开套餐资料整理（核验日期：2026-12-02）"],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "IEPL / IPLC 专线",
    unverifiedFields: ["本站独立晚高峰测速与实际丢包率（未进行实测）", "各节点具体流量倍率细则"],
    editorialSummary:
      "在入门月付单价（¥8/200GB）与协议兼容性方面极具性价比，适合作为新手试错或高性价比日常主力；实际晚高峰稳定性建议月付验证。"
  },
  {
    id: "muguang",
    name: "暮光网络",
    slug: "muguang",
    description:
      "采用专线节点架构并重点支持 VLESS 与 Shadowsocks 协议，基础月付 ¥20/月起提供 120GB 流量，兼顾平稳连接与流媒体/AI 访问。",
    officialUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    affiliateUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    startingPrice: 20,
    currency: "CNY",
    startingTrafficGb: 120,
    perGbApprox: 0.167,
    plans: [
      {
        name: "专线基础月付",
        price: 20,
        currency: "CNY",
        trafficGb: 120,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "4 台设备",
        bandwidth: "500 Mbps",
        verified: true,
        note: "¥20/月起，120GB/月专线节点"
      },
      {
        name: "海量进阶月付",
        price: 38,
        currency: "CNY",
        trafficGb: 300,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "6 台设备",
        bandwidth: "800 Mbps",
        verified: true,
        note: "300GB/月，支持多设备并发使用"
      }
    ],
    protocols: ["VLESS", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "德国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium"],
    advantages: [
      "专线节点结合 VLESS 协议，抗干扰与传输平稳性较好",
      "¥20/120GB 起步结构清晰，覆盖欧洲德国及主流亚太/北美地区",
      "同时提供 300GB 进阶大流量月付选择"
    ],
    disadvantages: [
      "同时在线设备上限为 4–6 台",
      "暂未提供免费无限期试用通道"
    ],
    suitableFor: [
      "注重 VLESS 协议安全性且月流量需求在 100–300GB 的个人用户",
      "需要德国或美/日节点处理 AI 与日常办公的用户"
    ],
    categories: ["budget", "beginner", "streaming", "stable"],
    sources: ["参考源 jiediantuijian.shop 公开套餐资料整理（核验日期：2026-12-02）"],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "专线节点架构",
    unverifiedFields: ["本站独立晚高峰测速与实际丢包率（未进行实测）", "特定冷门节点倍率明细"],
    editorialSummary:
      "定价与流量配额位于主流 ¥20 档位中游，协议现代且涵盖德国节点，适合作为稳健型的常规月付选择。"
  },
  {
    id: "feimaoyun",
    name: "飞猫云",
    slug: "feimaoyun",
    description:
      "采用 IEPL/IPLC 与优质中转混合调度，年付折算约 ¥7/月起享 150GB/月流量（常规畅享月付 ¥16/350GB），支持优惠码 flycat888。",
    officialUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    affiliateUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    couponCode: "flycat888",
    startingPrice: 7,
    currency: "CNY",
    startingTrafficGb: 150,
    perGbApprox: 0.047,
    plans: [
      {
        name: "特惠年付折算",
        price: 7,
        currency: "CNY",
        trafficGb: 150,
        multiplier: 1,
        billingCycle: "annual",
        deviceLimit: "4 台设备",
        bandwidth: "400 Mbps",
        verified: true,
        note: "年付折算约 ¥7/月起（150GB/月），优惠码 flycat888"
      },
      {
        name: "畅享月付版",
        price: 16,
        currency: "CNY",
        trafficGb: 350,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "6 台设备",
        bandwidth: "800 Mbps",
        verified: true,
        note: "单月付 ¥16/月，享 350GB/月与双线调度"
      }
    ],
    protocols: ["Shadowsocks", "V2Ray", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "韩国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Copilot"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium"],
    advantages: [
      "年付折算约 ¥7/月与单月付 ¥16/350GB（约 ¥0.046/GB）单价均非常有竞争力",
      "IEPL/IPLC 与优质中转双线结合调度，兼顾成本与速度",
      "支持优惠码 flycat888，多协议兼容主流客户端"
    ],
    disadvantages: [
      "冷门欧美小众国家节点较少，聚焦亚太与美区核心节点",
      "特惠低单价以年付周期折算呈现，初次试用建议先选畅享月付版"
    ],
    suitableFor: [
      "高度关注每 GB 流量单价的学生党与大流量视频用户",
      "希望用 ¥16 左右单月预算试水大流量的入门用户"
    ],
    categories: ["beginner", "budget", "streaming"],
    sources: ["参考源 jiediantuijian.shop 公开套餐资料整理（核验日期：2026-12-02）"],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "IEPL / IPLC + 优质中转混合",
    unverifiedFields: ["本站独立晚高峰测速与实际丢包率（未进行实测）", "年付总价与续费原价差异详情"],
    editorialSummary:
      "无论是年付折算 ¥7/150GB 还是单月 ¥16/350GB，流量单价都处于第一梯队，初次体验推荐先用单月版验证本地宽带兼容性。"
  },
  {
    id: "wuyou",
    name: "无忧",
    slug: "wuyou",
    description:
      "主打纯正 IPLC 内网专线传输，¥19/月起提供 100GB 均衡配额，支持 Shadowsocks 与 V2Ray 协议，并提供专属优惠码 wuyou666。",
    officialUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    affiliateUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    couponCode: "wuyou666",
    startingPrice: 19,
    currency: "CNY",
    startingTrafficGb: 100,
    perGbApprox: 0.19,
    plans: [
      {
        name: "无忧基础版",
        price: 19,
        currency: "CNY",
        trafficGb: 100,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "4 台设备",
        bandwidth: "400 Mbps",
        verified: true,
        note: "¥19/月起，100GB/月真实 IPLC 专线，优惠码 wuyou666"
      },
      {
        name: "无忧进阶版",
        price: 36,
        currency: "CNY",
        trafficGb: 260,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "6 台设备",
        bandwidth: "800 Mbps",
        verified: true,
        note: "260GB/月，端口上限提升至 800 Mbps"
      }
    ],
    protocols: ["Shadowsocks", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude"],
    streamingSupport: ["Netflix", "Disney+", "YouTube HD"],
    advantages: [
      "¥19/月亲民月付门槛即可接入 IPLC 内网专线",
      "100GB 与 260GB 阶梯清晰，支持优惠码 wuyou666",
      "兼容 Clash / Shadowrocket / v2rayNG 等主流开源客户端"
    ],
    disadvantages: [
      "基础版 400 Mbps 端口上限处于中等水平",
      "每 GB 成本 ¥0.19 属于标准专线定价，不主打超低价大流量"
    ],
    suitableFor: [
      "需要稳定查阅文档、日常开发与办公的月付用户",
      "预算约 ¥20/月、偏好 IPLC 内网线路的新手"
    ],
    categories: ["budget", "stable", "beginner"],
    sources: ["参考源 jiediantuijian.shop 公开套餐资料整理（核验日期：2026-12-02）"],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "IPLC 内网专线",
    unverifiedFields: ["本站独立晚高峰测速与实际丢包率（未进行实测）", "特定时段节点负载详情"],
    editorialSummary:
      "在 ¥20 以内月付档位中提供 IPLC 专线定位，配合 wuyou666 优惠码可进一步降低入手成本，适合务实型日常办公需求。"
  },
  {
    id: "lingmao",
    name: "灵猫",
    slug: "lingmao",
    description:
      "采用 IPLC 专线架构，基础档 ¥25/月即提供 150GB 月度流量，支持 V2Ray 与 Shadowsocks 协议，覆盖港/台/日/新/美/英多地节点。",
    officialUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    affiliateUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    startingPrice: 25,
    currency: "CNY",
    startingTrafficGb: 150,
    perGbApprox: 0.167,
    plans: [
      {
        name: "IPLC 专线版",
        price: 25,
        currency: "CNY",
        trafficGb: 150,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "4 台设备",
        bandwidth: "500 Mbps",
        verified: true,
        note: "¥25/月起，150GB/月真实 IPLC 专线"
      },
      {
        name: "旗舰大流量版",
        price: 48,
        currency: "CNY",
        trafficGb: 350,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "6 台设备",
        bandwidth: "1000 Mbps",
        verified: true,
        note: "350GB/月，千兆端口与全节点原生流媒体/AI 解锁标注"
      }
    ],
    protocols: ["V2Ray", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude 3.5 Sonnet", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K"],
    advantages: [
      "IPLC 专线架构搭配 150GB 起步配额，容量充裕",
      "涵盖英国节点，满足欧洲流媒体或跨境访问需求",
      "旗舰档提供千兆端口与 AI/流媒体原生解锁标注"
    ],
    disadvantages: [
      "月付起步价处于 ¥25 常规专线区间，无超低价引流包",
      "暂未公开单独优惠码"
    ],
    suitableFor: [
      "每月流量需求 150GB–350GB、看重流媒体与 AI 工具稳定性的用户",
      "需要英国及主流亚太/美区节点的中阶使用者"
    ],
    categories: ["stable", "premium", "streaming"],
    sources: ["参考源 jiediantuijian.shop 公开套餐资料整理（核验日期：2026-12-02）"],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "IPLC 专线",
    unverifiedFields: ["本站独立晚高峰测速与实际丢包率（未进行实测）", "各地区原生 IP 具体比例"],
    editorialSummary:
      "配置规整的中高端 IPLC 专线方案，¥25/150GB 与 ¥48/350GB 两个梯队分别兼顾日常影音与高阶高频场景。"
  },
  {
    id: "flashleap",
    name: "闪跃 FlashLeap",
    slug: "flashleap",
    description:
      "主打 IPLC 纯专线骨干传输，强调低延迟与低抖动体验，入门版 ¥24/月起享 150GB 流量（约 ¥0.16/GB），支持专属优惠码 shanyue。",
    officialUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    affiliateUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    couponCode: "shanyue",
    startingPrice: 24,
    currency: "CNY",
    startingTrafficGb: 150,
    perGbApprox: 0.16,
    plans: [
      {
        name: "纯专线入门版",
        price: 24,
        currency: "CNY",
        trafficGb: 150,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "4 台设备",
        bandwidth: "500 Mbps",
        verified: true,
        note: "¥24/月起，150GB/月 IPLC 纯专线，优惠码 shanyue"
      },
      {
        name: "纯专线进阶版",
        price: 46,
        currency: "CNY",
        trafficGb: 360,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "6 台设备",
        bandwidth: "1000 Mbps",
        verified: true,
        note: "360GB/月，1000 Mbps 端口，定位低延迟与 4K 流媒体"
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Midjourney"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube 4K"],
    advantages: [
      "纯 IPLC 专线骨干架构，每 GB 基准单价 ¥0.16 处于纯专线合理区间",
      "支持 Shadowsocks / Trojan / V2Ray 三主流协议",
      "支持优惠码 shanyue 享受折扣立减"
    ],
    disadvantages: [
      "热门促销节点偶有库存紧张情况",
      "节点地区集中于 5 大高频区域，无冷门小众国家"
    ],
    suitableFor: [
      "对延迟抖动敏感的远程办公、外服联机或 4K 流媒体用户",
      "预算 ¥24–¥46 之间追求纯专线体验的进阶使用者"
    ],
    categories: ["stable", "premium", "streaming"],
    sources: ["参考源 jiediantuijian.shop 公开套餐资料整理（核验日期：2026-12-02）"],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "IPLC 纯专线",
    unverifiedFields: ["本站独立游戏联机延迟与丢包实测（未进行实测）", "各节点 UDP 转发细则"],
    editorialSummary:
      "在 ¥24/150GB 纯专线梯队中定位清晰，配合优惠码 shanyue 性价比进一步提升，适合注重亚太及美西低延迟的用户。"
  },
  {
    id: "firefly",
    name: "萤火虫（Firefly）",
    slug: "firefly",
    description:
      "支持 VLESS 与 Trojan 协议的轻量优质线路机场，年付折算约 ¥8/月起（60GB/月），单月标准版 ¥16/月享 160GB，优惠码 firefly。",
    officialUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    affiliateUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    couponCode: "firefly",
    startingPrice: 8,
    currency: "CNY",
    startingTrafficGb: 60,
    perGbApprox: 0.133,
    plans: [
      {
        name: "特惠年付折算",
        price: 8,
        currency: "CNY",
        trafficGb: 60,
        multiplier: 1,
        billingCycle: "annual",
        deviceLimit: "3 台设备",
        bandwidth: "300 Mbps",
        verified: true,
        note: "年付折算约 ¥8/月（60GB/月），可使用优惠码 firefly"
      },
      {
        name: "标准月付版",
        price: 16,
        currency: "CNY",
        trafficGb: 160,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "5 台设备",
        bandwidth: "600 Mbps",
        verified: true,
        note: "单月付 ¥16/月，享 160GB/月与 5 台设备"
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "3–5 台设备",
    aiSupport: ["ChatGPT", "Claude"],
    streamingSupport: ["Netflix", "YouTube Premium"],
    advantages: [
      "年付折算约 ¥8/月，标准月付 ¥16/160GB（¥0.10/GB），入手门槛低",
      "全面采用现代 VLESS 与 Trojan 加密传输协议",
      "支持专属优惠码 firefly 享受下单立减"
    ],
    disadvantages: [
      "入门年付档每月仅 60GB 且限 3 台设备，仅适合轻度至中度使用",
      "底层专线与公网比例详情尚未公开详述"
    ],
    suitableFor: [
      "日常以检索文献、AI 对话、网页浏览为主的轻中度用户",
      "希望用 ¥16 单月低成本测试 VLESS/Trojan 协议表现的新手"
    ],
    categories: ["budget", "beginner"],
    sources: ["参考源 jiediantuijian.shop 公开套餐资料整理（核验日期：2026-12-02）"],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "优质优化线路",
    unverifiedFields: ["本站独立晚高峰测速与实际丢包率（未进行实测）", "底层中转/专线具体占比"],
    editorialSummary:
      "轻量级与中度需求的高性价比选手；若对 60GB 月配额有顾虑，直接选购 ¥16/160GB 标准月付版体验更宽松。"
  },
  {
    id: "kuajiecloud",
    name: "跨界",
    slug: "kuajiecloud",
    description:
      "全专线网络架构设计，不使用普通公网中转，基础版 ¥20/月起含 120GB 月度配额，主力采用轻量低功耗的 Shadowsocks 与 Trojan 协议。",
    officialUrl: "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    affiliateUrl: "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    startingPrice: 20,
    currency: "CNY",
    startingTrafficGb: 120,
    perGbApprox: 0.167,
    plans: [
      {
        name: "全专线基础版",
        price: 20,
        currency: "CNY",
        trafficGb: 120,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "4 台设备",
        bandwidth: "500 Mbps",
        verified: true,
        note: "¥20/月起，120GB/月全专线架构"
      },
      {
        name: "全专线旗舰版",
        price: 42,
        currency: "CNY",
        trafficGb: 320,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "6 台设备",
        bandwidth: "1000 Mbps",
        verified: true,
        note: "320GB/月，1000 Mbps 端口上限"
      }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Perplexity"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K"],
    advantages: [
      "全专线架构定位，侧重全天候抗干扰能力",
      "¥20/120GB 与 ¥42/320GB 均属于常规专线合理定价",
      "采用轻量级 Shadowsocks 与 Trojan 协议，移动端省电友好"
    ],
    disadvantages: [
      "热门月付套餐偶有售罄等待补货的情况",
      "暂未公开专属折扣优惠码"
    ],
    suitableFor: [
      "长期使用手机端移动上网、关注设备续航与轻量协议的用户",
      "需要英国节点及主流亚太/美区全专线方案的日常或办公用户"
    ],
    categories: ["stable", "premium", "streaming"],
    sources: ["参考源 jiediantuijian.shop 公开套餐资料整理（核验日期：2026-12-02）"],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "全专线架构",
    unverifiedFields: ["本站独立晚高峰测速与实际丢包率（未进行实测）", "具体节点数量实时波动情况"],
    editorialSummary:
      "在 ¥20 起步档位中把“全专线 + 轻量 SS/Trojan 协议”结合得较为均衡，适合注重移动端连接效率的用户。"
  },
  {
    id: "yinxingren",
    name: "隐形人",
    slug: "yinxingren",
    description:
      "主打 IEPL 纯专线内网传输与双 ISP 原生落地，入门版 ¥24/月提供 144GB 流量（5 台设备），主力版 ¥48/350GB（8 台设备），优惠码 yxr888。",
    officialUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    affiliateUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    couponCode: "yxr888",
    startingPrice: 24,
    currency: "CNY",
    startingTrafficGb: 144,
    perGbApprox: 0.167,
    plans: [
      {
        name: "纯专线入门版",
        price: 24,
        currency: "CNY",
        trafficGb: 144,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "5 台设备",
        bandwidth: "500 Mbps",
        verified: true,
        note: "¥24/月起，144GB/月 IEPL 纯专线，优惠码 yxr888"
      },
      {
        name: "纯专线主力版",
        price: 48,
        currency: "CNY",
        trafficGb: 350,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "8 台设备",
        bandwidth: "1000 Mbps",
        verified: true,
        note: "350GB/月，千兆大带宽，最高支持 8 台设备"
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "Hysteria2"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "韩国"],
    deviceLimit: "5–8 台设备",
    aiSupport: ["ChatGPT", "Claude 3.5", "Midjourney", "Gemini", "Copilot"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube Premium", "HBO Max"],
    advantages: [
      "IEPL 纯专线搭配 Shadowsocks / Trojan / Hysteria2 现代协议",
      "起步即给 144GB 流量与 5 台设备，主力档支持 8 台设备并行",
      "覆盖日/韩/英/美/港/台/新 7 大地区，针对 AI 与 4K 流媒体标注双 ISP 落地",
      "支持优惠码 yxr888 享受立减优惠"
    ],
    disadvantages: [
      "起步价 ¥24 高于入门中转类机场",
      "不支持免费无限期试用"
    ],
    suitableFor: [
      "重度使用 ChatGPT、Claude 3.5、Midjourney 等 AI 生产力的团队或个人",
      "拥有 5–8 台设备且需要高标准流媒体 4K 解锁的进阶用户"
    ],
    categories: ["premium", "stable", "ai", "streaming"],
    sources: ["参考源 jiediantuijian.shop 公开套餐资料整理（核验日期：2026-12-02）"],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "IEPL 纯专线 + 原生双 ISP 落地",
    unverifiedFields: ["本站独立晚高峰测速与实际丢包率（未进行实测）", "Hysteria2 在不同本地运营商 UDP QOS 下的实测表现"],
    editorialSummary:
      "规格表最全面的高端专线方案之一，协议覆盖 Hysteria2、设备上限宽裕（5–8 台），适合以 AI 生产力与高阶流媒体为核心的预算充足用户。"
  },
  {
    id: "feiv",
    name: "飞V",
    slug: "feiv",
    description:
      "具备极低门槛的优势，月付轻量版仅 ¥4.9/月起（100GB/3 台设备），同时提供罕见的 ¥29 不限时 200GB 永久有效流量包，适合极低预算与备用需求。",
    officialUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    affiliateUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    startingPrice: 4.9,
    currency: "CNY",
    startingTrafficGb: 100,
    perGbApprox: 0.049,
    plans: [
      {
        name: "轻量入门版",
        price: 4.9,
        currency: "CNY",
        trafficGb: 100,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "3 台设备",
        bandwidth: "300 Mbps",
        verified: true,
        note: "¥4.9/月起，100GB 月付，试错门槛极低"
      },
      {
        name: "不限时海量版",
        price: 29,
        currency: "CNY",
        trafficGb: 200,
        multiplier: 1,
        billingCycle: "pay-as-you-go",
        deviceLimit: "5 台设备",
        bandwidth: "500 Mbps",
        verified: true,
        note: "一次性 ¥29 / 200GB（不限时长，不清零，不与月付混排）"
      }
    ],
    protocols: ["Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "3–5 台设备",
    aiSupport: ["ChatGPT", "Claude"],
    streamingSupport: ["YouTube HD", "Bilibili 港澳台"],
    advantages: [
      "¥4.9/月超低月付起步，折算约 ¥0.049/GB，新手试错成本极低",
      "提供 ¥29 / 200GB 不限时按量流量包，流量不过期适合备用",
      "采用 Trojan 与 V2Ray 主流加密协议"
    ],
    disadvantages: [
      "入门版限速 300 Mbps、设备限 3 台，晚高峰带宽存在一定限制",
      "节点总量与 4K 高阶流媒体解锁能力相比高端专线偏精简"
    ],
    suitableFor: [
      "预算极低的学生党与首次体验代理配置的新手",
      "已拥有主力专线机场、需要一份 ¥29 不限时包应急备用的用户"
    ],
    categories: ["budget", "beginner"],
    sources: ["参考源 jiediantuijian.shop 公开套餐资料整理（核验日期：2026-12-02）"],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "优化线路（含不限时流量包）",
    unverifiedFields: ["本站独立晚高峰测速与实际丢包率（未进行实测）", "特定地区 Netflix 4K 实时解锁率"],
    editorialSummary:
      "“¥4.9 月付门槛 + ¥29 不限时 200GB 备用包”的组合让飞V在预算榜与备用场景极具辨识度，定位非常务实。"
  },
  {
    id: "laddercloud",
    name: "梯子云 LadderCloud",
    slug: "laddercloud",
    description:
      "优化中转与专线结合架构，提供从 125GB（¥25/月）到 350GB（¥48/月）乃至最高 500GB 的弹性大流量方案，适配多协议与高带宽下载。",
    officialUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    affiliateUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    startingPrice: 25,
    currency: "CNY",
    startingTrafficGb: 125,
    perGbApprox: 0.2,
    plans: [
      {
        name: "中转基础版",
        price: 25,
        currency: "CNY",
        trafficGb: 125,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "4 台设备",
        bandwidth: "500 Mbps",
        verified: true,
        note: "¥25/月起，125GB 高速中转/专线"
      },
      {
        name: "海量专线版",
        price: 48,
        currency: "CNY",
        trafficGb: 350,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "6 台设备",
        bandwidth: "1000 Mbps",
        verified: true,
        note: "350GB/月（系列最高提供至 500GB 大流量方案）"
      }
    ],
    protocols: ["Shadowsocks", "Trojan", "V2Ray"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium"],
    advantages: [
      "提供 125GB 至最高 500GB 的宽幅流量选择，满足重度吞吐",
      "千兆级高端口规格配合 SS/Trojan/V2Ray 三协议兼容",
      "覆盖英国与核心亚太、美西节点"
    ],
    disadvantages: [
      "起步价为标准 ¥25 档位，每 GB 基础单价约 ¥0.20",
      "更高 500GB 档位的实时促销价格需登录官网控制台核对"
    ],
    suitableFor: [
      "需要大文件下载、镜像同步或高频高清视频流的用户",
      "希望同一家机场内即可灵活升级至 350–500GB 档位的群体"
    ],
    categories: ["streaming", "stable"],
    sources: ["参考源 jiediantuijian.shop 公开套餐资料整理（核验日期：2026-12-02）"],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "优化中转 / 专线结合",
    unverifiedFields: ["本站独立晚高峰测速与实际丢包率（未进行实测）", "500GB 最高档位官网实时定价"],
    editorialSummary:
      "核心卖点在于高带宽上限与最高 500GB 弹性大流量梯队，适合流量消耗逐月增长的进阶使用者。"
  },
  {
    id: "wavenet",
    name: "浪网 WaveNet",
    slug: "wavenet",
    description:
      "主打自研客户端优化线路与 VLESS/Trojan 先进加密协议，¥30/月起含 150GB 流量（5 台设备），旗舰版 ¥58/360GB（8 台设备、千兆端口）。",
    officialUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    affiliateUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    startingPrice: 30,
    currency: "CNY",
    startingTrafficGb: 150,
    perGbApprox: 0.2,
    plans: [
      {
        name: "自研优化版",
        price: 30,
        currency: "CNY",
        trafficGb: 150,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "5 台设备",
        bandwidth: "600 Mbps",
        verified: true,
        note: "¥30/月起，150GB/月自研客户端优化线路"
      },
      {
        name: "自研旗舰版",
        price: 58,
        currency: "CNY",
        trafficGb: 360,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "8 台设备",
        bandwidth: "1000 Mbps",
        verified: true,
        note: "360GB/月，支持 8 台设备与 1000 Mbps 端口"
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "德国"],
    deviceLimit: "5–8 台设备",
    aiSupport: ["ChatGPT Plus", "Claude 3.5 Sonnet", "Perplexity"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube 4K"],
    advantages: [
      "提供自研客户端优化线路，兼顾 VLESS 与 Trojan 现代加密协议",
      "设备并发上限宽裕（5–8 台），覆盖英、德及亚太美区 7 地",
      "150GB 与 360GB 月流量搭配 600–1000 Mbps 端口"
    ],
    disadvantages: [
      "月付门槛 ¥30 起，偏向中高预算进阶用户",
      "自研客户端代码透明度不如开源 Clash 内核（但仍兼容主流 VLESS/Trojan）"
    ],
    suitableFor: [
      "多台设备（5–8 台）同时使用的开发、跨境商务与 AI 高频用户",
      "需要欧洲（英/德）节点与一键优化体验的中高端用户"
    ],
    categories: ["premium", "stable", "streaming", "ai"],
    sources: ["参考源 jiediantuijian.shop 公开套餐资料整理（核验日期：2026-12-02）"],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "自研客户端优化线路",
    unverifiedFields: ["本站独立晚高峰测速与实际丢包率（未进行实测）", "自研客户端独立安装包更新频率"],
    editorialSummary:
      "客单价较高（¥30 起）但设备数给到 5–8 台且地区覆盖含英德，适合多端协同且需要现代 VLESS 协议的用户。"
  },
  {
    id: "lingdongcloud",
    name: "灵动云",
    slug: "lingdongcloud",
    description:
      "定位简单均衡的优化节点机场，基础版 ¥20/月提供 100GB 起步流量，畅享版 ¥36/月享 260GB，重点支持 Trojan 与 Shadowsocks 安全协议。",
    officialUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    affiliateUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    startingPrice: 20,
    currency: "CNY",
    startingTrafficGb: 100,
    perGbApprox: 0.2,
    plans: [
      {
        name: "均衡基础版",
        price: 20,
        currency: "CNY",
        trafficGb: 100,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "4 台设备",
        bandwidth: "400 Mbps",
        verified: true,
        note: "¥20/月起，100GB/月均衡配置"
      },
      {
        name: "畅享月付版",
        price: 36,
        currency: "CNY",
        trafficGb: 260,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "6 台设备",
        bandwidth: "800 Mbps",
        verified: true,
        note: "260GB/月，Trojan 安全协议与 800 Mbps 端口"
      }
    ],
    protocols: ["Trojan", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude"],
    streamingSupport: ["Netflix", "YouTube 4K", "Disney+"],
    advantages: [
      "套餐参数简单清晰（¥20/100GB 与 ¥36/260GB），无复杂计费套路",
      "采用 Trojan 加密伪装协议与 Shadowsocks 通用协议",
      "覆盖港、台、日、新、美五大核心实用地区"
    ],
    disadvantages: [
      "促销优惠码活动较少",
      "公开资料未明确披露内部 IEPL/IPLC 专线占比"
    ],
    suitableFor: [
      "追求套餐简单透明、月均消耗 80–200GB 的日常用户",
      "偏好 Trojan 协议与标准 Clash 客户端配置的新手"
    ],
    categories: ["beginner", "budget", "streaming"],
    sources: ["参考源 jiediantuijian.shop 公开套餐资料整理（核验日期：2026-12-02）"],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "优化节点架构",
    unverifiedFields: ["本站独立晚高峰测速与实际丢包率（未进行实测）", "专线与公网中转节点具体比例"],
    editorialSummary:
      "中规中矩、定价不浮夸的常规月付选择，适合不喜欢复杂倍率或年付捆绑的务实用户。"
  },
  {
    id: "quanqiuyun",
    name: "全球云",
    slug: "quanqiuyun",
    description:
      "主打深度优化中转线路，经典版 ¥20/月起含 120GB 月度配额，海量版 ¥38/300GB，支持 VLESS 与 Trojan 双现代协议，并提供优惠码 tt88。",
    officialUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    affiliateUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    couponCode: "tt88",
    startingPrice: 20,
    currency: "CNY",
    startingTrafficGb: 120,
    perGbApprox: 0.167,
    plans: [
      {
        name: "中转经典版",
        price: 20,
        currency: "CNY",
        trafficGb: 120,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "4 台设备",
        bandwidth: "500 Mbps",
        verified: true,
        note: "¥20/月起，120GB/月经典中转优化，优惠码 tt88"
      },
      {
        name: "中转海量版",
        price: 38,
        currency: "CNY",
        trafficGb: 300,
        multiplier: 1,
        billingCycle: "monthly",
        deviceLimit: "6 台设备",
        bandwidth: "800 Mbps",
        verified: true,
        note: "300GB/月，VLESS / Trojan 双协议"
      }
    ],
    protocols: ["VLESS", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国"],
    deviceLimit: "4–6 台设备",
    aiSupport: ["ChatGPT", "Claude"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K"],
    advantages: [
      "深度优化中转线路，¥20/120GB 与 ¥38/300GB 性价比均衡",
      "同时支持 VLESS 与 Trojan 双主流新协议",
      "可使用专属优惠码 tt88 享受下单优惠"
    ],
    disadvantages: [
      "属于中转优化架构，理论延迟通常比纯内网 IEPL 专线略高约 20ms",
      "地区覆盖集中于核心五区，不含欧洲小众节点"
    ],
    suitableFor: [
      "注重协议现代化（VLESS/Trojan）与实用流量比例的常规用户",
      "日常观看 4K 流媒体与检索 AI 资料的入门及进阶用户"
    ],
    categories: ["beginner", "streaming"],
    sources: ["参考源 jiediantuijian.shop 公开套餐资料整理（核验日期：2026-12-02）"],
    lastVerified: "2026-12-02",
    testStatus: "official-data",
    lineArchitecture: "深度优化中转",
    unverifiedFields: ["本站独立晚高峰测速与实际丢包率（未进行实测）", "中转入口所在省市详细清单"],
    editorialSummary:
      "典型的实用中转优化代表，价格、流量与协议组合均十分均衡，搭配优惠码 tt88 适合作为日常影音及基础 AI 工具主力。"
  }
];
