import {Body,Controller,Delete,Get,HttpCode,Param,ParseIntPipe,Patch,Post,Query,} from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {CreateMenuSchema,UpdateMenuSchema,QueryMenusSchema,SearchMenusSchema,type CreateMenuDto,type UpdateMenuDto,type QueryMenusDto,type SearchMenusDto,} from './schemas/menu.schema.js';

@Controller({ path: 'menus', version: '1' })
// กำหนด controller สำหรับเมนู
export class MenusController {
  constructor(private readonly menusService: MenusService) {}
  // กำหนด route(เส้นทาง) สำหรับการค้นหาเมนูทั้งหมด
  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryMenusSchema))
    query: QueryMenusDto,
  ) {
    return this.menusService.findAll(
      query.category,
      query.maxPrice,
      query.page,
      query.limit,
    );
  }
  // กำหนด route(เส้นทาง) สำหรับการค้นหาเมนูด้วยคำค้น
  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchMenusSchema))
    query: SearchMenusDto,
  ) {
    return { data: this.menusService.search(query.q) };
  }
  // กำหนด route(เส้นทาง) สำหรับการค้นหาเมนูด้วย id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }
  // กำหนด route(เส้นทาง) สำหรับการสร้างเมนู
  @Post()
  create(
    @Body(new ZodValidationPipe(CreateMenuSchema))
    dto: CreateMenuDto,
  ) {
    return this.menusService.create(dto);
  }
  // กำหนด route(เส้นทาง) สำหรับการแก้ไขเมนู
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateMenuSchema))
    dto: UpdateMenuDto,
  ) {
    return this.menusService.update(id, dto);
  }
  // กำหนด route(เส้นทาง) สำหรับการลบเมนู
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}