import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { redisClient } from "../lib/redis.js";

const DEFAULT_TRIPS = [
  {
    id: "hangzhou",
    title: "杭州周末两日游",
    subtitle: "上海虹桥 → 杭州东 · 高铁 45m",
    dates: "2027年3月13日 – 14日",
    currency: "CNY",
    hotelTotal: 720,
    extraHotelByMe: 30,
    members: ["我", "小周", "小陈", "小唐"],
    items: [
      { id: "h1", day: 1, time: "10:00", type: "景点", title: "湖滨步行道集合与西湖漫步", note: "龙翔桥站 C 口集合" },
      { id: "h2", day: 1, time: "15:00", type: "酒店", title: "湖滨精品民宿入住", note: "整组 ¥720 · 每人仅授权本人份额" },
      { id: "h3", day: 2, time: "09:30", type: "景点", title: "灵隐周边步道轻徒步", note: "避开人流高峰" }
    ]
  },
  {
    id: "tokyo",
    title: "东京 4 日建筑与美食",
    subtitle: "上海浦东 T1 → 东京成田 T2",
    dates: "2027年1月2日 – 1月5日",
    currency: "CNY",
    hotelTotal: 3200,
    extraHotelByMe: 0,
    members: ["我", "小林"],
    items: [
      { id: "t1", day: 1, time: "09:15", type: "航班", title: "东航 MU523 上海浦东 → 东京成田", note: "座位 32A · 含税 ¥1,680" },
      { id: "t2", day: 1, time: "16:00", type: "酒店", title: "新宿凯悦嘉轩酒店", note: "15,000 凯悦积分/晚 · 环球客含双早" },
      { id: "t3", day: 2, time: "16:30", type: "景点", title: "SHIBUYA SKY 日落观景台", note: "16:40 场次电子票" }
    ]
  },
  {
    id: "kyoto",
    title: "京都 3 日古街与慢游",
    subtitle: "上海浦东 → 大阪关西 → 京都",
    dates: "2027年4月9日 – 4月11日",
    currency: "CNY",
    hotelTotal: 2400,
    extraHotelByMe: 0,
    members: ["我", "林书禾"],
    items: [
      { id: "k1", day: 1, time: "08:10", type: "航班", title: "春秋 9C6565 上海浦东 → 大阪关西", note: "含税 ¥1,002 · 直飞 2h25m" },
      { id: "k2", day: 1, time: "17:30", type: "景点", title: "祗园花见小路 & 鸭川黄昏漫步", note: "灯光初亮最美" }
    ]
  }
];

const aiSyncSchema = z.object({
  command: z.string().min(1).max(400)
});

export async function registerTripRoutes(app: FastifyInstance) {
  app.get("/api/trips", async () => {
    const cached = await redisClient.get("mooncellic:trips:all");
    if (cached) return { source: "redis", trips: JSON.parse(cached) };
    await redisClient.set("mooncellic:trips:all", JSON.stringify(DEFAULT_TRIPS), "EX", 300);
    return { source: "origin", trips: DEFAULT_TRIPS };
  });

  app.post("/api/trips/:id/ai-sync", async (req, reply) => {
    const { id } = req.params as { id: string };
    const parsed = aiSyncSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: "INVALID_COMMAND" });

    const cached = await redisClient.get("mooncellic:trips:all");
    const trips = cached ? JSON.parse(cached) : structuredClone(DEFAULT_TRIPS);
    const trip = trips.find((t: { id: string }) => t.id === id);
    if (!trip) return reply.code(404).send({ error: "TRIP_NOT_FOUND" });

    const timeMatch = parsed.data.command.match(/(\d{1,2}[:：]\d{2})/);
    const newItem = {
      id: "ai_" + Date.now(),
      day: parsed.data.command.includes("第二天") ? 2 : 1,
      time: timeMatch ? timeMatch[1].replace("：", ":") : "15:30",
      type: "AI 同步",
      title: parsed.data.command,
      note: "已通过 Mooncellic API + Redis 实时同步至跨端"
    };
    trip.items.push(newItem);
    await redisClient.set("mooncellic:trips:all", JSON.stringify(trips), "EX", 300);
    return { ok: true, added: newItem, trip };
  });
}
