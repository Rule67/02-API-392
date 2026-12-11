import type { MeetingRoom } from '../meeting_room.data.js';

export class UpdateBookingDto {
  room?: MeetingRoom;
  bookedBy?: string;
  date?: string;
  startHour?: number;
  hours?: number;
}
