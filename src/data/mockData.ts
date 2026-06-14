export interface Game {
  id: string;
  name: string;
  icon: string;
  category: string;
  players?: number;
  rating?: number;
  trend?: 'up' | 'down' | 'stable';
  color?: string;
}

export interface Friend {
  id: string;
  name: string;
  avatar: string;
  currentGame?: string;
}

export interface NewsItem {
  id: string;
  username: string;
  content: string;
  gameName?: string;
  highlight?: string;
  timestamp: string;
}

export interface VotingOption {
  id: string;
  label: string;
  percentage: number;
  color: string;
}

export interface HeroSlide {
  id: string;
  mainCard: {
    title: string;
    subtitle: string;
    color: string;
  };
  sideCards: {
    title: string;
    subtitle?: string;
    color: string;
    showAvatars?: boolean;
    avatarCount?: number;
  }[];
}

export interface WelfareGift {
  id: string;
  title: string;
  subtitle: string;
  iconColor: string;
}

export interface WelfareGame {
  id: string;
  gameName: string;
  giftCount: number;
  gifts: WelfareGift[];
}

export interface LeaderboardItem {
  id: string;
  title: string;
  subtitle: string;
  gameIcons: { color: string; name: string }[];
}

export interface CategoryItem {
  id: string;
  name: string;
  iconType: 'tank' | 'mmo' | 'mahjong' | 'chess' | 'card' | 'casual' | 'rpg' | 'racing' | 'puzzle';
  color: string;
}

export const categories = ['热门', '最新', '政治', '加密', '体育', '经济', '全部'];

export const userProfile = {
  name: '交易者昵称',
  avatar: '',
  stats: [
    { label: '参与市场', value: '62个' },
    { label: '累计时长', value: '1706h' },
    { label: '活跃天数', value: '1423天' },
  ],
};

export const recentGames: Game[] = [
  { id: '1', name: '特朗普2028', icon: '', category: '政治', color: '#E8DDD5' },
  { id: '2', name: '比特币价格', icon: '', category: '加密', color: '#D5E0E8' },
  { id: '3', name: '美联储决议', icon: '', category: '经济', color: '#E8D5E0' },
  { id: '4', name: '英伟达财报', icon: '', category: '科技', color: '#D5E8DD' },
];

export const friends: Friend[] = [
  { id: '1', name: '红尘', avatar: '', currentGame: '特朗普2028' },
  { id: '2', name: '逍遥', avatar: '', currentGame: '比特币价格' },
  { id: '3', name: '清风', avatar: '', currentGame: '美联储决议' },
  { id: '4', name: '明月', avatar: '', currentGame: '英伟达财报' },
];

export const newsFeed: NewsItem[] = [
  { id: '1', username: '红尘', content: '买入Yes份额1000张', gameName: '特朗普2028', highlight: '买入Yes份额1000张，看涨至78%', timestamp: '刚刚' },
  { id: '2', username: '逍遥', content: '平仓了比特币市场', gameName: '比特币价格', highlight: '平仓了比特币市场，获利$420', timestamp: '5分钟前' },
  { id: '3', username: '清风', content: '加仓美联储降息预测', gameName: '美联储决议', highlight: '加仓美联储降息预测，持仓增至500张', timestamp: '10分钟前' },
];

export const votingOptions: VotingOption[] = [
  { id: '1', label: '特朗普胜选', percentage: 65, color: '#3B82F6' },
  { id: '2', label: '民主党胜选', percentage: 35, color: '#F97316' },
];

export const welfareGames: WelfareGame[] = [
  {
    id: '1',
    gameName: '金铲铲之战',
    giftCount: 2,
    gifts: [
      { id: 'g1', title: '签到礼包 第1天', subtitle: '第1天 蓝色宝石x10', iconColor: '#A8D8EA' },
      { id: 'g2', title: '新手礼包', subtitle: '金币x100 经验卡x3', iconColor: '#FFEAA7' },
    ],
  },
];

