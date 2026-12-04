import React, { useRef, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Award,
  ChevronRight,
  Coins,
  Headphones,
  ImageUp,
  QrCode,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
import { useWallet } from '../context/PrimeContext';
import { CONCEPT_ZONES, POINT_REWARDS } from '../data/mockData';
import { TxCategory } from '../types';
import { LtmLogo } from './LtmLogo';

export const WalletHomeTab: React.FC = () => {
  const { usdtBalance, pointsBalance, openModal } = useWallet();

  const quickActions = [
    { id: 'buy' as const, label: '购买', icon: ArrowDownLeft },
    { id: 'sell' as const, label: '出售', icon: ArrowUpRight },
    { id: 'receive' as const, label: '收款', icon: QrCode },
    { id: 'transfer' as const, label: '转账', icon: Send },
  ];

  return (
    <div className="space-y-6">
      {/* 2. Total Asset Balance (Phantom-style hero balance) */}
      <section className="pt-3 pb-1 text-center space-y-1.5">
        <div className="text-xs text-[#8C8577]">总资产余额</div>
        <div className="font-mono text-[38px] leading-none font-semibold tracking-tight text-[#F4EFE6] tabular-nums">
          {usdtBalance.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}{' '}
          <span className="text-lg font-medium text-[#D4AF6A]">USDT</span>
        </div>
      </section>

      {/* 3. Four Phantom-style circular action buttons: 购买、出售、收款、转账 */}
      <section aria-label="快捷操作" className="grid grid-cols-4 gap-3 px-1">
        {quickActions.map((act) => {
          const Icon = act.icon;
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => openModal({ type: act.id })}
              className="group flex flex-col items-center gap-2 py-1 focus-visible:outline-none"
            >
              <div className="w-14 h-14 rounded-full bg-[#161820] border border-[#D4AF6A]/35 group-hover:bg-[#D4AF6A] group-hover:border-[#D4AF6A] group-active:scale-95 transition-all flex items-center justify-center shadow-sm">
                <Icon className="w-5 h-5 text-[#D4AF6A] group-hover:text-[#08080A] transition-colors" />
              </div>
              <span className="text-xs font-medium text-[#EFE0BE] group-hover:text-[#F4EFE6]">
                {act.label}
              </span>
            </button>
          );
        })}
      </section>

      {/* 4 & 5. Asset List: USDT + PRIME POINTS */}
      <section aria-label="资产列表" className="space-y-2.5">
        {/* 4. USDT 资产余额 */}
        <button
          type="button"
          onClick={() => openModal({ type: 'usdt-detail' })}
          className="w-full rounded-2xl bg-[#13151B] hover:bg-[#181A22] border border-white/[0.07] px-4 py-3.5 flex items-center justify-between gap-3 transition-colors text-left min-h-[68px]"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#1B2A24] border border-emerald-500/35 flex items-center justify-center shrink-0">
              <Coins className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#F4EFE6]">USDT</div>
              <div className="text-xs text-[#8C8577]">Tether USD · 模拟资产</div>
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="font-mono text-sm font-semibold text-[#F4EFE6] tabular-nums">
              {usdtBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT
            </div>
          </div>
        </button>

        {/* 5. PRIME POINTS 奖励积分：10,000 分 */}
        <button
          type="button"
          onClick={() => openModal({ type: 'points-detail' })}
          className="w-full rounded-2xl bg-[#13151B] hover:bg-[#181A22] border border-white/[0.07] px-4 py-3.5 flex items-center justify-between gap-3 transition-colors text-left min-h-[68px]"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#D4AF6A]/15 border border-[#D4AF6A]/45 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-[#D4AF6A]" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#EFE0BE]">PRIME POINTS</div>
              <div className="text-xs text-[#8C8577]">奖励积分</div>
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="font-mono text-sm font-semibold text-[#D4AF6A] tabular-nums">
              {pointsBalance.toLocaleString('en-US')} 分
            </div>
            <div className="text-[11px] text-[#8C8577]">可兑换礼遇</div>
          </div>
        </button>
      </section>

      {/* 6. 博彩网站概念入口 */}
      <section aria-label="博彩网站入口">
        <button
          type="button"
          onClick={() => openModal({ type: 'entertainment-detail', zoneId: 'baccarat' })}
          className="w-full rounded-2xl bg-gradient-to-r from-[#171510] via-[#13151B] to-[#13151B] hover:border-[#D4AF6A]/45 border border-[#D4AF6A]/25 px-4 py-4 flex items-center justify-between gap-3 transition-colors text-left min-h-[72px]"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF6A]/15 border border-[#D4AF6A]/35 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-[#D4AF6A]" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#EFE0BE]">博彩网站</div>
              <div className="text-xs text-[#A69C8A] truncate">百家乐 · 轮盘 · 老虎机 · 二十一点（纯演示）</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#D4AF6A] shrink-0" />
        </button>
      </section>
    </div>
  );
};

