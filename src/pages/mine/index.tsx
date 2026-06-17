import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { incomeStats } from '@/data/income';
import { materials } from '@/data/material';

const MinePage: React.FC = () => {
  const menuGroups = [
    {
      title: '订单管理',
      items: [
        { icon: '🎨', text: '定制订单', badge: 2 },
        { icon: '📅', text: '预约记录' },
        { icon: '🎪', text: '活动订单' },
      ],
    },
    {
      title: '经营管理',
      items: [
        { icon: '💰', text: '收入台账' },
        { icon: '📦', text: '原料管理' },
        { icon: '📊', text: '数据统计' },
        { icon: '🏪', text: '摆摊点位管理' },
      ],
    },
    {
      title: '其他',
      items: [
        { icon: '⚙️', text: '设置' },
        { icon: '📞', text: '联系客服' },
        { icon: '❓', text: '帮助中心' },
      ],
    },
  ];

  const handleMenuItemClick = (text: string) => {
    Taro.showToast({
      title: text,
      icon: 'none',
    });
  };

  const lowStockMaterials = materials.filter(m => m.stock <= m.warningStock);
  const displayMaterials = materials.slice(0, 4);

  return (
    <View className={styles.page}>
      <View className={styles.userHeader}>
        <View className={styles.userInfo}>
          <View className={styles.avatar}>👨‍🍳</View>
          <View className={styles.info}>
            <Text className={styles.name}>糖画张师傅</Text>
            <Text className={styles.title}>非遗糖画传承人 · 从业20年</Text>
          </View>
        </View>
        <View className={styles.statsRow}>
          <View className={styles.statItem}>
            <Text className={styles.number}>328</Text>
            <Text className={styles.label}>累计作品</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.number}>156</Text>
            <Text className={styles.label}>本月订单</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.number}>4.9</Text>
            <Text className={styles.label}>好评率</Text>
          </View>
        </View>
      </View>

      <View className={styles.incomeCard}>
        <View className={styles.header}>
          <Text className={styles.title}>今日收入</Text>
          <Text className={styles.more} onClick={() => handleMenuItemClick('收入明细')}>查看明细 →</Text>
        </View>
        <View className={styles.incomeMain}>
          <Text className={styles.amount}>¥{incomeStats.todayIncome}</Text>
          <Text className={styles.unit}>元</Text>
          <Text className={styles.label}>今日</Text>
        </View>
        <View className={styles.incomeStats}>
          <View className={styles.stat}>
            <Text className={styles.value}>¥{incomeStats.weekIncome}</Text>
            <Text className={styles.name}>本周</Text>
          </View>
          <View className={styles.stat}>
            <Text className={styles.value}>¥{incomeStats.monthIncome}</Text>
            <Text className={styles.name}>本月</Text>
          </View>
          <View className={styles.stat}>
            <Text className={styles.value}>¥{incomeStats.yearIncome}</Text>
            <Text className={styles.name}>本年</Text>
          </View>
        </View>
      </View>

      <View className={styles.materialCard}>
        <View className={styles.header}>
          <Text className={styles.title}>原料库存</Text>
          <Text className={styles.more} onClick={() => handleMenuItemClick('原料管理')}>全部原料 →</Text>
        </View>
        <View className={styles.materialList}>
          {displayMaterials.map((material) => (
            <View key={material.id} className={styles.materialItem}>
              <Text className={styles.name}>{material.name}</Text>
              <Text className={classnames(styles.stock, material.stock <= material.warningStock && styles.low)}>
                {material.stock}
              </Text>
              <Text className={styles.unit}>{material.unit}</Text>
            </View>
          ))}
        </View>
        {lowStockMaterials.length > 0 && (
          <View className={styles.warning}>
            ⚠️ {lowStockMaterials.length} 种原料库存不足，请及时补货
          </View>
        )}
      </View>

      {menuGroups.map((group, gIndex) => (
        <View key={gIndex} className={styles.menuGroup}>
          <Text className={styles.groupTitle}>{group.title}</Text>
          {group.items.map((item, iIndex) => (
            <View
              key={iIndex}
              className={styles.menuItem}
              onClick={() => handleMenuItemClick(item.text)}
            >
              <View className={styles.icon}>{item.icon}</View>
              <Text className={styles.text}>{item.text}</Text>
              {item.badge && <Text className={styles.badge}>{item.badge}</Text>}
              <Text className={styles.arrow}>›</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};

export default MinePage;
