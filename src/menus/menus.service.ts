import { Injectable, NotFoundException } from '@nestjs/common';
import { Menu, MenuCategory, menus } from './menus.data.js';

@Injectable()
export class MenusService {
  private items: Menu[] = [...menus];
  private nextId = 11;
  // การค้นหาเมนูทั้งหมด โดยสามารถกรองตาม category และ maxPrice ได้
  findAll(
    category: MenuCategory | undefined,
    maxPrice: number | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter((item) => {
      if (category && item.category !== category) return false;
      if (maxPrice !== undefined && item.price > maxPrice) return false;
      return true;
    });
    // คำนวณ index เริ่มต้นของข้อมูลที่จะแสดงในหน้าปัจจุบัน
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
  // การค้นหาข้อมูลตามคำค้น q
  search(q: string) {
    const keyword = q.toLowerCase();
    return this.items.filter(
      (item) =>
        item.name.toLowerCase().includes(keyword) ||
        item.shop.toLowerCase().includes(keyword),
    );
  }
  // การค้นหาข้อมูลตาม id
  findOne(id: number): Menu {
    const found = this.items.find((item) => item.id === id);
    if (!found) {
      throw new NotFoundException(`ไม่พบเมนูอาหารรหัส ${id}`);
    }
    return found;
  }
  // การสร้างข้อมูล
  create(input: Omit<Menu, 'id'>): Menu {
    const created: Menu = { id: this.nextId++, ...input };
    this.items.push(created);
    return created;
  }
  // การแก้ไขข้อมูลบางส่วน
  update(id: number, changes: Partial<Omit<Menu, 'id'>>): Menu {
    const target = this.findOne(id);
    Object.assign(target, changes);
    return target;
  }
  // การลบข้อมูล
  remove(id: number): void {
    const target = this.findOne(id);
    this.items.splice(this.items.indexOf(target), 1);
  }
}