import type { InvestorTab } from "../store/useMooncellicStore";

/**
 * Investor Relations · 5 个路演子页面的内容。
 * 结构对应路演要求：Problem / Business / Features / Milestones (3·6·9 月) / User & Industry Insights。
 * 财务数字全部来自 VC_MODELS（与 CN/US 经营预算工作簿一致）；文字内容可直接在此文件修改。
 */

export const INVESTOR_TABS: { id: InvestorTab; num: string; en: string; zh: string; question: string }[] = [
  { id: "problem", num: "01", en: "Problem", zh: "问题定义", question: "我们在解决什么真实问题？谁在经历它？" },
  { id: "business", num: "02", en: "Business", zh: "商业模式", question: "我们做什么生意？怎么赚钱？" },
  { id: "features", num: "03", en: "Features", zh: "核心功能", question: "核心功能是什么？为什么比现在的做法更好？" },
  { id: "milestones", num: "04", en: "Milestones", zh: "里程碑", question: "3、6、9 个月内能现实地达成什么？" },
  { id: "insights", num: "05", en: "Insights", zh: "用户与行业洞察", question: "用户和行业访谈告诉了我们什么？如何改变了产品？" }
];

/* ---------- 01 Problem ---------- */

export const PROBLEM_PERSONAS = [
  {
    who: "搭子局组织者",
    profile: "18–30 岁大学生与年轻白领 · 周末短途 2–6 人",
    pain: "订房、排线、催确认、垫付全款再挨个追账，一个人承担整组的组织成本与资金压力。",
    today: "小红书收藏 + 微信群接龙 + 个人垫付 + Excel 记账"
  },
  {
    who: "常旅客 / 积分玩家",
    profile: "持有酒店会籍与航司里程 · 每年 4 次以上出行",
    pain: "现金价、积分价、信用卡转点比例散落在不同网站，算不清哪种兑换最值。",
    today: "同时开 10+ 个 OTA 与官网标签页手动比价"
  },
  {
    who: "已在用 AI 做攻略的人",
    profile: "习惯让豆包 / ChatGPT / Claude 规划行程",
    pain: "通用大模型没有实时数据，会编出不存在的航班和过期价格，结果不敢直接用。",
    today: "AI 出草稿 → 再逐条去 OTA 核实"
  }
];

export const ALTERNATIVES = [
  { name: "小红书 / 攻略收藏", good: "灵感多、真实体验", gap: "碎片化，无法串成每天可执行的路线" },
  { name: "OTA（携程 / 飞猪等）", good: "库存与预订完整", gap: "以单品交易为中心，不做多人协作与积分对比" },
  { name: "通用 AI 助手", good: "对话自然、生成快", gap: "缺实时数据源，易产生幻觉航班与过期价格" },
  { name: "微信群 + Excel 记账", good: "人人都会用", gap: "一人垫付全款，确认与追账靠人情" }
];

/* ---------- 02 Business ---------- */

export const REVENUE_STREAMS = [
  { phase: "M1 起", title: "分层订阅（主收入）", desc: "免费版获客 → 轻行 Plus ¥19/月（纯规划）→ 同行 Pro ¥49/月（Agent 自动执行与免密分账）→ 定制 Studio ¥99/月（12 人团队 / 家庭）。" },
  { phase: "M4 起", title: "Pro 支付增值", desc: "Pro 专属微信 / 支付宝免密签约与虚拟卡号托管，提升付费层级与留存，不自建资金池。" },
  { phase: "M13 起", title: "OTA 预订佣金（第二曲线）", desc: "与航司、酒店及 OTA 合作，用户在 Mooncellic 内完成预订时获得佣金分成，北美市场同步叠加。" }
];

/* ---------- 03 Features ---------- */

export const FEATURE_COMPARISONS = [
  {
    title: "接入任意 AI 的 MCP 工具层",
    today: "通用 AI 凭记忆猜航班号与价格",
    ours: "通过 MCP 直连实时航司班次与酒店积分库存，豆包、千问、Claude、ChatGPT、Cursor 均可调用",
    why: "不用换 App，在自己最常用的 AI 里拿到真实可订的结果"
  },
  {
    title: "一句话生成按小时的时间线",
    today: "108 篇收藏，出发前夜文档依然空白",
    ours: "把需求与收藏自动排成按天、按小时落地的行程，可一句话实时修改",
    why: "从灵感到可执行路线只需一次对话"
  },
  {
    title: "现金 vs 积分同屏比价",
    today: "10+ 个标签页手动查表计算",
    ours: "关联会籍与卡包权益，自动换算每万分价值并给出最优兑换建议",
    why: "常旅客每次出行都能看到可量化的节省"
  },
  {
    title: "搭子分账 · 只授权本人份额",
    today: "一人垫付全款，回来 Excel 拉三天",
    ours: "支持不均等房费分摊，全员确认后每人仅授权自己的份额",
    why: "消除垫付压力与追账尴尬，组织者愿意反复发起"
  },
  {
    title: "护照签证 90 天预警",
    today: "签证到期靠自己记，临行才发现",
    ours: "自动识别免签资格，并在签证到期前 90 天主动提醒",
    why: "把最昂贵的出行失误提前拦截"
  },
  {
    title: "网页规划 · 微信小程序随身看",
    today: "订单散落在短信、邮箱与相册",
    ours: "行程与凭证统一归档，同伴修改实时推送微信服务通知",
    why: "出发当天只需打开一个入口"
  }
];

