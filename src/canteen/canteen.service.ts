import { Injectable, NotFoundException } from '@nestjs/common';
import {
  Menu,
  MenuCategory,
  menus,
} from './menu.data.js';

@Injectable()
export class CanteenService {
  private items: Menu[] = menus.map((item) => ({ ...item }));
  private nextId = 11;

  findAll(
    shop?: string,
    category?: MenuCategory,
    maxPrice?: number,
    page = 1,
    limit = 10,
  ) {
    const shopText = shop?.trim().toLowerCase();
    const filtered = this.items.filter((item) =>
      (!shopText || item.shop.toLowerCase().includes(shopText)) &&
      (!category || item.category === category) &&
      (maxPrice === undefined || item.price <= maxPrice),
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

  search(keyword: string, shop?: string, maxPrice?: number) {
    const k = keyword.trim().toLowerCase();
    const shopText = shop?.trim().toLowerCase();
    return this.items.filter((item) => {
      const text = `${item.name} ${item.shop}`.toLowerCase();
      return text.includes(k) &&
        (!shopText || item.shop.toLowerCase().includes(shopText)) &&
        (maxPrice === undefined || item.price <= maxPrice);
    });
  }

  findOne(id: number): Menu {
    const item = this.items.find((menu) => menu.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    }
    return item;
  }

  create(input: Omit<Menu, 'id'>): Menu {
    const item: Menu = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<Omit<Menu, 'id'>>): Menu {
    const item = this.findOne(id);
    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
