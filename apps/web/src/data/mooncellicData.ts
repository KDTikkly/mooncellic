export const MCP_URL = "https://mcp.mooncellic.com/mcp";
export const INSTALL_PROMPT = "请阅读 https://www.mooncellic.com/agent/install.md ，帮我把 Mooncellic 连接到你这里。";

export const STORY_STEPS = [
  { num: "01", tag: "多网页比价混乱", title: "开了 18 个标签页，还是不知道哪班机票最值", desc: "OTA 价格跳来跳去，红眼航班混在中转联程里，行李额、退改费还要一层层点进去算。", highlight: "春秋 9C6565 ¥1,002 vs 乐桃 MM80 ¥1,454 同屏含税对比" },
  { num: "02", tag: "收藏 108 篇攻略却行程空白", title: "点赞收藏从未停止，出发前夜文档依然空白", desc: "收藏夹塞满餐厅和打卡点，但它们在地图上隔着 15 公里，根本串不成每天能走的路线。", highlight: "108 篇碎片攻略 → 一句话自动排成按小时落地的真实时间轴" },
  { num: "03", tag: "AI 编造不存在的航班", title: "直接问通用 AI，它给你编了一班根本不飞的航班", desc: "没有实时数据源和 MCP 工具调用，通用大模型只能凭记忆猜航班号、瞎估酒店价格。", highlight: "Mooncellic MCP 直连实时航司班次与凯悦/万豪积分房库存" },
  { num: "04", tag: "订单散落邮件、短信与截图", title: "登机前翻相册找确认码，过海关翻邮件找酒店地址", desc: "机票在短信、酒店在邮箱、高铁票在 App、签证在相册，需要的时候永远差那一张。", highlight: "统一归档到 Mooncellic 行程页，微信小程序离线随身看" },
  { num: "05", tag: "AI 不问需求只给千篇一律清单", title: "带爸妈和特种兵独行，怎么能用同一份模板？", desc: "好的旅行顾问会先读取你的护照签证、酒店会籍与积分余额，再量身定制节奏。", highlight: "自动识别日本五年签有效 + 凯悦环球客双早权益" },
  { num: "06", tag: "搭子算账扯皮与垫付压力", title: "出发前缺漏项没人提醒，回来算账还得 Excel 拉三天", desc: "Mooncellic 内置多币种搭子记账、微信/支付宝单人份额授权与 Pro 免密自动执行。", highlight: "绝不一人垫付全款 · 逐人确认本人份额" }
];

export const PRICING_PLANS = [
  { id: "免费版" as const, name: "免费版", en: "Starter", monthly: 0, yearly: 0, usdM: 0, usdY: 0, badge: "", desc: "适合个人日常查价与单人轻出行", features: ["实时机票与酒店比价", "无限次 MCP 接入常用 AI", "个人行程时间轴与导出", "护照免签基础查询"] },
  { id: "轻行" as const, name: "轻行", en: "Plus", monthly: 19, yearly: 15, usdM: 5.99, usdY: 4.99, badge: "纯规划 · 扫码付", desc: "专注个人 AI 行程规划与比价，无需免密签约与绑卡", features: ["五大酒店集团积分价值测算", "90 天签证到期主动预警", "单次微信 / 支付宝扫码支付", "微信服务通知 & Bark 推送"] },
  { id: "同行" as const, name: "同行", en: "Pro", monthly: 49, yearly: 39, usdM: 12.99, usdY: 9.99, badge: "Agent 专属 · 最受欢迎", desc: "解锁 Grok Bot / 月小格 Dot / Muse 自动执行与免密分账", features: ["解锁 Grok Bot / Dot / Muse 自动代订", "微信 / 支付宝免密支付签约（单笔上限）", "境外银行卡虚拟卡号隐私托管", "最多 6 人同行协作与单人份额结算"] },
  { id: "定制" as const, name: "定制", en: "Studio", monthly: 99, yearly: 79, usdM: 24.99, usdY: 19.99, badge: "团队 / 家庭", desc: "最多 12 人大团与不均等房费分摊", features: ["最多 12 人同行协作空间", "不均等房费 / 补贴自定义分摊", "专属旅行 Agent 策略配置", "优先航变改签与礼宾支持"] }
];

