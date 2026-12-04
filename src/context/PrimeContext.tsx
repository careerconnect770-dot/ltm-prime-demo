import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_TXS } from '../data/mockData';
import { ActiveModal, PointReward, WalletTab, WalletTx } from '../types';

interface ToastInfo {
  id: number;
  title: string;
  tone: 'gold' | 'success' | 'error';
}

interface WalletContextValue {
  activeTab: WalletTab;
  setActiveTab: (tab: WalletTab) => void;
  modal: ActiveModal;
  openModal: (modal: ActiveModal) => void;
  closeModal: () => void;
  usdtBalance: number;
  pointsBalance: number;
  transactions: WalletTx[];
  customLogoUrl: string | null;
  toast: ToastInfo | null;
  showToast: (title: string, tone?: 'gold' | 'success' | 'error') => void;
  buyUsdt: (amount: number, channel: string) => void;
  sellUsdt: (amount: number, account: string) => boolean;
  transferUsdt: (toAddress: string, amount: number, network: string) => boolean;
  redeemPointReward: (item: PointReward) => boolean;
  uploadCustomLogo: (dataUrl: string) => void;
  resetCustomLogo: () => void;
  resetDemoWallet: () => void;
}

const WalletContext = createContext<WalletContextValue | null>(null);

const LOGO_STORAGE_KEY = 'ltm_prime_original_logo_v2';

function nowStr(): string {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${mm}-${dd} ${hh}:${min}`;
}

function shortHash(): string {
  const chars = '0123456789abcdef';
  let a = '';
  let b = '';
  for (let i = 0; i < 4; i++) {
    a += chars[Math.floor(Math.random() * chars.length)];
    b += chars[Math.floor(Math.random() * chars.length)];
  }
  return `0x${a}...${b}9c2e`;
}

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<WalletTab>('wallet');
  const [modal, setModal] = useState<ActiveModal>(null);
  const [usdtBalance, setUsdtBalance] = useState<number>(10000);
  const [pointsBalance, setPointsBalance] = useState<number>(10000);
  const [transactions, setTransactions] = useState<WalletTx[]>(INITIAL_TXS);
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(() => {
    try {
      return localStorage.getItem(LOGO_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [toast, setToast] = useState<ToastInfo | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const showToast = (title: string, tone: 'gold' | 'success' | 'error' = 'gold') => {
    setToast({ id: Date.now(), title, tone });
  };

  const openModal = (next: ActiveModal) => setModal(next);
  const closeModal = () => setModal(null);

  const buyUsdt = (amount: number, channel: string) => {
    const bonusPts = Math.round(amount * 0.1);
    setUsdtBalance((prev) => Number((prev + amount).toFixed(2)));
    setPointsBalance((prev) => prev + bonusPts);
    const tx: WalletTx = {
      id: `TX-${String(Date.now()).slice(-6)}`,
      category: '购买',
      title: '购买 USDT（模拟）',
      subtitle: `${channel} · +${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT`,
      amountUsdt: amount,
      pointsDelta: bonusPts,
      direction: 'in',
      network: 'TRC-20',
      hash: shortHash(),
      time: nowStr(),
      status: '已完成',
    };
    setTransactions((prev) => [tx, ...prev]);
    closeModal();
    showToast(`已模拟购买 +${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT（赠 ${bonusPts} 积分）`, 'success');
  };

  const sellUsdt = (amount: number, account: string) => {
    if (amount <= 0 || amount > usdtBalance) {
      showToast('USDT 可用余额不足', 'error');
      return false;
    }
    setUsdtBalance((prev) => Number((prev - amount).toFixed(2)));
    const tx: WalletTx = {
      id: `TX-${String(Date.now()).slice(-6)}`,
      category: '出售',
      title: '出售 USDT（模拟）',
      subtitle: `${account} · -${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT`,
      amountUsdt: amount,
      direction: 'out',
      network: 'TRC-20',
      hash: shortHash(),
      time: nowStr(),
      status: '已完成',
    };
    setTransactions((prev) => [tx, ...prev]);
    closeModal();
    showToast(`已模拟出售 -${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT`, 'success');
    return true;
  };

  const transferUsdt = (toAddress: string, amount: number, network: string) => {
    if (amount <= 0 || amount > usdtBalance) {
      showToast('USDT 可用余额不足', 'error');
      return false;
    }
    setUsdtBalance((prev) => Number((prev - amount).toFixed(2)));
    const shortAddr =
      toAddress.length > 14 ? `${toAddress.slice(0, 8)}...${toAddress.slice(-6)}` : toAddress;
    const tx: WalletTx = {
      id: `TX-${String(Date.now()).slice(-6)}`,
      category: '转账',
      title: '转出 USDT（模拟）',
      subtitle: `至 ${shortAddr}`,
      amountUsdt: amount,
      direction: 'out',
      network,
      hash: shortHash(),
      time: nowStr(),
      status: '已完成',
    };
    setTransactions((prev) => [tx, ...prev]);
    closeModal();
    showToast(`已模拟转账 -${amount.toLocaleString()} USDT`, 'success');
    return true;
  };

  const redeemPointReward = (item: PointReward) => {
    if (pointsBalance < item.cost) {
      showToast('PRIME POINTS 积分不足', 'error');
      return false;
    }
    setPointsBalance((prev) => prev - item.cost);
    if (item.usdtCredit) {
      setUsdtBalance((prev) => Number((prev + item.usdtCredit!).toFixed(2)));
    }
    const tx: WalletTx = {
      id: `TX-${String(Date.now()).slice(-6)}`,
      category: '积分兑换',
      title: `兑换：${item.title}`,
      subtitle: `消耗 ${item.cost.toLocaleString()} PRIME POINTS`,
      amountUsdt: item.usdtCredit ?? 0,
      pointsDelta: -item.cost,
      direction: item.usdtCredit ? 'in' : 'neutral',
      network: '积分账户',
      hash: shortHash(),
      time: nowStr(),
      status: '已完成',
    };
    setTransactions((prev) => [tx, ...prev]);
    showToast(`兑换成功：${item.title}`, 'success');
    return true;
  };

  const uploadCustomLogo = (dataUrl: string) => {
    setCustomLogoUrl(dataUrl);
    try {
      localStorage.setItem(LOGO_STORAGE_KEY, dataUrl);
    } catch {
      // Ignore storage error
    }
    showToast('原版 LTM Group Logo 已载入（保留原色与图案）', 'success');
  };

  const resetCustomLogo = () => {
    setCustomLogoUrl(null);
    try {
      localStorage.removeItem(LOGO_STORAGE_KEY);
    } catch {
      // Ignore
    }
    showToast('已恢复默认金色 LTM Group Logo', 'gold');
  };

  const resetDemoWallet = () => {
    setUsdtBalance(10000);
    setPointsBalance(10000);
    setTransactions(INITIAL_TXS);
    showToast('已重置为 10,000 USDT · 10,000 分', 'gold');
  };

  return (
    <WalletContext.Provider
      value={{
        activeTab,
        setActiveTab,
        modal,
        openModal,
        closeModal,
        usdtBalance,
        pointsBalance,
        transactions,
        customLogoUrl,
        toast,
        showToast,
        buyUsdt,
        sellUsdt,
        transferUsdt,
        redeemPointReward,
        uploadCustomLogo,
        resetCustomLogo,
        resetDemoWallet,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useWallet must be used inside WalletProvider');
  return ctx;
}
