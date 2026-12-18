// @ts-ignore -- @nestjs/common is provided by the NestJS runtime dependencies
import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

// @ts-ignore -- @nestjs/common is provided by the NestJS runtime dependencies
import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

interface ZodIssue {
  path: ReadonlyArray<PropertyKey>;
  message: string;
}

interface ZodValidationSchema {
  safeParse(value: unknown):
    | { success: true; data: unknown }
    | { success: false; error: { issues: ReadonlyArray<ZodIssue> } };
}

// Pipe สำหรับตรวจสอบความถูกต้องของข้อมูลด้วย Zod
@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private readonly schema: ZodValidationSchema) {}
  // transform สำหรับตรวจสอบความถูกต้องของเงื่อนไขข้อมูล
  transform(value: unknown) {
    const result = this.schema.safeParse(value);
    // หากข้อมูลไม่ถูกต้อง ให้โยน BadRequestException พร้อมรายละเอียดของข้อผิดพลาด
    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.length > 0 ? issue.path.join('.') : 'body',
        message: issue.message,
      }));
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors,
      });
    }
    // คืนค่าที่ผ่านการแปลงชนิด (coerce) และตัดเขตข้อมูลส่วนเกินแล้ว
    return result.data;
  }
}