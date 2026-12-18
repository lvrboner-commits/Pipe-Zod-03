import {Body,Controller,Delete,Get,HttpCode,Param,ParseIntPipe,Patch,Post,Query,} from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {CreateEquipmentSchema,UpdateEquipmentSchema,QueryEquipmentsSchema,SearchEquipmentsSchema,type CreateEquipmentDto,type UpdateEquipmentDto,type QueryEquipmentsDto,type SearchEquipmentsDto,} from './schemas/equipment.schema.js';

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}
  // กำหนด route(เส้นทาง) สำหรับการค้นหาอุปกรณ์ทั้งหมด
  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryEquipmentsSchema))
    query: QueryEquipmentsDto,
  ) {
    return this.equipmentsService.findAll(
      query.type,
      query.status,
      query.page,
      query.limit,
    );
  }
  // กำหนด route(เส้นทาง) สำหรับการค้นหาอุปกรณ์ด้วยคำค้น
  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchEquipmentsSchema))
    query: SearchEquipmentsDto,
  ) {
    return { data: this.equipmentsService.search(query.q) };
  }
  // กำหนด route(เส้นทาง) สำหรับการค้นหาอุปกรณ์ด้วย id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }
  // กำหนด route(เส้นทาง) สำหรับการสร้างอุปกรณ์
  @Post()
  create(
    @Body(new ZodValidationPipe(CreateEquipmentSchema))
    dto: CreateEquipmentDto,
  ) {
    return this.equipmentsService.create(dto);
  }
  // กำหนด route(เส้นทาง) สำหรับการแก้ไขอุปกรณ์
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateEquipmentSchema))
    dto: UpdateEquipmentDto,
  ) {
    return this.equipmentsService.update(id, dto);
  }
  // กำหนด route(เส้นทาง) สำหรับการลบอุปกรณ์
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}