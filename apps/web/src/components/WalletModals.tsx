import { useState } from "react";
import { KeyRound, ScanFace, X } from "lucide-react";
import { apiRequest } from "../lib/api";
import { isProPlan, useMooncellicStore } from "../store/useMooncellicStore";

export function WalletModals() {
  const s = useMooncellicStore();
  const pro = isProPlan(s.plan);
  const [limit, setLimit] = useState(1000);
  const [verifying, setVerifying] = useState(false);
  const [holder, setHolder] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");

  if (!s.modal || s.modal.type === "auth") return null;

  async function runAutoPaySign(ch: "wechat" | "alipay") {
    setVerifying(true);
    const chg = await apiRequest<{ challengeId: string }>("/api/wallet/auth/challenge", { method: "POST", body: JSON.stringify({ platform: s.authPlatform, purpose: `autopay_${ch}` }) }, s.authToken);
    const res = await apiRequest<{ agreement?: { agreementNo: string } }>("/api/wallet/autopay/sign", {
      method: "POST",
      body: JSON.stringify({ plan: s.plan, channel: ch, singleLimit: limit, challengeId: chg?.challengeId || "local", authPlatform: s.authPlatform })
    }, s.authToken);
    setTimeout(() => {
      const no = res?.agreement?.agreementNo || `${ch === "wechat" ? "WX-AP-" : "ALI-AP-"}${Math.floor(100000 + Math.random() * 900000)}`;
      s.signAutoPay(ch, limit, no);
      setVerifying(false);
      s.setModal(null);
      s.showToast(`${s.authPlatform === "web" ? "Web Passkey" : "iOS Face ID"} 验证通过，已签约免密支付`);
    }, 650);
  }

  return (
    <div onClick={e => { if (e.target === e.currentTarget) s.setModal(null); }} className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FAF9F5] border border-[#E8E5DE] rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl">
        {s.modal.type === "wallet" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-[#A94F32]">MOONCELLIC WALLET · 支付方式</span>
              <button type="button" onClick={() => s.setModal(null)} className="p-1.5 rounded-full hover:bg-stone-200"><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-2.5 mb-5">
              {(["wechat", "alipay"] as const).map(ch => (
                <div key={ch} className="p-3.5 rounded-2xl bg-white border border-[#E8E5DE] flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold">{ch === "wechat" ? "微信支付" : "支付宝"}</div>
                    <div className="text-[11px] text-stone-500">{pro ? (s.autoPay[ch].signed ? `已免密 · 上限 ¥${s.autoPay[ch].limit}` : "支持 Pro 免密代扣签约") : "Plus 仅使用单次扫码"}</div>
                  </div>
                  <button type="button" onClick={() => s.setModal({ type: "autopay", channel: ch })} className="px-3 py-1.5 rounded-full bg-[#CC785C] text-white text-xs font-semibold">{pro ? "签约/管理" : "Pro 专属"}</button>
                </div>
              ))}
            </div>
            <div className="p-4 rounded-2xl bg-[#F4F1EA] border border-[#E8E5DE] space-y-2.5">
              <div className="text-xs font-semibold">银行卡 / 信用卡（Pro 专属 · 虚拟卡号保护）</div>
              <button type="button" onClick={() => pro ? s.setModal({ type: "addcard" }) : (s.setPlan("同行"), s.showToast("已切换至同行 Pro"))} className="w-full py-2.5 rounded-full bg-[#CC785C] text-white text-xs font-semibold">
                {pro ? "+ 填写银行卡 / 信用卡信息" : "升级同行 Pro 解锁银行卡托管"}
              </button>
            </div>
          </div>
        )}

        {s.modal.type === "autopay" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-[#A94F32]">PRO 免密支付签约 · {s.modal.channel === "wechat" ? "微信支付" : "支付宝"}</span>
              <button type="button" onClick={() => s.setModal(null)} className="p-1.5 rounded-full hover:bg-stone-200"><X className="w-4 h-4" /></button>
            </div>
            {!pro ? (
              <div className="space-y-4">
                <h3 className="font-serif-display text-2xl">免密签约仅对同行 Pro 开放</h3>
                <p className="text-xs text-stone-600 leading-relaxed">轻行 Plus 专注规划，只需单次扫码；升级同行 Pro 即可解锁 Grok Bot / 月小格 Dot / Muse 自动执行与免密代扣。</p>
                <button type="button" onClick={() => { s.setPlan("同行"); s.showToast("已切换至同行 Pro"); }} className="w-full py-3 rounded-full bg-[#CC785C] text-white text-xs font-semibold">一键切换「同行 Pro」体验</button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-[#F4F1EA] border border-[#E8E5DE] text-xs">
                  <button type="button" onClick={() => s.setAuthPlatform("web")} className={`py-1.5 rounded-full flex items-center justify-center gap-1 ${s.authPlatform === "web" ? "bg-white font-semibold" : "text-stone-500"}`}><KeyRound className="w-3.5 h-3.5 text-[#CC785C]" /> Web Passkey</button>
                  <button type="button" onClick={() => s.setAuthPlatform("ios")} className={`py-1.5 rounded-full flex items-center justify-center gap-1 ${s.authPlatform === "ios" ? "bg-white font-semibold" : "text-stone-500"}`}><ScanFace className="w-3.5 h-3.5 text-[#CC785C]" /> iOS Face ID</button>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {[500, 1000, 3000].map(v => <button key={v} type="button" onClick={() => setLimit(v)} className={`py-2 rounded-xl border font-mono font-semibold ${limit === v ? "bg-[#FDF4F0] border-[#CC785C] text-[#A94F32]" : "bg-white border-[#E8E5DE]"}`}>¥{v}</button>)}
                </div>
                <button type="button" disabled={verifying} onClick={() => runAutoPaySign(s.modal!.type === "autopay" ? s.modal!.channel : "wechat")} className="w-full py-3 rounded-full bg-[#CC785C] text-white text-sm font-semibold">
                  {verifying ? "正在验证设备签名..." : `通过 ${s.authPlatform === "web" ? "Web Passkey" : "iOS Face ID"} 验证并签约`}
                </button>
                {s.autoPay[s.modal.channel].signed && (
                  <button type="button" onClick={() => { s.revokeAutoPay(s.modal!.type === "autopay" ? s.modal!.channel : "wechat"); s.setModal(null); s.showToast("已解除免密签约"); }} className="w-full py-2 rounded-full bg-white border border-[#E8E5DE] text-xs text-stone-600">解除免密签约</button>
                )}
              </div>
            )}
          </div>
        )}

        {s.modal.type === "addcard" && (
          <form onSubmit={e => {
            e.preventDefault();
            const d = cardNum.replace(/\D/g, "");
            if (d.length < 15) return s.showToast("请输入完整 15-16 位卡号");
            s.addWalletCard({ id: "wc_" + Date.now(), brand: d.startsWith("62") ? "UnionPay" : d.startsWith("5") ? "Mastercard" : "VISA", holder: (holder || "LIN CHEN").toUpperCase(), last4: d.slice(-4), virtualLast4: String(Math.floor(1000 + Math.random() * 9000)), expiry: expiry || "09/29", singleLimit: 3000 });
            s.setModal(null);
            s.showToast("银行卡已加密保存，结账将使用独立虚拟卡号");
          }} className="space-y-3 text-sm">
            <div className="flex items-center justify-between mb-2"><span className="text-xs font-mono text-[#A94F32]">添加境外/外币银行卡（虚拟卡号保护）</span><button type="button" onClick={() => s.setModal(null)}><X className="w-4 h-4" /></button></div>
            <input required value={holder} onChange={e => setHolder(e.target.value)} placeholder="持卡人姓名（如 LIN CHEN）" className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8E5DE]" />
            <input required value={cardNum} onChange={e => setCardNum(e.target.value)} placeholder="银行卡号（62 银联 / Visa / Mastercard）" className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8E5DE] font-mono" />
            <div className="grid grid-cols-2 gap-3">
              <input required value={expiry} onChange={e => setExpiry(e.target.value)} placeholder="有效期 MM/YY" className="px-3.5 py-2.5 rounded-xl bg-white border border-[#E8E5DE] font-mono" />
              <input required type="password" value={cvc} onChange={e => setCvc(e.target.value)} placeholder="安全码 CVC" className="px-3.5 py-2.5 rounded-xl bg-white border border-[#E8E5DE] font-mono" />
            </div>
            <button type="submit" className="w-full py-3 rounded-full bg-[#CC785C] text-white text-xs font-semibold">加密保存至 Mooncellic 钱包</button>
          </form>
        )}

        {s.modal.type === "scanpay" && (
          <div className="text-center space-y-3">
            <div className="flex items-center justify-between"><span className="text-xs font-mono text-[#A94F32]">PLUS 规划版 · 单次扫码支付</span><button type="button" onClick={() => s.setModal(null)}><X className="w-4 h-4" /></button></div>
            <div className="font-semibold">{s.modal.title}</div>
            <div className="font-mono text-2xl font-semibold text-[#CC785C]">{s.modal.amountText}</div>
            <div className="w-36 h-36 mx-auto rounded-2xl bg-white border border-[#E8E5DE] p-3 grid grid-cols-5 gap-1">
              {Array.from({ length: 25 }).map((_, i) => <div key={i} className={`rounded-xs ${[0,1,2,4,5,7,10,12,14,16,18,20,21,22,24].includes(i) ? "bg-[#141413]" : "bg-[#F4F1EA]"}`} />)}
            </div>
            <p className="text-xs text-stone-500">请使用 {s.modal.channelName} 扫一扫完成本次本人份额支付</p>
            <button type="button" onClick={() => { s.setModal(null); s.setDot("jump", "扫码支付完成，祝旅途愉快！"); s.showToast("单次扫码支付已完成"); }} className="w-full py-2.5 rounded-full bg-[#CC785C] text-white text-xs font-semibold">我已完成扫码支付</button>
          </div>
        )}

        {s.modal.type === "wechatqr" && (
          <div className="text-center space-y-3">
            <div className="flex items-center justify-between"><span className="font-semibold text-sm">微信扫码 · 小程序随身看</span><button type="button" onClick={() => s.setModal(null)}><X className="w-4 h-4" /></button></div>
            <div className="w-36 h-36 mx-auto rounded-2xl bg-white border border-[#E8E5DE] p-3 grid grid-cols-5 gap-1">
              {Array.from({ length: 25 }).map((_, i) => <div key={i} className={`rounded-xs ${[0,1,2,4,5,7,10,12,14,16,18,20,21,22,24].includes(i) ? "bg-[#141413]" : "bg-[#F4F1EA]"}`} />)}
            </div>
            <button type="button" onClick={() => { s.setModal(null); s.showToast("已同步至 Mooncellic 微信小程序"); }} className="w-full py-2.5 rounded-full bg-[#CC785C] text-white text-xs font-semibold">完成扫码同步</button>
          </div>
        )}

        {s.modal.type === "split" && (() => {
          const t = s.trips[s.modal.tripId];
          const base = Math.max(0, (t.hotelTotal - t.extraHotelByMe) / t.members.length);
          const myShare = Math.round(base + t.extraHotelByMe);
          const otherShare = Math.round(base);
          const allOk = t.members.every(m => t.memberConfirmed[m]);
          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between"><span className="font-semibold">搭子记账 & 钱包结账 · {t.title}</span><button type="button" onClick={() => s.setModal(null)}><X className="w-4 h-4" /></button></div>
              <div className="flex items-center justify-between text-xs bg-white p-2.5 rounded-xl border border-[#E8E5DE]">
                <span>本人额外承担房费：</span>
                <div className="flex gap-1.5">
                  <button type="button" onClick={() => s.setTripExtra(t.id, 0)} className={`px-2.5 py-1 rounded-lg ${t.extraHotelByMe === 0 ? "bg-[#CC785C] text-white" : "bg-[#F4F1EA]"}`}>¥0 均摊</button>
                  <button type="button" onClick={() => s.setTripExtra(t.id, 30)} className={`px-2.5 py-1 rounded-lg ${t.extraHotelByMe === 30 ? "bg-[#CC785C] text-white" : "bg-[#F4F1EA]"}`}>+¥30</button>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                {t.members.map((m, i) => (
                  <button key={m} type="button" onClick={() => s.toggleMemberConfirm(t.id, m)} className={`p-2 rounded-xl border ${t.memberConfirmed[m] ? "bg-[#FDF4F0] border-[#CC785C]/50" : "bg-white border-[#E8E5DE]"}`}>
                    <div className="font-medium">{m}</div>
                    <div className="font-mono font-semibold text-[#A94F32]">¥{i === 0 ? myShare : otherShare}</div>
                    <div className="text-[10px] text-stone-500">{t.memberConfirmed[m] ? "✓ 已确认" : "点此确认"}</div>
                  </button>
                ))}
              </div>
              <button type="button" disabled={!allOk} onClick={() => {
                if (!pro) s.setModal({ type: "scanpay", title: `${t.title} · 本人住宿份额`, channelName: "微信支付", amountText: `¥${myShare}` });
                else { s.setTripReceipt(t.id, { label: "微信支付 · Pro 授权", txId: "MC-" + Math.floor(100000 + Math.random() * 900000), amount: myShare }); s.setModal(null); s.setDot("jump", "本人份额已安全授权！"); s.showToast(`已完成本人份额 ¥${myShare} 授权`); }
              }} className="w-full py-3 rounded-full bg-[#CC785C] text-white text-xs font-semibold disabled:opacity-45">
                {pro ? `确认并授权本人份额 ¥${myShare}` : `生成单次扫码支付 ¥${myShare}`}
              </button>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
