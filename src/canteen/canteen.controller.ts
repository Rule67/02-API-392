import {
  BadRequestException,
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Query,
  Body,
  ParseIntPipe,
  HttpCode,
} from '@nestjs/common';
import { CanteenService } from './canteen.service.js';
import { menuCategories, type MenuCategory } from './menu.data.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { QueryMenusDto } from './dto/query-menus.dto.js';
import { SearchMenusDto } from './dto/search-menus.dto.js';

@Controller({ path: 'menus', version: '1' })
export class CanteenController {
  constructor(private readonly canteenService: CanteenService) {}

  @Get()
  findAll(@Query() query: QueryMenusDto) {
    const page = this.parseInteger(query.page ?? '1', 1, Number.MAX_SAFE_INTEGER, 'page');
    const limit = this.parseInteger(query.limit ?? '10', 1, 50, 'limit');
    const maxPrice = query.maxPrice === undefined
      ? undefined
      : this.parseInteger(query.maxPrice, 10, 500, 'maxPrice');
    const shop = this.parseOptionalText(query.shop, 'shop');
    const category = this.validateCategory(query.category);
    return this.canteenService.findAll(
      shop,
      category,
      maxPrice,
      page,
      limit,
    );
  }

  @Get('search')
  search(@Query() query: SearchMenusDto) {
    const keyword = this.parseOptionalText(query.q, 'q');
    if (!keyword) {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    const shop = this.parseOptionalText(query.shop, 'shop');
    const maxPrice = query.maxPrice === undefined
      ? undefined
      : this.parseInteger(query.maxPrice, 10, 500, 'maxPrice');
    return {
      data: this.canteenService.search(
        keyword,
        shop,
        maxPrice,
      ),
    };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.canteenService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateMenuDto) {
    this.validateMenu(dto, true);
    return this.canteenService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMenuDto,
  ) {
    this.validateMenu(dto, false);
    return this.canteenService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.canteenService.remove(id);
  }

  private parseOptionalText(value: unknown, field: string): string | undefined {
    if (value === undefined) {
      return undefined;
    }
    if (typeof value !== 'string' || value.trim() === '') {
      throw new BadRequestException(`${field} ต้องเป็นข้อความที่ไม่ว่าง`);
    }
    return value.trim();
  }

  private parseInteger(
    value: unknown,
    minimum: number,
    maximum: number,
    field: string,
  ): number {
    const parsed = typeof value === 'number' ? value : Number(value);
    if (!Number.isInteger(parsed) || parsed < minimum || parsed > maximum) {
      throw new BadRequestException(
        `${field} ต้องเป็นจำนวนเต็มระหว่าง ${minimum} ถึง ${maximum}`,
      );
    }
    return parsed;
  }

  private validateCategory(value: unknown): MenuCategory | undefined {
    if (value === undefined) {
      return undefined;
    }
    if (!this.isMenuCategory(value)) {
      throw new BadRequestException('category ไม่อยู่ในรายการที่กำหนด');
    }
    return value;
  }

  private isMenuCategory(value: unknown): value is MenuCategory {
    return typeof value === 'string' &&
      menuCategories.some((item) => item === value);
  }

  private validateMenu(dto: unknown, isCreate: boolean): void {
    const fields = ['name', 'shop', 'category', 'price', 'spicyLevel'];
    if (dto === null || typeof dto !== 'object' || Array.isArray(dto)) {
      throw new BadRequestException('ข้อมูลที่ส่งมาไม่ถูกต้อง');
    }
    const value = dto as Record<string, unknown>;
    if (Object.keys(value).some((field) => !fields.includes(field))) {
      throw new BadRequestException('พบเขตข้อมูลที่ไม่รองรับ');
    }
    if (isCreate && fields.some((field) => value[field] === undefined)) {
      throw new BadRequestException('ต้องระบุ name, shop, category, price และ spicyLevel');
    }
    if (!isCreate && Object.keys(value).length === 0) {
      throw new BadRequestException('ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล');
    }
    if (value.name !== undefined &&
      (typeof value.name !== 'string' || value.name.trim() === '' || value.name.trim().length > 120)) {
      throw new BadRequestException('name ต้องมีความยาว 1 ถึง 120 ตัวอักษร');
    }
    if (value.shop !== undefined &&
      (typeof value.shop !== 'string' || value.shop.trim() === '' || value.shop.trim().length > 60)) {
      throw new BadRequestException('shop ต้องมีความยาว 1 ถึง 60 ตัวอักษร');
    }
    if (value.category !== undefined && !this.isMenuCategory(value.category)) {
      throw new BadRequestException('category ไม่อยู่ในรายการที่กำหนด');
    }
    if (value.price !== undefined &&
      (typeof value.price !== 'number' || !Number.isInteger(value.price) ||
        value.price < 10 || value.price > 500)) {
      throw new BadRequestException('price ต้องเป็นจำนวนเต็มระหว่าง 10 ถึง 500');
    }
    if (value.spicyLevel !== undefined &&
      (typeof value.spicyLevel !== 'number' || !Number.isInteger(value.spicyLevel) ||
        value.spicyLevel < 0 || value.spicyLevel > 5)) {
      throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็มระหว่าง 0 ถึง 5');
    }
    if (typeof value.name === 'string') value.name = value.name.trim();
    if (typeof value.shop === 'string') value.shop = value.shop.trim();
  }
}
