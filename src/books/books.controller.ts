import {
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
import { BooksService } from './books.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  CreateBookSchema,
  UpdateBookSchema,
  QueryBooksSchema,
  SearchBooksSchema,
  type CreateBookDto,
  type UpdateBookDto,
  type QueryBooksDto,
  type SearchBooksDto,
} from './schemas/book.schema.js';
import * as bookingSchema from '../bookings/schemas/booking.schema.js';
import { CreateBookingSchema } from '../bookings/schemas/booking.schema.js';
// Controller สำหรับจัดการเส้นทาง (routes) ของหนังสือ
@Controller({ path: 'books', version: '1' })
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(bookingSchema.QueryBookingsSchema))
    query: bookingSchema.QueryBookingsDto, // ตรวจสอบความถูกต้องของ query parameters
  ) {
    return this.booksService.findAll(query);
  }

  // เส้นทางสำหรับค้นหาหนังสือโดยใช้คำค้นหา (search query)
  @Get('search')
  search(
    @Query(new ZodValidationPipe(bookingSchema.SearchBookingsSchema))
    query: bookingSchema.SearchBookingsDto,
  ) {
    return this.booksService.search(query.q);
  }

  // เส้นทางสำหรับดึงข้อมูลหนังสือตาม ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  // เส้นทางสำหรับสร้างหนังสือใหม่
  @Post()
  create(
    @Body(new ZodValidationPipe(CreateBookingSchema))
    dto: CreateBookDto,
  ) {
    return this.booksService.create(dto);
  }

  // เส้นทางสำหรับอัปเดตข้อมูลหนังสือตาม ID
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBookDto,
  ) {
    return this.booksService.update(id, dto);
  }

  // เส้นทางสำหรับลบหนังสือตาม ID
  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.booksService.remove(id);
  }
}