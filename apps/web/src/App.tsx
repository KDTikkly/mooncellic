import { Navbar } from "./components/Navbar";
import { HomePage } from "./components/HomePage";
import { GuidePage } from "./components/GuidePage";
import { WizardPage } from "./components/WizardPage";
import { WorkspacePage } from "./components/WorkspacePage";
import { InvestorsPage } from "./components/InvestorsPage";
import { WalletModals } from "./components/WalletModals";
import { MooncellicDot } from "./components/MooncellicDot";
import { useMooncellicStore } from "./store/useMooncellicStore";

export default function App() {
  const { view, toast } = useMooncellicStore();

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#141413]">
      <Navbar />
      {view === "home" && <HomePage />}
      {view === "guide" && <GuidePage />}
      {view === "wizard" && <WizardPage />}
      {view === "app" && <WorkspacePage />}
      {view === "investors" && <InvestorsPage />}
      <WalletModals />
      <MooncellicDot />
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#141413] text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
