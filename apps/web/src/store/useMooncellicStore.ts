import { create } from "zustand";

export type PlanTier = "免费版" | "轻行" | "同行" | "定制";
export type ViewName = "home" | "app" | "investors";
export type PayChannel = "wechat" | "alipay" | "unionpay" | "card";

export interface AutoPayState {
  signed: boolean;
  limit: number;
  agreementNo: string;
}

interface MooncellicStore {
  locale: "zh" | "en";
  view: ViewName;
  plan: PlanTier;
  selectedChannel: PayChannel;
  authPlatform: "web" | "ios";
  autoPay: Record<"wechat" | "alipay", AutoPayState>;
  dotMode: "idle" | "wave" | "walk" | "work" | "jump";
  dotMessage: string;
  setLocale: (l: "zh" | "en") => void;
  setView: (v: ViewName) => void;
  setPlan: (p: PlanTier) => void;
  setSelectedChannel: (c: PayChannel) => void;
  setAuthPlatform: (p: "web" | "ios") => void;
  signAutoPay: (ch: "wechat" | "alipay", limit: number, agreementNo: string) => void;
  revokeAutoPay: (ch: "wechat" | "alipay") => void;
  setDot: (mode: "idle" | "wave" | "walk" | "work" | "jump", msg?: string) => void;
}

export const isProPlan = (plan: PlanTier) => plan === "同行" || plan === "定制";

export const useMooncellicStore = create<MooncellicStore>(set => ({
  locale: "zh",
  view: "home",
  plan: "同行",
  selectedChannel: "wechat",
  authPlatform: "web",
  autoPay: {
    wechat: { signed: false, limit: 1000, agreementNo: "" },
    alipay: { signed: false, limit: 1000, agreementNo: "" }
  },
  dotMode: "idle",
  dotMessage: "收藏夹里的「下次一定」，交给我排成明天就走的行程吧～",
  setLocale: locale => set({ locale }),
  setView: view => set({ view }),
  setPlan: plan => set({ plan }),
  setSelectedChannel: selectedChannel => set({ selectedChannel }),
  setAuthPlatform: authPlatform => set({ authPlatform }),
  signAutoPay: (ch, limit, agreementNo) =>
    set(s => ({
      autoPay: { ...s.autoPay, [ch]: { signed: true, limit, agreementNo } },
      dotMode: "jump",
      dotMessage: "免密协议已签约成功！现在可以安心交给月小格自动执行啦～"
    })),
  revokeAutoPay: ch =>
    set(s => ({
      autoPay: { ...s.autoPay, [ch]: { signed: false, limit: 1000, agreementNo: "" } }
    })),
  setDot: (dotMode, msg) => set(s => ({ dotMode, dotMessage: msg ?? s.dotMessage }))
}));
