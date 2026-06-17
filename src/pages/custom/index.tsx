import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { customOrders, festivalList } from '@/data/custom';

type TabType = 'all' | 'pending' | 'making' | 'done';

const CustomPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('all');

  const tabs = [
    { key: 'all', label: '全部订单' },
    { key: 'pending', label: '待制作' },
    { key: 'making', label: '制作中' },
    { key: 'done', label: '已完成' },
  ];

  const handleCreateCustom = () => {
    Taro.showToast({
      title: '发起定制',
      icon: 'none',
    });
  };

  const handleFestivalClick = (name: string) => {
    Taro.showToast({
      title: `${name}定制`,
      icon: 'none',
    });
  };

  const handleOrderAction = (orderId: string, action: string) => {
    Taro.showToast({
      title: `${action} ${orderId}`,
      icon: 'none',
    });
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case '待制作': return 'pending';
      case '制作中': return 'making';
      case '已完成': return 'done';
      case '已交付': return 'delivered';
      default: return 'pending';
    }
  };

  const filteredOrders = activeTab === 'all'
    ? customOrders
    : customOrders.filter(order => {
        if (activeTab === 'pending') return order.status === '待制作';
        if (activeTab === 'making') return order.status === '制作中';
        if (activeTab === 'done') return order.status === '已完成' || order.status === '已交付';
        return false;
      });

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.title}>定制订单</Text>
        <Text className={styles.subtitle}>专属定制，独一无二的糖画艺术</Text>
      </View>

      <View className={styles.quickActions}>
        <View className={styles.actionCard} onClick={handleCreateCustom}>
          <Text className={styles.icon}>✨</Text>
          <Text className={styles.name}>发起定制</Text>
          <Text className={styles.desc}>自定义糖画造型</Text>
        </View>
        <View className={styles.actionCard} onClick={() => handleFestivalClick('节庆')}>
          <Text className={styles.icon}>🎊</Text>
          <Text className={styles.name}>节庆定制</Text>
          <Text className={styles.desc}>节日主题糖画</Text>
        </View>
      </View>

      <View className={styles.sectionTitle}>
        <Text className={styles.title}>节庆热门</Text>
        <Text className={styles.count}>共 {festivalList.length} 个</Text>
      </View>

      <ScrollView scrollX className={styles.festivalList}>
        {festivalList.map((festival) => (
          <View
            key={festival.id}
            className={styles.festivalItem}
            onClick={() => handleFestivalClick(festival.name)}
          >
            <Text className={styles.icon}>{festival.icon}</Text>
            <Text className={styles.name}>{festival.name}</Text>
            <Text className={styles.date}>{festival.date}</Text>
          </View>
        ))}
      </ScrollView>

      <View className={styles.tabBar}>
        {tabs.map((tab) => (
          <View
            key={tab.key}
            className={classnames(styles.tabItem, activeTab === tab.key && styles.active)}
            onClick={() => setActiveTab(tab.key as TabType)}
          >
            {tab.label}
          </View>
        ))}
      </View>

      <View className={styles.sectionTitle}>
        <Text className={styles.title}>订单列表</Text>
        <Text className={styles.count}>共 {filteredOrders.length} 个</Text>
      </View>

      <View className={styles.orderList}>
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <View key={order.id} className={styles.orderCard}>
              <View className={styles.header}>
                <Text className={styles.orderNo}>订单号：{order.id.toUpperCase()}</Text>
                <Text className={classnames(styles.status, styles[getStatusClass(order.status)])}>
                  {order.status}
                </Text>
              </View>
              <View>
                <Text className={styles.style}>{order.style}</Text>
                {order.isFestival && (
                  <Text className={styles.festivalBadge}>{order.festivalName}限定</Text>
                )}
              </View>
              <Text className={styles.desc}>{order.description}</Text>
              <View className={styles.infoRow}>
                <Text className={styles.label}>规格：</Text>
                <Text className={styles.value}>{order.size}号 · {order.quantity}个</Text>
              </View>
              <View className={styles.infoRow}>
                <Text className={styles.label}>客户：</Text>
                <Text className={styles.value}>{order.customerName} {order.customerPhone}</Text>
              </View>
              <View className={styles.infoRow}>
                <Text className={styles.label}>交付：</Text>
                <Text className={styles.value}>{order.deliveryDate}</Text>
              </View>
              <View className={styles.footer}>
                <Text className={styles.price}>¥{order.price}</Text>
                <View className={styles.actions}>
                  <View
                    className={classnames(styles.btn, styles.secondary)}
                    onClick={() => handleOrderAction(order.id, '查看详情')}
                  >
                    详情
                  </View>
                  {(order.status === '待制作' || order.status === '制作中') && (
                    <View
                      className={classnames(styles.btn, styles.primary)}
                      onClick={() => handleOrderAction(order.id, '更新状态')}
                    >
                      更新
                    </View>
                  )}
                </View>
              </View>
            </View>
          ))
        ) : (
          <View style={{ textAlign: 'center', padding: '64rpx 0', color: '#8D6E63' }}>
            暂无订单
          </View>
        )}
      </View>
    </View>
  );
};

export default CustomPage;
