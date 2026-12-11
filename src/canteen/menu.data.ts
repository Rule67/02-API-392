export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menuCategories: MenuCategory[] = [
  'rice',
  'noodle',
  'drink',
  'dessert',
];

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวผัดหมู', shop: 'ร้านอิ่มจัง', category: 'rice', price: 50, spicyLevel: 1 },
  { id: 2, name: 'ข้าวหมูกระเทียม', shop: 'ครัวคุณยาย', category: 'rice', price: 60, spicyLevel: 2 },
  { id: 3, name: 'ก๋วยเตี๋ยวหมูน้ำใส', shop: 'ก๋วยเตี๋ยวป้าแอ๊ด', category: 'noodle', price: 55, spicyLevel: 2 },
  { id: 4, name: 'ผัดไทยกุ้งสด', shop: 'ร้านอิ่มจัง', category: 'noodle', price: 80, spicyLevel: 1 },
  { id: 5, name: 'ชาไทยเย็น', shop: 'ร้านเครื่องดื่มดี', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 6, name: 'กาแฟเย็น', shop: 'ร้านเครื่องดื่มดี', category: 'drink', price: 40, spicyLevel: 0 },
  { id: 7, name: 'บัวลอยไข่หวาน', shop: 'ขนมหวานแม่สวย', category: 'dessert', price: 45, spicyLevel: 0 },
  { id: 8, name: 'ข้าวมันไก่', shop: 'ครัวคุณยาย', category: 'rice', price: 65, spicyLevel: 0 },
  { id: 9, name: 'ราดหน้าหมู', shop: 'ก๋วยเตี๋ยวป้าแอ๊ด', category: 'noodle', price: 70, spicyLevel: 2 },
  { id: 10, name: 'น้ำส้ม', shop: 'ร้านเครื่องดื่มดี', category: 'drink', price: 30, spicyLevel: 0 },
];
