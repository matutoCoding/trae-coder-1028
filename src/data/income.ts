import { IncomeRecord, IncomeStats } from '@/types';

export const incomeRecords: IncomeRecord[] = [
  { id: 'i1', amount: 168, type: '作品销售', source: '龙形糖画x2', date: '2024-03-14 15:30', remark: '城隍庙摊位' },
  { id: 'i2', amount: 268, type: '定制订单', source: '龙凤呈祥定制', date: '2024-03-14 11:20', remark: '陈小姐定金' },
  { id: 'i3', amount: 3000, type: '活动接单', source: '万达商演', date: '2024-03-13 16:00', remark: '活动全款' },
  { id: 'i4', amount: 99, type: '课程收入', source: '体验课报名', date: '2024-03-13 10:15', remark: '周六上午班' },
  { id: 'i5', amount: 285, type: '作品销售', source: '各种造型', date: '2024-03-12 18:45', remark: '七宝古镇摊位' },
  { id: 'i6', amount: 1800, type: '定制订单', source: '新春福字套装', date: '2024-03-12 09:30', remark: '张总订单' },
  { id: 'i7', amount: 199, type: '课程收入', source: '进阶课报名', date: '2024-03-11 14:20', remark: '进阶班第3期' },
  { id: 'i8', amount: 420, type: '作品销售', source: '生肖糖画', date: '2024-03-11 16:50', remark: '豫园摊位' },
  { id: 'i9', amount: 2000, type: '活动接单', source: '小学研学活动', date: '2024-03-10 10:00', remark: '实验小学' },
  { id: 'i10', amount: 168, type: '课程收入', source: '亲子课报名', date: '2024-03-10 15:30', remark: '周日亲子班' },
  { id: 'i11', amount: 250, type: '摆摊收入', source: '场地费收入', date: '2024-03-09 17:00', remark: '古镇摊位分成' },
  { id: 'i12', amount: 350, type: '作品销售', source: '节日特供', date: '2024-03-08 19:15', remark: '女神节活动' },
];

export const incomeStats: IncomeStats = {
  todayIncome: 436,
  weekIncome: 4657,
  monthIncome: 12580,
  yearIncome: 86500,
  orderCount: 156,
  avgOrderPrice: 80.6,
};

export const incomeTrend = [
  { date: '周一', amount: 420 },
  { date: '周二', amount: 380 },
  { date: '周三', amount: 520 },
  { date: '周四', amount: 490 },
  { date: '周五', amount: 680 },
  { date: '周六', amount: 1280 },
  { date: '周日', amount: 1560 },
];

export const incomeByType = [
  { type: '作品销售', amount: 5800, percent: 46 },
  { type: '定制订单', amount: 3200, percent: 25 },
  { type: '活动接单', amount: 2500, percent: 20 },
  { type: '课程收入', amount: 1080, percent: 9 },
];
