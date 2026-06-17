import React, { useState } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { bookingSpots, activityOrders } from '@/data/booking';

type TabType = 'spot' | 'business' | 'heritage' | 'study';

const BookingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('spot');

  const tabs = [
    { key: 'spot', label: '摆摊点位', icon: '🏪' },
    { key: 'business', label: '商演接单', icon: '🎪' },
    { key: 'heritage', label: '非遗展演', icon: '🎭' },
    { key: 'study', label: '研学合作', icon: '📚' },
  ];

  const handleBookSpot = (spotId: string) => {
    Taro.showToast({
      title: `预约点位 ${spotId}`,
      icon: 'none',
    });
  };

  const handleOrderAction = (orderId: string, action: string) => {
    Taro.showToast({
      title: `${action} 订单 ${orderId}`,
      icon: 'none',
    });
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case '待确认': return 'pending';
      case '已确认': return 'confirmed';
      case '进行中': return 'progress';
      case '已完成': return 'completed';
      default: return 'pending';
    }
  };

  const filteredOrders = activityOrders.filter(order => {
    if (activeTab === 'business') return order.type === '商演';
    if (activeTab === 'heritage') return order.type === '非遗展演';
    if (activeTab === 'study') return order.type === '研学';
    return false;
  });

  return (
    <View className={styles.page}>
      <View className={styles.banner}>
        <Text className={styles.title}>预约接单</Text>
        <Text className={styles.desc}>灵活安排时间，轻松管理每一笔订单</Text>
      </View>

      <View className={styles.tabBar}>
        {tabs.map((tab) => (
          <View
            key={tab.key}
            className={classnames(styles.tabItem, activeTab === tab.key && styles.active)}
            onClick={() => setActiveTab(tab.key as TabType)}
          >
            <Text className={styles.icon}>{tab.icon}</Text>
            <Text className={classnames(styles.text, activeTab === tab.key && styles.active)}>
              {tab.label}
            </Text>
          </View>
        ))}
      </View>

      {activeTab === 'spot' && (
        <>
          <View className={styles.sectionTitle}>
            <Text className={styles.title}>热门摆摊点位</Text>
            <Text className={styles.more}>查看全部</Text>
          </View>
          <View className={styles.spotList}>
            {bookingSpots.map((spot) => (
              <View key={spot.id} className={styles.spotCard}>
                <View className={styles.imageWrap}>
                  <Image
                    className={styles.image}
                    src={spot.image}
                    mode="aspectFill"
                  />
                  <Text className={styles.area}>{spot.area}</Text>
                </View>
                <View className={styles.content}>
                  <View className={styles.header}>
                    <Text className={styles.name}>{spot.name}</Text>
                    <Text className={styles.rating}>
                      <Text className={styles.star}>⭐</Text>
                      {spot.rating}
                    </Text>
                  </View>
                  <Text className={styles.address}>📍 {spot.address}</Text>
                  <View className={styles.facilities}>
                    {spot.facilities.map((f, i) => (
                      <Text key={i} className={styles.facility}>{f}</Text>
                    ))}
                  </View>
                  <View className={styles.footer}>
                    <View className={styles.price}>
                      <Text className={styles.amount}>¥{spot.price}</Text>
                      <Text className={styles.unit}>/天</Text>
                    </View>
                    <View
                      className={styles.bookBtn}
                      onClick={() => handleBookSpot(spot.id)}
                    >
                      立即预约
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </>
      )}

      {activeTab !== 'spot' && (
        <>
          <View className={styles.sectionTitle}>
            <Text className={styles.title}>{tabs.find(t => t.key === activeTab)?.label}订单</Text>
            <Text className={styles.more}>共 {filteredOrders.length} 个</Text>
          </View>
          <View className={styles.orderList}>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <View key={order.id} className={styles.orderCard}>
                  <View className={styles.header}>
                    <Text className={styles.type}>{order.type}</Text>
                    <Text className={classnames(styles.status, styles[getStatusClass(order.status)])}>
                      {order.status}
                    </Text>
                  </View>
                  <Text className={styles.title}>{order.title}</Text>
                  <View className={styles.infoRow}>
                    <Text className={styles.label}>时间：</Text>
                    <Text className={styles.value}>{order.date} {order.time}</Text>
                  </View>
                  <View className={styles.infoRow}>
                    <Text className={styles.label}>地点：</Text>
                    <Text className={styles.value}>{order.location}</Text>
                  </View>
                  <View className={styles.infoRow}>
                    <Text className={styles.label}>客户：</Text>
                    <Text className={styles.value}>{order.customerName} {order.customerPhone}</Text>
                  </View>
                  <View className={styles.footer}>
                    <Text className={styles.price}>¥{order.price}</Text>
                    <View className={styles.actions}>
                      <View
                        className={classnames(styles.btn, styles.secondary)}
                        onClick={() => handleOrderAction(order.id, '查看')}
                      >
                        详情
                      </View>
                      {order.status === '待确认' && (
                        <View
                          className={classnames(styles.btn, styles.primary)}
                          onClick={() => handleOrderAction(order.id, '确认')}
                        >
                          确认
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
        </>
      )}
    </View>
  );
};

export default BookingPage;
