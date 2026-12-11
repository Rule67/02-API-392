export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipmentTypes: EquipmentType[] = [
  'camera',
  'laptop',
  'sensor',
  'projector',
];

export const equipmentStatuses: EquipmentStatus[] = [
  'available',
  'borrowed',
  'repair',
];

export const equipments: Equipment[] = [
  { id: 1, name: 'กล้อง DSLR Canon EOS', type: 'camera', status: 'available', pricePerDay: 500, year: 2567 },
  { id: 2, name: 'โน้ตบุ๊ก Lenovo ThinkPad', type: 'laptop', status: 'borrowed', pricePerDay: 350, year: 2566 },
  { id: 3, name: 'เซ็นเซอร์อุณหภูมิ DHT22', type: 'sensor', status: 'available', pricePerDay: 80, year: 2568 },
  { id: 4, name: 'โปรเจคเตอร์ Epson EB', type: 'projector', status: 'repair', pricePerDay: 800, year: 2565 },
  { id: 5, name: 'กล้อง Sony Mirrorless', type: 'camera', status: 'borrowed', pricePerDay: 650, year: 2568 },
  { id: 6, name: 'โน้ตบุ๊ก Dell Latitude', type: 'laptop', status: 'available', pricePerDay: 400, year: 2567 },
  { id: 7, name: 'เซ็นเซอร์ความชื้น', type: 'sensor', status: 'repair', pricePerDay: 100, year: 2564 },
  { id: 8, name: 'โปรเจคเตอร์ BenQ', type: 'projector', status: 'available', pricePerDay: 750, year: 2566 },
  { id: 9, name: 'กล้อง GoPro Hero', type: 'camera', status: 'available', pricePerDay: 450, year: 2567 },
  { id: 10, name: 'โน้ตบุ๊ก MacBook Pro', type: 'laptop', status: 'available', pricePerDay: 900, year: 2568 },
];
