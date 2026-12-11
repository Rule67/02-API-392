import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BooksModule } from './books/books.module.js';
import { BorrowEquipmentModule } from './borrow_equipment/borrow_equipment.module.js';
import { CanteenModule } from './canteen/canteen.module.js';
import { MeetingRoomModule } from './meeting_room/meeting_room.module.js';

@Module({
  imports: [BooksModule, BorrowEquipmentModule, CanteenModule, MeetingRoomModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
