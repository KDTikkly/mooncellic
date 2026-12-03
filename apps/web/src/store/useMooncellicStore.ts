import { create } from "zustand";

export type PlanTier = "免费版" | "轻行" | "同行" | "定制";
export type ViewName = "home" | "guide" | "wizard" | "app" | "investors";
export type AppTab = "trip" | "ai" | "points" | "passport" | "footprints" | "billing" | "changelog";
export type PayChannel = "wechat" | "alipay" | "unionpay" | "card";
export const INVESTOR_TAB_IDS = ["problem", "business", "features", "milestones", "insights"] as const;
export type InvestorTab = (typeof INVESTOR_TAB_IDS)[number];
export type AuthMode = "login" | "register";
export interface AuthUser { id: string; name: string; email: string | null; providers: string[]; avatar?: string | null; demo?: boolean; }
export type ActiveModal =
  | null
  | { type: "auth"; mode: AuthMode }
  | { type: "wallet" }
  | { type: "autopay"; channel: "wechat" | "alipay" }
  | { type: "addcard" }
  | { type: "scanpay"; title: string; channelName: string; amountText: string }
  | { type: "wechatqr" }
  | { type: "split"; tripId: string };

export interface TripItem { id: string; day: number; time: string; type: string; title: string; note: string; hidden?: boolean; }
export interface TripRecord {
  id: string; title: string; subtitle: string; dates: string; daysCount: number; currency: "CNY" | "USD";
  hotelTotal: number; extraHotelByMe: number; members: string[]; memberConfirmed: Record<string, boolean>;
  receipt: null | { label: string; txId: string; amount: number; refunded?: boolean };
  items: TripItem[];
  packing: { id: string; text: string; done: boolean }[];
}
export interface WalletCard { id: string; brand: string; holder: string; last4: string; virtualLast4: string; expiry: string; singleLimit: number; }

const INITIAL_TRIPS: Record<string, TripRecord> = {
  hangzhou: {
    id: "hangzhou", title: "杭州周末两日游", subtitle: "上海虹桥 → 杭州东 · 高铁 45m", dates: "2027年3月13日 – 14日", daysCount: 2, currency: "CNY",
    hotelTotal: 720, extraHotelByMe: 30, members: ["我", "小周", "小陈", "小唐"],
    memberConfirmed: { 我: true, 小周: true, 小陈: true, 小唐: false }, receipt: null,
    packing: [{ id: "p1", text: "身份证原件（高铁刷证）", done: true }, { id: "p2", text: "舒适徒步鞋（灵隐步道）", done: false }],
    items: [
      { id: "h1", day: 1, time: "10:00", type: "景点", title: "湖滨步行道集合与西湖漫步", note: "龙翔桥站 C 口集合" },
      { id: "h2", day: 1, time: "15:00", type: "酒店", title: "湖滨精品民宿入住", note: "整组 ¥720 · 每人仅授权本人份额" },
      { id: "h3", day: 1, time: "18:30", type: "餐饮", title: "南宋御街晚餐与夜景", note: "步行可达，人均约 ¥80" },
      { id: "h4", day: 2, time: "09:30", type: "景点", title: "灵隐周边步道轻徒步", note: "早去避开人流" }
    ]
  },
  tokyo: {
    id: "tokyo", title: "东京 4 日建筑与美食", subtitle: "上海浦东 T1 → 东京成田 T2", dates: "2027年1月2日 – 1月5日", daysCount: 4, currency: "CNY",
    hotelTotal: 3200, extraHotelByMe: 0, members: ["我", "小林"],
    memberConfirmed: { 我: true, 小林: true }, receipt: null,
    packing: [{ id: "tp1", text: "护照原件 + 日本五年签", done: true }, { id: "tp2", text: "西瓜卡 + 日元现金", done: false }],
    items: [
      { id: "t1", day: 1, time: "09:15", type: "航班", title: "东航 MU523 上海浦东 → 东京成田", note: "座位 32A · 含税 ¥1,680" },
      { id: "t2", day: 1, time: "16:00", type: "酒店", title: "入住新宿凯悦嘉轩酒店", note: "15,000 凯悦积分/晚 · 环球客含双早" },
      { id: "t3", day: 2, time: "16:30", type: "景点", title: "SHIBUYA SKY 日落观景台", note: "已购 16:40 场次电子票" }
    ]
  },
  kyoto: {
    id: "kyoto", title: "京都 3 日古街与慢游", subtitle: "上海浦东 → 大阪关西 → 京都", dates: "2027年4月9日 – 4月11日", daysCount: 3, currency: "CNY",
    hotelTotal: 2400, extraHotelByMe: 0, members: ["我", "林书禾"],
    memberConfirmed: { 我: true, 林书禾: true }, receipt: null,
    packing: [{ id: "kp1", text: "护照 + 关西 ICOCA 卡", done: true }],
    items: [
      { id: "k1", day: 1, time: "08:10", type: "航班", title: "春秋 9C6565 上海浦东 → 大阪关西", note: "含税 ¥1,002 · 直飞 2h25m" },
      { id: "k2", day: 1, time: "17:30", type: "景点", title: "祗园花见小路 & 鸭川黄昏漫步", note: "灯光初亮最美" }
    ]
  }
};