export const leaderboardsData: LeaderboardItem[] = [
  {
    id: '1',
    title: '朋友榜',
    subtitle: '53 款上榜',
    gameIcons: [
      { color: '#E8DDD5', name: 'A' },
      { color: '#D5E0E8', name: 'B' },
      { color: '#E8D5E0', name: 'C' },
    ],
  },
  {
    id: '2',
    title: '素质精选',
    subtitle: '28 款上榜',
    gameIcons: [
      { color: '#D5E8DD', name: 'D' },
      { color: '#E8E0D5', name: 'E' },
      { color: '#DDD5E8', name: 'F' },
    ],
  },
  {
    id: '3',
    title: '预测市场人气榜',
    subtitle: '100 款上榜',
    gameIcons: [
      { color: '#D5E8E0', name: 'G' },
      { color: '#E8D5D5', name: 'H' },
      { color: '#D5D8E8', name: 'I' },
    ],
  },
];

export const categoryGrid: CategoryItem[] = [
  { id: '1', name: '政治', iconType: 'tank', color: '#E8DDD5' },
  { id: '2', name: '加密', iconType: 'mmo', color: '#D5E0E8' },
  { id: '3', name: '体育', iconType: 'mahjong', color: '#E8D5E0' },
  { id: '4', name: '经济', iconType: 'chess', color: '#D5E8DD' },
  { id: '5', name: '科技', iconType: 'card', color: '#E8E0D5' },
  { id: '6', name: '文化', iconType: 'casual', color: '#DDD5E8' },
  { id: '7', name: '地缘', iconType: 'rpg', color: '#D5E8E0' },
  { id: '8', name: '金融', iconType: 'racing', color: '#E8D5D5' },
  { id: '9', name: '综合', iconType: 'puzzle', color: '#D5D8E8' },
];

export const heroSlides: HeroSlide[] = [
  {
    id: '1',
    mainCard: {
      title: '根据您关注的市场推荐',
      subtitle: '实时追踪热门预测事件',
      color: '#10B981',
    },
    sideCards: [
      { title: '政治热门', color: '#6366F1' },
      { title: '加密行情', color: '#8B5CF6' },
      { title: '新市场上线', color: '#EC4899' },
    ],
  },
  {
    id: '2',
    mainCard: {
      title: '特朗普2028大选',
      subtitle: '',
      color: '#EF4444',
    },
    sideCards: [
      { title: '市场热度飙升', subtitle: '42位朋友持仓中', color: '#F59E0B', showAvatars: true, avatarCount: 42 },
      { title: '限时高赔率', color: '#10B981' },
      { title: '领取体验金', color: '#8B5CF6' },
    ],
  },
  {
    id: '3',
    mainCard: {
      title: '比特币价格预测',
      subtitle: '',
      color: '#6B7280',
    },
    sideCards: [
      { title: '美联储决议', color: '#DC2626' },
      { title: 'CPI数据', color: '#3B82F6' },
      { title: 'ETF审批', color: '#10B981' },
    ],
  },
];

export const newReleases = {
  '06.14': [
    { id: '1', name: '特朗普2028胜选', category: '政治', color: '#FF6B6B' },
    { id: '2', name: '比特币突破$15万', category: '加密', color: '#4ECDC4' },
    { id: '3', name: '美联储3月降息', category: '经济', color: '#45B7D1' },
  ],
  '06.13': [
    { id: '4', name: '英伟达财报超预期', category: '科技', color: '#96CEB4' },
    { id: '5', name: '以太坊ETF获批', category: '加密', color: '#FFEAA7' },
    { id: '6', name: 'CPI数据低于预期', category: '经济', color: '#DDA0DD' },
  ],
  '06.12': [
    { id: '7', name: '奥斯卡最佳影片', category: '文化', color: '#87CEEB' },
    { id: '8', name: '中东局势缓和', category: '地缘', color: '#98D8C8' },
    { id: '9', name: 'NBA总冠军', category: '体育', color: '#F7DC6F' },
  ],
  '06.11': [
    { id: '10', name: '科技反垄断调查', category: '科技', color: '#BB8FCE' },
    { id: '11', name: '非农就业数据', category: '经济', color: '#85C1E9' },
    { id: '12', name: '美联储利率决议', category: '经济', color: '#F8B500' },
  ],
};

