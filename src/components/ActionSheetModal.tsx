import React, { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  Copy,
  QrCode,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useWallet } from '../context/PrimeContext';
import { CONCEPT_ZONES, WALLET_ADDRESSES } from '../data/mockData';

export const ActionSheetModal: React.FC = () => {
  const {
    modal,
    closeModal,
    openModal,
    setActiveTab,
    usdtBalance,
    pointsBalance,
    transactions,
    buyUsdt,
    sellUsdt,
    transferUsdt,
    showToast,
  } = useWallet();

  // Buy state
  const [buyAmount, setBuyAmount] = useState('1000');
  const [buyChannel, setBuyChannel] = useState('私人托管专户');

  // Sell state
  const [sellAmount, setSellAmount] = useState('500');
  const [sellAccount, setSellAccount] = useState('机构结算专户');

  // Receive state
  const [recvNetwork, setRecvNetwork] = useState<'TRC-20' | 'ERC-20'>('TRC-20');
  const [copied, setCopied] = useState(false);

  // Transfer state
  const [toAddress, setToAddress] = useState('TLTM7ShareholderWallet9920X');
  const [transferAmount, setTransferAmount] = useState('200');
  const [transferNetwork, setTransferNetwork] = useState('TRC-20');

  // Simulated gaming demo state (purely local visual demo, zero real funds)
  const [demoResult, setDemoResult] = useState<string>('点击下方按钮体验纯前端模拟演练');

  if (!modal) return null;

  const handleCopyAddress = async () => {
    const addr = WALLET_ADDRESSES[recvNetwork];
    try {
      await navigator.clipboard.writeText(addr);
    } catch {
      // Ignore restricted clipboard
    }
    setCopied(true);
    showToast('模拟收款地址已复制', 'success');
    window.setTimeout(() => setCopied(false), 1800);
  };

  const renderContent = () => {
    switch (modal.type) {
      case 'buy': {
        const amt = Math.max(0, Number(buyAmount) || 0);
        return (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#D4AF6A]/15 border border-[#D4AF6A]/40 flex items-center justify-center">
                  <ArrowDownLeft className="w-4 h-4 text-[#D4AF6A]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#F4EFE6]">购买 USDT（模拟）</h3>
                  <p className="text-[11px] text-[#8C8577]">模拟资产流动性入账</p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="关闭弹窗"
                className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[#A69C8A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label htmlFor="modal-buy-amt" className="block text-xs text-[#A69C8A] mb-1.5">
                购买数量 (USDT)
              </label>
              <input
                id="modal-buy-amt"
                type="number"
                min={10}
                step="any"
                value={buyAmount}
                onChange={(e) => setBuyAmount(e.target.value)}
                className="w-full rounded-2xl bg-[#08080A] border border-white/[0.12] focus:border-[#D4AF6A] focus:outline-none px-4 py-3.5 text-2xl font-mono font-semibold text-[#F4EFE6] tabular-nums"
              />
              <div className="grid grid-cols-4 gap-2 mt-2.5">
                {[500, 1000, 5000, 10000].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setBuyAmount(String(val))}
                    className="py-2 rounded-xl bg-white/[0.04] hover:bg-[#D4AF6A]/15 border border-white/[0.08] text-xs font-mono text-[#EFE0BE] transition-colors"
                  >
                    +{val.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#A69C8A] mb-1.5">模拟付款通道</label>
              <div className="grid grid-cols-2 gap-2">
                {['私人托管专户', '银联快捷专户'].map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setBuyChannel(ch)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors ${
                      buyChannel === ch
                        ? 'border-[#D4AF6A] bg-[#D4AF6A]/15 text-[#EFE0BE]'
                        : 'border-white/[0.08] bg-[#08080A] text-[#A69C8A]'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#08080A] border border-white/[0.06] p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#8C8577]">模拟入账数量</span>
                <span className="font-mono text-[#EFE0BE] font-semibold tabular-nums">
                  +{amt.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C8577]">赠 PRIME POINTS</span>
                <span className="font-mono text-[#D4AF6A] tabular-nums">
                  +{Math.round(amt * 0.1).toLocaleString()} 分
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled={amt < 10}
              onClick={() => buyUsdt(amt, buyChannel)}
              className="w-full h-12 rounded-2xl bg-[#D4AF6A] text-[#08080A] font-semibold text-sm hover:bg-[#E2C68D] disabled:opacity-40 transition-colors"
            >
              模拟确认购买 {amt.toLocaleString()} USDT
            </button>
          </div>
        );
      }

      case 'sell': {
        const amt = Math.max(0, Number(sellAmount) || 0);
        const over = amt > usdtBalance;
        return (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#D4AF6A]/15 border border-[#D4AF6A]/40 flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4 text-[#D4AF6A]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#F4EFE6]">出售 USDT（模拟）</h3>
                  <p className="text-[11px] text-[#8C8577]">
                    可售余额 {usdtBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="关闭弹窗"
                className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[#A69C8A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label htmlFor="modal-sell-amt" className="block text-xs text-[#A69C8A] mb-1.5">
                出售数量 (USDT)
              </label>
              <input
                id="modal-sell-amt"
                type="number"
                min={1}
                step="any"
                value={sellAmount}
                onChange={(e) => setSellAmount(e.target.value)}
                className={`w-full rounded-2xl bg-[#08080A] border px-4 py-3.5 text-2xl font-mono font-semibold text-[#F4EFE6] tabular-nums focus:outline-none ${
                  over ? 'border-red-500/70' : 'border-white/[0.12] focus:border-[#D4AF6A]'
                }`}
              />
              {over && <p className="text-xs text-red-400 mt-1.5">超出当前可用 USDT 余额</p>}
              <div className="grid grid-cols-4 gap-2 mt-2.5">
                {[0.25, 0.5, 0.75, 1].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setSellAmount(String(Number((usdtBalance * pct).toFixed(2))))}
                    className="py-2 rounded-xl bg-white/[0.04] hover:bg-[#D4AF6A]/15 border border-white/[0.08] text-xs text-[#EFE0BE] transition-colors"
                  >
                    {pct === 1 ? '全部' : `${pct * 100}%`}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#A69C8A] mb-1.5">模拟结算方式</label>
              <div className="grid grid-cols-2 gap-2">
                {['机构结算专户', '私人托管清算'].map((acc) => (
                  <button
                    key={acc}
                    type="button"
                    onClick={() => setSellAccount(acc)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors truncate ${
                      sellAccount === acc
                        ? 'border-[#D4AF6A] bg-[#D4AF6A]/15 text-[#EFE0BE]'
                        : 'border-white/[0.08] bg-[#08080A] text-[#A69C8A]'
                    }`}
                  >
                    {acc}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#08080A] border border-white/[0.06] p-4 flex justify-between items-baseline text-xs">
              <span className="text-[#8C8577]">模拟出售总额</span>
              <span className="font-mono text-lg font-semibold text-[#EFE0BE] tabular-nums">
                -{amt.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT
              </span>
            </div>

            <button
              type="button"
              disabled={amt <= 0 || over}
              onClick={() => sellUsdt(amt, sellAccount)}
              className="w-full h-12 rounded-2xl bg-[#D4AF6A] text-[#08080A] font-semibold text-sm hover:bg-[#E2C68D] disabled:opacity-40 transition-colors"
            >
              模拟确认出售 {amt.toLocaleString()} USDT
            </button>
          </div>
        );
      }

      case 'receive': {
        const addr = WALLET_ADDRESSES[recvNetwork];
        return (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#F4EFE6]">收款 USDT（模拟）</h3>
              <button
                type="button"
                onClick={closeModal}
                aria-label="关闭弹窗"
                className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[#A69C8A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#08080A] border border-white/[0.08]">
              {(['TRC-20', 'ERC-20'] as const).map((net) => (
                <button
                  key={net}
                  type="button"
                  onClick={() => setRecvNetwork(net)}
                  className={`py-2 rounded-lg text-xs font-mono font-medium transition-colors ${
                    recvNetwork === net
                      ? 'bg-[#D4AF6A] text-[#08080A]'
                      : 'text-[#A69C8A] hover:text-[#F4EFE6]'
                  }`}
                >
                  {net}
                </button>
              ))}
            </div>

            <div className="rounded-2xl bg-[#08080A] border border-white/[0.08] p-5 flex flex-col items-center gap-4">
              <div className="w-36 h-36 rounded-2xl bg-[#F4EFE6] p-3 flex items-center justify-center">
                <QrCode className="w-full h-full text-[#08080A]" strokeWidth={1.5} />
              </div>
              <div className="w-full text-center space-y-1.5">
                <div className="text-[11px] text-[#8C8577]">LTM PRIME 专属演示地址 ({recvNetwork})</div>
                <div className="font-mono text-xs text-[#EFE0BE] bg-[#14161D] rounded-xl px-3 py-2.5 break-all border border-white/[0.06]">
                  {addr}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="w-full h-12 rounded-2xl bg-[#D4AF6A] text-[#08080A] font-semibold text-sm hover:bg-[#E2C68D] transition-colors flex items-center justify-center gap-2"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? '已复制收款地址' : '复制收款地址'}</span>
            </button>
          </div>
        );
      }

      case 'transfer': {
        const amt = Math.max(0, Number(transferAmount) || 0);
        const over = amt > usdtBalance;
        return (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#D4AF6A]/15 border border-[#D4AF6A]/40 flex items-center justify-center">
                  <Send className="w-4 h-4 text-[#D4AF6A]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#F4EFE6]">转账 USDT（模拟）</h3>
                  <p className="text-[11px] text-[#8C8577]">
                    可用余额 {usdtBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="关闭弹窗"
                className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[#A69C8A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label htmlFor="modal-tx-addr" className="block text-xs text-[#A69C8A] mb-1.5">
                  接收钱包地址（模拟）
                </label>
                <input
                  id="modal-tx-addr"
                  type="text"
                  value={toAddress}
                  onChange={(e) => setToAddress(e.target.value)}
                  className="w-full rounded-xl bg-[#08080A] border border-white/[0.12] focus:border-[#D4AF6A] focus:outline-none px-3.5 py-3 text-xs font-mono text-[#F4EFE6]"
                />
              </div>

              <div>
                <label htmlFor="modal-tx-amt" className="block text-xs text-[#A69C8A] mb-1.5">
                  转账金额 (USDT)
                </label>
                <input
                  id="modal-tx-amt"
                  type="number"
                  min={1}
                  step="any"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  className={`w-full rounded-xl bg-[#08080A] border px-3.5 py-3 text-xl font-mono font-semibold text-[#F4EFE6] tabular-nums focus:outline-none ${
                    over ? 'border-red-500/70' : 'border-white/[0.12] focus:border-[#D4AF6A]'
                  }`}
                />
                {over && <p className="text-xs text-red-400 mt-1">余额不足，请调低转账金额</p>}
              </div>

              <div>
                <label className="block text-xs text-[#A69C8A] mb-1.5">转出网络</label>
                <div className="grid grid-cols-2 gap-2">
                  {['TRC-20', 'ERC-20'].map((net) => (
                    <button
                      key={net}
                      type="button"
                      onClick={() => setTransferNetwork(net)}
                      className={`py-2 rounded-xl text-xs font-mono border ${
                        transferNetwork === net
                          ? 'border-[#D4AF6A] bg-[#D4AF6A]/15 text-[#EFE0BE]'
                          : 'border-white/[0.08] bg-[#08080A] text-[#A69C8A]'
                      }`}
                    >
                      {net}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={amt <= 0 || over || !toAddress.trim()}
              onClick={() => transferUsdt(toAddress.trim(), amt, transferNetwork)}
              className="w-full h-12 rounded-2xl bg-[#D4AF6A] text-[#08080A] font-semibold text-sm hover:bg-[#E2C68D] disabled:opacity-40 transition-colors"
            >
              模拟确认转出 {amt.toLocaleString()} USDT
            </button>
          </div>
        );
      }

      case 'usdt-detail':
        return (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#F4EFE6]">USDT 资产详情</h3>
              <button
                type="button"
                onClick={closeModal}
                aria-label="关闭弹窗"
                className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[#A69C8A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="rounded-2xl bg-[#08080A] border border-[#D4AF6A]/30 p-5 text-center space-y-1">
              <div className="text-xs text-[#8C8577]">当前可用 USDT 余额</div>
              <div className="font-mono text-3xl font-semibold text-[#EFE0BE] tabular-nums">
                {usdtBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => openModal({ type: 'buy' })}
                className="h-11 rounded-xl bg-[#D4AF6A] text-[#08080A] text-xs font-semibold"
              >
                模拟购买
              </button>
              <button
                type="button"
                onClick={() => openModal({ type: 'sell' })}
                className="h-11 rounded-xl bg-white/[0.07] text-[#F4EFE6] text-xs font-semibold"
              >
                模拟出售
              </button>
            </div>
          </div>
        );

      case 'points-detail':
        return (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#F4EFE6]">PRIME POINTS 奖励积分</h3>
              <button
                type="button"
                onClick={closeModal}
                aria-label="关闭弹窗"
                className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[#A69C8A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="rounded-2xl bg-[#08080A] border border-[#D4AF6A]/30 p-5 text-center space-y-1">
              <div className="text-xs text-[#8C8577]">当前积分总额</div>
              <div className="font-mono text-3xl font-semibold text-[#D4AF6A] tabular-nums">
                {pointsBalance.toLocaleString('en-US')} 分
              </div>
              <div className="text-xs text-[#A69C8A]">可用于兑换资产抵用券及集团典藏权益</div>
            </div>
            <button
              type="button"
              onClick={() => {
                closeModal();
                setActiveTab('points');
              }}
              className="w-full h-11 rounded-xl bg-[#D4AF6A] text-[#08080A] text-xs font-semibold"
            >
              前往积分兑换中心
            </button>
          </div>
        );

      case 'entertainment-detail': {
        const zone = CONCEPT_ZONES.find((z) => z.id === modal.zoneId) ?? CONCEPT_ZONES[0];

        const runSimDemo = () => {
          if (zone.id === 'baccarat') {
            const banker = Math.floor(Math.random() * 10);
            const player = Math.floor(Math.random() * 10);
            const outcome = banker > player ? '庄赢 (Banker)' : player > banker ? '闲赢 (Player)' : '和局 (Tie)';
            setDemoResult(`模拟开牌：庄 ${banker} 点 vs 闲 ${player} 点 → ${outcome}`);
          } else if (zone.id === 'roulette') {
            const num = Math.floor(Math.random() * 37);
            const color = num === 0 ? '绿色 0' : num % 2 === 0 ? '黑色' : '红色';
            setDemoResult(`模拟轮盘落点：${color} · ${num} 号`);
          } else if (zone.id === 'slots') {
            const symbols = ['777', '💎', '👑', '♠', '🪙'];
            const r1 = symbols[Math.floor(Math.random() * symbols.length)];
            const r2 = symbols[Math.floor(Math.random() * symbols.length)];
            const r3 = symbols[Math.floor(Math.random() * symbols.length)];
            const match = r1 === r2 && r2 === r3 ? ' · 触发模拟金奖组合！' : '';
            setDemoResult(`滚轴结果：[ ${r1} | ${r2} | ${r3} ]${match}`);
          } else {
            const pts = 17 + Math.floor(Math.random() * 5);
            const dealer = 17 + Math.floor(Math.random() * 5);
            const res = pts > 21 ? '模拟爆牌' : pts >= dealer ? '模拟胜出' : '庄家胜出';
            setDemoResult(`模拟手牌：玩家 ${pts} 点 vs 庄家 ${dealer} 点 → ${res}`);
          }
        };

        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-[#D4AF6A]">
                <Sparkles className="w-4 h-4" />
                <span>博彩网站 · 纯模拟演示</span>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="关闭弹窗"
                className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[#A69C8A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Game Switcher inside modal */}
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { id: 'baccarat', label: '百家乐' },
                { id: 'roulette', label: '轮盘' },
                { id: 'slots', label: '老虎机' },
                { id: 'blackjack', label: '二十一点' },
              ].map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    openModal({ type: 'entertainment-detail', zoneId: g.id });
                    setDemoResult('点击下方按钮体验纯前端模拟演练');
                  }}
                  className={`py-2 rounded-xl text-xs font-medium transition-colors ${
                    zone.id === g.id
                      ? 'bg-[#D4AF6A] text-[#08080A] font-semibold'
                      : 'bg-[#08080A] border border-white/[0.08] text-[#A69C8A]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/[0.08] aspect-[16/9] bg-[#08080A]">
              <img
                src={zone.image}
                alt={zone.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-[#F4EFE6]">{zone.title}</h3>
              <p className="text-xs text-[#A69C8A] mt-1 leading-relaxed">{zone.summary}</p>
            </div>

            {/* Interactive local simulation box */}
            <div className="rounded-xl bg-[#08080A] border border-[#D4AF6A]/35 p-3.5 space-y-2.5">
              <div className="font-mono text-xs text-[#EFE0BE] text-center py-1">
                {demoResult}
              </div>
              <button
                type="button"
                onClick={runSimDemo}
                className="w-full h-10 rounded-xl bg-[#D4AF6A]/15 hover:bg-[#D4AF6A]/25 border border-[#D4AF6A]/45 text-xs font-semibold text-[#EFE0BE] transition-colors"
              >
                运行一次模拟演练（不扣减 USDT）
              </button>
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  closeModal();
                  setActiveTab('entertainment');
                }}
                className="flex-1 h-11 rounded-xl bg-white/[0.07] text-[#EFE0BE] text-xs font-medium"
              >
                全部游戏项目
              </button>
              <button
                type="button"
                onClick={closeModal}
                className="flex-1 h-11 rounded-xl bg-[#D4AF6A] text-[#08080A] text-xs font-semibold"
              >
                返回钱包
              </button>
            </div>
          </div>
        );
      }

      case 'tx-detail': {
        const tx = transactions.find((t) => t.id === modal.txId);
        if (!tx) return null;
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#F4EFE6]">模拟交易回单</h3>
              <button
                type="button"
                onClick={closeModal}
                aria-label="关闭弹窗"
                className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[#A69C8A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="rounded-2xl bg-[#08080A] border border-white/[0.06] p-4 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#8C8577]">单号</span>
                <span className="font-mono text-[#EFE0BE]">{tx.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C8577]">类型</span>
                <span className="text-[#F4EFE6]">{tx.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C8577]">变动数额</span>
                <span className="font-mono text-[#F4EFE6] tabular-nums">
                  {tx.amountUsdt > 0
                    ? `${tx.direction === 'out' ? '-' : '+'}${tx.amountUsdt.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT`
                    : `${tx.pointsDelta} 积分`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C8577]">网络</span>
                <span className="font-mono text-[#A69C8A]">{tx.network}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C8577]">模拟哈希</span>
                <span className="font-mono text-[#A69C8A]">{tx.hash}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8C8577]">时间</span>
                <span className="font-mono text-[#8C8577]">{tx.time}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={closeModal}
              className="w-full h-11 rounded-xl bg-[#D4AF6A] text-[#08080A] text-xs font-semibold"
            >
              完成
            </button>
          </div>
        );
      }

      case 'support':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#F4EFE6]">专属股东顾问</h3>
              <button
                type="button"
                onClick={closeModal}
                aria-label="关闭弹窗"
                className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[#A69C8A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="rounded-2xl bg-[#08080A] border border-white/[0.08] p-4 space-y-2 text-xs text-[#A69C8A] leading-relaxed">
              <div className="flex items-center gap-2 text-[#EFE0BE] font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#D4AF6A]" />
                <span>LTM PRIME 黑金股东服务专席</span>
              </div>
              <p>本演示钱包用于力天集团股东展示 Phantom 风格资产交互体验，所有数据均为本地模拟。</p>
              <p className="font-mono text-[#D4AF6A]">ir@ltmgroup-prime.example</p>
            </div>
            <button
              type="button"
              onClick={closeModal}
              className="w-full h-11 rounded-xl bg-[#D4AF6A] text-[#08080A] text-xs font-semibold"
            >
              知道了
            </button>
          </div>
        );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={closeModal}
    >
      <div
        className="w-full sm:max-w-[420px] rounded-t-3xl sm:rounded-3xl bg-[#13151B] border-t sm:border border-[#D4AF6A]/30 p-5 pb-7 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 rounded-full bg-white/20 mx-auto mb-4 sm:hidden" />
        {renderContent()}
      </div>
    </div>
  );
};
