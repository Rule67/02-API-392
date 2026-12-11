import { Injectable, NotFoundException } from '@nestjs/common';
import { bookings, type Booking, type MeetingRoom } from './meeting_room.data.js';

@Injectable()
export class MeetingRoomService {
  private readonly items: Booking[] = bookings.map((booking) => ({ ...booking }));
  private nextId = Math.max(...this.items.map((booking) => booking.id)) + 1;

  findAll(room?: MeetingRoom, date?: string, page = 1, limit = 10) {
    const filtered = this.items.filter(
      (booking) =>
        (!room || booking.room === room) &&
        (!date || booking.date === date),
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
    const query = keyword.trim().toLowerCase();
    return this.items.filter((booking) =>
      booking.bookedBy.toLowerCase().includes(query),
    );
  }

  findOne(id: number): Booking {
    const booking = this.items.find((item) => item.id === id);
    if (!booking) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }
    return booking;
  }

  create(input: Omit<Booking, 'id'>): Booking {
    const booking: Booking = { id: this.nextId++, ...input };
    this.items.push(booking);
    return booking;
  }

  update(id: number, changes: Partial<Omit<Booking, 'id'>>): Booking {
    const booking = this.findOne(id);
    Object.assign(booking, changes);
    return booking;
  }

  remove(id: number): void {
    const booking = this.findOne(id);
    this.items.splice(this.items.indexOf(booking), 1);
  }
}
