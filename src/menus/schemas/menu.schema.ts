import { z } from 'zod';
// กำหนด schema สำหรับประเภทเมนู
export const MenuCategorySchema = z.enum([
  'rice',
  'noodle',
  'drink',
  'dessert',
]);
// กำหนด schema สำหรับเมนู
const MenuBaseObject = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'ต้องระบุชื่อเมนู')
    .max(120, 'ชื่อเมนูต้องไม่เกิน 120 อักขระ'),
  shop: z
    .string()
    .trim()
    .min(1, 'ต้องระบุชื่อร้าน')
    .max(60, 'ชื่อร้านต้องไม่เกิน 60 อักขระ'),
  category: MenuCategorySchema,
  price: z
    .number()
    .int('price ต้องเป็นจำนวนเต็ม')
    .min(10, 'price ต้องตั้งแต่ 10 ถึง 500')
    .max(500, 'price ต้องตั้งแต่ 10 ถึง 500'),
  spicyLevel: z
    .number()
    .int('spicyLevel ต้องเป็นจำนวนเต็ม')
    .min(0, 'spicyLevel ต้องตั้งแต่ 0 ถึง 5')
    .max(5, 'spicyLevel ต้องตั้งแต่ 0 ถึง 5'),
});
// ตรวจสอบว่าเมนูประเภท drink หรือ dessert มี spicyLevel ที่ไม่ถูกต้อง
const isInvalidDrinkOrDessertSpicy = (
  category?: string,
  spicyLevel?: number,
) =>
  (category === 'drink' || category === 'dessert') &&
  spicyLevel !== undefined &&
  spicyLevel !== 0;
// กำหนด schema สำหรับการสร้างเมนู
export const CreateMenuSchema = MenuBaseObject.refine(
  (data) => !isInvalidDrinkOrDessertSpicy(data.category, data.spicyLevel),
  {
    message:
      'เมนูหมวด drink หรือ dessert ต้องกำหนด spicyLevel เป็น 0 เท่านั้น',
    path: ['spicyLevel'],
  },
);
// กำหนด schema สำหรับการแก้ไขเมนู
export const UpdateMenuSchema = MenuBaseObject.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) => !isInvalidDrinkOrDessertSpicy(data.category, data.spicyLevel),
    {
      message:
        'เมนูหมวด drink หรือ dessert ต้องกำหนด spicyLevel เป็น 0 เท่านั้น',
      path: ['spicyLevel'],
    },
  );
// กำหนด schema สำหรับการค้นหาเมนู
export const QueryMenusSchema = z.object({
  category: MenuCategorySchema.optional(),
  maxPrice: z.coerce
    .number()
    .int('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป')
    .min(0, 'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป')
    .optional(),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .min(1, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
});
// กำหนด schema สำหรับการค้นหาเมนู
export const SearchMenusSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;