/* ---------- 04 Milestones ---------- */

/** monthIndex：VC_MONTHS 中的下标（0 = 2026-12 = M1）。 */
export const MILESTONES = [
  {
    horizon: "3 个月",
    monthIndex: 2,
    period: "M1–M3 · 2026.12 – 2027.02",
    theme: "校园冷启动与 PMF 验证",
    deliverables: [
      "上线网页工作台 + MCP 服务 + 微信小程序 MVP",
      "跑通搭子分账与单次扫码支付闭环",
      "2 人极简编制完成公司设立与设备采购"
    ],
    gate: "验证 8% 付费转化与不高于 9% 的月流失；未达标则先迭代产品、暂缓放量投放。"
  },
  {
    horizon: "6 个月",
    monthIndex: 5,
    period: "M4–M6 · 2027.03 – 2027.05",
    theme: "Pro Agent 上线与团队补位",
    deliverables: [
      "第 4 个月引入运营，启动校园大使与社媒获客",
      "开放 Pro 专属微信 / 支付宝免密签约（Passkey / Face ID 逐笔确认）",
      "Grok Bot / 月小格 Dot / Muse 自动代订进入公测"
    ],
    gate: "Pro 占付费用户比例与免密签约率作为核心指标；CAC 维持在 ¥15 左右再加大投放。"
  },
  {
    horizon: "9 个月",
    monthIndex: 8,
    period: "M7–M9 · 2027.06 – 2027.08",
    theme: "暑期旺季扩量",
    deliverables: [
      "暑期出行高峰集中投放，验证规模化获客效率",
      "积分比价覆盖五大酒店集团，接入更多 AI 客户端",
      "为第 11 个月单月盈利拐点做好成本结构准备"
    ],
    gate: "单月收入与经营成本差距持续收窄；按基准模型第 11 个月（2027-10）单月转正。"
  }
];

/* ---------- 05 Insights ---------- */

export const USER_INSIGHTS = [
  {
    who: "搭子局组织者",
    heard: "最尴尬的不是订酒店，而是回来之后追着朋友要钱。",
    learned: "组织者真正的痛点是垫付风险和人情成本，而不是搜索效率。",
    before: "一人付款后 AA 记账",
    after: "全员确认后，每人只授权本人份额"
  },
  {
    who: "学生用户",
    heard: "一个新 App 一上来就让我绑卡、开免密，我会直接关掉。",
    learned: "对新产品的支付信任需要逐步建立，规划需求与支付需求应分层。",
    before: "所有用户统一开通免密支付",
    after: "轻行 Plus 仅单次扫码、无需绑卡；免密签约仅对 Pro 开放并需 Passkey / Face ID 确认"
  },
  {
    who: "AI 重度用户",
    heard: "我已经在用 ChatGPT 和豆包了，不想再多装一个旅行 App。",
    learned: "用户的入口已经迁移到 AI 助手，独立 App 不是唯一分发渠道。",
    before: "独立 App 优先",
    after: "MCP-first：让任意 AI 都能调用 Mooncellic，网页与小程序负责协作与结算"
  },
  {
    who: "常旅客",
    heard: "我不缺比价网站，我缺的是告诉我这 15,000 分到底值不值。",
    learned: "高价值用户关心的是积分价值决策，而不是更多价格列表。",
    before: "仅展示现金价",
    after: "现金价与积分价同屏，自动换算每万分价值"
  },
  {
    who: "带父母出行的用户",
    heard: "同一份行程，爸妈和我想去的地方完全不一样。",
    learned: "多人行程需要允许个人差异，而不是强制所有人同步。",
    before: "全员共享同一份时间线",
    after: "新增「我不看」静音，个人可隐藏不参加的活动"
  }
];

export const INDUSTRY_INSIGHTS = [
  {
    who: "旅行行业从业者",
    heard: "价格和库存每分钟都在变，展示出来的价格必须能对上官方页面。",
    changed: "所有价格标注为查询时刻的实时参考价，最终成交以跳转后的官方或合作平台为准。"
  },
  {
    who: "支付行业从业者",
    heard: "小团队不要碰资金池，免密代扣必须走持牌机构的官方协议。",
    changed: "免密签约通过微信 / 支付宝官方协议完成，单笔设上限并可随时解约；境外卡结账使用独立虚拟卡号。"
  },
  {
    who: "早期投资人与创业导师",
    heard: "先在一个市场跑通单位经济，再谈全球化。",
    changed: "调整为中国大陆单市场先行（M1–M12），北美作为 M13–M24 独立扩张阶段并单独测算资金需求。"
  }
];
