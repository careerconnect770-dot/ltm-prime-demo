import React from 'react';
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Clock3,
  Copy,
  ShieldCheck,
  Sparkles,
  User,
  Wallet,
} from 'lucide-react';
import { ActionSheetModal } from './components/ActionSheetModal';
import { LtmLogo } from './components/LtmLogo';
import {
  EntertainmentTab,
  HistoryTab,
  PointsTab,
  ProfileTab,
  WalletHomeTab,
} from './components/WalletTabs';
import { WalletProvider, useWallet } from './context/PrimeContext';
import { WALLET_ADDRESSES } from './data/mockData';
import { WalletTab } from './types';

const BOTTOM_NAV: {
  id: WalletTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'wallet', label: '钱包', icon: Wallet },
  { id: 'points', label: '积分', icon: Award },
  { id: 'entertainment', label: '博彩', icon: Sparkles },
  { id: 'history', label: '记录', icon: Clock3 },
  { id: 'profile', label: '我的', icon: User },
];

const WalletShell: React.FC = () => {
  const { activeTab, setActiveTab, toast, showToast } = useWallet();

  const handleQuickCopy = async () => {
    try {
      await navigator.clipboard.writeText(WALLET_ADDRESSES['TRC-20']);
    } catch {
      // Ignore restricted clipboard
    }
    showToast('已复制演示地址 TLTM...9K9x', 'success');
  };

  return (
    <div className="min-h-dvh bg-[#060608] text-[#F4EFE6] flex flex-col items-center justify-center sm:py-6 sm:px-4 relative">
      {/* Subtle champagne ambient aura on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden sm:block"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(212, 175, 106, 0.08), transparent 52%)',
        }}
      />

      {/* Centered Phantom-Style Mobile Wallet Frame */}
      <div className="relative z-10 w-full sm:max-w-[430px] min-h-dvh sm:min-h-[760px] sm:max-h-[860px] bg-[#0B0C10] sm:rounded-[34px] sm:border sm:border-[#D4AF6A]/25 sm:shadow-[0_28px_80px_rgba(0,0,0,0.88)] flex flex-col overflow-hidden">
        {/* 1. Top Brand Header: LTM PRIME & Original Gold Logo */}
        <header className="sticky top-0 z-20 h-16 px-5 bg-[#0B0C10]/95 backdrop-blur-md border-b border-white/[0.06] flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('wallet')}
            className="flex items-center gap-2.5 text-left focus-visible:outline-none"
          >
            <LtmLogo size="sm" />
            <div className="leading-tight">
              <div className="font-display text-sm font-semibold tracking-wider text-[#EFE0BE]">
                LTM PRIME
              </div>
              <div className="text-[10px] tracking-widest text-[#8C8577]">LTM GROUP</div>
            </div>
          </button>

          <button
            type="button"
            onClick={handleQuickCopy}
            className="px-3 py-1.5 rounded-full bg-[#15171F] hover:bg-[#1C1F2A] border border-white/[0.08] text-[11px] font-mono text-[#A69C8A] hover:text-[#EFE0BE] inline-flex items-center gap-1.5 transition-colors min-h-[34px]"
          >
            <span>TLTM...9K9x</span>
            <Copy className="w-3 h-3 text-[#D4AF6A]" />
          </button>
        </header>

        {/* Scrollable Content Viewport */}
        <main className="flex-1 overflow-y-auto px-5 py-5 pb-24 sm:pb-6">
          {activeTab === 'wallet' && <WalletHomeTab />}
          {activeTab === 'points' && <PointsTab />}
          {activeTab === 'entertainment' && <EntertainmentTab />}
          {activeTab === 'history' && <HistoryTab />}
          {activeTab === 'profile' && <ProfileTab />}

          <div className="mt-8 text-center text-[10px] text-[#6B655B]">
            股东演示专版 · 全站模拟数据（不涉及真实资金或支付）
          </div>
        </main>

        {/* 7. Bottom Navigation: 钱包、积分、娱乐、记录、我的 */}
        <nav
          aria-label="钱包底部导航"
          className="fixed bottom-0 left-0 right-0 sm:static z-30 h-16 bg-[#0E1015]/95 backdrop-blur-md border-t border-white/[0.08] grid grid-cols-5 items-center shrink-0"
        >
          {BOTTOM_NAV.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="flex flex-col items-center justify-center gap-1 h-full min-h-[48px] transition-colors"
              >
                <Icon
                  className={`w-5 h-5 transition-colors ${
                    active ? 'text-[#D4AF6A]' : 'text-[#7D7669]'
                  }`}
                />
                <span
                  className={`text-[11px] font-medium leading-none ${
                    active ? 'text-[#EFE0BE]' : 'text-[#7D7669]'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Modal Bottom Sheets */}
      <ActionSheetModal />

      {/* Crisp Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[60] max-w-[360px] w-[calc(100%-2rem)] rounded-full bg-[#161820] border border-[#D4AF6A]/45 px-4 py-2.5 shadow-2xl flex items-center justify-center gap-2 text-xs text-[#F4EFE6]"
        >
          {toast.tone === 'error' ? (
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          ) : toast.tone === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <ShieldCheck className="w-4 h-4 text-[#D4AF6A] shrink-0" />
          )}
          <span className="truncate font-medium">{toast.title}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <WalletProvider>
      <WalletShell />
    </WalletProvider>
  );
}
