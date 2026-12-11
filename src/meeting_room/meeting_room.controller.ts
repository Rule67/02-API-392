import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { MeetingRoomService } from './meeting_room.service.js';
import { meetingRooms, type MeetingRoom } from './meeting_room.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { QueryBookingsDto } from './dto/query-bookings.dto.js';
import { SearchBookingsDto } from './dto/search-bookings.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Controller({ path: 'bookings', version: '1' })
export class MeetingRoomController {
  constructor(private readonly meetingRoomService: MeetingRoomService) {}

  @Get()
  findAll(@Query() query: QueryBookingsDto) {
    const room = this.validateRoom(query.room);
    const date = query.date === undefined ? undefined : this.validateDate(query.date);
    const page = this.parseInteger(query.page ?? '1', 1, Number.MAX_SAFE_INTEGER, 'page');
    const limit = this.parseInteger(query.limit ?? '10', 1, 50, 'limit');
    return this.meetingRoomService.findAll(room, date, page, limit);
  }

  @Get('search')
  search(@Query() query: SearchBookingsDto) {
    if (!query.q || query.q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.meetingRoomService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.meetingRoomService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateBookingDto) {
    this.validateBooking(dto, true);
    return this.meetingRoomService.create(dto);
  }

  @Post(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBookingDto,
  ) {
    this.validateBooking(dto, false);
    return this.meetingRoomService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.meetingRoomService.remove(id);
  }

  private validateBooking(dto: unknown, isCreate: boolean): void {
    const fields = ['room', 'bookedBy', 'date', 'startHour', 'hours'];
    if (dto === null || typeof dto !== 'object' || Array.isArray(dto)) {
      throw new BadRequestException('ข้อมูลที่ส่งมาไม่ถูกต้อง');
    }
    const value = dto as Record<string, unknown>;
    if (Object.keys(value).some((field) => !fields.includes(field))) {
      throw new BadRequestException('พบเขตข้อมูลที่ไม่รองรับ');
    }
    if (isCreate && fields.some((field) => value[field] === undefined)) {
      throw new BadRequestException(
        'ต้องระบุ room, bookedBy, date, startHour และ hours',
      );
    }
    if (!isCreate && Object.keys(value).length === 0) {
      throw new BadRequestException('ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล');
    }
    if (value.room !== undefined) {
      this.validateRoom(value.room);
    }
    if (value.bookedBy !== undefined &&
      (typeof value.bookedBy !== 'string' ||
        value.bookedBy.trim() === '' || value.bookedBy.trim().length > 100)) {
      throw new BadRequestException('bookedBy ต้องมีความยาว 1 ถึง 100 ตัวอักษร');
    }
    if (value.date !== undefined) {
      this.validateDate(value.date);
    }
    if (value.startHour !== undefined &&
      (typeof value.startHour !== 'number' || !Number.isInteger(value.startHour) ||
        value.startHour < 0 || value.startHour > 23)) {
      throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มระหว่าง 0 ถึง 23');
    }
    if (value.hours !== undefined &&
      (typeof value.hours !== 'number' || !Number.isInteger(value.hours) ||
        value.hours < 1 || value.hours > 24)) {
      throw new BadRequestException('hours ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 24');
    }
    if (typeof value.bookedBy === 'string') {
      value.bookedBy = value.bookedBy.trim();
    }
  }

  private validateRoom(value: unknown): MeetingRoom | undefined {
    if (value === undefined) {
      return undefined;
    }
    const room = typeof value === 'string'
      ? meetingRooms.find((candidate) => candidate === value)
      : undefined;
    if (!room) {
      throw new BadRequestException('room ไม่อยู่ในรายการที่กำหนด');
    }
    return room;
  }

  private validateDate(value: unknown): string {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      throw new BadRequestException('date ต้องมีรูปแบบ YYYY-MM-DD');
    }
    const parsedDate = new Date(`${value}T00:00:00.000Z`);
    if (Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== value) {
      throw new BadRequestException('date ต้องมีรูปแบบ YYYY-MM-DD');
    }
    return value;
  }

  private parseInteger(
    value: unknown,
    minimum: number,
    maximum: number,
    field: string,
  ): number {
    const parsed = Number(value);
    if (!Number.isInteger(parsed) || parsed < minimum || parsed > maximum) {
      throw new BadRequestException(
        `${field} ต้องเป็นจำนวนเต็มระหว่าง ${minimum} ถึง ${maximum}`,
      );
    }
    return parsed;
  }
}
