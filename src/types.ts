export type WalletTab = 'wallet' | 'points' | 'entertainment' | 'history' | 'profile';

export type ActiveModal =
  | null
  | { type: 'buy' }
  | { type: 'sell' }
  | { type: 'receive' }
  | { type: 'transfer' }
  | { type: 'usdt-detail' }
  | { type: 'points-detail' }
  | { type: 'entertainment-detail'; zoneId: string }
  | { type: 'tx-detail'; txId: string }
  | { type: 'support' };

export type TxCategory = '购买' | '出售' | '收款' | '转账' | '积分兑换';

export interface WalletTx {
  id: string;
  category: TxCategory;
  title: string;
  subtitle: string;
  amountUsdt: number;
  pointsDelta?: number;
  direction: 'in' | 'out' | 'neutral';
  network: string;
  hash: string;
  time: string;
  status: '已完成';
}

export interface PointReward {
  id: string;
  title: string;
  cost: number;
  valueText: string;
  usdtCredit?: number;
  desc: string;
}

export interface ConceptZone {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tag: string;
  summary: string;
  highlights: string[];
}