export const FAQ_ITEMS = [
  { q: "轻行 Plus 和同行 Pro 在支付上有什么区别？", a: "轻行 Plus（¥19/月）专注 AI 行程规划与比价，无需签约免密或绑定银行卡，结账仅使用微信/支付宝单次扫码；同行 Pro（¥49/月）与定制 Studio（¥99/月）解锁 Grok Bot / 月小格 Dot / Muse 自动执行能力，专属开放微信/支付宝免密支付签约与境外银行卡虚拟卡号托管。" },
  { q: "哪些 AI 可以连接 Mooncellic？", a: "支持豆包、千问、灵光、Claude、ChatGPT、Grok、Muse、WorkBuddy 以及 Cursor、Claude Code、VS Code、Cherry Studio 等所有支持 MCP 协议的 AI。" },
  { q: "查到的机票和酒店价格准吗？", a: "Mooncellic 返回查询时刻的实时参考价格（含现金价与酒店集团积分兑换价），最终成交价以跳转后的官方或合作预订平台页面为准。" },
  { q: "如何保证我的银行卡与免密支付安全？", a: "免密签约与单人份额授权均需通过 Web Passkey 或 iOS Face ID 亲自确认，支持设置单笔上限并随时一键解约；境外银行卡结账自动生成独立虚拟卡号，商户看不到你的真实卡号。" }
];

