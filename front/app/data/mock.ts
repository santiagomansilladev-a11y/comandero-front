export type Waiter = {
  id: string;
  name: string;
  pin: string;
};

export type Category = {
  id: string;
  name: string;
  icon: string; // We'll just use a string identifier for now
};

export type Modifier = {
  id: string;
  name: string;
  price: number;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  modifiers?: Modifier[];
};

export type TableStatus = 'FREE' | 'OCCUPIED' | 'PAYMENT_PENDING';

export type OrderItem = {
  id: string; // unique instance id
  productId: string;
  name: string;
  price: number;
  quantity: number;
  modifiers: Modifier[];
  sentToKitchen: boolean;
};

export type Table = {
  id: string;
  name: string;
  status: TableStatus;
  currentOrder: OrderItem[];
  waiterId?: string;
  total: number;
};

export const WAITERS: Waiter[] = [
  { id: '1', name: 'Daniel', pin: '1234' },
  { id: '2', name: 'Maria', pin: '0000' },
  { id: '3', name: 'Juan', pin: '1111' },
];

export const CATEGORIES: Category[] = [
  { id: 'cat_drinks', name: 'Bebidas', icon: 'cup' },
  { id: 'cat_starters', name: 'Entrantes', icon: 'star' },
  { id: 'cat_main', name: 'Principales', icon: 'utensils' },
  { id: 'cat_dessert', name: 'Postres', icon: 'ice-cream' },
];

export const PRODUCTS: Product[] = [
  // Drinks
  { id: 'coke', categoryId: 'cat_drinks', name: 'Coca Cola', price: 2.5 },
  { id: 'water', categoryId: 'cat_drinks', name: 'Agua', price: 1.5 },
  { id: 'wine', categoryId: 'cat_drinks', name: 'Vino Tinto', price: 3.5 },
  { id: 'beer', categoryId: 'cat_drinks', name: 'Cerveza', price: 2.0 },

  // Starters
  { id: 'salad', categoryId: 'cat_starters', name: 'Ensalada César', price: 8.0 },
  { id: 'soup', categoryId: 'cat_starters', name: 'Sopa del Día', price: 5.0 },
  { id: 'croquetas', categoryId: 'cat_starters', name: 'Croquetas (6ud)', price: 7.5 },

  // Main
  { id: 'steak', categoryId: 'cat_main', name: 'Entrecot', price: 18.0, modifiers: [{id: 'rare', name: 'Poco hecho', price: 0}, {id: 'medium', name: 'Al punto', price: 0}, {id: 'well', name: 'Muy hecho', price: 0}] },
  { id: 'burger', categoryId: 'cat_main', name: 'Hamburguesa', price: 12.0 },
  { id: 'pasta', categoryId: 'cat_main', name: 'Pasta Carbonara', price: 10.0 },

  // Desserts
  { id: 'cake', categoryId: 'cat_dessert', name: 'Tarta de Queso', price: 5.0 },
  { id: 'icecream', categoryId: 'cat_dessert', name: 'Helado', price: 3.5 },
];

// Initial tables state
export const INITIAL_TABLES: Table[] = Array.from({ length: 12 }, (_, i) => ({
  id: `table_${i + 1}`,
  name: `Mesa ${i + 1}`,
  status: 'FREE',
  currentOrder: [],
  total: 0,
}));
