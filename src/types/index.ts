export interface SugarWork {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  price: number;
  difficulty: '简单' | '中等' | '复杂';
  tags: string[];
  createdAt: string;
}

export interface BookingSpot {
  id: string;
  name: string;
  address: string;
  area: string;
  image: string;
  price: number;
  availableDates: string[];
  facilities: string[];
  rating: number;
}

export interface ActivityOrder {
  id: string;
  title: string;
  type: '商演' | '非遗展演' | '研学';
  date: string;
  time: string;
  location: string;
  price: number;
  status: '待确认' | '已确认' | '进行中' | '已完成' | '已取消';
  customerName: string;
  customerPhone: string;
  peopleCount: number;
  requirements?: string;
}

export interface CustomOrder {
  id: string;
  style: string;
  description: string;
  size: '小' | '中' | '大';
  quantity: number;
  price: number;
  status: '待制作' | '制作中' | '已完成' | '已交付';
  customerName: string;
  customerPhone: string;
  createdAt: string;
  deliveryDate?: string;
  isFestival?: boolean;
  festivalName?: string;
}

export interface Course {
  id: string;
  title: string;
  type: '体验课' | '研学课';
  description: string;
  image: string;
  price: number;
  duration: string;
  level: '入门' | '进阶' | '高级';
  maxStudents: number;
  enrolledCount: number;
  schedule: string[];
  location: string;
  teacher: string;
}

export interface Material {
  id: string;
  name: string;
  category: string;
  unit: string;
  stock: number;
  warningStock: number;
  price: number;
  lastPurchaseDate: string;
  supplier?: string;
}

export interface IncomeRecord {
  id: string;
  amount: number;
  type: string;
  source: string;
  date: string;
  remark?: string;
}

export interface IncomeStats {
  todayIncome: number;
  weekIncome: number;
  monthIncome: number;
  yearIncome: number;
  orderCount: number;
  avgOrderPrice: number;
}

export interface ZodiacSign {
  id: string;
  name: string;
  image: string;
  price: number;
  description: string;
}