interface StoreState {
  locale: "zh" | "en";
  view: ViewName;
  investorTab: InvestorTab;
  user: AuthUser | null;
  authToken: string | null;
  appTab: AppTab;
  activeTripId: string;
  plan: PlanTier;
  billingCycle: "monthly" | "yearly";
  selectedChannel: PayChannel;
  authPlatform: "web" | "ios";
  wizardClient: string;
  autoPay: Record<"wechat" | "alipay", { signed: boolean; limit: number; agreementNo: string }>;
  walletCards: WalletCard[];
  trips: Record<string, TripRecord>;
  modal: ActiveModal;
  toast: string | null;
  dotMode: "idle" | "wave" | "walk" | "work" | "jump";
  dotMessage: string;
  setLocale: (l: "zh" | "en") => void;
  setView: (v: ViewName, anchorId?: string) => void;
  setInvestorTab: (t: InvestorTab) => void;
  setSession: (user: AuthUser, token: string | null) => void;
  logout: () => void;
  openAuth: (mode?: AuthMode) => void;
  openTrip: (tripId: string) => void;
  setAppTab: (t: AppTab) => void;
  setPlan: (p: PlanTier) => void;
  setBillingCycle: (c: "monthly" | "yearly") => void;
  setSelectedChannel: (c: PayChannel) => void;
  setAuthPlatform: (p: "web" | "ios") => void;
  setWizardClient: (c: string) => void;
  setModal: (m: ActiveModal) => void;
  showToast: (msg: string) => void;
  setDot: (mode: "idle" | "wave" | "walk" | "work" | "jump", msg?: string) => void;
  signAutoPay: (ch: "wechat" | "alipay", limit: number, agreementNo: string) => void;
  revokeAutoPay: (ch: "wechat" | "alipay") => void;
  addWalletCard: (card: WalletCard) => void;
  addTripItem: (tripId: string, cmd: string) => void;
  toggleHideItem: (tripId: string, itemId: string) => void;
  toggleMemberConfirm: (tripId: string, member: string) => void;
  setTripExtra: (tripId: string, extra: number) => void;
  setTripReceipt: (tripId: string, receipt: TripRecord["receipt"]) => void;
}

export const isProPlan = (p: PlanTier) => p === "同行" || p === "定制";

const SESSION_KEY = "mooncellic:session";

