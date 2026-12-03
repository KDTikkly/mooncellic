import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { HomePage } from "./components/HomePage";
import { GuidePage } from "./components/GuidePage";
import { WizardPage } from "./components/WizardPage";
import { WorkspacePage } from "./components/WorkspacePage";
import { InvestorsPage } from "./components/InvestorsPage";
import { WalletModals } from "./components/WalletModals";
import { AuthModal } from "./components/AuthModal";
import { MooncellicDot } from "./components/MooncellicDot";
import { API_ENABLED } from "./lib/api";
import { fetchMe } from "./lib/auth";
import { INVESTOR_TAB_IDS, useMooncellicStore, type InvestorTab } from "./store/useMooncellicStore";

export default function App() {
  const { view, toast, authToken, setSession, logout, setInvestorTab } = useMooncellicStore();

  useEffect(() => {
    if (!API_ENABLED || !authToken) return;
    let active = true;
    fetchMe(authToken).then(res => {
      if (!active) return;
      if (res.ok) setSession(res.data.user, authToken);
      else if (res.status === 401) logout();
    });
    return () => { active = false; };
  }, [authToken, setSession, logout]);

  useEffect(() => {
    const onHash = () => {
      const m = window.location.hash.match(/^#\/investors(?:\/([a-z]+))?/);
      if (!m) return;
      const tab = (INVESTOR_TAB_IDS as readonly string[]).includes(m[1] ?? "") ? (m[1] as InvestorTab) : "problem";
      setInvestorTab(tab);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [setInvestorTab]);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#141413]">
      <Navbar />
      {view === "home" && <HomePage />}
      {view === "guide" && <GuidePage />}
      {view === "wizard" && <WizardPage />}
      {view === "app" && <WorkspacePage />}
      {view === "investors" && <InvestorsPage />}
      <WalletModals />
      <AuthModal />
      <MooncellicDot />
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#141413] text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
