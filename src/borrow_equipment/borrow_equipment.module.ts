import { Module } from '@nestjs/common';
import { BorrowEquipmentService } from './borrow_equipment.service.js';
import { BorrowEquipmentController } from './borrow_equipment.controller.js';

@Module({
  controllers: [BorrowEquipmentController],
  providers: [BorrowEquipmentService],
})
export class BorrowEquipmentModule {}