function readInitialRoute(): { view: ViewName; investorTab: InvestorTab } {
  if (typeof window === "undefined") return { view: "home", investorTab: "problem" };
  const m = window.location.hash.match(/^#\/investors(?:\/([a-z]+))?/);
  if (!m) return { view: "home", investorTab: "problem" };
  const tab = (INVESTOR_TAB_IDS as readonly string[]).includes(m[1] ?? "") ? (m[1] as InvestorTab) : "problem";
  return { view: "investors", investorTab: tab };
}

function readStoredSession(): { user: AuthUser | null; authToken: string | null } {
  try {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem(SESSION_KEY) : null;
    if (!raw) return { user: null, authToken: null };
    const parsed = JSON.parse(raw) as { user?: AuthUser; token?: string | null };
    if (!parsed.user || typeof parsed.user.id !== "string") return { user: null, authToken: null };
    return { user: parsed.user, authToken: parsed.token ?? null };
  } catch {
    return { user: null, authToken: null };
  }
}

const initialRoute = readInitialRoute();
const initialSession = readStoredSession();

export const useMooncellicStore = create<StoreState>(set => ({
  locale: "zh",
  view: initialRoute.view,
  investorTab: initialRoute.investorTab,
  user: initialSession.user,
  authToken: initialSession.authToken,
  appTab: "trip",
  activeTripId: "hangzhou",
  plan: "同行",
  billingCycle: "monthly",
  selectedChannel: "wechat",
  authPlatform: "web",
  wizardClient: "Claude",
  autoPay: {
    wechat: { signed: false, limit: 1000, agreementNo: "" },
    alipay: { signed: false, limit: 1000, agreementNo: "" }
  },
  walletCards: [{ id: "wc_1", brand: "VISA", holder: "LIN CHEN", last4: "4242", virtualLast4: "8914", expiry: "09/29", singleLimit: 3000 }],
  trips: INITIAL_TRIPS,
  modal: null,
  toast: null,
  dotMode: "idle",
  dotMessage: "收藏夹里的「下次一定」，交给我排成明天就走的行程吧～",
  setLocale: locale => set({ locale }),
  setView: (view, anchorId) => {
    set({ view });
    if (anchorId) {
      setTimeout(() => document.getElementById(anchorId)?.scrollIntoView({ behavior: "smooth" }), 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  },
  openTrip: tripId => {
    set({ activeTripId: tripId, appTab: "trip", view: "app" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  setInvestorTab: investorTab => {
    set({ investorTab, view: "investors" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  },
  setSession: (user, token) => {
    try { window.localStorage.setItem(SESSION_KEY, JSON.stringify({ user, token })); } catch { /* storage unavailable */ }
    set({ user, authToken: token });
  },
  logout: () => {
    try { window.localStorage.removeItem(SESSION_KEY); } catch { /* storage unavailable */ }
    set({ user: null, authToken: null });
  },
  openAuth: (mode = "login") => set({ modal: { type: "auth", mode } }),
  setAppTab: appTab => set({ appTab }),
  setPlan: plan => set({ plan }),
  setBillingCycle: billingCycle => set({ billingCycle }),
  setSelectedChannel: selectedChannel => set({ selectedChannel }),
  setAuthPlatform: authPlatform => set({ authPlatform }),
  setWizardClient: wizardClient => set({ wizardClient }),
  setModal: modal => set({ modal }),
  showToast: msg => {
    set({ toast: msg });
    setTimeout(() => set(s => (s.toast === msg ? { toast: null } : s)), 2600);
  },
  setDot: (dotMode, msg) => set(s => ({ dotMode, dotMessage: msg ?? s.dotMessage })),
  signAutoPay: (ch, limit, agreementNo) =>
    set(s => ({
      autoPay: { ...s.autoPay, [ch]: { signed: true, limit, agreementNo } },
      dotMode: "jump",
      dotMessage: "免密协议已签约成功！现在可以安心交给月小格自动执行啦～"
    })),
  revokeAutoPay: ch =>
    set(s => ({ autoPay: { ...s.autoPay, [ch]: { signed: false, limit: 1000, agreementNo: "" } } })),
  addWalletCard: card =>
    set(s => ({ walletCards: [card, ...s.walletCards], dotMode: "jump", dotMessage: `已绑定 ${card.brand} •••• ${card.last4}，结账自动使用虚拟卡号！` })),
  addTripItem: (tripId, cmd) =>
    set(s => {
      const trip = s.trips[tripId];
      if (!trip) return s;
      const tm = cmd.match(/(\d{1,2}[:：]\d{2})/);
      const item: TripItem = { id: "ai_" + Date.now(), day: cmd.includes("第二天") ? 2 : 1, time: tm ? tm[1].replace("：", ":") : "15:30", type: "AI 同步", title: cmd, note: "由 Mooncellic AI 实时解析并同步" };
      return { trips: { ...s.trips, [tripId]: { ...trip, items: [...trip.items, item] } }, dotMode: "work", dotMessage: "已帮你实时同步新日程到时间轴！" };
    }),
  toggleHideItem: (tripId, itemId) =>
    set(s => {
      const trip = s.trips[tripId];
      if (!trip) return s;
      return { trips: { ...s.trips, [tripId]: { ...trip, items: trip.items.map(i => (i.id === itemId ? { ...i, hidden: !i.hidden } : i)) } } };
    }),
  toggleMemberConfirm: (tripId, member) =>
    set(s => {
      const trip = s.trips[tripId];
      if (!trip) return s;
      return { trips: { ...s.trips, [tripId]: { ...trip, memberConfirmed: { ...trip.memberConfirmed, [member]: !trip.memberConfirmed[member] } } } };
    }),
  setTripExtra: (tripId, extra) =>
    set(s => {
      const trip = s.trips[tripId];
      if (!trip) return s;
      return { trips: { ...s.trips, [tripId]: { ...trip, extraHotelByMe: extra, receipt: null } } };
    }),
  setTripReceipt: (tripId, receipt) =>
    set(s => {
      const trip = s.trips[tripId];
      if (!trip) return s;
      return { trips: { ...s.trips, [tripId]: { ...trip, receipt } } };
    })
}));
