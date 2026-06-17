import React, { useState } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { courses } from '@/data/course';

type CategoryType = 'all' | '体验课' | '研学课';

const CoursePage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');

  const categories = [
    { key: 'all', label: '全部课程' },
    { key: '体验课', label: '糖画体验' },
    { key: '研学课', label: '研学合作' },
  ];

  const features = [
    { icon: '👨‍🏫', title: '名师授课', desc: '非遗传承人亲授' },
    { icon: '🎨', title: '亲手实操', desc: '每人独立操作' },
    { icon: '📦', title: '作品带走', desc: '成品可带走' },
    { icon: '🎓', title: '结业证书', desc: '完成颁发证书' },
  ];

  const handleEnroll = (courseId: string) => {
    Taro.showToast({
      title: `报名课程 ${courseId}`,
      icon: 'none',
    });
  };

  const filteredCourses = activeCategory === 'all'
    ? courses
    : courses.filter(course => course.type === activeCategory);

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.title}>糖画教学</Text>
        <Text className={styles.subtitle}>学习传统手艺，感受非遗魅力</Text>
      </View>

      <View className={styles.categoryBar}>
        {categories.map((cat) => (
          <View
            key={cat.key}
            className={classnames(styles.categoryItem, activeCategory === cat.key && styles.active)}
            onClick={() => setActiveCategory(cat.key as CategoryType)}
          >
            {cat.label}
          </View>
        ))}
      </View>

      <View className={styles.featureSection}>
        <View className={styles.sectionTitle}>
          <Text className={styles.title}>课程特色</Text>
        </View>
        <View className={styles.featureList}>
          {features.map((feature, index) => (
            <View key={index} className={styles.featureItem}>
              <Text className={styles.icon}>{feature.icon}</Text>
              <Text className={styles.title}>{feature.title}</Text>
              <Text className={styles.desc}>{feature.desc}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.sectionTitle}>
        <Text className={styles.title}>精选课程</Text>
        <Text className={styles.more}>共 {filteredCourses.length} 门</Text>
      </View>

      <View className={styles.courseList}>
        {filteredCourses.map((course) => (
          <View key={course.id} className={styles.courseCard}>
            <View className={styles.imageWrap}>
              <Image
                className={styles.image}
                src={course.image}
                mode="aspectFill"
              />
              <Text className={styles.typeTag}>{course.type}</Text>
              <Text className={styles.levelTag}>{course.level}</Text>
            </View>
            <View className={styles.content}>
              <Text className={styles.title}>{course.title}</Text>
              <Text className={styles.desc}>{course.description}</Text>
              <View className={styles.meta}>
                <View className={styles.metaItem}>
                  <Text className={styles.icon}>⏱️</Text>
                  <Text>{course.duration}</Text>
                </View>
                <View className={styles.metaItem}>
                  <Text className={styles.icon}>📍</Text>
                  <Text>{course.location}</Text>
                </View>
                <View className={styles.metaItem}>
                  <Text className={styles.icon}>👥</Text>
                  <Text>最多{course.maxStudents}人</Text>
                </View>
              </View>
              <View className={styles.teacherRow}>
                <Text className={styles.teacher}>讲师：{course.teacher}</Text>
                <Text className={styles.enrolled}>已报 {course.enrolledCount}/{course.maxStudents}</Text>
              </View>
              <View className={styles.footer}>
                <View className={styles.price}>
                  <Text className={styles.amount}>¥{course.price}</Text>
                  <Text className={styles.unit}>/人</Text>
                </View>
                <View
                  className={styles.enrollBtn}
                  onClick={() => handleEnroll(course.id)}
                >
                  立即报名
                </View>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default CoursePage;