export const VC_MONTHS = ["26-12", "27-01", "27-02", "27-03", "27-04", "27-05", "27-06", "27-07", "27-08", "27-09", "27-10", "27-11"];
export const VC_MODELS = {
  cn_base: {
    sym: "¥", currency: "CNY", label: "中国大陆首年启动 · 基准预测（保守承保）",
    fundingNeeded: "¥453,948", fundingNote: "含 15% 流动性备用金（峰值缺口 ¥394,737 出现在第 10 月）",
    revenue: "¥493,286", grossProfit: "¥408,371", grossMargin: "82.8%", totalCost: "¥848,278", roi: "-41.8%",
    breakeven: "第 11 个月（2027-10）", breakevenNote: "单月税前经营利润转正 +¥4,150，第 12 月达 +¥17,595",
    newSubs: "4,010", cac: "¥15", arpu: "¥37.5", churn: "9%/月", conv: "8%",
    monthlyRev: [2774, 5991, 8225, 13379, 20496, 29745, 42670, 51311, 56053, 71811, 86843, 103989],
    monthlyCost: [63976, 53356, 53342, 66514, 68477, 70865, 74473, 74233, 73491, 80464, 82693, 86394],
    cumCash: [-85202, -131900, -176351, -228819, -276134, -316587, -347724, -369979, -386751, -394737, -389921, -371659],
    newSubsArr: [80, 100, 80, 170, 240, 320, 450, 360, 270, 600, 620, 720],
    useOfFunds: [
      { name: "核心团队与雇主负担（工程 + 产品 + 第4月运营）", amount: "¥628,680", pct: 72.7 },
      { name: "营业成本（AI 推理与地图 / 客服 / 基础云 / 收单）", amount: "¥84,915", pct: 9.8 },
      { name: "校园与社媒获客投放（50,125 合格线索）", amount: "¥60,150", pct: 7.0 },
      { name: "财会法务保险 + 办公软件（12 个月）", amount: "¥55,200", pct: 6.4 },
      { name: "首月设立发布（¥12k）+ 设备购置现金（¥24k）", amount: "¥36,000", pct: 4.1 }
    ]
  },
  cn_target: {
    sym: "¥", currency: "CNY", label: "中国大陆首年启动 · 目标放量情景（ROI 135%）",
    fundingNeeded: "¥110,157", fundingNote: "含 15% 备用金（8.38x 获客放量下第 3 月现金见底 -¥95,789）",
    revenue: "¥4,136,100", grossProfit: "¥3,583,616", grossMargin: "86.6%", totalCost: "¥1,760,043", roi: "+135.0%",
    breakeven: "第 4 个月（2027-03）", breakevenNote: "单月盈利 +¥14,153，第 12 月单月净利达 +¥607,211",
    newSubs: "33,623", cac: "¥15", arpu: "¥37.5", churn: "9%/月", conv: "8%",
    monthlyRev: [23256, 50233, 68968, 112180, 171851, 249408, 357776, 430228, 469996, 602116, 728159, 871928],
    monthlyCost: [75467, 70111, 70001, 98027, 114490, 134506, 164766, 162746, 156531, 214994, 233687, 264718],
    cumCash: [-76211, -95423, -95789, -80969, -22941, 92628, 286305, 554454, 868586, 1256375, 1751513, 2359391],
    newSubsArr: [671, 838, 671, 1425, 2012, 2683, 3773, 3019, 2264, 5031, 5199, 6037],
    useOfFunds: [
      { name: "核心团队与雇主负担（固定编制承接放量）", amount: "¥628,680", pct: 35.4 },
      { name: "营业成本（随规模增长的推理/地图/客服/收单）", amount: "¥552,484", pct: 31.1 },
      { name: "校园与社媒获客投放（8.38x 放量）", amount: "¥504,345", pct: 28.4 },
      { name: "财会法务保险 + 办公软件（12 个月）", amount: "¥55,200", pct: 3.1 },
      { name: "首月设立发布（¥12k）+ 设备购置现金（¥24k）", amount: "¥36,000", pct: 2.0 }
    ]
  },
  us_base: {
    sym: "$", currency: "USD", label: "美国市场独立扩张（M13–M24 备选）· Base Case",
    fundingNeeded: "$322,966", fundingNote: "含 15% 流动性备用金（峰值税前现金缺口 $280,840）",
    revenue: "$83,373", grossProfit: "$61,100", grossMargin: "73.3%", totalCost: "$359,879", roi: "-76.8%",
    breakeven: "第 2 年扩量期", breakevenNote: "第 12 月单月收入 $16,586，毛利 $12,918（77.9%）",
    newSubs: "2,230", cac: "$5.0", arpu: "$10.34", churn: "9%/月", conv: "8%",
    monthlyRev: [405, 1028, 1847, 3302, 5032, 5997, 6471, 7257, 9137, 11760, 14552, 16586],
    monthlyCost: [28497, 23739, 24018, 30131, 30656, 30538, 30427, 30750, 31678, 32621, 33346, 33478],
    cumCash: [-34411, -56942, -78932, -105580, -131025, -155385, -179160, -202473, -224834, -245514, -264128, -280840],
    newSubsArr: [40, 65, 90, 160, 200, 140, 100, 135, 250, 340, 380, 330],
    useOfFunds: [
      { name: "US Payroll incl. 22% Benefits (Eng + PM + Ops M4)", amount: "$298,290", pct: 81.9 },
      { name: "Cost of Revenue (Inference/Maps/Stripe/Cloud)", amount: "$22,273", pct: 6.1 },
      { name: "Accounting, Legal, Insurance & Workspace SaaS", amount: "$21,000", pct: 5.8 },
      { name: "Launch Legal Setup ($5k) + Equipment ($6.5k)", amount: "$11,500", pct: 3.2 },
      { name: "Campus Acquisition (27,875 Qualified Leads)", amount: "$11,150", pct: 3.0 }
    ]
  },
  us_target: {
    sym: "$", currency: "USD", label: "美国市场独立扩张 · Target Scale Case (ROI 135%)",
    fundingNeeded: "$37,962", fundingNote: "含 15% 备用金（第 3 个月即实现单月正向现金流 +$17,357）",
    revenue: "$3,208,225", grossProfit: "$2,598,536", grossMargin: "81.0%", totalCost: "$1,365,202", roi: "+135.0%",
    breakeven: "第 3 个月（2027-02）", breakevenNote: "单月税前盈利 +$17,177，第 12 月净利达 +$426,063",
    newSubs: "85,811", cac: "$5.0", arpu: "$10.34", churn: "9%/月", conv: "8%",
    monthlyRev: [15597, 39539, 71074, 127066, 193616, 230781, 249004, 279234, 351585, 452519, 559965, 638245],
    monthlyCost: [38849, 43159, 53897, 83381, 103587, 99030, 94759, 107176, 142903, 179193, 207087, 212182],
    cumCash: [-29571, -33011, -15654, 28212, 118422, 250353, 404779, 577017, 785880, 1059387, 1412446, 1838690],
    newSubsArr: [1539, 2501, 3463, 6157, 7696, 5387, 3848, 5195, 9620, 13083, 14623, 12699],
    useOfFunds: [
      { name: "Cost of Revenue (Inference/Maps/Stripe/Support)", amount: "$609,689", pct: 44.5 },
      { name: "Campus & Growth Acquisition (38.48x Base)", amount: "$429,057", pct: 31.3 },
      { name: "US Payroll incl. 22% Benefits", amount: "$298,290", pct: 21.8 },
      { name: "Accounting, Legal, Insurance & Workspace SaaS", amount: "$21,000", pct: 1.5 },
      { name: "Launch Setup ($5k) + Equipment ($6.5k)", amount: "$11,500", pct: 0.9 }
    ]
  }
} as const;
