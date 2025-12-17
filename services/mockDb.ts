import { Product, Category, User, Coupon, Order } from '../types';

// Initial Mock Data
const INITIAL_CATEGORIES: Category[] = [
  { id: 'c1', name: 'Kitchen Gadgets', image: 'https://picsum.photos/200/200?random=1', active: true },
  { id: 'c2', name: 'Home Decor', image: 'https://picsum.photos/200/200?random=2', active: true },
  { id: 'c3', name: 'Electronics', image: 'https://picsum.photos/200/200?random=3', active: true },
  { id: 'c4', name: 'Beauty & Care', image: 'https://picsum.photos/200/200?random=4', active: true },
];

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'Portable USB Juicer Blender',
    description: 'Compact and powerful blender for smoothies on the go.',
    price: 499,
    mrp: 1299,
    discount: 61,
    images: ['https://picsum.photos/500/500?random=10', 'https://picsum.photos/500/500?random=11'],
    categoryId: 'c1',
    stock: 50,
    rating: 4.5,
    reviewsCount: 120,
    active: true,
  },
  {
    id: 'p2',
    title: 'LED Crystal Table Lamp',
    description: 'Touch control rose crystal lamp for bedroom ambience.',
    price: 350,
    mrp: 999,
    discount: 65,
    images: ['https://picsum.photos/500/500?random=20'],
    categoryId: 'c2',
    stock: 25,
    rating: 4.2,
    reviewsCount: 85,
    active: true,
  },
  {
    id: 'p3',
    title: 'Wireless Earbuds Pro',
    description: 'Noise cancelling earbuds with long battery life.',
    price: 899,
    mrp: 2999,
    discount: 70,
    images: ['https://picsum.photos/500/500?random=30'],
    categoryId: 'c3',
    stock: 100,
    rating: 4.8,
    reviewsCount: 230,
    active: true,
  },
  {
    id: 'p4',
    title: 'Silicone Facial Cleanser',
    description: 'Deep cleaning face massager brush.',
    price: 199,
    mrp: 599,
    discount: 66,
    images: ['https://picsum.photos/500/500?random=40'],
    categoryId: 'c4',
    stock: 150,
    rating: 4.0,
    reviewsCount: 45,
    active: true,
  },
];

const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'cp1',
    code: 'WELCOME10',
    discountType: 'PERCENTAGE',
    value: 10,
    minAmount: 500,
    expiry: '2025-12-31T23:59:59.000Z',
    active: true,
  },
  {
    id: 'cp2',
    code: 'FLAT100',
    discountType: 'FLAT',
    value: 100,
    minAmount: 1000,
    expiry: '2025-12-31T23:59:59.000Z',
    active: true,
  }
];

// Helper to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- API Methods ---

export const getProducts = async (): Promise<Product[]> => {
  await delay(300);
  const stored = localStorage.getItem('products');
  if (!stored) {
    localStorage.setItem('products', JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
  return JSON.parse(stored);
};

export const saveProduct = async (product: Product): Promise<Product> => {
  await delay(300);
  const products = await getProducts();
  const index = products.findIndex(p => p.id === product.id);
  
  if (index >= 0) {
    products[index] = product;
  } else {
    products.push({ ...product, id: `p${Date.now()}` });
  }
  localStorage.setItem('products', JSON.stringify(products));
  return product;
};

export const deleteProduct = async (id: string): Promise<void> => {
  await delay(300);
  const products = await getProducts();
  const filtered = products.filter(p => p.id !== id);
  localStorage.setItem('products', JSON.stringify(filtered));
};

export const getCategories = async (): Promise<Category[]> => {
  await delay(200);
  const stored = localStorage.getItem('categories');
  if (!stored) {
    localStorage.setItem('categories', JSON.stringify(INITIAL_CATEGORIES));
    return INITIAL_CATEGORIES;
  }
  return JSON.parse(stored);
};

export const saveCategory = async (category: Category): Promise<Category> => {
  await delay(300);
  const categories = await getCategories();
  const index = categories.findIndex(c => c.id === category.id);
  if (index >= 0) {
    categories[index] = category;
  } else {
    categories.push({ ...category, id: `c${Date.now()}` });
  }
  localStorage.setItem('categories', JSON.stringify(categories));
  return category;
};

export const deleteCategory = async (id: string): Promise<void> => {
  const categories = await getCategories();
  const filtered = categories.filter(c => c.id !== id);
  localStorage.setItem('categories', JSON.stringify(filtered));
};

export const getCoupons = async (): Promise<Coupon[]> => {
  await delay(200);
  const stored = localStorage.getItem('coupons');
  if (!stored) {
    localStorage.setItem('coupons', JSON.stringify(INITIAL_COUPONS));
    return INITIAL_COUPONS;
  }
  return JSON.parse(stored);
};

export const validateCoupon = async (code: string, amount: number): Promise<Coupon | null> => {
  const coupons = await getCoupons();
  const coupon = coupons.find(c => c.code === code && c.active);
  if (!coupon) return null;
  if (new Date(coupon.expiry) < new Date()) return null;
  if (amount < coupon.minAmount) return null;
  return coupon;
};

export const placeOrder = async (order: Order): Promise<Order> => {
  await delay(500);
  const stored = localStorage.getItem('orders');
  const orders: Order[] = stored ? JSON.parse(stored) : [];
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));
  return order;
};

export const getOrders = async (): Promise<Order[]> => {
  await delay(300);
  const stored = localStorage.getItem('orders');
  return stored ? JSON.parse(stored) : [];
};

export const loginUser = async (email: string, password: string): Promise<{ user: User, token: string } | null> => {
  await delay(500);
  // Mock Auth Logic
  if (email === 'admin@deodap.com' && password === 'admin123') {
    return {
      user: { id: 'admin1', name: 'Admin User', email, role: 'ADMIN' },
      token: 'mock-admin-token'
    };
  }
  if (email === 'user@gmail.com' && password === 'user123') {
    return {
      user: { id: 'user1', name: 'John Doe', email, role: 'USER' },
      token: 'mock-user-token'
    };
  }
  return null;
};
