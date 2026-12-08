// ============================================
//  基础信息与循环纪念日配置
//  长期维护：可随时往 SPECIAL_DATES 末尾追加新纪念日
// ============================================

export const COUPLE = {
  boy: '华华',
  girl: '静静',
  brandMark: '华 & 静',
  title: '华华与静静，山海与日常。',
  subtitle: '像春天的树一样自由生长，把每一程车票、晚风与长信都好好收起。',
  startDate: '2025-03-01T00:00:00+08:00',
  startDateLabel: '2025.03.01',
  // 留空字符串 '' 则关闭密码门
  password: '250301',
  passwordHint: '我们在一起的日子（6 位数字）',
};

// 首页封面独立风景主图（不与合照相册混在一起，保护隐私又更有氛围感）
export const HERO_COVER = {
  id: 'cover-lighthouse',
  src: './assets/photos/cover-lighthouse.jpg',
  orientation: 'portrait',
  title: '傍晚的白色灯塔',
  date: '2025.05.04',
  place: '海边傍晚',
  note: '第一张海边合照那天傍晚，海风吹过灯塔与波光粼粼的水面。',
};

// 每年自动循环计算倒计时的重要日期（month: 1-12, day: 1-31）
export const SPECIAL_DATES = [
  {
    id: 'anniversary',
    title: '在一起周年纪念',
    month: 3,
    day: 1,
    tag: '纪念日',
    note: '重庆山城，故事正式开始的那一天',
  },
  {
    id: 'huahua-birthday',
    title: '华华的生日',
    month: 5,
    day: 17,
    tag: '生日',
    note: '愿华华岁岁平安、一直快乐',
  },
  {
    id: '520',
    title: '520 告白日',
    month: 5,
    day: 20,
    tag: '节日',
    note: '把偏爱慢慢写进新的一封信里',
  },
  {
    id: 'jingjing-birthday',
    title: '静静的生日',
    month: 6,
    day: 29,
    tag: '生日',
    note: '愿静静像春天的树一样自由生长',
  },
];
