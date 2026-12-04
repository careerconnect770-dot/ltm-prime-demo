import baccaratImg from '../assets/images/game_baccarat_table_1796381755520.jpg';
import rouletteImg from '../assets/images/game_roulette_wheel_1796381755715.jpg';
import slotsImg from '../assets/images/game_slots_machine_1796381755837.jpg';
import blackjackImg from '../assets/images/game_blackjack_table_1796381755514.jpg';

import { ConceptZone, PointReward, WalletTx } from '../types';

export const WALLET_ADDRESSES = {
  'TRC-20': 'TLTM9PrimeVault8821Gold7740K9x',
  'ERC-20': '0x71C9A8E4LTMPRIME009283F1A4B29D08E41A',
};

export const INITIAL_TXS: WalletTx[] = [
  {
    id: 'TX-904821',
    category: '购买',
    title: '购买 USDT（模拟）',
    subtitle: '私人托管专户 · +5,000.00 USDT',
    amountUsdt: 5000,
    pointsDelta: 500,
    direction: 'in',
    network: 'TRC-20',
    hash: '0x9f3a...c41e89b2',
    time: '12-04 14:20',
    status: '已完成',
  },
  {
    id: 'TX-904715',
    category: '收款',
    title: '股东演示账户初始注入',
    subtitle: 'LTM Group 期初演示余额',
    amountUsdt: 5880,
    direction: 'in',
    network: 'TRC-20',
    hash: '0x4b12...a90d31f0',
    time: '12-03 10:00',
    status: '已完成',
  },
  {
    id: 'TX-904502',
    category: '出售',
    title: '出售 USDT（模拟）',
    subtitle: '机构结算专户 · -880.00 USDT',
    amountUsdt: 880,
    direction: 'out',
    network: 'TRC-20',
    hash: '0x1a77...d32e55c8',
    time: '12-01 19:35',
    status: '已完成',
  },
];

export const POINT_REWARDS: PointReward[] = [
  {
    id: 'RWD-500',
    title: '500 USDT 资产抵用券',
    cost: 2500,
    valueText: '+500.00 USDT',
    usdtCredit: 500,
    desc: '兑换后立即计入您的 LTM PRIME 模拟 USDT 钱包余额。',
  },
  {
    id: 'RWD-1200',
    title: '1,200 USDT 黑金回馈券',
    cost: 5500,
    valueText: '+1,200.00 USDT',
    usdtCredit: 1200,
    desc: '股东高倍积分转化权益，即时到账模拟钱包。',
  },
  {
    id: 'RWD-GOLD',
    title: '力天集团 999 纯金纪念章',
    cost: 6000,
    valueText: '20g 定制足金',
    desc: '镌刻 LTM Group 徽标及独立股东编号的典藏纪念品。',
  },
  {
    id: 'RWD-DINNER',
    title: '年度股东私享晚宴席位',
    cost: 4500,
    valueText: 'VIP 邀请函',
    desc: '出席力天集团年度战略闭门晚宴的尊贵席位凭证。',
  },
];

export const CONCEPT_ZONES: ConceptZone[] = [
  {
    id: 'baccarat',
    title: '经典百家乐（Baccarat）',
    subtitle: 'VIP 贵宾厅 · 模拟发牌演练',
    image: baccaratImg,
    tag: '博彩展示 01',
    summary: '黑金尊享贵宾视讯台概念，支持模拟庄、闲、和局演示，不涉及真实资金下注。',
    highlights: [
      '虚拟桌台支持 0.00 真实扣款模拟演练',
      '支持实时路单趋势与洗码返水比例展示',
      '仅限力天集团股东演示，不连接真实博彩后台',
    ],
  },
  {
    id: 'roulette',
    title: '欧式轮盘（Roulette）',
    subtitle: '皇家单零轮盘 · 模拟转盘演练',
    image: rouletteImg,
    tag: '博彩展示 02',
    summary: '经典 37 格欧式单零轮盘界面概念，呈现红黑号码分布与赔率模型演示。',
    highlights: [
      '支持直注、红黑、单双赔率结构展示',
      '纯前端静态视觉演示，不产生真实资金流水',
      '可与 PRIME POINTS 积分概念体系联动展示',
    ],
  },
  {
    id: 'slots',
    title: '黑金老虎机（Slots）',
    subtitle: '奢华三轴滚轴 · 模拟旋转演练',
    image: slotsImg,
    tag: '博彩展示 03',
    summary: '定制 LTM 黑金主题老虎机滚轴概念，展示高倍率符号连线与奖池动效体验。',
    highlights: [
      '包含 777、钻石、皇冠、黑金筹码等专属视觉符号',
      '全过程纯本地模拟运算，无真实货币支付或派彩',
      '展示高频互动娱乐产品形态',
    ],
  },
  {
    id: 'blackjack',
    title: '二十一点 & 德州扑克',
    subtitle: '私人牌艺沙龙 · 模拟发牌演练',
    image: blackjackImg,
    tag: '博彩展示 04',
    summary: '面向高净值 VIP 会员的私人牌桌生态概念，涵盖二十一点与德州扑克锦标赛模式。',
    highlights: [
      '展示 VIP 私密桌台限红与抽水结构规划',
      '纯前端演示页面，不含真实多人联网对战',
      '专供集团股东商业模式评审使用',
    ],
  },
];