export interface CommunityCard {
  id: string;
  type: 'cover' | 'social';
  title?: string;
  tags?: string[];
  badge?: string;
  statusText?: string;
  themeColor?: string;
  friendCount?: number;
  author?: string;
  playTime?: string;
  quote?: string;
  tag?: string;
}

export const communityCards: CommunityCard[] = [
  {
    id: '1',
    type: 'cover',
    title: '政治预测',
    tags: ['热门', '高流动性'],
    statusText: '4位好友持仓中',
    themeColor: '#5c3a21',
  },
  {
    id: '2',
    type: 'social',
    friendCount: 2,
    author: '交易员老张',
    playTime: '754小时',
    quote: '百年难得一见的波动，这单简直神了！',
    tag: '',
  },
  {
    id: '3',
    type: 'cover',
    title: '加密行情',
    tags: ['高波动'],
    badge: '交易量第1名',
    statusText: 'Orca-ui罗亚杰持仓中',
    themeColor: '#1e4d2b',
  },
  {
    id: '4',
    type: 'social',
    friendCount: 4,
    author: '市场分析师小李',
    playTime: '5分钟',
    quote: '这个趋势只能涨不能跌？',
    tag: '#比特币ETF审批',
  },
  {
    id: '5',
    type: 'cover',
    title: '经济数据',
    tags: ['稳健', '低风险'],
    badge: '准确率榜第3名',
    statusText: '3位好友持仓中',
    themeColor: '#8B4513',
  },
  {
    id: '6',
    type: 'social',
    friendCount: 3,
    author: '量化达人小明',
    playTime: '128小时',
    quote: '这个市场太上头了，根本停不下来！',
    tag: '#周末交易',
  },
];

export const leaderboards = {
  '政治预测榜': [
    { id: '1', name: '特朗普2028', icon: '', rank: 1, trend: 'up' as const, players: 125600 },
    { id: '2', name: '美联储决议', icon: '', rank: 2, trend: 'stable' as const, players: 98300 },
    { id: '3', name: '中期选举', icon: '', rank: 3, trend: 'down' as const, players: 76800 },
  ],
  '加密行情榜': [
    { id: '4', name: '比特币价格', icon: '', rank: 1, trend: 'up' as const, players: 89200 },
    { id: '5', name: '以太坊ETF', icon: '', rank: 2, trend: 'up' as const, players: 67500 },
    { id: '6', name: 'Solana生态', icon: '', rank: 3, trend: 'stable' as const, players: 54200 },
  ],
  '经济预测榜': [
    { id: '7', name: 'CPI数据', icon: '', rank: 1, trend: 'up' as const, players: 156000 },
    { id: '8', name: '非农就业', icon: '', rank: 2, trend: 'stable' as const, players: 134000 },
    { id: '9', name: 'GDP增速', icon: '', rank: 3, trend: 'down' as const, players: 112000 },
  ],
  '体育竞猜榜': [
    { id: '10', name: 'NBA总冠军', icon: '', rank: 1, trend: 'up' as const, players: 89000 },
    { id: '11', name: '世界杯', icon: '', rank: 2, trend: 'up' as const, players: 76000 },
    { id: '12', name: '超级碗', icon: '', rank: 3, trend: 'up' as const, players: 65000 },
  ],
};

