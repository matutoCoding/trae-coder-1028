import React, { useState } from 'react';
import { View, Text, ScrollView, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { sugarWorks, workCategories, zodiacSigns } from '@/data/works';

const WorksPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
  };

  const handleWorkClick = (id: string) => {
    Taro.showToast({
      title: `查看作品 ${id}`,
      icon: 'none',
    });
  };

  const handleZodiacClick = (name: string) => {
    Taro.showToast({
      title: `生肖${name}`,
      icon: 'none',
    });
  };

  const filteredWorks = activeCategory === 'all'
    ? sugarWorks
    : sugarWorks.filter(work => work.category === activeCategory);

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.title}>糖画坊</Text>
        <Text className={styles.subtitle}>传承千年手艺 · 甜蜜艺术匠心</Text>
      </View>

      <ScrollView scrollX className={styles.categoryBar}>
        {workCategories.map((cat) => (
          <View
            key={cat.id}
            className={classnames(styles.categoryItem, activeCategory === cat.id && styles.active)}
            onClick={() => handleCategoryClick(cat.id)}
          >
            {cat.name}
          </View>
        ))}
      </ScrollView>

      <View className={styles.zodiacSection}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>十二生肖</Text>
          <Text className={styles.more}>查看全部</Text>
        </View>
        <ScrollView scrollX className={styles.zodiacList}>
          {zodiacSigns.slice(0, 6).map((sign) => (
            <View
              key={sign.id}
              className={styles.zodiacItem}
              onClick={() => handleZodiacClick(sign.name)}
            >
              <Image
                className={styles.image}
                src={sign.image}
                mode="aspectFill"
              />
              <Text className={styles.name}>{sign.name}</Text>
              <Text className={styles.price}>¥{sign.price}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <View className={styles.sectionTitle}>
        <Text className={styles.title}>精品糖画</Text>
        <Text className={styles.more}>共 {filteredWorks.length} 件</Text>
      </View>

      <View className={styles.worksGrid}>
        {filteredWorks.map((work) => (
          <View
            key={work.id}
            className={styles.workCard}
            onClick={() => handleWorkClick(work.id)}
          >
            <View className={styles.imageWrap}>
              <Image
                className={styles.image}
                src={work.image}
                mode="aspectFill"
              />
              {work.tags[0] && (
                <Text className={styles.tag}>{work.tags[0]}</Text>
              )}
            </View>
            <View className={styles.content}>
              <Text className={styles.name}>{work.name}</Text>
              <Text className={styles.desc}>{work.description}</Text>
              <View className={styles.footer}>
                <Text className={styles.price}>
                  ¥{work.price}
                  <Text className={styles.unit}>/个</Text>
                </Text>
                <Text className={styles.difficulty}>{work.difficulty}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default WorksPage;
