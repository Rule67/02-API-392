import { Module } from '@nestjs/common';
import { MeetingRoomService } from './meeting_room.service.js';
import { MeetingRoomController } from './meeting_room.controller.js';

@Module({
  controllers: [MeetingRoomController],
  providers: [MeetingRoomService],
})
export class MeetingRoomModule {}