export const quickLaunchGames: Game[] = [
  { id: '1', name: '特朗普2028', icon: '', category: '政治', color: '#FF6B6B' },
  { id: '2', name: '比特币价格', icon: '', category: '加密', color: '#4ECDC4' },
  { id: '3', name: '美联储决议', icon: '', category: '经济', color: '#45B7D1' },
  { id: '4', name: '英伟达财报', icon: '', category: '科技', color: '#96CEB4' },
  { id: '5', name: 'CPI数据', icon: '', category: '经济', color: '#FFEAA7' },
  { id: '6', name: '以太坊ETF', icon: '', category: '加密', color: '#DDA0DD' },
  { id: '7', name: '奥斯卡奖项', icon: '', category: '文化', color: '#87CEEB' },
  { id: '8', name: '非农就业', icon: '', category: '经济', color: '#98D8C8' },
  { id: '9', name: '中东局势', icon: '', category: '地缘', color: '#F7DC6F' },
  { id: '10', name: 'NBA总冠军', icon: '', category: '体育', color: '#BB8FCE' },
  { id: '11', name: '科技反垄断', icon: '', category: '科技', color: '#85C1E9' },
  { id: '12', name: 'GDP增速', icon: '', category: '经济', color: '#F8B500' },
];

export const recommendations = {
  '政治热门预测': { type: 'card' as const, count: 5, dark: false },
  '加密货币走势': { type: 'card' as const, count: 4, dark: false },
  '体育赛事预测': { type: 'card' as const, count: 4, dark: true },
  '经济指标竞猜': { type: 'card' as const, count: 5, dark: false },
  '科技发布预测': { type: 'card' as const, count: 5, dark: false },
  '文化娱乐预测': { type: 'card' as const, count: 5, dark: false },
  '金融行情预测': { type: 'card' as const, count: 5, dark: false },
};

export const flatThemes = [
  { title: '2028美国总统大选', items: ['民主党候选人', '共和党候选人', '独立候选人'] },
  { title: '比特币价格预测', items: ['Q1突破$15万', '年内触及$20万', '回调至$8万'] },
  { title: '美联储利率决议', items: ['3月加息25bp', '维持不变', '降息预期'] },
  { title: '科技巨头财报', items: ['英伟达超预期', '苹果营收下滑', '特斯拉扭亏'] },
  { title: '地缘风险事件', items: ['中东局势升级', '台海局势缓和', '俄乌停火协议'] },
  { title: '奥斯卡奖项预测', items: ['最佳影片', '最佳导演', '最佳男主角'] },
];

export const footerStreams = [
  { title: '今日高流动性市场', type: 'card', count: 4 },
  { title: '即将截止的热门预测', type: 'card', count: 4 },
  { title: '新市场上线提醒', type: 'special', color: '#3B82F6' },
  { title: '政治类精选', type: 'flat', items: ['大选民调', '法案通过'] },
  { title: '加密类精选', type: 'flat', items: ['价格预测', 'ETF审批'] },
  { title: '体育类精选', type: 'flat', items: ['NBA冠军', '世界杯'] },
  { title: '本周热门趋势', type: 'card', count: 5, special: true },
  { title: '经济类精选', type: 'flat', items: ['CPI数据', '失业率'] },
  { title: '科技类精选', type: 'flat', items: ['AI发布', '产品上市'] },
  { title: '高赔率机会', type: 'card', count: 4 },
  { title: '低风险稳健预测', type: 'flat', items: ['利率决议', '通胀数据'] },
  { title: '社区讨论热度榜', type: 'flat', items: ['话题榜', '观点榜'] },
];

export const morandiColors = [
  '#A8D8EA',
  '#FFB3BA',
  '#FFDFBA',
  '#FFFFBA',
  '#BAFFC9',
  '#E0BBE4',
  '#95A5A6',
  '#D7BDE2',
  '#AED6F1',
  '#F5B7B1',
  '#F9E79F',
  '#ABEBC6',
];