export const PointsTab: React.FC = () => {
  const { pointsBalance, redeemPointReward } = useWallet();

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-[#13151B] border border-[#D4AF6A]/30 p-5 text-center space-y-1">
        <div className="text-xs text-[#8C8577]">PRIME POINTS 奖励积分</div>
        <div className="font-mono text-3xl font-semibold text-[#D4AF6A] tabular-nums">
          {pointsBalance.toLocaleString('en-US')} <span className="text-sm font-normal">分</span>
        </div>
        <div className="text-[11px] text-[#8C8577]">每次模拟购买 USDT 可同步获赠积分</div>
      </div>

      <div className="space-y-2.5">
        <div className="text-xs font-medium text-[#8C8577] px-1">精选积分兑换（模拟）</div>
        {POINT_REWARDS.map((item) => {
          const canAfford = pointsBalance >= item.cost;
          return (
            <div
              key={item.id}
              className="rounded-2xl bg-[#13151B] border border-white/[0.07] p-4 flex items-center justify-between gap-3"
            >
              <div className="min-w-0 space-y-1">
                <div className="text-sm font-semibold text-[#F4EFE6] truncate">{item.title}</div>
                <div className="text-xs text-[#8C8577] line-clamp-1">{item.desc}</div>
                <div className="text-xs font-mono text-[#D4AF6A] tabular-nums">
                  {item.cost.toLocaleString()} 分 · {item.valueText}
                </div>
              </div>
              <button
                type="button"
                disabled={!canAfford}
                onClick={() => redeemPointReward(item)}
                className="px-3.5 py-2 rounded-xl bg-[#D4AF6A] text-[#08080A] text-xs font-semibold hover:bg-[#E2C68D] disabled:opacity-40 transition-colors shrink-0 min-h-[38px]"
              >
                兑换
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const EntertainmentTab: React.FC = () => {
  const { openModal } = useWallet();

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-[#13151B] border border-[#D4AF6A]/25 p-3.5 text-xs text-[#A69C8A] leading-relaxed">
        <strong className="text-[#EFE0BE]">博彩网站概念展示：</strong>
        包含经典百家乐、欧式轮盘、黑金老虎机、二十一点及德州扑克等纯前端演示界面，不连接真实资金或博彩系统。
      </div>

      <div className="space-y-3">
        {CONCEPT_ZONES.map((zone) => (
          <button
            key={zone.id}
            type="button"
            onClick={() => openModal({ type: 'entertainment-detail', zoneId: zone.id })}
            className="w-full rounded-2xl bg-[#13151B] hover:border-[#D4AF6A]/45 border border-white/[0.08] overflow-hidden text-left transition-colors"
          >
            <div className="aspect-[16/9] bg-[#08080A] relative">
              <img
                src={zone.image}
                alt={zone.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#13151B] via-transparent to-transparent" />
              <span className="absolute bottom-2.5 left-3.5 text-[11px] font-mono text-[#D4AF6A]">
                {zone.tag}
              </span>
            </div>
            <div className="p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#F4EFE6]">{zone.title}</div>
                <div className="text-xs text-[#8C8577] mt-0.5 truncate">{zone.summary}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#D4AF6A] shrink-0" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export const HistoryTab: React.FC = () => {
  const { transactions, openModal } = useWallet();
  const [filter, setFilter] = useState<'全部' | TxCategory>('全部');

  const filters: ('全部' | TxCategory)[] = ['全部', '购买', '出售', '收款', '转账', '积分兑换'];
  const list =
    filter === '全部' ? transactions : transactions.filter((t) => t.category === filter);

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
              filter === f
                ? 'bg-[#D4AF6A] text-[#08080A]'
                : 'bg-[#13151B] border border-white/[0.08] text-[#A69C8A]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="rounded-2xl bg-[#13151B] border border-white/[0.06] py-12 text-center text-xs text-[#8C8577]">
          暂无该分类的模拟记录
        </div>
      ) : (
        <div className="space-y-2">
          {list.map((tx) => (
            <button
              key={tx.id}
              type="button"
              onClick={() => openModal({ type: 'tx-detail', txId: tx.id })}
              className="w-full rounded-2xl bg-[#13151B] hover:bg-[#181A22] border border-white/[0.07] px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-colors"
            >
              <div className="min-w-0">
                <div className="text-sm font-medium text-[#F4EFE6] truncate">{tx.title}</div>
                <div className="text-[11px] text-[#8C8577] truncate mt-0.5">
                  {tx.time} · {tx.subtitle}
                </div>
              </div>
              <div className="text-right shrink-0">
                {tx.amountUsdt > 0 ? (
                  <div
                    className={`font-mono text-sm font-semibold tabular-nums ${
                      tx.direction === 'in'
                        ? 'text-emerald-400'
                        : tx.direction === 'out'
                        ? 'text-[#EFE0BE]'
                        : 'text-[#F4EFE6]'
                    }`}
                  >
                    {tx.direction === 'out' ? '-' : '+'}
                    {tx.amountUsdt.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT
                  </div>
                ) : (
                  <div className="font-mono text-xs text-[#D4AF6A] tabular-nums">
                    {tx.pointsDelta} 分
                  </div>
                )}
                <div className="text-[10px] text-[#8C8577]">{tx.status}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const ProfileTab: React.FC = () => {
  const {
    usdtBalance,
    pointsBalance,
    customLogoUrl,
    uploadCustomLogo,
    resetCustomLogo,
    resetDemoWallet,
    openModal,
    showToast,
  } = useWallet();
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('请选择 PNG、JPG 或 SVG 图片', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        uploadCustomLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-[#13151B] border border-[#D4AF6A]/30 p-5 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <LtmLogo size="md" />
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#F4EFE6] truncate">LTM PRIME 股东演示账户</div>
              <div className="text-xs text-[#D4AF6A] mt-0.5">VIP 5 黑金权益（纯前端演示）</div>
            </div>
          </div>
          <span className="text-xs font-mono text-[#8C8577] shrink-0">#SH-001</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-white/[0.06] text-xs">
          <div className="rounded-xl bg-[#08080A] p-3">
            <div className="text-[#8C8577]">USDT 余额</div>
            <div className="font-mono text-sm font-semibold text-[#EFE0BE] mt-0.5 tabular-nums">
              {usdtBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </div>
          <div className="rounded-xl bg-[#08080A] p-3">
            <div className="text-[#8C8577]">奖励积分</div>
            <div className="font-mono text-sm font-semibold text-[#D4AF6A] mt-0.5 tabular-nums">
              {pointsBalance.toLocaleString('en-US')} 分
            </div>
          </div>
        </div>
      </div>

      {/* Original LTM Group Logo Loader */}
      <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />

      <div className="space-y-2">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="w-full rounded-2xl bg-[#13151B] hover:bg-[#181A22] border border-white/[0.08] px-4 py-3.5 flex items-center justify-between text-left transition-colors min-h-[56px]"
        >
          <div className="flex items-center gap-3">
            <ImageUp className="w-4 h-4 text-[#D4AF6A]" />
            <div>
              <div className="text-sm font-medium text-[#F4EFE6]">载入原版金色 LTM Group Logo</div>
              <div className="text-[11px] text-[#8C8577]">原样保留原始颜色与图案</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#8C8577]" />
        </button>

        {customLogoUrl && (
          <button
            type="button"
            onClick={resetCustomLogo}
            className="w-full rounded-2xl bg-[#13151B] hover:bg-[#181A22] border border-white/[0.08] px-4 py-3 text-xs text-[#A69C8A] text-left"
          >
            恢复默认金色徽标
          </button>
        )}

        <button
          type="button"
          onClick={() => openModal({ type: 'support' })}
          className="w-full rounded-2xl bg-[#13151B] hover:bg-[#181A22] border border-white/[0.08] px-4 py-3.5 flex items-center justify-between text-left transition-colors min-h-[56px]"
        >
          <div className="flex items-center gap-3">
            <Headphones className="w-4 h-4 text-[#D4AF6A]" />
            <span className="text-sm font-medium text-[#F4EFE6]">联系股东专属顾问</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#8C8577]" />
        </button>

        <button
          type="button"
          onClick={resetDemoWallet}
          className="w-full rounded-2xl bg-[#13151B] hover:bg-[#181A22] border border-white/[0.08] px-4 py-3.5 flex items-center justify-between text-left transition-colors min-h-[56px]"
        >
          <div className="flex items-center gap-3">
            <RotateCcw className="w-4 h-4 text-[#D4AF6A]" />
            <span className="text-sm font-medium text-[#F4EFE6]">重置为 10,000 USDT / 10,000 分</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#8C8577]" />
        </button>
      </div>
    </div>
  );
};
