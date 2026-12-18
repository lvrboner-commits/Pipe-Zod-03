import {   // ตรวจรับข้อมูลด้วย Pipe, แล้วส่งต่อให้ BooksService ทำงานต่อ
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Query,
  Body,
  ParseIntPipe,
  HttpCode,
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

@Controller({ path: 'books', version: '1' })
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryBooksSchema as any)) query: QueryBooksDto,
  ) {
    return this.booksService.findAll(query.category, query.page, query.limit);
  }

  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchBooksSchema as any)) query: SearchBooksDto,
  ) {
    return { data: this.booksService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(CreateBookSchema as any)) dto: CreateBookDto,
  ) {
    return this.booksService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateBookSchema as any)) dto: UpdateBookDto,
  ) {
    return this.booksService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.booksService.remove(id);
  }
}