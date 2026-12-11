import type { MeetingRoom } from '../meeting_room.data.js';

export class QueryBookingsDto {
  room?: MeetingRoom;
  date?: string;
  page?: string;
  limit?: string;
}
