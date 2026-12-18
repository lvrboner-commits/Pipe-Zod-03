import {Body,Controller,Delete,Get,HttpCode,Param,ParseIntPipe,Patch,Post,Query,} from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {CreateBookingSchema,UpdateBookingSchema,QueryBookingsSchema,SearchBookingsSchema,type CreateBookingDto,type UpdateBookingDto,type QueryBookingsDto,type SearchBookingsDto,} from './schemas/booking.schema.js';

@Controller({ path: 'bookings', version: '1' })
export class BookingsController { 
  constructor(private readonly bookingsService: BookingsService) {}
  // กำหนด route(เส้นทาง) สำหรับการค้นหาการจองทั้งหมด
  @Get()
  findAll(
    // ตรวจสอบความถูกต้องของ query parameters
    @Query(new ZodValidationPipe(QueryBookingsSchema as any))
    query: QueryBookingsDto,
  ) {
    return this.bookingsService.findAll(
      query.room,
      query.date,
      query.page,
      query.limit,
    );
  }

  // กำหนด route(เส้นทาง) สำหรับการค้นหาการจอง
  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchBookingsSchema as any))
    query: SearchBookingsDto,
  ) {
    return { data: this.bookingsService.search(query.q) };
  }
  // กำหนด route(เส้นทาง) สำหรับการค้นหาการจองด้วย id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }
  // กำหนด route(เส้นทาง) สำหรับการสร้างการจอง
  @Post()
  create(
    @Body(new ZodValidationPipe(CreateBookingSchema as any))
    dto: CreateBookingDto,
  ) {
    return this.bookingsService.create(dto);
  }
  // กำหนด route(เส้นทาง) สำหรับการแก้ไขการจอง
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateBookingSchema as any))
    dto: UpdateBookingDto,
  ) {
    return this.bookingsService.update(id, dto);
  }
  // กำหนด route(เส้นทาง) สำหรับการลบการจอง
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}