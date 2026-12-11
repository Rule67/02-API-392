import { EquipmentStatus, EquipmentType } from '../equipment.data.js';

export class CreateEquipmentDto {
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
}
