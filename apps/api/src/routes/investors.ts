import type { FastifyInstance } from "fastify";

export const INVESTOR_MODELS = {
  cn_base: {
    market: "cn", scenario: "base", currency: "CNY", sym: "¥",
    fundingNeeded: 453947.87, revenue: 493285.88, grossProfit: 408370.79,
    grossMarginPct: 82.8, totalCost: 848278.42, opProfit: -354992.54,
    roiPct: -41.8, breakevenMonth: "2027-10 (M11)", newSubs: 4010, endingSubs: 2999
  },
  cn_target: {
    market: "cn", scenario: "target", currency: "CNY", sym: "¥",
    fundingNeeded: 110157.31, revenue: 4136099.94, grossProfit: 3583616.04,
    grossMarginPct: 86.6, totalCost: 1760042.53, opProfit: 2376057.42,
    roiPct: 135.0, breakevenMonth: "2027-03 (M4)", newSubs: 33623, endingSubs: 25150
  },
  us_base: {
    market: "us", scenario: "base", currency: "USD", sym: "$",
    fundingNeeded: 322965.65, revenue: 83372.92, grossProfit: 61100.31,
    grossMarginPct: 73.3, totalCost: 359879.28, opProfit: -276506.36,
    roiPct: -76.8, breakevenMonth: "Year 2 Scale", newSubs: 2230, endingSubs: 1637
  },
  us_target: {
    market: "us", scenario: "target", currency: "USD", sym: "$",
    fundingNeeded: 37962.35, revenue: 3208225.12, grossProfit: 2598536.3,
    grossMarginPct: 81.0, totalCost: 1365202.18, opProfit: 1843022.94,
    roiPct: 135.0, breakevenMonth: "2027-02 (M3)", newSubs: 85811, endingSubs: 62986
  }
};

export async function registerInvestorRoutes(app: FastifyInstance) {
  app.get("/api/investors/models", async () => ({
    generatedAt: "2026-12-03",
    models: INVESTOR_MODELS
  }));
}
