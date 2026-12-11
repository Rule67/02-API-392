import { Injectable, NotFoundException } from '@nestjs/common';
import {
  Equipment,
  EquipmentStatus,
  EquipmentType,
  equipments,
} from './equipment.data.js';

@Injectable()
export class BorrowEquipmentService {
  private items: Equipment[] = equipments.map((item) => ({ ...item }));
  private nextId = 11;

  findAll(
    type?: EquipmentType,
    status?: EquipmentStatus,
    page = 1,
    limit = 10,
  ) {
    const filtered = this.items.filter(
      (item) =>
        (!type || item.type === type) &&
        (!status || item.status === status),
    );
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  search(keyword: string) {
    const k = keyword.trim().toLowerCase();
    return this.items.filter((item) =>
      item.name.toLowerCase().includes(k),
    );
  }

  findOne(id: number): Equipment {
    const item = this.items.find((equipment) => equipment.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return item;
  }

  create(input: Omit<Equipment, 'id'>): Equipment {
    const item: Equipment = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<Omit<Equipment, 'id'>>): Equipment {
    const item = this.findOne(id);
    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
