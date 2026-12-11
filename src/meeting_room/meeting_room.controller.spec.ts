import { BadRequestException, NotFoundException } from '@nestjs/common';
import { MeetingRoomController } from './meeting_room.controller.js';
import { MeetingRoomService } from './meeting_room.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

describe('MeetingRoomController', () => {
  let controller: MeetingRoomController;

  beforeEach(() => {
    controller = new MeetingRoomController(new MeetingRoomService());
  });

  it('searches bookings by a partial booker name', () => {
    expect(controller.search({ q: 'สมชาย' })).toEqual({
      data: [
        {
          id: 1,
          room: 'R301',
          bookedBy: 'สมชาย ใจดี',
          date: '2026-12-11',
          startHour: 9,
          hours: 2,
        },
      ],
    });
  });

  it('rejects a missing or blank search query', () => {
    expect(() => controller.search({})).toThrow(BadRequestException);
    expect(() => controller.search({ q: '  ' })).toThrow(BadRequestException);
  });

  it('creates a booking and updates it with POST semantics', () => {
    const created = controller.create({
      room: 'R301',
      bookedBy: '  อรทัย  ',
      date: '2026-12-19',
      startHour: 10,
      hours: 2,
    });

    expect(created).toEqual({
      id: 11,
      room: 'R301',
      bookedBy: 'อรทัย',
      date: '2026-12-19',
      startHour: 10,
      hours: 2,
    });
    expect(controller.update(11, { room: 'R302', hours: 3 })).toEqual({
      ...created,
      room: 'R302',
      hours: 3,
    });
  });

  it('rejects invalid booking data and returns not found for missing IDs', () => {
    expect(() => controller.create({
      room: 'R999',
      bookedBy: 'อรทัย',
      date: '2026-02-30',
      startHour: 10,
      hours: 2,
    } as unknown as CreateBookingDto)).toThrow(BadRequestException);
    expect(() => controller.update(999, { bookedBy: 'คนจอง' }))
      .toThrow(NotFoundException);
  });
});
