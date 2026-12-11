import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { BorrowEquipmentService } from './borrow_equipment.service.js';
import {
  EquipmentStatus,
  EquipmentType,
  equipmentStatuses,
  equipmentTypes,
} from './equipment.data.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';

const MAX_LIMIT = 50;

@Controller({ path: 'equipments', version: '1' })
export class BorrowEquipmentController {
  constructor(private readonly borrowEquipmentService: BorrowEquipmentService) {}

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (type && !equipmentTypes.includes(type as EquipmentType)) {
      throw new BadRequestException('type ไม่อยู่ในรายการที่กำหนด');
    }
    if (status && !equipmentStatuses.includes(status as EquipmentStatus)) {
      throw new BadRequestException('status ไม่อยู่ในรายการที่กำหนด');
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }

    return this.borrowEquipmentService.findAll(
      type as EquipmentType | undefined,
      status as EquipmentStatus | undefined,
      pageNumber,
      limitNumber,
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.borrowEquipmentService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.borrowEquipmentService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateEquipmentDto) {
    this.validateCreateDto(dto);
    return this.borrowEquipmentService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEquipmentDto,
  ) {
    this.validateDto(dto);
    return this.borrowEquipmentService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.borrowEquipmentService.remove(id);
  }

  private validateDto(dto: CreateEquipmentDto | UpdateEquipmentDto): void {
    if (dto.name !== undefined && (typeof dto.name !== 'string' || dto.name.trim() === '' || dto.name.length > 120)) {
      throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 ตัวอักษร');
    }
    if (dto.type !== undefined && !equipmentTypes.includes(dto.type)) {
      throw new BadRequestException('type ไม่อยู่ในรายการที่กำหนด');
    }
    if (dto.status !== undefined && !equipmentStatuses.includes(dto.status)) {
      throw new BadRequestException('status ไม่อยู่ในรายการที่กำหนด');
    }
    if (dto.pricePerDay !== undefined &&
      (!Number.isFinite(dto.pricePerDay) || dto.pricePerDay < 0 || dto.pricePerDay > 5000)) {
      throw new BadRequestException('pricePerDay ต้องอยู่ระหว่าง 0 ถึง 5000');
    }
    if (dto.year !== undefined &&
      (!Number.isInteger(dto.year) || dto.year < 2550 || dto.year > 2569)) {
      throw new BadRequestException('year ต้องเป็นจำนวนเต็มระหว่าง 2550 ถึง 2569');
    }
  }

  private validateCreateDto(dto: CreateEquipmentDto): void {
    this.validateDto(dto);
    if (!dto.name || !dto.type || !dto.status ||
      dto.pricePerDay === undefined || dto.year === undefined) {
      throw new BadRequestException(
        'ต้องระบุ name, type, status, pricePerDay และ year',
      );
    }
  }
}
